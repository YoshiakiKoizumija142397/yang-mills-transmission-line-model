"use strict";

// ============================================================
// 共通物理定数（2019年SI定義値ベース・アンダースコアなし）
// ============================================================
const C = 299792458; // 光速 [m/s]
const H = 6.62607015e-34; // プランク定数 [J*s]
const HBAR = H / (2 * Math.PI); // 換算プランク定数 [J*s]
const MEV_TO_J = 1.602176634e-13; // 1 MeV [J]
const FM = 1e-15; // 1 fm [m]
const HBAR_C_MEV_FM = (HBAR * C) / (MEV_TO_J * FM); // 約 197.326980 MeV*fm
const PROTON_MASS_MEV = 938.272088; // 陽子の静止エネルギー m_p c^2 [MeV]

// 電磁気学の真空定数（U(1) 自由空間）
// MU_0 = 4*pi*1e-7 は2019年SI改定後の近似値（有効数字9〜10桁で一致）
const MU_0 = 4 * Math.PI * 1e-7; // 真空の透磁率 [H/m]
const EPS_0 = 1 / (MU_0 * C * C); // 真空の誘電率 [F/m]
const Z_VACUUM_OHM = Math.sqrt(MU_0 / EPS_0); // 自由空間の波動インピーダンス [ohm]

// 固有値定数（共通・外部入力）
const TE11_X = 1.841183781340659; // 円形導波管 J1'(x) = 0 の最小正根
const TM01_X = 2.404825557695773; // 円形導波管 J0(x)  = 0 の最小正根
const QUARK_X0 = 2.042786; // 球形バッグ境界条件（MIT線形境界）最低クォーク固有値
const GLUON_XTE = 2.74370726999226; // 球形キャビティTEモード参照値（d/dx[x*j1(x)]=0）
const BAG_Z0_DEFAULT = 1.84; // MITバッグ模型の無次元ゼロ点補正（Z_VACUUM_OHMとは別物）
const MIT_BAG_CHARGE_RADIUS_FACTOR = 0.728; // MITバッグ模型における荷電半径換算係数 (r_ch / R)

// 色誘電体スイープ用の相対透磁率リスト
const MU_R_SWEEP = [1, 10, 100, 1000, 1000000];

// 閉じ込めモード一覧（cutoff検証用: x = k * R0）
const CUTOFF_MODES = [
  { name: "TE11 (circular)", x: TE11_X },
  { name: "TM01 (circular)", x: TM01_X },
  { name: "TE10 (rectangular)", x: Math.PI }, // 方形導波管（幅 a = R0）: 1D slab と同じ
  { name: "TE101 (cube cavity)", x: Math.SQRT2 * Math.PI }, // 立方体空洞共振器（1辺 L = R0）
  { name: "Sphere (scalar, j0=0)", x: Math.PI }, // 球空洞スカラー Dirichlet 境界
  { name: "Sphere (vector, TE/TM)", x: GLUON_XTE }, // 球空洞最低ベクトルモード
];

function algebraicConsistencyError(a, b) {
  return Math.abs(a - b) / Math.abs(b);
}

function printHelp() {
  console.log("Usage: node scripts/verify-yang-mills.js [options]");
  console.log("Options:");
  console.log("  --mode <all|cutoff|compare>  実行モード (default: all)");
  console.log("  --R0 <fm>                    基準半径/サイズ [PART 1 専用。PART 2 では未使用] (default: 0.84)");
  console.log("  --beta <v_ph/c>              媒質中の実効位相速度比 [導波管内の位相速度とは別] (default: 1.0)");
  console.log("  --mu-r <val>                 色誘電体モデルの相対透磁率 [Active (input) のみ。固定5点スイープには非適用] (default: 1.0)");
  console.log("  --B14 <MeV>                  バッグ定数 B^(1/4) (default: 145.0)");
  console.log("  --Z0 <val>                   MITバッグ無次元ゼロ点補正 (default: 1.84)");
  console.log("  --tube-kappa <val>           筒モデル第2項 (1/R^2) の仮定係数 (default: 1.0)");
  console.log("  -h, --help                   このヘルプを表示");
}

