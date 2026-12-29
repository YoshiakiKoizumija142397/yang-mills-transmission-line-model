#!/usr/bin/env node
'use strict';

/**
 * scripts/nltl-conservative-sim.js
 *
 * Conservative / Weakly-Dissipative Nonlinear Transmission Line (NLTL) Verification Script
 * for yang-mills-transmission-line-model (v0.3.1-draft)
 *
 * Models (all dimensionless, L0 = 1, C0 = 1, v0 = 1, periodic boundary):
 *   1. linear     : Standard LC ladder (baseline dispersion)
 *   2. varactor   : Voltage-controlled differential capacitor C_d(V) = dQ/dV = C0 / (1 + V/Vb)^m
 *                   Charge-conserving update: dQ/dt = I_{k-1} - I_k - G * V_k, V = Q^{-1}(Q)
 *                   (Reverse-bias enforced: |amp| < Vb, aborts if V <= -Vb)
 *   3. josephson  : Nonlinear inductor via phase variable phi_k
 *                   I_k = Ic * sin(phi_k - phi_{k+1})
 *
 * Loss options (default: R=0, G=0 for ideal conservative system):
 *   --R <num> : Series resistance (inductor ESR; applied to linear & varactor only)
 *   --G <num> : Shunt conductance (dielectric loss approx on V_k)
 *
 * Time integrator: Staggered Leapfrog
 * Zero external dependencies.
 */

function parseArgs(argv) {
  const opts = {
    mode: 'all',       // linear | varactor | josephson | all
    N: 128,            // number of LC nodes
    amp: 0.4,          // initial Gaussian pulse amplitude A
    width: 6.0,        // initial Gaussian pulse width w
    dt: 0.05,          // time step (linear baseline CFL: dt < 1)
    steps: 2000,       // number of integration steps
    Vb: 1.0,           // varactor built-in voltage (dimensionless)
    m: 0.5,            // varactor grading exponent (0.5 = abrupt junction)
    Ic: 1.0,           // Josephson critical current (dimensionless)
    R: 0.0,            // series resistance (ESR)
    G: 0.0,            // shunt conductance (dielectric loss approx)
    sweep: false,      // run amplitude sweep
    help: false,
  };

  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') {
      opts.help = true;
    } else if (a === '--sweep') {
      opts.sweep = true;
    } else if (a === '--mode' && argv[i + 1]) {
      opts.mode = argv[++i];
    } else if (a === '--N' && argv[i + 1]) {
      opts.N = parseInt(argv[++i], 10);
    } else if (a === '--amp' && argv[i + 1]) {
      opts.amp = parseFloat(argv[++i]);
    } else if (a === '--width' && argv[i + 1]) {
      opts.width = parseFloat(argv[++i]);
    } else if (a === '--dt' && argv[i + 1]) {
      opts.dt = parseFloat(argv[++i]);
    } else if (a === '--steps' && argv[i + 1]) {
      opts.steps = parseInt(argv[++i], 10);
    } else if (a === '--Vb' && argv[i + 1]) {
      opts.Vb = parseFloat(argv[++i]);
    } else if (a === '--m' && argv[i + 1]) {
      opts.m = parseFloat(argv[++i]);
    } else if (a === '--Ic' && argv[i + 1]) {
      opts.Ic = parseFloat(argv[++i]);
    } else if (a === '--R' && argv[i + 1]) {
      opts.R = parseFloat(argv[++i]);
    } else if (a === '--G' && argv[i + 1]) {
      opts.G = parseFloat(argv[++i]);
    } else {
      console.error(`Unknown or incomplete option: ${a}`);
      process.exit(1);
    }
  }
  return opts;
}

function validateOpts(opts) {
  const err = (msg) => {
    console.error(`Invalid option: ${msg}`);
    process.exit(1);
  };
  if (!Number.isInteger(opts.N) || opts.N < 4) err('--N must be an integer >= 4');
  if (!Number.isFinite(opts.dt) || opts.dt <= 0) err('--dt must be > 0');
  if (!Number.isInteger(opts.steps) || opts.steps < 1) err('--steps must be an integer >= 1');
  if (!Number.isFinite(opts.width) || opts.width <= 0) err('--width must be > 0');
  if (!Number.isFinite(opts.Vb) || opts.Vb <= 0) err('--Vb must be > 0');
  if (!Number.isFinite(opts.m) || opts.m < 0) err('--m must be >= 0');
  if (!Number.isFinite(opts.Ic) || opts.Ic <= 0) err('--Ic must be > 0');
  if (!Number.isFinite(opts.R) || opts.R < 0) err('--R must be >= 0');
  if (!Number.isFinite(opts.G) || opts.G < 0) err('--G must be >= 0');
  if (!Number.isFinite(opts.amp)) err('--amp must be a finite number');
}

