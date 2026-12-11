# Physical Model of the Yang–Mills Mass Gap via Nonlinear Transmission-Line and Self-Resonant Analogy
### — High-School-Friendly Intuition of "Mass from Confinement" & Mathematical Formulation with Calculus and Tensors —

> **Status:** Exploratory Personal Research Draft (`v0.1.2-draft`) / MIT License  
> **Authors:** Yoshiaki Koizumi (SWL: `JA142397` / GitHub: `YoshiakiKoizumija142397`) & Google Gemini (co-drafted)  
> **Japanese Version:** [README.md](./README.md)

---

## Introduction: The Single Most Important Conclusion

The simplest and most important conclusion we reached in this draft can be stated in one sentence:

> **"Mass emerges when massless light (waves) is confined in an ultra-small space."**

We usually think of "mass" as a fixed weight attached to an object from the very beginning.  
In the microscopic world, however, **even a wave with zero intrinsic mass (like light) becomes a trapped bundle of energy when squeezed into an ultra-small space—and that confined energy manifests directly as "mass."**

*Note: Chapters 1–4 are written so a high school senior can follow the physical intuition comfortably. Chapter 5 presents the mathematical formulation using calculus, tensors, partial differential equations, and action integrals—intended for university/advanced readers rather than high school seniors.*

---

## Chapter 1: What Is the Mystery? (Light vs. the "Strong Force")

In high school physics, we learn about fundamental forces of nature:

* **Light (Electromagnetism / U(1) Theory):**  
  Photons (particles of light) have **zero mass**. Light waves do not collide with or block one another, so light of any arbitrarily small energy can travel across the universe freely.
* **The "Strong Force" Inside Atomic Nuclei (SU(N) Theory):**  
  Inside an atomic nucleus, positively charged protons stay tightly bound together instead of flying apart. On paper (in the classical equations), the waves carrying this strong force (gluons) also have **zero mass**.

Yet in the real world, strong-force waves never fly out freely on their own—they cannot appear unless they cross **a minimum energy threshold (a "mass wall")**.  
Explaining why a theory built from massless waves produces a strictly positive minimum energy gap (**Δ > 0**) is the famous **Yang–Mills mass gap problem**.

---

## Chapter 2: Making Sense of It with an Electrical Cable (Transmission Line)

Why does light travel freely while strong-force waves get trapped?  
Comparing them to two kinds of signal cables (transmission lines) makes the difference crystal clear:

1. **The Cable for Light = An Ideal Straight Cable**  
   The wave does not alter the cable as it travels, so waves of even the tiniest energy pass right through without bouncing back. The minimum energy barrier (mass) is zero.
2. **The Cable for the Strong Force = A Cable That Builds a "Wall" When Energy Concentrates**  
   Strong-force waves strongly **interact with themselves (nonlinear self-interaction)**.  
   When wave energy concentrates into a tiny region (around radius R₀ ≈ 1 fm), the cable's effective impedance shoots up, creating an **invisible reflective wall** at the boundary.
3. **Confinement and Standing Waves (Self-Resonance)**  
   Inside this tiny walled-in region, only standing waves whose wavelengths fit the space can survive—just like vibrations on a guitar string or inside a flute. Trapped inside, the wave cannot escape as a free massless signal.

---

## Chapter 3: Why Does Confinement Create Mass? (Formulas and Proton-Scale Numbers)

Using four familiar high school physics formulas, we can calculate the actual numbers for a hydrogen nucleus (a single proton).

