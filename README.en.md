# A Physical Model of the Yang–Mills Mass Gap via Nonlinear Transmission Lines and Self-Resonance Analogy
### — An Intuitive Guide to "Mass Generation by Confinement" for High-School Seniors and Its Mathematical Formulation with Calculus and Tensors —

> **Status:** Personal Research Draft (`v0.2.0-draft`) / MIT License  
> **Authors:** Yoshiaki Koizumi (SWL: `JA142397` / GitHub: `YoshiakiKoizumija142397`) & Google Gemini (co-draft)  
> **Key Revisions (v0.2.0 / Peer-Review Update):** Added an effective correspondence table between Yang–Mills fields and nonlinear transmission lines, explicitly derived $\omega_c$ from $k_\perp$, distinguished Compton wavelength from cavity size, and refined energy conservation and parameter units. In the unified script `scripts/verify-yang-mills.js`, clarified that **`algErr` / `res_alg` check algebraic consistency rather than serving as independent proofs**, explicitly labeled **`amp(-k*1fm)` as the wave amplitude decay ratio**, implemented the **color-dielectric sweep with reflection coefficient $\Gamma$**, noted that `--R0` applies to PART 1 only, and added an intuitive comparison of the three physical models (Appendix A).  
> **Japanese Version:** [README.md](./README.md)

---

## Repository Structure

```text
yang-mills-transmission-line-model/
├── LICENSE                    # MIT License
├── README.md                  # Japanese draft (including Appendix A)
├── README.en.md               # English draft (this file, including Appendix A)
└── scripts/
    └── verify-yang-mills.js   # Unified verification script (cutoff / color-dielectric sweep / Sphere vs. Tube)

```

---

## Introduction: The One-Sentence Takeaway

> **"Mass arises when massless light (waves) are confined inside an extremely tiny space."**

In microscopic physics, **even a wave that originally has zero mass (an energy wave like light) becomes a trapped bundle of energy when squeezed into a tiny region—and that trapped energy manifests directly as 'mass.'**

*Note: **Chapters 1–4** are written so that a high-school senior can follow them intuitively, while **Chapter 5 onward** presents the mathematical formulation using calculus, tensors, and PDEs, and **Appendix A** documents the unified numerical verification script.*

---

## Chapter 1: What Is the Mystery? (Light vs. the "Strong Force")

* **Light (Electromagnetism / $U(1)$ Theory):**
Photons have **zero mass**. Because light waves do not collide with or obstruct one another, even the weakest light can travel across the universe indefinitely.
* **The "Strong Force" Inside Atomic Nuclei ($SU(N)$ Theory):**
Gluons carrying the strong force should also have **zero mass** in the classical equations, yet in reality they cannot escape freely outside the nucleus and behave as if **they cannot appear unless they exceed a certain minimum energy ("mass barrier").**
Why a strictly positive minimum energy gap emerges from an originally massless theory is the **Yang–Mills Mass Gap Problem ($\Delta > 0$)**.

---

## Chapter 2: Think of It as an Electrical Cable (Transmission Line)

1. **The Cable of Light = A Straight, Ideal Linear Cable** — Waves pass straight through with zero reflection.
2. **The Cable of the Strong Force = A Nonlinear Cable That Builds a "Wall"** — Strong-force waves strongly self-interact; inside $R_0 \approx 1\text{ fm}$, effective impedance surges and creates an **invisible reflecting wall**.
3. **Confinement and Standing Waves (Self-Resonance)** — Only standing waves fitting the cavity survive, trapping energy permanently.

---

## Chapter 3: Why Does Confinement Create Mass? (Formulas & Proton-Scale Numbers)

Using $c = \lambda\nu$, $\nu = c/\lambda$, $E = h\nu = hc/\lambda$, and $E = mc^2$ with proton mass-energy $E \approx 938\text{ MeV}$ ($hc \approx 1240\text{ MeV}\cdot\text{fm}$):

| Quantity | Formula / Estimate | High-School Analogy |
| --- | --- | --- |
| **Confinement size** | $\approx 0.85\text{–}1\text{ fm}$ ($10^{-15}\text{ m}$) | A single marble inside a stadium-sized atom ($\sim 10^{-10}\text{ m}$) |
| **Wavelength ($\lambda$)** | $\lambda \approx hc / E \approx 1240 / 938 \approx 1.32\text{ fm}$ | Ultra-microscopic wavelength ($\sim 1.3 \times 10^{-15}\text{ m}$) |
| **Frequency ($\nu$)** | $\nu = c / \lambda \approx 2.27 \times 10^{23}\text{ Hz}$ | 9 orders of magnitude higher than visible light |
| **Emergent mass ($E = mc^2$)** | $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$) | $\sim 3.75 \times 10^8$ times a visible photon |

