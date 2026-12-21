"use strict";

// 物理定数（2019年SI定義値ベース）
const C = 299792458; // 光速 [m/s]
const H = 6.62607015e-34; // プランク定数 [J·s]
const HBAR = H / (2 * Math.PI); // 換算プランク定数 [J·s]
const MEV_TO_J = 1.602176634e-13; // 1 MeV [J]
const FM = 1e-15; // 1 fm [m]
const HBAR_C_MEV_FM = (HBAR * C) / (MEV_TO_J * FM); // 約 197.327 MeV·fm

// 電磁気学の真空定数（U(1) 自由空間: mu_0, eps_0, Z0 = sqrt(mu_0 / eps_0)）
// 4*pi*1e-7 は有効数字9〜10桁で2019年SI定義値と一致（本スクリプトの出力桁では同一）
const MU_0 = 4 * Math.PI * 1e-7; // 真空の透磁率 [H/m]
const EPS_0 = 1 / (MU_0 * C * C); // 真空の誘電率 [F/m]
const Z0 = Math.sqrt(MU_0 / EPS_0); // 自由空間の波動インピーダンス [ohm]

// 5.2.2節の代表横方向モード（x = k_perp * R0）
const MODES = [
  { name: "TE11 (circular)", x: 1.841183781340659 }, // J1'(x) = 0 の最小正根
  { name: "TM01 (circular)", x: 2.404825557695773 }, // J0(x)  = 0 の最小正根
  { name: "1D slab (width R0)", x: Math.PI },
];

// コマンドライン引数: node verify-cutoff.js [R0_fm] [beta=v_ph/c] [mu_r]
const args = process.argv.slice(2);
const R0_fm = args[0] !== undefined ? Number(args[0]) : 1.0;
const beta = args[1] !== undefined ? Number(args[1]) : 1.0;
const mu_r = args[2] !== undefined ? Number(args[2]) : 1.0;

if (
  !Number.isFinite(R0_fm) ||
  R0_fm <= 0 ||
  !Number.isFinite(beta) ||
  beta <= 0 ||
  !Number.isFinite(mu_r) ||
  mu_r <= 0
) {
  console.error("Usage: node verify-cutoff.js [R0_fm > 0] [beta = v_ph/c > 0] [mu_r > 0]");
  process.exit(1);
}

const vPh = beta * C; // 実効位相速度 [m/s]
const eps_r = 1 / (beta * beta * mu_r); // 相対誘電率（1/sqrt(mu_r*eps_r) = beta を保証）

function relError(a, b) {
  return Math.abs(a - b) / Math.abs(b);
}

console.log("=== Yang-Mills NLTL v0.2.0-draft | Section 5.2.2 Verification ===");
console.log(
  `Input: R0 = ${R0_fm.toFixed(4)} fm, v_ph/c = ${beta.toFixed(4)}, ` +
    `mu_r = ${mu_r.toFixed(4)}, hbar*c = ${HBAR_C_MEV_FM.toFixed(6)} MeV·fm\n`
);

// [1] 代表モード別のカットオフ量と極限減衰長 ξ0 (ω -> 0)
console.log("[1] Cutoff quantities and zero-frequency decay length (omega -> 0)");
console.log(
  "Mode".padEnd(20) +
    "k_perp [fm^-1]".padStart(14) +
    "  " +
    "omega_c [rad/s]".padStart(15) +
    "  " +
    "f_c [Hz]".padStart(11) +
    "  " +
    "Ec [MeV]".padStart(9) +
    "  " +
    "xi_0 [fm]".padStart(9) +
    "  " +
    "relErr".padStart(9)
);

const results = MODES.map((m) => {
  const kPerp_fmInv = m.x / R0_fm; // [fm^-1]
  const kPerp_mInv = kPerp_fmInv / FM; // [m^-1]
  const omegaC = vPh * kPerp_mInv; // [rad/s]
  const fC = omegaC / (2 * Math.PI); // [Hz]
  const Ec_MeV = HBAR_C_MEV_FM * beta * kPerp_fmInv; // [MeV]
  const xi0_fm = 1 / kPerp_fmInv; // [fm]
  const comptonCheck_fm = (HBAR_C_MEV_FM * beta) / Ec_MeV; // beta=1 で換算コンプトン波長 λ̄_C に一致

  const line =
    m.name.padEnd(20) +
    kPerp_fmInv.toFixed(4).padStart(14) +
    "  " +
    omegaC.toExponential(4).padStart(15) +
    "  " +
    fC.toExponential(4).padStart(11) +
    "  " +
    Ec_MeV.toFixed(2).padStart(9) +
    "  " +
    xi0_fm.toFixed(4).padStart(9) +
    "  " +
    relError(xi0_fm, comptonCheck_fm).toExponential(2).padStart(9);

  console.log(line);
  return { ...m, kPerp_fmInv, kPerp_mInv, omegaC, fC, Ec_MeV, xi0_fm };
});