function parseNumberStrict(value, flagName) {
  if (value === undefined || value === "" || value.startsWith("--")) {
    console.error(`Error: ${flagName} requires a numeric value.`);
    process.exit(1);
  }
  const num = Number(value);
  if (!Number.isFinite(num)) {
    console.error(`Error: ${flagName} must be a finite number.`);
    process.exit(1);
  }
  return num;
}

// ============================================================
// コマンドライン引数解析
// ============================================================
const args = process.argv.slice(2);
let mode = "all";
let R0_fm = 0.84;
let beta = 1.0;
let mu_r = 1.0;
let bFourthMeV = 145.0;
let protonZ0 = BAG_Z0_DEFAULT;
let tubeKappa = 1.0;

for (let i = 0; i < args.length; i += 1) {
  const token = args[i];
  if (token === "--help" || token === "-h") {
    printHelp();
    process.exit(0);
  } else if (token === "--mode" || token.startsWith("--mode=")) {
    mode = token === "--mode" ? args[++i] : token.slice("--mode=".length);
    if (!["all", "cutoff", "compare"].includes(mode)) {
      console.error(`Error: invalid --mode "${mode}". Use all, cutoff, or compare.`);
      process.exit(1);
    }
  } else if (token === "--R0" || token.startsWith("--R0=")) {
    const raw = token === "--R0" ? args[++i] : token.slice("--R0=".length);
    R0_fm = parseNumberStrict(raw, "--R0");
  } else if (token === "--beta" || token.startsWith("--beta=")) {
    const raw = token === "--beta" ? args[++i] : token.slice("--beta=".length);
    beta = parseNumberStrict(raw, "--beta");
  } else if (token === "--mu-r" || token.startsWith("--mu-r=")) {
    const raw = token === "--mu-r" ? args[++i] : token.slice("--mu-r=".length);
    mu_r = parseNumberStrict(raw, "--mu-r");
  } else if (token === "--B14" || token.startsWith("--B14=")) {
    const raw = token === "--B14" ? args[++i] : token.slice("--B14=".length);
    bFourthMeV = parseNumberStrict(raw, "--B14");
  } else if (token === "--Z0" || token.startsWith("--Z0=")) {
    const raw = token === "--Z0" ? args[++i] : token.slice("--Z0=".length);
    protonZ0 = parseNumberStrict(raw, "--Z0");
  } else if (token === "--tube-kappa" || token.startsWith("--tube-kappa=")) {
    const raw =
      token === "--tube-kappa" ? args[++i] : token.slice("--tube-kappa=".length);
    tubeKappa = parseNumberStrict(raw, "--tube-kappa");
  } else {
    console.error(`Error: unknown option ${token}`);
    printHelp();
    process.exit(1);
  }
}

if (R0_fm <= 0 || beta <= 0 || mu_r <= 0 || bFourthMeV <= 0 || protonZ0 < 0 || tubeKappa <= 0) {
  console.error("Error: numeric parameters must be positive (Z0 >= 0).");
  process.exit(1);
}