function printHelp() {
  console.log(`
Usage: node scripts/nltl-conservative-sim.js [options]

Options:
  --mode <name>    linear | varactor | josephson | all  (default: all)
  --N <int>        Number of lattice nodes               (default: 128)
  --amp <num>      Initial Gaussian pulse amplitude A    (default: 0.4)
  --width <num>    Initial Gaussian pulse width w        (default: 6.0)
  --dt <num>       Time step dt (linear guideline < 1;   (default: 0.05)
                   nonlinear models need dt checks)
  --steps <int>    Number of leapfrog steps              (default: 2000)
  --Vb <num>       Varactor built-in voltage Vb          (default: 1.0)
  --m <num>        Varactor grading exponent m           (default: 0.5)
  --Ic <num>       Josephson critical current Ic         (default: 1.0)
  --R <num>        Series resistance (linear/varactor)   (default: 0.0)
  --G <num>        Shunt conductance (dielectric loss)   (default: 0.0)
  --sweep          Sweep initial amplitude A             (default: false)
  --help, -h       Show this help message
`);
}

/**
 * Compute circular (periodic) energy-weighted standard deviation X(t)
 */
function spatialWidthPeriodic(u) {
  const N = u.length;
  let sumU = 0;
  let sumCos = 0;
  let sumSin = 0;
  const twoPiOverN = (2 * Math.PI) / N;

  for (let k = 0; k < N; k++) {
    const w = Math.max(0, u[k]);
    sumU += w;
    const theta = k * twoPiOverN;
    sumCos += w * Math.cos(theta);
    sumSin += w * Math.sin(theta);
  }
  if (sumU <= 0) return 0;

  const meanTheta = Math.atan2(sumSin, sumCos);
  const center = (meanTheta < 0 ? meanTheta + 2 * Math.PI : meanTheta) / twoPiOverN;

  let varSum = 0;
  for (let k = 0; k < N; k++) {
    const w = Math.max(0, u[k]);
    let d = k - center;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    varSum += w * d * d;
  }
  return Math.sqrt(varSum / sumU);
}

/**
 * Varactor charge Q(V) = integral_0^V C0 / (1 + v/Vb)^m dv  (C0 = 1)
 */
function varactorQ(V, Vb, m) {
  const u = 1 + V / Vb;
  if (u <= 0) return NaN;
  if (Math.abs(m - 1) < 1e-9) {
    return Vb * Math.log(u);
  }
  return (Vb / (1 - m)) * (Math.pow(u, 1 - m) - 1);
}

/**
 * Inverse varactor voltage V(Q)
 */
function varactorVFromQ(Q, Vb, m) {
  if (Math.abs(m - 1) < 1e-9) {
    return Vb * (Math.exp(Q / Vb) - 1);
  }
  const base = 1 + ((1 - m) / Vb) * Q;
  if (base <= 1e-9) return NaN;
  return Vb * (Math.pow(base, 1 / (1 - m)) - 1);
}

/**
 * Exact capacitive energy integral for varactor:
 *   U_C(V) = integral_0^V v * C0 / (1 + v/Vb)^m dv
 */
function varactorEnergy(V, Vb, m) {
  if (Math.abs(V) < 1e-12) return 0;
  const u = 1 + V / Vb;
  if (u <= 0) return NaN;

  if (Math.abs(m - 1) < 1e-9) {
    return Vb * Vb * (V / Vb - Math.log(u));
  }
  if (Math.abs(m - 2) < 1e-9) {
    return Vb * Vb * (Math.log(u) + 1 / u - 1);
  }
  const t1 = (Math.pow(u, 2 - m) - 1) / (2 - m);
  const t2 = (Math.pow(u, 1 - m) - 1) / (1 - m);
  return Vb * Vb * (t1 - t2);
}

/**
 * Gaussian initial pulse centered at N/2
 */
function initGaussian(N, amp, width) {
  const arr = new Float64Array(N);
  const c = N / 2;
  for (let k = 0; k < N; k++) {
    const d = k - c;
    arr[k] = amp * Math.exp(-(d * d) / (2 * width * width));
  }
  return arr;
}