// [2] 分散関係チェック（基準: TE11 モード）
const te11 = results[0];
const ratios = [0.0, 0.5, 0.9, 0.99, 1.0, 1.2, 1.5, 2.0];

console.log(
  `\n[2] Dispersion relation sweep (base: ${te11.name}, Ec = ${te11.Ec_MeV.toFixed(2)} MeV)`
);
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
    "exp(-kappa*1fm)".padStart(15)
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

// [3] 電磁気学の真空定数 (mu_0, eps_0, Z0) -> 有効媒質定数 -> 伝送線路パラメータ (g = 1)
const mu_eff = mu_r * MU_0; // 有効透磁率 [H/m]
const eps_eff = eps_r * EPS_0; // 有効誘電率 [F/m]

// 無次元幾何係数 g = 1（単位正方形断面）で伝送線路の分布定数へ対応付け
const L_eff = mu_eff; // [H/m]
const C_eff = eps_eff; // [F/m]
const Z_eff = Math.sqrt(L_eff / C_eff); // [ohm]
const L_p = L_eff / (te11.kPerp_mInv * te11.kPerp_mInv); // 並列インダクタンス [H·m]

const vPh_check = 1 / Math.sqrt(L_eff * C_eff);
const Z_eff_formula = Z0 * Math.sqrt(mu_r / eps_r);
const omegaC_check = 1 / Math.sqrt(L_p * C_eff);
const kPerp_check = Math.sqrt(L_eff / L_p);

console.log("\n[3] EM vacuum constants (mu_0, eps_0, Z0) and color-dielectric ratios");
console.log(
  `  U(1) vacuum constants: mu_0 = ${MU_0.toExponential(4)} H/m, ` +
    `eps_0 = ${EPS_0.toExponential(4)} F/m, Z0 = sqrt(mu_0/eps_0) = ${Z0.toFixed(4)} ohm`
);
console.log(
  `  Active medium (input): mu_r = ${mu_r.toFixed(4)}, eps_r = ${eps_r.toFixed(4)} ` +
    `(mu_r*eps_r = ${(mu_r * eps_r).toFixed(4)})`
);
console.log(`    mu_eff  = mu_r * mu_0         = ${mu_eff.toExponential(4)} H/m`);
console.log(`    eps_eff = eps_r * eps_0       = ${eps_eff.toExponential(4)} F/m`);
console.log(`    L_eff   = mu_eff (g = 1)      = ${L_eff.toExponential(4)} H/m`);
console.log(`    C_eff   = eps_eff (g = 1)     = ${C_eff.toExponential(4)} F/m`);
console.log(
  `    Z_eff   = sqrt(L_eff/C_eff)   = ${Z_eff.toFixed(4)} ohm (Z_eff/Z0 = ${(Z_eff / Z0).toFixed(4)})`
);
console.log(`    L_p     = L_eff / k_perp^2    = ${L_p.toExponential(4)} H·m`);
console.log(
  `    relErr: v_ph=${relError(vPh_check, vPh).toExponential(2)}, ` +
    `Z_eff=${relError(Z_eff, Z_eff_formula).toExponential(2)}, ` +
    `omega_c=${relError(omegaC_check, te11.omegaC).toExponential(2)}, ` +
    `k_perp=${relError(kPerp_check, te11.kPerp_mInv).toExponential(2)}`
);

// ローレンツ不変な色誘電体極限 (mu_r * eps_r = 1, v_ph = c) のスイープ
const MU_R_SWEEP = [1, 10, 100, 1000, 1000000];
console.log("\n  Color-dielectric sweep (Lorentz-invariant vacuum: mu_r * eps_r = 1, v_ph = c)");
console.log(
  "  " +
    "mu_r".padStart(9) +
    "  " +
    "eps_r".padStart(9) +
    "  " +
    "Z_eff/Z0".padStart(9) +
    "  " +
    "Z_eff [ohm]".padStart(11) +
    "  " +
    "Gamma".padStart(8) +
    "  " +
    "Ec [MeV]".padStart(8)
);

for (const mr of MU_R_SWEEP) {
  const er = 1 / mr;
  const zRatio = Math.sqrt(mr / er);
  const zEff = Z0 * zRatio;
  const gamma = (zEff - Z0) / (zEff + Z0);
  const Lp_mr = (mr * MU_0) / (te11.kPerp_mInv * te11.kPerp_mInv);
  const Ceff_mr = er * EPS_0;
  const omegaC_mr = 1 / Math.sqrt(Lp_mr * Ceff_mr);
  const Ec_mr = (HBAR * omegaC_mr) / MEV_TO_J;

  console.log(
    "  " +
      mr.toExponential(0).padStart(9) +
      "  " +
      er.toExponential(0).padStart(9) +
      "  " +
      zRatio.toExponential(0).padStart(9) +
      "  " +
      zEff.toExponential(3).padStart(11) +
      "  " +
      gamma.toFixed(6).padStart(8) +
      "  " +
      Ec_mr.toFixed(2).padStart(8)
  );
}