// ============================================================
// パート1: カットオフ周波数・分散関係・色誘電体スイープ
// ============================================================
function runCutoffVerification() {
  const vPh = beta * C;
  const eps_r = 1 / (beta * beta * mu_r);

  console.log("=== [PART 1] Cutoff & Cavity Verification (v0.2.0-draft) ===");
  console.log(
    `Input: R0 = ${R0_fm.toFixed(4)} fm, v_ph/c = ${beta.toFixed(4)}, ` +
      `mu_r = ${mu_r.toFixed(4)}, hbar*c = ${HBAR_C_MEV_FM.toFixed(6)} MeV*fm\n`
  );

  console.log("[1] Cutoff / resonance quantities and comparison with proton mass (938.27 MeV)");
  console.log("    (Note: algErr checks algebraic identity hbar*v/Ec == 1/k, not an independent proof.)");
  console.log(
    "Mode".padEnd(23) +
      "k [fm^-1]".padStart(10) +
      "  " +
      "omega_c [rad/s]".padStart(15) +
      "  " +
      "Ec [MeV]".padStart(9) +
      "  " +
      "Ec/mp".padStart(7) +
      "  " +
      "xi_0 [fm]".padStart(9) +
      "  " +
      "algErr".padStart(9)
  );

  const results = CUTOFF_MODES.map((m) => {
    const kPerp_fmInv = m.x / R0_fm;
    const kPerp_mInv = kPerp_fmInv / FM;
    const omegaC = vPh * kPerp_mInv;
    const Ec_MeV = HBAR_C_MEV_FM * beta * kPerp_fmInv;
    const protonRatio = Ec_MeV / PROTON_MASS_MEV;
    const xi0_fm = 1 / kPerp_fmInv;
    const comptonCheck_fm = (HBAR_C_MEV_FM * beta) / Ec_MeV;

    console.log(
      m.name.padEnd(23) +
        kPerp_fmInv.toFixed(4).padStart(10) +
        "  " +
        omegaC.toExponential(4).padStart(15) +
        "  " +
        Ec_MeV.toFixed(2).padStart(9) +
        "  " +
        protonRatio.toFixed(3).padStart(7) +
        "  " +
        xi0_fm.toFixed(4).padStart(9) +
        "  " +
        algebraicConsistencyError(xi0_fm, comptonCheck_fm).toExponential(2).padStart(9)
    );
    return { ...m, kPerp_fmInv, kPerp_mInv, omegaC, Ec_MeV, xi0_fm };
  });

  const te11 = results[0];
  const ratios = [0.0, 0.5, 0.9, 0.99, 1.0, 1.2, 1.5, 2.0];
  console.log(`\n[2] Dispersion relation sweep (base: ${te11.name}, Ec = ${te11.Ec_MeV.toFixed(2)} MeV)`);
  console.log("    (Note: exp(-kappa*1fm) is wave amplitude decay ratio, not energy transmittance.)");
  console.log(
    "ratio".padStart(5) +
      "  " +
      "regime".padEnd(11) +
      "  " +
      "E [MeV]".padStart(8) +
      "  " +
      "k [fm^-1]".padStart(9) +
      "  " +
      "kappa [fm^-1]".padStart(13) +
      "  " +
      "xi [fm]".padStart(9) +
      "  " +
      "amp(-kappa*1fm)".padStart(15)
  );

  for (const r of ratios) {
    const energy_MeV = r * te11.Ec_MeV;
    if (r < 1.0) {
      const kappa = te11.kPerp_fmInv * Math.sqrt(1 - r * r);
      const xi = 1 / kappa;
      const atten = Math.exp(-kappa * 1.0);
      console.log(
        r.toFixed(2).padStart(5) +
          "  " +
          "cutoff".padEnd(11) +
          "  " +
          energy_MeV.toFixed(2).padStart(8) +
          "  " +
          "-".padStart(9) +
          "  " +
          kappa.toFixed(4).padStart(13) +
          "  " +
          xi.toFixed(4).padStart(9) +
          "  " +
          atten.toExponential(3).padStart(15)
      );
    } else if (r === 1.0) {
      console.log(
        r.toFixed(2).padStart(5) +
          "  " +
          "threshold".padEnd(11) +
          "  " +
          energy_MeV.toFixed(2).padStart(8) +
          "  " +
          "0.0000".padStart(9) +
          "  " +
          "0.0000".padStart(13) +
          "  " +
          "Infinity".padStart(9) +
          "  " +
          "1.000e+0".padStart(15)
      );
    } else {
      const k = te11.kPerp_fmInv * Math.sqrt(r * r - 1);
      console.log(
        r.toFixed(2).padStart(5) +
          "  " +
          "propagating".padEnd(11) +
          "  " +
          energy_MeV.toFixed(2).padStart(8) +
          "  " +
          k.toFixed(4).padStart(9) +
          "  " +
          "-".padStart(13) +
          "  " +
          "-".padStart(9) +
          "  " +
          "-".padStart(15)
      );
    }
  }

  const L_eff = mu_r * MU_0;
  const C_eff = eps_r * EPS_0;
  const Z_eff = Math.sqrt(L_eff / C_eff);
  const L_p = L_eff / (te11.kPerp_mInv * te11.kPerp_mInv);
  console.log("\n[3] EM vacuum constants & color-dielectric sweep (with reflection coeff Gamma)");
  console.log(
    `  Active (input): Z_VACUUM_OHM = ${Z_VACUUM_OHM.toFixed(4)} ohm, ` +
      `L_eff = ${L_eff.toExponential(4)} H/m, C_eff = ${C_eff.toExponential(4)} F/m, L_p = ${L_p.toExponential(4)} H*m`
  );
  console.log(
    `  algErr (identity checks): v_ph=${algebraicConsistencyError(1 / Math.sqrt(L_eff * C_eff), vPh).toExponential(2)}, ` +
      `Z_eff=${algebraicConsistencyError(Z_eff, Z_VACUUM_OHM * Math.sqrt(mu_r / eps_r)).toExponential(2)}, ` +
      `omega_c=${algebraicConsistencyError(1 / Math.sqrt(L_p * C_eff), te11.omegaC).toExponential(2)}`
  );

  console.log("\n  Color-dielectric sweep (Constant wave-speed model: mu_r * eps_r = 1, v = c)");
  console.log(
    "mu_r".padStart(10) +
      "  " +
      "eps_r".padStart(10) +
      "  " +
      "Z_eff/Z0".padStart(10) +
      "  " +
      "Z_eff [ohm]".padStart(12) +
      "  " +
      "Gamma".padStart(10) +
      "  " +
      "Ec [MeV]".padStart(9)
  );
  for (const mr of MU_R_SWEEP) {
    const er = 1 / mr;
    const zEffSweep = Z_VACUUM_OHM * Math.sqrt(mr / er);
    const gamma = (zEffSweep - Z_VACUUM_OHM) / (zEffSweep + Z_VACUUM_OHM);
    console.log(
      mr.toExponential(0).padStart(10) +
        "  " +
        er.toExponential(0).padStart(10) +
        "  " +
        (zEffSweep / Z_VACUUM_OHM).toExponential(0).padStart(10) +
        "  " +
        zEffSweep.toExponential(3).padStart(12) +
        "  " +
        gamma.toFixed(6).padStart(10) +
        "  " +
        (HBAR_C_MEV_FM * te11.kPerp_fmInv).toFixed(2).padStart(9)
    );
  }
}