/**
 * 1. Linear LC Ladder (Baseline)
 */
function runLinear(opts, amp) {
  const { N, width, dt, steps, R, G } = opts;
  const V = initGaussian(N, amp, width);
  const I = new Float64Array(N);

  const measure = () => {
    const u = new Float64Array(N);
    let E = 0;
    let maxV = 0;
    for (let k = 0; k < N; k++) {
      const e = 0.5 * V[k] * V[k] + 0.5 * I[k] * I[k];
      u[k] = e;
      E += e;
      const av = Math.abs(V[k]);
      if (av > maxV) maxV = av;
    }
    return { E, X: spatialWidthPeriodic(u), maxV };
  };

  const m0 = measure();
  const invR = 1 / (1 + dt * R);
  const invG = 1 / (1 + dt * G);

  for (let s = 0; s < steps; s++) {
    for (let k = 0; k < N; k++) {
      const kp = (k + 1) % N;
      I[k] = (I[k] + dt * (V[k] - V[kp])) * invR;
    }
    for (let k = 0; k < N; k++) {
      const km = (k - 1 + N) % N;
      V[k] = (V[k] + dt * (I[km] - I[k])) * invG;
    }
  }
  const mT = measure();

  return {
    model: 'linear',
    amp,
    E0: m0.E,
    ET: mT.E,
    Eratio: mT.E / m0.E,
    X0: m0.X,
    XT: mT.X,
    Xratio: mT.X / m0.X,
    maxV0: m0.maxV,
    maxVT: mT.maxV,
    status: 'OK',
  };
}

/**
 * 2. Varactor NLTL (charge-conserving update):
 *    C_d(V) = dQ/dV = C0 / (1 + V/Vb)^m
 */
function runVaractor(opts, amp) {
  const { N, width, dt, steps, Vb, m, R, G } = opts;
  if (Math.abs(amp) >= Vb) {
    return {
      model: 'varactor',
      amp,
      E0: NaN, ET: NaN, Eratio: NaN,
      X0: NaN, XT: NaN, Xratio: NaN,
      maxV0: NaN, maxVT: NaN,
      status: `SKIP (|amp| >= Vb=${Vb})`,
    };
  }

  const V = initGaussian(N, amp, width);
  const Q = new Float64Array(N);
  const I = new Float64Array(N);
  for (let k = 0; k < N; k++) {
    Q[k] = varactorQ(V[k], Vb, m);
  }

  const measure = () => {
    const u = new Float64Array(N);
    let E = 0;
    let maxV = 0;
    for (let k = 0; k < N; k++) {
      const eC = varactorEnergy(V[k], Vb, m);
      const e = eC + 0.5 * I[k] * I[k];
      u[k] = e;
      E += e;
      const av = Math.abs(V[k]);
      if (av > maxV) maxV = av;
    }
    return { E, X: spatialWidthPeriodic(u), maxV };
  };

  const m0 = measure();
  let status = 'OK';
  const invR = 1 / (1 + dt * R);

  for (let s = 0; s < steps; s++) {
    for (let k = 0; k < N; k++) {
      const kp = (k + 1) % N;
      I[k] = (I[k] + dt * (V[k] - V[kp])) * invR;
    }
    for (let k = 0; k < N; k++) {
      const km = (k - 1 + N) % N;
      const qNext = Q[k] + dt * (I[km] - I[k] - G * V[k]);
      const vNext = varactorVFromQ(qNext, Vb, m);
      if (!Number.isFinite(vNext) || vNext <= -Vb + 1e-6) {
        status = `ABORT (V <= -Vb at step ${s})`;
        break;
      }
      Q[k] = qNext;
      V[k] = vNext;
    }
    if (status !== 'OK') break;
  }

  const mT = status === 'OK' ? measure() : { E: NaN, X: NaN, maxV: NaN };

  return {
    model: 'varactor',
    amp,
    E0: m0.E,
    ET: mT.E,
    Eratio: mT.E / m0.E,
    X0: m0.X,
    XT: mT.X,
    Xratio: mT.X / m0.X,
    maxV0: m0.maxV,
    maxVT: mT.maxV,
    status,
  };
}

/**
 * 3. Josephson Junction NLTL (phase variable phi_k)
 *    Note: Ideal superconducting state uses R=0, G=0.
 *    Shunt conductance G acts on V_k; R is not applied directly to phi_k.
 */