### 1. Four High School Physics Formulas
* **Wave speed relation:** c = λν (speed of light c = wavelength λ × frequency ν)
* **Frequency relation:** ν = c / λ
* **Quantum wave energy:** E = hν = hc / λ (where h is Planck's constant)
* **Mass–energy equivalence:** E = mc²

Squeezing a wave into a tiny space forces its **wavelength λ** to become extremely short.  
By `ν = c / λ`, a shorter wavelength means a vastly higher **frequency ν**, which drives up energy via `E = hν`. Through `E = mc²`, that concentrated energy appears as **mass m**.

### 2. Plugging in Numbers at the Hydrogen Nucleus (Proton) Scale
Using the scale of a single proton (c ≈ 3.00×10⁸ m/s, hc ≈ 1240 MeV·fm, and 1 fm = 10⁻¹⁵ m):

* **Confinement space size:** ~0.85–1 fm (10⁻¹⁵ m = roughly 1/100,000th the size of an atom)
* **Proton mass-energy reference:** E = mc² ≈ 938 MeV (mass ≈ 1.67×10⁻²⁷ kg)
* **Wavelength formula:**  
  λ ≈ hc / E ≈ 1240 MeV·fm / 938 MeV ≈ **1.32 fm** (~1.3 fm ≈ 1.3×10⁻¹⁵ m)
* **Frequency formula:**  
  ν = c / λ ≈ (3.00×10⁸ m/s) / (1.32×10⁻¹⁵ m) ≈ **2.27×10²³ Hz** (~2.3×10²³ Hz)

| Quantity | Formula / Representative Value | High-School-Friendly Intuition |
| :--- | :--- | :--- |
| **Confinement Size** | ~0.85–1 fm (10⁻¹⁵ m) | If an atom (~10⁻¹⁰ m) were the size of a giant stadium, the nucleus would be like a single marble inside it |
| **Wavelength (λ)** | λ ≈ hc / E ≈ 1240 / 938 ≈ 1.3 fm (~1.3×10⁻¹⁵ m) | An ultra-short wavelength on the femtometer (10⁻¹⁵ m) scale |
| **Frequency (ν)** | ν = c / λ ≈ 2.3×10²³ Hz | Nine orders of magnitude higher than visible light (~5×10¹⁴ Hz) |
| **Emergent Mass (E = mc²)** | E = mc² ≈ 938 MeV (~1.67×10⁻²⁷ kg) | Equivalent to packing ~370 million visible-light photons (~2.5 eV each) into one particle |

---

## Chapter 4: How to View the "Few-Percent to Tens-of-Percent Differences" from Experiments

Comparing our simple estimate (such as λ ≈ 1.3 fm) with experimental measurements of a proton (charge radius ~0.84–0.88 fm) shows differences of **a few percent to tens of percent**.

In physics modeling, this is completely natural for three reasons:

1. **Box Shape and Reflection Rules Add Factors Like "π" or "2"**  
   Just as a vibrating string has a factor of 2 or 4 depending on whether its ends are fixed or free, spherical vs. cylindrical geometry introduces factors like **π (3.14…)** or **2**, shifting numbers by tens of percent.
2. **A Single-Cable Idealization**  
   A real proton contains three quarks and a dense sea of interacting gluons. This draft intentionally uses a clean, simplified picture to highlight the core mechanism.
3. **Getting the Right Order of Magnitude (10⁻¹⁵ m) Comes First**  
   At the early draft stage (`v0.1.2-draft`), landing right on the nuclear scale (**10⁻¹⁵ m**, rather than the atomic 10⁻¹⁰ m scale) and clearly explaining why a positive mass gap (**Δ > 0**) arises matters far more than matching every decimal place.

---

## Chapter 5: Mathematical Formulation (Calculus, Tensors, Nonlinear Transmission Lines & Mass Gap)

*Note: This chapter uses calculus, tensors, partial differential equations, and action integrals. It is not required for high school seniors.*

### 5.1 Yang–Mills Action and Field Strength Tensor
For a non-Abelian gauge field $A_\mu = A_\mu^a T^a$ with Lie algebra generators $T^a$ of $SU(N)$ satisfying $[T^a, T^b] = i f^{abc} T^c$ and $\mathrm{Tr}(T^a T^b) = \frac{1}{2}\delta^{ab}$, the covariant derivative and field strength tensor are:

$$D_\mu = \partial_\mu - i g A_\mu, \qquad F_{\mu\nu} = F_{\mu\nu}^a T^a = \partial_\mu A_\nu - \partial_\nu A_\mu - i g [A_\mu, A_\nu]$$

In component form:

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

The Yang–Mills action $S_{\mathrm{YM}}$ and classical field equations are given by:

$$S_{\mathrm{YM}} = -\frac{1}{4} \int d^4x \, F_{\mu\nu}^a F^{a,\mu\nu} = -\frac{1}{2} \int d^4x \, \mathrm{Tr}(F_{\mu\nu} F^{\mu\nu})$$

$$(D_\mu F^{\mu\nu})^a = \partial_\mu F^{a,\mu\nu} + g f^{abc} A_\mu^b F^{c,\mu\nu} = 0$$

Whereas Abelian $U(1)$ electromagnetism has $f^{abc} = 0$ and $[A_\mu, A_\nu] = 0$, yielding linear wave equations $\partial_\mu F^{\mu\nu} = 0$, non-Abelian $SU(N)$ ($N \ge 2$) theories contain nonlinear self-interaction terms $g f^{abc} A_\mu^b F^{c,\mu\nu}$.

### 5.2 Nonlinear Transmission-Line PDEs and Characteristic Impedance
In a 1D nonlinear transmission line (NLTL) parameterized by position $x$ and time $t$ with effective inductance $L(I, x)$ and capacitance $C(V, x)$ per unit length, the telegrapher's equations take the nonlinear partial differential form:

$$-\frac{\partial V(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[L\bigl(I(x,t), x\bigr)\, I(x,t)\Bigr] + R(I, x)\, I(x,t)$$

$$-\frac{\partial I(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[C\bigl(V(x,t), x\bigr)\, V(x,t)\Bigr] + G(V, x)\, V(x,t)$$

In the lossless limit ($R = 0, G = 0$) with effective local parameters $L_{\mathrm{eff}}(x, \mathcal{E})$ and $C_{\mathrm{eff}}(x, \mathcal{E})$ depending on local field/energy density $\mathcal{E}$ and confinement scale $R_0 \sim 1\text{ fm}$, the local phase velocity and characteristic impedance are:

$$v_{\mathrm{ph}}(x, \mathcal{E}) = \frac{1}{\sqrt{L_{\mathrm{eff}}(x, \mathcal{E})\, C_{\mathrm{eff}}(x, \mathcal{E})}}, \qquad Z_0(x, \mathcal{E}) = \sqrt{\frac{L_{\mathrm{eff}}(x, \mathcal{E})}{C_{\mathrm{eff}}(x, \mathcal{E})}}$$

Across an impedance transition or cutoff boundary near $|x| \sim R_0$, the reflection coefficient $\Gamma$ and transmission coefficient $\mathcal{T}$ satisfy:

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \mathcal{T} = \frac{2 Z_2}{Z_2 + Z_1}, \qquad |\Gamma|^2 + \frac{\mathrm{Re}(Z_1)}{\mathrm{Re}(Z_2)}|\mathcal{T}|^2 = 1$$

In a cutoff regime where the effective wavenumber becomes imaginary, $k = i\kappa$ ($\kappa > 0$), propagating waves transition into spatially decaying evanescent modes $\psi(x) \propto e^{-\kappa |x|}$, confining wave energy within the localized region.

### 5.3 Confinement Modes and Mass Gap ($\Delta > 0$) Scaling
For a confined spatial scale $L_{\mathrm{conf}} \sim R_0 \sim 1\text{ fm}$ with discrete modal wavenumbers $k_n$ (for example $k_n \sim \pi n / L_{\mathrm{conf}}$, $n = 1, 2, \dots$), the lowest excitation energy above the ground/vacuum state $E_0$ defines the mass gap $\Delta$:

$$\Delta = \inf_{E > E_0} (E - E_0) = \hbar \omega_{\min} = h \nu_{\min} = \frac{hc}{\lambda_{\max}} > 0$$

where $\hbar = h/(2\pi)$ is the reduced Planck constant. Applying $E = mc^2$ gives the effective mass scale:

$$m_{\mathrm{eff}} = \frac{\Delta}{c^2} = \frac{\hbar \omega_{\min}}{c^2} = \frac{h \nu_{\min}}{c^2} = \frac{h}{c \lambda_{\max}} > 0$$

Using the proton mass-energy scale $m_p c^2 \approx 938.272\text{ MeV}$ ($\approx 1.6726 \times 10^{-27}\text{ kg}$) and $hc \approx 1239.84\text{ MeV}\cdot\text{fm}$, the reference scales are:

$$\lambda_{\mathrm{ref}} = \frac{hc}{m_p c^2} \approx \frac{1239.84\text{ MeV}\cdot\text{fm}}{938.272\text{ MeV}} \approx 1.3214\text{ fm} \approx 1.3214 \times 10^{-15}\text{ m}$$

$$\nu_{\mathrm{ref}} = \frac{c}{\lambda_{\mathrm{ref}}} = \frac{m_p c^2}{h} \approx \frac{2.99792 \times 10^{8}\text{ m/s}}{1.3214 \times 10^{-15}\text{ m}} \approx 2.2687 \times 10^{23}\text{ Hz}$$

### 5.4 Mathematical Requirements for a Complete Proof
To turn physical and analogical insights into a rigorous mathematical proof of the Millennium Prize Yang–Mills mass gap problem in four-dimensional spacetime, the following requirements must be met:

1. **Constructive / Axiomatic Field Theory:** Construct Schwinger functions $S_n(x_1, \dots, x_n)$ in 4D and verify the Osterwalder–Schrader axioms (including reflection positivity, Euclidean invariance, and cluster properties).
2. **Spectral Gap of the Hamiltonian:** Prove rigorously that the self-adjoint Hamiltonian $\hat{H}$ on the physical Hilbert space has a strictly positive gap $\Delta = \inf \mathrm{Spec}(\hat{H}|_{\mathcal{H}_{\perp}}) - E_0 > 0$ above the vacuum energy $E_0$.
3. **Continuum Limit and Non-Perturbative Confinement:** Establish that $\Delta > 0$ persists in the continuum limit ($a \to 0$, infinite-volume limit) alongside non-perturbative confinement and renormalization group flow.

---

## License and Disclaimer

* **License:** MIT License (see [LICENSE](./LICENSE) for details; feel free to reuse with attribution).
* **Disclaimer:** This work is an exploratory personal research draft (`v0.1.2-draft`) and does not claim to be a peer-reviewed paper or a formal mathematical solution to the Millennium Prize problem.