---

## Chapter 4: How Should We Interpret Deviations of Several Percent to Tens of Percent?

Comparing $\lambda \approx 1.3\text{ fm}$ with the measured proton charge radius ($\approx 0.84\text{–}0.88\text{ fm}$) shows differences of several percent to tens of percent. This is natural because (1) geometry and boundary conditions introduce factors like $\pi$ and $2$, (2) the model simplifies three quarks and gluons into a single cable, and (3) matching the nuclear order of magnitude ($10^{-15}\text{ m}$) and mechanism comes first in an exploratory draft.

> **Column: Compton Wavelength vs. Cavity Size**
> $\lambda = hc/E \approx 1.32\text{ fm}$ is the proton's **Compton wavelength**. In a 1D box with fixed walls, the fundamental standing wave fits half a wavelength inside, so $L = \lambda/2 \approx 0.66\text{ fm}$.

---

## Chapter 5: Mathematical Formulation (Calculus, Tensors, NLTL, and the Mass Gap)

### 5.1 Yang–Mills Action and Field-Strength Tensor

$$D_\mu = \partial_\mu - i g A_\mu, \qquad F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

$$S_{\mathrm{YM}} = -\frac{1}{4} \int d^4x \, F_{\mu\nu}^a F^{a,\mu\nu}, \qquad (D_\mu F^{\mu\nu})^a = 0$$

### 5.2 Nonlinear Transmission Line (NLTL) PDEs and Correspondence

$$-\frac{\partial V}{\partial x} = \frac{\partial}{\partial t}\bigl[L(I,x)I\bigr] + RI, \qquad -\frac{\partial I}{\partial x} = \frac{\partial}{\partial t}\bigl[C(V,x)V\bigr] + GV$$

$$v_{\mathrm{ph}} = \frac{1}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}}, \qquad Z_0 = \sqrt{\frac{L_{\mathrm{eff}}}{C_{\mathrm{eff}}}}, \qquad \Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \mathcal{T} = \frac{2 Z_2}{Z_2 + Z_1}$$

| Yang–Mills Theory ($SU(N)$) | NLTL / Waveguide Model | Physical Role & Notes |
| --- | --- | --- |
| Color-electric field $E_i^a = F_{0i}^a$ | Line voltage $V(x,t)$ | Electric energy in shunt capacitance $C$ |
| Color-magnetic field $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ | Line current $I(x,t)$ | Magnetic-flux energy in series inductance $L$ |
| Abelian limit ($U(1)$, $f^{abc}=0$) | Linear lossless line | Gapless free propagation |
| Non-Abelian self-interaction | Nonlinear $L(I,x), C(V,x)$ | Field/scale-dependent vacuum response |
| Color-dielectric vacuum ($\varepsilon_{\mathrm{eff}} \to 0, \mu_{\mathrm{eff}} \to \infty$) | Impedance surge $Z_0 \to \infty$ | Total reflection ($\Gamma \to +1$) |
| Flux-tube radius $R_0 \sim 1\text{ fm}$ | Cross section & $k_\perp$ | Transverse confinement sets cutoff |
| Mass gap $\Delta > 0$ | Cutoff energy $\hbar\omega_c = \hbar v_{\mathrm{ph}} k_\perp$ | Minimum propagating energy |
| Correlation length $\xi = \hbar c/\Delta$ | Evanescent decay length $1/\kappa$ | Decay scale of $\psi(x) \propto e^{-\kappa\vert{}x\vert{}}$ |

#### Deriving Cutoff Angular Frequency $\omega_c$

With $k_\perp^2 \equiv L_{\mathrm{eff}}/L_p$ (shunt inductance $L_p$ in $\text{H}\cdot\text{m}$):


$$\omega_c = \frac{k_\perp}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}} = v_{\mathrm{ph}} k_\perp = \frac{1}{\sqrt{L_p C_{\mathrm{eff}}}} > 0, \qquad \omega^2 = (v_{\mathrm{ph}} k)^2 + \omega_c^2$$