function runJosephson(opts, amp) {
  const { N, width, dt, steps, Ic, G } = opts;
  const V = initGaussian(N, amp, width);
  const phi = new Float64Array(N);

  const measure = () => {
    const u = new Float64Array(N);
    let E = 0;
    let maxV = 0;
    for (let k = 0; k < N; k++) {
      const kp = (k + 1) % N;
      const dphi = phi[k] - phi[kp];
      const eL = Ic * (1 - Math.cos(dphi));
      const e = 0.5 * V[k] * V[k] + eL;
      u[k] = e;
      E += e;
      const av = Math.abs(V[k]);
      if (av > maxV) maxV = av;
    }
    return { E, X: spatialWidthPeriodic(u), maxV };
  };

  const m0 = measure();
  const invG = 1 / (1 + dt * G);

  for (let s = 0; s < steps; s++) {
    for (let k = 0; k < N; k++) {
      phi[k] += 0.5 * dt * V[k];
    }
    for (let k = 0; k < N; k++) {
      const km = (k - 1 + N) % N;
      const kp = (k + 1) % N;
      const Ikm = Ic * Math.sin(phi[km] - phi[k]);
      const Ik = Ic * Math.sin(phi[k] - phi[kp]);
      V[k] = (V[k] + dt * (Ikm - Ik)) * invG;
    }
    for (let k = 0; k < N; k++) {
      phi[k] += 0.5 * dt * V[k];
    }
  }

  const mT = measure();

  return {
    model: 'josephson',
    amp,
    E0: m0.E,
    ET: mT.E,
    Eratio: mT.E / m0.E,
    X0: m0.X,
    XT: mT.X,
    Xratio: mT.X / m0.X,
    maxV0: m0.maxV,
    maxVT: mT.maxV,
    status: 'OK',
  };
}

function fmt(val, digits = 4) {
  return Number.isFinite(val) ? val.toFixed(digits) : 'NaN';
}

function main() {
  const opts = parseArgs(process.argv);
  if (opts.help) {
    printHelp();
    return;
  }
  validateOpts(opts);

  const T = opts.dt * opts.steps;
  console.log('=== Conservative / Weakly-Dissipative NLTL Verification (v0.3.1-draft) ===');
  console.log(
    `Params: N=${opts.N}, width=${opts.width}, dt=${opts.dt}, steps=${opts.steps} (T=${T.toFixed(2)})`
  );
  console.log(
    `Losses: R=${opts.R} (ESR; linear/varactor only), G=${opts.G} (shunt conductance on V_k)`
  );
  if (opts.R > 0 || opts.G > 0) {
    console.log(
      `Theory (linear approx): exp(-(R+G)*T) = ${Math.exp(-(opts.R + opts.G) * T).toFixed(4)}`
    );
  }
  console.log(
    `Varactor: Vb=${opts.Vb}, m=${opts.m} (charge-conserving update, |amp| < Vb)`
  );
  console.log(`Josephson: Ic=${opts.Ic} (phase variable phi_k)`);
  console.log('Note: Status "OK" means completed without abort/NaN (not proof of localization).');
  console.log('');

  const modes = opts.mode === 'all' ? ['linear', 'varactor', 'josephson'] : [opts.mode];
  const amps = opts.sweep
    ? [0.1, 0.25, 0.5, 0.75, 0.9].map((r) => Number((r * opts.Vb).toFixed(3)))
    : [opts.amp];

  console.log(
    'Model        amp      E(0)    E(T)/E(0)    X(0)    X(T)/X(0)  max|V|(T)/A  Status'
  );
  console.log(
    '-------------------------------------------------------------------------------------'
  );

  for (const mode of modes) {
    for (const amp of amps) {
      let res;
      if (mode === 'linear') res = runLinear(opts, amp);
      else if (mode === 'varactor') res = runVaractor(opts, amp);
      else if (mode === 'josephson') res = runJosephson(opts, amp);
      else {
        console.error(`Unknown mode: ${mode}`);
        process.exit(1);
      }

      const vRatio = res.maxV0 > 0 ? res.maxVT / res.maxV0 : NaN;
      console.log(
        `${res.model.padEnd(11)} ${fmt(res.amp, 3).padStart(6)} ${fmt(res.E0, 4).padStart(9)} ` +
          `${fmt(res.Eratio, 6).padStart(11)} ${fmt(res.X0, 3).padStart(7)} ` +
          `${fmt(res.Xratio, 4).padStart(11)} ${fmt(vRatio, 4).padStart(12)}  ${res.status}`
      );
    }
  }
}

main();