// ============================================================
// パート2: 球（仮説A）vs 筒（仮説B）変分比較
// ============================================================
function runSphereVsTubeComparison() {
  const protonCoeff = 3 * QUARK_X0 - protonZ0;
  if (protonCoeff <= 0) {
    console.error(`Error: 3 * QUARK_X0 - Z0 must be positive (got ${protonCoeff.toFixed(6)}).`);
    process.exit(1);
  }
  const bagB = Math.pow(bFourthMeV, 4) / Math.pow(HBAR_C_MEV_FM, 3);

  function solveSphere(label, coeffMode, includeChargeRadius, refLabel) {
    const rStarFm = Math.pow((coeffMode * HBAR_C_MEV_FM) / (4 * Math.PI * bagB), 0.25);
    const volTermMeV = (4 / 3) * Math.PI * bagB * Math.pow(rStarFm, 3);
    const confTermMeV = (coeffMode * HBAR_C_MEV_FM) / rStarFm;
    const massMeV = volTermMeV + confTermMeV;
    const derivResidual = Math.abs(3 * volTermMeV - confTermMeV) / massMeV;
    const chargeRadiusFm = includeChargeRadius ? MIT_BAG_CHARGE_RADIUS_FACTOR * rStarFm : null;
    return { hypothesis: "A: Sphere", model: label, rStarFm, massMeV, sigmaGeVPerFm: null, chargeRadiusFm, derivResidual, refLabel };
  }

  function solveTube(label, xPerp, kappa, refLabel) {
    const effectiveCoeff = xPerp * kappa;
    const rStarFm = Math.pow((effectiveCoeff * HBAR_C_MEV_FM) / (Math.PI * bagB), 0.25);
    const bagTermMeVPerFm = Math.PI * bagB * rStarFm * rStarFm;
    const confTermMeVPerFm = (effectiveCoeff * HBAR_C_MEV_FM) / (rStarFm * rStarFm);
    const sigmaMeVPerFm = bagTermMeVPerFm + confTermMeVPerFm;
    const derivResidual = Math.abs(bagTermMeVPerFm - confTermMeVPerFm) / sigmaMeVPerFm;
    return { hypothesis: "B: Tube", model: label, rStarFm, massMeV: null, sigmaGeVPerFm: sigmaMeVPerFm / 1000, chargeRadiusFm: null, derivResidual, refLabel };
  }

  const rows = [
    solveSphere("Proton (3q - Z0)", protonCoeff, true, "p/Delta avg ~1085 (p=938)"),
    solveSphere("Glueball (2g, TE)", 2 * GLUON_XTE, false, "Lattice 0++ ~1500-1700 (est)"),
    solveTube("Flux tube TE11", TE11_X, tubeKappa, "String sigma ~0.9-1.0 GeV/fm"),
    solveTube("Flux tube TM01", TM01_X, tubeKappa, "String sigma ~0.9-1.0 GeV/fm"),
  ];

  console.log("=== [PART 2] Hypothesis A (Sphere) vs Hypothesis B (Tube) | Variational Minima ===");
  console.log(
    `Input: B^(1/4) = ${bFourthMeV.toFixed(2)} MeV, B = ${bagB.toFixed(6)} MeV/fm^3, ` +
      `Z0 = ${protonZ0.toFixed(2)}, tubeKappa = ${tubeKappa.toFixed(3)}`
  );
  console.log("       (Note: --R0 is not used here. res_alg checks stationarity dE/dR=0 / dsigma/dR=0.)\n");
  console.log(
    "Hypothesis  Model                 R* [fm]  Mass [MeV]  Sigma [GeV/fm]  r_charge [fm]  res_alg   Comparison target"
  );
  for (const row of rows) {
    const massStr = row.massMeV !== null ? row.massMeV.toFixed(3).padStart(10) : "       N/A";
    const sigmaStr = row.sigmaGeVPerFm !== null ? row.sigmaGeVPerFm.toFixed(3).padStart(14) : "           N/A";
    const rChargeStr = row.chargeRadiusFm !== null ? row.chargeRadiusFm.toFixed(3).padStart(13) : "          N/A";
    console.log(
      `${row.hypothesis.padEnd(11)} ${row.model.padEnd(20)} ` +
        `${row.rStarFm.toFixed(4).padStart(7)}  ${massStr}  ${sigmaStr}  ` +
        `${rChargeStr}  ${row.derivResidual.toExponential(1).padStart(7)}  ${row.refLabel}`
    );
  }
}

// 実行ディスパッチ
if (mode === "all" || mode === "cutoff") {
  runCutoffVerification();
  if (mode === "all") console.log("\n");
}
if (mode === "all" || mode === "compare") {
  runSphereVsTubeComparison();
}