### 5.3 Confined Modes & Open Challenges

$$\Delta = \inf_{E > E_0}(E - E_0) = \hbar\omega_{\min} = \frac{hc}{\lambda_{\max}} > 0, \qquad m_{\mathrm{eff}} = \frac{\Delta}{c^2} > 0$$


Rigorous proof requires (1) constructing 4D QFT satisfying the Osterwalder–Schrader axioms, (2) proving a strict spectral gap $\Delta > 0$ on the physical Hilbert space, and (3) showing dynamical scale generation survives the continuum limit ($a \to 0$).

---

## Appendix A: Unified Numerical Verification Script ([scripts/verify-yang-mills.js](https://www.google.com/search?q=./scripts/verify-yang-mills.js))

### A.1 Purpose and Peer-Review Scope Notes

This zero-dependency Node.js script consolidates cutoff/dispersion/color-dielectric calculations (**PART 1**) and Hypothesis A (Sphere) vs. Hypothesis B (Tube) variational comparisons (**PART 2**).

> **Important Scope Notes (Peer-Review Update):**
> * `algErr` (PART 1) and `res_alg` (PART 2) check **algebraic consistency and stationarity**—they are **not** independent proofs of the Yang–Mills mass gap.
> * `amp(-k*1fm)` reports the **wave amplitude decay ratio**, not energy transmittance.
> * `--R0` is used in **PART 1 only** and does not affect PART 2 variational radii.
> * The script does **not** directly evaluate $g f^{abc} A_\mu^b F^{c,\mu\nu}$; it takes bag constant $B$, eigenvalues, and the tube $1/R^2$ coefficient (`--tube-kappa`) as external inputs to check effective models.
> 
> 

### A.2 Usage

```powershell
# Run both parts (defaults: R0 = 0.84 fm, B^(1/4) = 145 MeV, Z0 = 1.84)
node scripts/verify-yang-mills.js

# PART 1 only / PART 2 only / Help
node scripts/verify-yang-mills.js --mode cutoff --R0 0.84
node scripts/verify-yang-mills.js --mode compare --B14 145 --Z0 1.84 --tube-kappa 1.0
node scripts/verify-yang-mills.js --help

```

### A.3 Measured Output (Defaults: `R0 = 0.84 fm`, `B^(1/4) = 145 MeV`, `Z0 = 1.84`)

```text
=== [PART 1] Cutoff & Cavity Verification (v0.2.0-draft) ===
Input: R0 = 0.8400 fm, v_ph/c = 1.0000, mu_r = 1.0000, hbar*c = 197.326980 MeV*fm

[1] Cutoff / resonance quantities and comparison with proton mass (938.27 MeV)
    (Note: algErr checks algebraic identity hbar*v/Ec == 1/k, not an independent proof.)
Mode                    k [fm^-1]  omega_c [rad/s]   Ec [MeV]    Ec/mp  xi_0 [fm]     algErr
TE11 (circular)            2.1919       6.5711e+23     432.52    0.461     0.4562    0.00e+0
TM01 (circular)            2.8629       8.5827e+23     564.92    0.602     0.3493    0.00e+0
TE10 (rectangular)         3.7400       1.1212e+24     738.00    0.787     0.2674    0.00e+0
TE101 (cube cavity)        5.2891       1.5856e+24    1043.69    1.112     0.1891    0.00e+0
Sphere (scalar, j0=0)      3.7400       1.1212e+24     738.00    0.787     0.2674    0.00e+0
Sphere (vector, TE/TM)     3.2663       9.7922e+23     644.53    0.687     0.3062    0.00e+0

[2] Dispersion relation sweep (base: TE11 (circular), Ec = 432.52 MeV)
    (Note: exp(-kappa*1fm) is wave amplitude decay ratio, not energy transmittance.)
ratio  regime        E [MeV]  k [fm^-1]  kappa [fm^-1]    xi [fm]    amp(-k*1fm)
 0.00  cutoff           0.00          -         2.1919     0.4562       1.117e-1
 0.50  cutoff         216.26          -         1.8982     0.5268       1.498e-1
 0.90  cutoff         389.27          -         0.9554     1.0467       3.847e-1
 0.99  cutoff         428.19          -         0.3092     3.2341       7.340e-1
 1.00  threshold      432.52     0.0000         0.0000   Infinity       1.000e+0
 1.20  propagating    519.02     1.4539              -          -              -
 1.50  propagating    648.78     2.4506              -          -              -
 2.00  propagating    865.04     3.7965              -          -              -

[3] EM vacuum constants & color-dielectric sweep (with reflection coeff Gamma)
  Active (input): Z_VACUUM_OHM = 376.7303 ohm, L_eff = 1.2566e-6 H/m, C_eff = 8.8542e-12 F/m, L_p = 2.6156e-37 H*m
  algErr (identity checks): v_ph=0.00e+0, Z_eff=0.00e+0, omega_c=2.04e-16

  Color-dielectric sweep (Lorentz-invariant vacuum: mu_r * eps_r = 1, v_ph = c)
      mu_r       eps_r    Z_eff/Z0   Z_eff [ohm]       Gamma   Ec [MeV]
      1e+0        1e+0        1e+0      3.767e+2    0.000000     432.52
      1e+1        1e-1        1e+1      3.767e+3    0.818182     432.52
      1e+2        1e-2        1e+2      3.767e+4    0.980198     432.52
      1e+3        1e-3        1e+3      3.767e+5    0.998002     432.52
      1e+6        1e-6        1e+6      3.767e+8    0.999998     432.52


=== [PART 2] Hypothesis A (Sphere) vs Hypothesis B (Tube) | Variational Minima ===
Input: B^(1/4) = 145.00 MeV, B = 57.532414 MeV/fm^3, Z0 = 1.84, tubeKappa = 1.000
       (Note: --R0 is not used here. res_alg checks stationarity dE/dR=0 / dsigma/dR=0.)

Hypothesis  Model                 R* [fm]  Mass [MeV]  Sigma [GeV/fm]  r_charge [fm]  res_alg   Comparison target
A: Sphere   Proton (3q - Z0)      1.0401    1084.745             N/A          0.757   0.0e+0  p/Delta avg ~1085 (p=938)
A: Sphere   Glueball (2g, TE)     1.1063    1305.074             N/A            N/A  2.6e-16  Lattice 0++ ~1500-1700 (est)
B: Tube     Flux tube TE11        1.1907         N/A           0.513            N/A  1.1e-16  String sigma ~0.9-1.0 GeV/fm
B: Tube     Flux tube TM01        1.2729         N/A           0.586            N/A  9.7e-17  String sigma ~0.9-1.0 GeV/fm

```

### A.4 Intuitive Summary of the Three Physical Models

| Physical Model | Mental Image | Characteristic Energy (`R0 = 0.84 fm`) | Comparison with Proton Mass (`938 MeV`) |
| --- | --- | --- | --- |
| **1. Circular Waveguide (Tube)** | Thin straw | `432.52 – 564.92 MeV` | **~0.46–0.60×** (lowest) |
| **3. Spherical Proton Cavity (Sphere)** | Round marble | `644.53 – 738.00 MeV` (3q var.: `1084.7 MeV`) | **~0.69–0.79×** (matches `p/Delta` avg in 3q var.) |
| **2. Rectangular / Cubic Cavity (Box)** | Square pipe / box | `738.00 – 1043.69 MeV` | **~0.79–1.11×** (highest; 3D confinement) |

* **Color-dielectric sweep:** Raising `mu_r` from `1` to `10^6` drives `Z_eff` upward and pushes the reflection coefficient **`Gamma` from `0.000000` to `0.999998`** while keeping `Ec = 432.52 MeV` fixed (with $\varepsilon_r$ defined so that $\mu_r \varepsilon_r = 1$).
* **Sphere (proton) vs. circular tube (inter-quark):** A sphere best represents a single proton's mass and shape, while rotational symmetry favors a circular flux tube between separated quarks. Because geometry is an external input, this simulation alone cannot definitively prove which shape nature selects.
* **Next Priority (`v0.3.0-draft`):** Derive the effective energy functionals directly from the non-Abelian Yang–Mills action rather than assuming $B$ and eigenvalues externally.

---

## License & Disclaimer

* **License:** MIT License (see [LICENSE](https://www.google.com/search?q=./LICENSE)).
* **Disclaimer:** This is an exploratory personal research draft (`v0.2.0-draft`) and does not claim to be a peer-reviewed publication or an official proof of the Clay Mathematics Institute Millennium Prize Problem.

```
