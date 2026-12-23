
# A Physical Model of the Yang–Mills Mass Gap via Nonlinear Transmission Lines and Self-Resonance Analogy
### — An Intuitive Guide to "Mass Generation by Confinement" for High-School Seniors and Its Mathematical Formulation with Calculus and Tensors —

> **Status:** Personal Research Draft (`v0.2.0-draft`) / MIT License  
> **Authors:** Yoshiaki Koizumi (SWL: `JA142397` / GitHub: `YoshiakiKoizumija142397`) & Google Gemini (co-draft)  
> **Key Revisions (v0.2.0):** Added an effective correspondence table between Yang–Mills fields and nonlinear transmission lines, explicitly derived the cutoff angular frequency $\omega_c$ from the transverse wavenumber $k_\perp$, clarified the distinction between Compton wavelength and confinement cavity size (boundary-condition coefficients), refined the reflection/transmission energy-conservation relation and equivalent-circuit parameter units, and consolidated the previous `verify-cutoff.js` and `compare-sphere-vs-tube.js` into a single unified verification script `scripts/verify-yang-mills.js` (cutoff verification & Sphere vs. Tube variational comparison) with documentation, usage, measured output, and an intuitive comparison of the three physical models (Appendix A).  
> **Japanese Version:** [README.md](./README.md)

---

## Repository Structure

```text
yang-mills-transmission-line-model/
├── LICENSE                    # MIT License
├── README.md                  # Japanese draft (including Appendix A)
├── README.en.md               # English draft (this file, including Appendix A)
└── scripts/
    └── verify-yang-mills.js   # Unified verification script (cutoff / Sphere vs. Tube comparison)

```

---

## Introduction: The One-Sentence Takeaway

The simplest and most important conclusion reached in this draft fits into a single sentence:

> **"Mass arises when massless light (waves) are confined inside an extremely tiny space."**

We normally think of "mass" as something built into an object from the start.

In microscopic physics, however, **even a wave that originally has zero mass (an energy wave like light) becomes a trapped bundle of energy when squeezed into a tiny region—and that trapped energy manifests directly as 'mass.'**

*Note: **Chapters 1–4** are written so that a high-school senior can follow them intuitively, while **Chapter 5 onward** presents the mathematical formulation using calculus, tensors, and partial differential equations, and **Appendix A** documents the purpose, usage, measured output, and an intuitive comparison of the three physical models from the unified numerical verification script. High-school students should feel free to enjoy Chapters 1–4 (and "What Is This Script Verifying?" and "A.5 Intuitive Explanation of the Three Physical Models" in Appendix A) first.*

---

## Chapter 1: What Is the Mystery? (Light vs. the "Strong Force")

As taught in high-school physics, several fundamental forces govern our world:

* **Light (Electromagnetism / $U(1)$ Theory):**
Particles of light (photons) have **zero mass**. Because light waves do not collide with or obstruct one another, even the weakest, lowest-energy light can travel across the universe indefinitely.
* **The "Strong Force" Inside Atomic Nuclei ($SU(N)$ Theory):**
At the center of an atom, positively charged protons repel each other electrically yet remain tightly bound together. The waves carrying this "strong force" (gluons) should also have **zero mass** according to the original classical blueprint (equations).

In reality, however, strong-force waves cannot escape freely outside the nucleus; they behave as if **they cannot appear unless they exceed a certain minimum energy ("mass barrier").**

The mystery of why a strictly positive minimum energy gap (mass barrier) emerges from an originally massless theory is the **Yang–Mills Mass Gap Problem ($\Delta > 0$)**.

---

## Chapter 2: Think of It as an Electrical Cable (Transmission Line)

Why can light travel freely to infinity while strong-force waves become trapped?

An analogy with electrical cables (transmission lines) makes the difference immediately clear:

1. **The Cable of Light = A Straight, Ideal Linear Cable**
The signal (wave) does not alter the cable's properties. Nothing reflects it, so even the tiniest-energy wave passes straight through. Thus, the "minimum barrier (mass)" is zero.
2. **The Cable of the Strong Force = A Special Cable That Builds a "Wall" Where Energy Gathers**
Strong-force waves **strongly entangle with one another (self-interact).**
When waves gather inside a narrow region (radius $R_0 \approx 1\text{ fm}$), the cable's electrical opposition (impedance) shoots up sharply, forming an **"invisible wall" resembling total reflection** at the boundary.
3. **Confinement and Standing Waves (Self-Resonance)**
Inside a tiny region surrounded by reflecting walls, only "standing waves (resonant modes)" that fit the cavity size survive—just like a guitar string or air column in a pipe. The wave cannot escape and becomes permanently confined.

---

## Chapter 3: Why Does Confinement Create Mass? (Formulas & Proton-Scale Numbers)

Using four familiar high-school physics equations, let us estimate the actual numbers:

### 1. The Four High-School Formulas

* **Fundamental wave equation:** $c = \lambda\nu$ (speed of light $c$ = wavelength $\lambda \times$ frequency $\nu$)
* **Frequency:** $\nu = c / \lambda$
* **Wave (photon) energy:** $E = h\nu = hc / \lambda$ ($h$: Planck's constant)
* **Mass–energy equivalence:** $E = mc^2$ (Einstein's famous equation)

When a wave is confined to a tiny space, its **wavelength $\lambda$** becomes extremely short.

By $\nu = c / \lambda$, its **frequency $\nu$** skyrockets; by $E = h\nu$, its energy $E$ jumps; and by $E = mc^2$, that concentrated bundle of energy is observed as **mass $m$**.

### 2. Plugging in the Proton Scale (Hydrogen Nucleus)

Using the approximate size and mass of a single proton ($c \approx 3.00 \times 10^8\text{ m/s}$, $hc \approx 1240\text{ MeV}\cdot\text{fm}$, $1\text{ fm} = 10^{-15}\text{ m}$):

* **Confinement size:** $\approx 0.85\text{–}1\text{ fm}$ ($10^{-15}\text{ m}$, about $1/100{,}000$ of an atom)
* **Mass-energy benchmark:** $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$)
* **Wavelength:**
$\lambda \approx hc / E \approx 1240\text{ MeV}\cdot\text{fm} / 938\text{ MeV} \approx$ **1.32 fm** ($\approx 1.3 \times 10^{-15}\text{ m}$)
* **Frequency:**
$\nu = c / \lambda \approx (3.00 \times 10^8\text{ m/s}) / (1.32 \times 10^{-15}\text{ m}) \approx$ **2.27 × 10²³ Hz**

| Quantity | Formula / Estimate | High-School Analogy |
| --- | --- | --- |
| **Confinement size** | $\approx 0.85\text{–}1\text{ fm}$ ($10^{-15}\text{ m}$) | If an atom ($\sim 10^{-10}\text{ m}$) were a stadium, the nucleus would be a single marble inside it |
| **Wavelength ($\lambda$)** | $\lambda \approx hc / E \approx 1240 / 938 \approx 1.3\text{ fm}$ | Ultra-microscopic wavelength on the quadrillionth-of-a-meter scale |
| **Frequency ($\nu$)** | $\nu = c / \lambda \approx 2.3 \times 10^{23}\text{ Hz}$ | 9 orders of magnitude higher than visible light ($\sim 5 \times 10^{14}\text{ Hz}$) |
| **Emergent mass ($E = mc^2$)** | $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$) | About $3.75 \times 10^8$ times the energy of a single visible photon ($\sim 2.5\text{ eV}$) |

---

## Chapter 4: How Should We Interpret Deviations of Several Percent to Tens of Percent?

Comparing our simple estimate ($\lambda \approx 1.3\text{ fm}$) with the measured proton charge radius ($\approx 0.84\text{–}0.88\text{ fm}$) shows differences of several percent to tens of percent.

This is completely natural in physics modeling for three reasons:

1. **Geometry and Boundary Conditions Introduce Factors like $\pi$ or $2$**
Just as a guitar string fixed at both ends vs. free at one end changes its wavelength formula by a factor of $2$ or $4$, whether the confining region is a sphere or a cylinder changes the prefactor ($\pi$, $2$, etc.) and shifts the result by tens of percent.
2. **It Is Simplified to a "Single Cable"**
Inside a real proton, three quarks and countless gluons interact in a complex web. Our model strips that down to expose the core mechanism.
3. **Matching the Order of Magnitude ($10^{-15}\text{ m}$) and Mechanism Comes First**
For an exploratory draft (`v0.2.0-draft`), landing squarely at the nuclear scale ($10^{-15}\text{ m}$, not atomic $10^{-10}\text{ m}$) and logically explaining why a positive gap $\Delta > 0$ appears matters far more than matching the last decimal place.

> ### Column: What Is the "$\approx 1.3\text{ fm}$" Length in Chapter 3? (Compton Wavelength)
> 
> 
> The length $\lambda = hc / E \approx 1.32\text{ fm}$ computed in Chapter 3 is the **Compton wavelength**—the reference wavelength of a single wave carrying the proton's mass-energy ($938\text{ MeV}$).
> By contrast, the **size of the confining box** differs by boundary-condition factors. In a 1D box with fixed walls, the fundamental standing wave fits half a wavelength inside, so the box length is $L = \lambda / 2 \approx 0.66\text{ fm}$.
> A real proton holds three quarks and gluons in 3D space, so its charge radius ($\approx 0.84\text{ fm}$) and Compton wavelength ($\approx 1.32\text{ fm}$) are best understood as **companions on the same nuclear scale ($10^{-15}\text{ m}$)** separated by geometric factors like $2$ and $\pi$.

---

## Chapter 5: Mathematical Formulation (Calculus, Tensors, Nonlinear Transmission Lines, and the Mass Gap)

*Note: From here onward, we use calculus, tensors, partial differential equations, and action integrals. High-school students may skip this section if desired.*

### 5.1 Yang–Mills Action and Field-Strength Tensor

With Minkowski metric $\eta_{\mu\nu} = \mathrm{diag}(+1, -1, -1, -1)$ (or Euclidean metric $\delta_{\mu\nu}$) and non-Abelian Lie group $SU(N)$ generators $T^a$ ($[T^a, T^b] = i f^{abc} T^c$, $\mathrm{Tr}(T^a T^b) = \frac{1}{2}\delta^{ab}$), the gauge field $A_\mu = A_\mu^a T^a$ and covariant derivative are defined as:

$$D_\mu = \partial_\mu - i g A_\mu, \qquad F_{\mu\nu} = F_{\mu\nu}^a T^a = \partial_\mu A_\nu - \partial_\nu A_\mu - i g [A_\mu, A_\nu]$$

In component form:

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

The Yang–Mills action $S_{\mathrm{YM}}$ and equations of motion are:

$$S_{\mathrm{YM}} = -\frac{1}{4} \int d^4x \, F_{\mu\nu}^a F^{a,\mu\nu} = -\frac{1}{2} \int d^4x \, \mathrm{Tr}(F_{\mu\nu} F^{\mu\nu})$$

$$(D_\mu F^{\mu\nu})^a = \partial_\mu F^{a,\mu\nu} + g f^{abc} A_\mu^b F^{c,\mu\nu} = 0$$

For Abelian $U(1)$ electromagnetism, the structure constants vanish ($f^{abc} = 0$, $[A_\mu, A_\nu] = 0$), yielding the linear wave equation $\partial_\mu F^{\mu\nu} = 0$. For $SU(N)$ ($N \ge 2$), the nonlinear self-interaction term $g f^{abc} A_\mu^b F^{c,\mu\nu}$ appears.

### 5.2 Nonlinear Transmission Line (NLTL) PDEs and Yang–Mills Correspondence

For a 1D nonlinear transmission line with per-unit-length series inductance $L(I, x)$ and shunt capacitance $C(V, x)$ depending on current $I(x,t)$, voltage $V(x,t)$, or a local confinement region ($R_0 \sim 1\text{ fm}$), the telegrapher's equations take the form:

$$-\frac{\partial V(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[L\bigl(I(x,t), x\bigr)\, I(x,t)\Bigr] + R(I, x)\, I(x,t)$$

$$-\frac{\partial I(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[C\bigl(V(x,t), x\bigr)\, V(x,t)\Bigr] + G(V, x)\, V(x,t)$$

In the lossless limit ($R = 0, G = 0$), the effective phase velocity $v_{\mathrm{ph}}$ and characteristic impedance $Z_0$ are given locally by:

$$v_{\mathrm{ph}}(x, \mathcal{E}) = \frac{1}{\sqrt{L_{\mathrm{eff}}(x, \mathcal{E})\, C_{\mathrm{eff}}(x, \mathcal{E})}}, \qquad Z_0(x, \mathcal{E}) = \sqrt{\frac{L_{\mathrm{eff}}(x, \mathcal{E})}{C_{\mathrm{eff}}(x, \mathcal{E})}}$$

where $\mathcal{E}$ denotes the local energy density or field-strength scale. At a boundary or confinement region $\vert{}x\vert{} \sim R_0$ where effective impedance changes abruptly, the reflection coefficient $\Gamma$ and transmission coefficient $\mathcal{T}$ are:

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \mathcal{T} = \frac{2 Z_2}{Z_2 + Z_1}$$

For a positive real incident impedance $Z_1 > 0$, energy conservation reads in general (reducing to $\vert{}\Gamma\vert{}^2 + \frac{Z_1}{Z_2}\vert{}\mathcal{T}\vert{}^2 = 1$ for real $Z_2 > 0$, and total reflection $\vert{}\Gamma\vert{} = 1$ for purely reactive cutoff impedance $Z_2 = i X_2$ where $\mathrm{Re}(Z_2) = 0$):

$$\vert{}\Gamma\vert{}^2 + \frac{Z_1\,\mathrm{Re}(Z_2)}{\vert{}Z_2\vert{}^2}\vert{}\mathcal{T}\vert{}^2 = 1$$

#### 5.2.1 Effective Correspondence Table: Yang–Mills Field vs. NLTL Model

Below is an **effective physical analogy (not a strict mathematical isomorphism)** relating the color-electric field $E_i^a = F_{0i}^a$ and color-magnetic field $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ (with $\eta_{\mu\nu} = \mathrm{diag}(+1,-1,-1,-1)$, natural units $c=1$) to the NLTL/waveguide model:

| Yang–Mills Theory ($SU(N)$ Gauge Field) | NLTL / Waveguide Model | Physical Role & Notes |
| --- | --- | --- |
| Color-electric field $E_i^a = F_{0i}^a$ | Line voltage $V(x,t)$ | Corresponds to electric energy stored in shunt capacitance $C$ |
| Color-magnetic field $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ | Line current $I(x,t)$ | Corresponds to magnetic-flux energy in series inductance $L$ |
| Abelian limit ($U(1)$, $f^{abc} = 0$) | Linear lossless line ($L, C = \mathrm{const}$) | Non-interacting waves; gapless free propagation at all frequencies |
| Non-Abelian self-interaction $g f^{abc} A_\mu^b F^{c,\mu\nu}$ | Nonlinear parameters $L(I,x),\; C(V,x)$ | Effective constitutive parameters ($\mu_{\mathrm{eff}}, \varepsilon_{\mathrm{eff}}$) depend on field/scale |
| Infrared coupling growth / color-dielectric vacuum | Surge in characteristic impedance $Z_0(x, \mathcal{E})$ | Boundary mismatch drives total reflection ($\Gamma \to +1$) and flux-tube formation |
| Flux-tube radius $R_0 \sim 1\text{ fm}$ | Waveguide cross section & transverse wavenumber $k_\perp$ | Transverse confinement sets the cutoff condition |
| Mass gap $\Delta = \inf_{E > E_0}(E - E_0) > 0$ | Cutoff energy $\hbar \omega_c = \hbar v_{\mathrm{ph}} k_\perp > 0$ | No propagating modes exist below this energy |
| Correlation (screening) length $\xi = \hbar c / \Delta$ | Evanescent decay length $1/\kappa$ | Distance over which $\psi(x) \propto e^{-\kappa \lvert x \rvert}$ decays below cutoff |

> **Connection to Lorentz Invariance (Color-Dielectric / Dual-Superconductor Model):**
> In a vacuum medium maintaining constant light speed ($\varepsilon_{\mathrm{eff}} \mu_{\mathrm{eff}} = 1/c^2$), driving color permittivity $\varepsilon_{\mathrm{eff}} \to 0$ at long distances forces $\mu_{\mathrm{eff}} \to \infty$. In transmission-line terms, $v_{\mathrm{ph}} = 1/\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}} = c$ stays fixed while $Z_0 = \sqrt{L_{\mathrm{eff}}/C_{\mathrm{eff}}} \to \infty$, pushing $\Gamma = (Z_2 - Z_1)/(Z_2 + Z_1) \to +1$ and shutting off leakage of the color-electric field.

#### 5.2.2 Deriving the Cutoff Angular Frequency $\omega_c$ from Transverse Wavenumber $k_\perp$

In a locally uniform region ($L_{\mathrm{eff}}, C_{\mathrm{eff}} \approx \mathrm{const}$), consider a flux tube (effective waveguide) of radius $R_0$ along $x$. Separating variables with $\psi(x, \mathbf{r}_\perp, t) = \phi(x)\chi_\perp(\mathbf{r}_\perp)e^{-i\omega t}$ in the 3D wave equation gives:

$$\left(\frac{1}{v_{\mathrm{ph}}^2}\frac{\partial^2}{\partial t^2} - \frac{\partial^2}{\partial x^2} - \nabla_\perp^2\right)\psi = 0, \qquad v_{\mathrm{ph}} = \frac{1}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}}$$

When the transverse mode satisfies $-\nabla_\perp^2 \chi_\perp = k_\perp^2 \chi_\perp$ ($k_\perp > 0$), the axial profile $\phi(x)$ obeys:

$$\frac{d^2 \phi}{dx^2} + \left(\omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} - k_\perp^2\right)\phi = 0$$

This matches a **waveguide equivalent circuit** obtained by adding a **shunt inductance $L_p$** (units $\text{H}\cdot\text{m}$, admittance density $Y = i\omega C_{\mathrm{eff}} + \frac{1}{i\omega L_p}$) to a lossless LC line:

$$\gamma^2 = ZY = (i\omega L_{\mathrm{eff}})\left(i\omega C_{\mathrm{eff}} + \frac{1}{i\omega L_p}\right) = -\omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} + \frac{L_{\mathrm{eff}}}{L_p}$$

$$k^2 = \omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} - k_\perp^2, \qquad k_\perp^2 \equiv \frac{L_{\mathrm{eff}}}{L_p}$$

Setting $k = 0$ yields the **cutoff angular frequency $\omega_c$**:

$$\omega_c = \frac{k_\perp}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}} = v_{\mathrm{ph}} k_\perp = \frac{1}{\sqrt{L_p C_{\mathrm{eff}}}} > 0$$

Under $v_{\mathrm{ph}} = c$, $E = \hbar\omega$, $p = \hbar k$, and $m_{\mathrm{eff}} c^2 = \hbar\omega_c$, the dispersion relation reduces identically to the relativistic energy–momentum relation:

$$\omega^2 = (v_{\mathrm{ph}} k)^2 + \omega_c^2 \quad \Longleftrightarrow \quad E^2 = (pc)^2 + \left(m_{\mathrm{eff}} c^2\right)^2$$

1. **Propagating regime ($\omega > \omega_c$):** $k = \frac{1}{v_{\mathrm{ph}}}\sqrt{\omega^2 - \omega_c^2}$ is real, and waves propagate freely along the tube.
2. **Cutoff / evanescent regime ($\omega < \omega_c$):** $k = i\kappa$ ($\kappa = \frac{1}{v_{\mathrm{ph}}}\sqrt{\omega_c^2 - \omega^2} > 0$), so waves decay exponentially ($\phi(x) \propto e^{-\kappa \vert{}x\vert{}}$). As $\omega \to 0$, the decay length $\xi = 1/\kappa \to 1/k_\perp = v_{\mathrm{ph}}/\omega_c$ (matching the reduced Compton wavelength $\bar{\lambda}_C$ when $v_{\mathrm{ph}} = c$).

**Sample Estimates (for flux-tube radius $R_0 = 1.0\text{ fm}$, $v_{\mathrm{ph}} = c$, $\hbar c \approx 197.3\text{ MeV}\cdot\text{fm}$):**

* Circular waveguide lowest $\mathrm{TE}_{11}$ mode ($k_\perp R_0 \approx 1.841$): $\hbar\omega_c \approx 363\text{ MeV}$
* Circular waveguide lowest $\mathrm{TM}_{01}$ mode ($k_\perp R_0 \approx 2.405$): $\hbar\omega_c \approx 475\text{ MeV}$
* 1D slab of width $R_0 = 1.0\text{ fm}$ ($k_\perp = \pi / R_0$): $\hbar\omega_c \approx 620\text{ MeV}$

> **Self-Consistency Caveat:**
> Unlike a metal waveguide where physical walls externally impose $k_\perp$ (or $L_p$), pure Yang–Mills theory has no external walls. Rigorously deriving a finite $R_0$ (dynamic $k_\perp > 0$) purely from the non-Abelian self-interaction remains an open challenge (see Section 5.4).

### 5.3 Confined-Mode Eigenvalues and the Mass-Gap Condition ($\Delta > 0$)

For confined standing-wave modes of characteristic size $L_{\mathrm{conf}} \sim R_0 \sim 1\text{ fm}$ ($k_n \sim \pi n / L_{\mathrm{conf}}$, $n = 1, 2, \dots$), the lowest excitation ($n=1$) relates the mass gap $\Delta$ and effective mass $m_{\mathrm{eff}}$ via:

$$\Delta = \inf_{E > E_0} (E - E_0) = \hbar \omega_{\min} = h \nu_{\min} = \frac{hc}{\lambda_{\max}} > 0$$

$$m_{\mathrm{eff}} = \frac{\Delta}{c^2} = \frac{\hbar \omega_{\min}}{c^2} = \frac{h \nu_{\min}}{c^2} = \frac{h}{c \lambda_{\max}} > 0$$

Using the proton mass-energy $m_p c^2 \approx 938.272\text{ MeV}$ and $hc \approx 1239.84\text{ MeV}\cdot\text{fm}$:

$$\lambda_{\mathrm{ref}} = \frac{hc}{m_p c^2} \approx \frac{1239.84\text{ MeV}\cdot\text{fm}}{938.272\text{ MeV}} \approx 1.3214\text{ fm} \approx 1.3214 \times 10^{-15}\text{ m}$$

$$\nu_{\mathrm{ref}} = \frac{c}{\lambda_{\mathrm{ref}}} = \frac{m_p c^2}{h} \approx \frac{2.99792 \times 10^{8}\text{ m/s}}{1.3214 \times 10^{-15}\text{ m}} \approx 2.2687 \times 10^{23}\text{ Hz}$$

> **Note on Compton Wavelength vs. Cavity Size:**
> $\lambda_{\mathrm{ref}}$ is the proton's **(unreduced) Compton wavelength** $\lambda_C = h / (m_p c) \approx 1.3214\text{ fm}$, and the **reduced Compton wavelength** is $\bar{\lambda}_C = \lambda_C / (2\pi) \approx 0.2103\text{ fm}$. Fixing $m_p$, geometric boundary conditions give:
> * **1D infinite well (Dirichlet, $k_1 = \pi / L$):** $L = \lambda_C / 2 \approx 0.6607\text{ fm}$
> * **3D spherical scalar cavity (Dirichlet, $j_0(kR) = 0 \Rightarrow kR = \pi$):** $R = \lambda_C / 2 \approx 0.6607\text{ fm}$
> * **3D spherical vector cavity lowest mode ($\frac{d}{dx}[x j_1(x)] = 0 \Rightarrow x \approx 2.744$):** $R = x \bar{\lambda}_C \approx 0.577\text{ fm}$
> 
> 

### 5.4 Mathematical Challenges Toward a Rigorous Proof (Millennium Prize Perspective)

1. **Constructive QFT Axioms:** Construct Schwinger functions $S_n(x_1, \dots, x_n)$ in 4D spacetime satisfying the Osterwalder–Schrader axioms (reflection positivity, Euclidean invariance, clustering, etc.).
2. **Spectral Gap of the Hamiltonian:** Prove a strict positive lower bound $\Delta = \inf \mathrm{Spec}(\hat{H}\vert_{\mathcal{H}_{\perp}}) - E_0 > 0$ on the physical Hilbert space above the vacuum $\vert{}\Omega\rangle$.
3. **Continuum Limit & Non-Perturbative Confinement:** Establish that $\Delta > 0$ survives the continuum and infinite-volume limits ($a \to 0$) under renormalization-group flow.

---

## Appendix A: Unified Numerical Verification Script ([scripts/verify-yang-mills.js](https://www.google.com/search?q=./scripts/verify-yang-mills.js))

### A.1 What Is This Script Verifying?

This zero-dependency Node.js script consolidates the previous `verify-cutoff.js` (cutoff, dispersion, and color-dielectric checks) and `compare-sphere-vs-tube.js` (Hypothesis A: Sphere vs. Hypothesis B: Tube variational comparison) into a single file to eliminate duplicated physical constants and eigenvalues:

1. **PART 1 (`--mode cutoff`):**
Compares cutoff/resonance energies across circular waveguides (`TE11` / `TM01`), a rectangular waveguide (`TE10`), a cubic cavity resonator (`TE101`), and spherical proton cavities (scalar / vector) against the proton mass (`938.272 MeV`), and checks the dispersion relation and color-dielectric limit ($\mu_r \varepsilon_r = 1 \Rightarrow \Gamma \to +1$).
2. **PART 2 (`--mode compare`):**
For the same bag constant $B$, compares variational minima ($R^*$, mass, and string tension $\sigma$) between Hypothesis A (Sphere: MIT bag proton & 2-gluon glueball) and Hypothesis B (Tube: `TE11` / `TM01` flux tubes), verifying that the minimization residual `res_min` stays at floating-point rounding precision.

> **Important Scope Note:**
> This script takes confinement size $R_0$ and bag constant $B^{1/4}$ as external inputs to check mathematical and dimensional consistency. It does **not** prove how $R_0 \approx 1\text{ fm}$ emerges dynamically from pure self-interaction (Section 5.4).

### A.2 Usage

Run from the repository root in PowerShell (or any shell):

```powershell
# Run both parts (defaults: R0 = 0.84 fm, B^(1/4) = 145 MeV, Z0 = 1.84)
node scripts/verify-yang-mills.js

# PART 1 only (cutoff, dispersion, and color-dielectric check)
node scripts/verify-yang-mills.js --mode cutoff --R0 0.84

# Example with R0 = 1.0 fm and color-dielectric relative permeability mu_r = 100
node scripts/verify-yang-mills.js --mode cutoff --R0 1.0 --beta 1.0 --mu-r 100

# PART 2 only (Hypothesis A: Sphere vs. Hypothesis B: Tube)
node scripts/verify-yang-mills.js --mode compare --B14 145 --Z0 1.84 --tube-kappa 1.0

# Show CLI help
node scripts/verify-yang-mills.js --help

```

### A.3 CLI Options

| Option | Default | Description |
| --- | --- | --- |
| `--mode <all|cutoff|compare>` | `all` | Select verification part(s) to run |
| `--R0 <fm>` | `0.84` | Reference radius, width, or side length (default: proton charge radius) |
| `--beta <v_ph/c>` | `1.0` | Effective phase-velocity ratio |
| `--mu-r <val>` | `1.0` | Relative permeability for the color-dielectric model |
| `--B14 <MeV>` | `145.0` | MIT bag constant $B^{1/4}$ |
| `--Z0 <val>` | `1.84` | Dimensionless MIT bag zero-point parameter (distinct from vacuum $Z_0$) |
| `--tube-kappa <val>` | `1.0` | Assumed coefficient for the second term of the tube model |

### A.4 Measured Output (Defaults: `R0 = 0.84 fm`, `B^(1/4) = 145 MeV`, `Z0 = 1.84`)

```text
=== [PART 1] Cutoff & Cavity Verification (v0.2.0-draft) ===
Input: R0 = 0.8400 fm, v_ph/c = 1.0000, mu_r = 1.0000, hbar*c = 197.326980 MeV*fm

[1] Cutoff / resonance quantities and comparison with proton mass (938.27 MeV)
Mode                    k [fm^-1]  omega_c [rad/s]   Ec [MeV]    Ec/mp  xi_0 [fm]     relErr
TE11 (circular)            2.1919       6.5711e+23     432.52    0.461     0.4562    0.00e+0
TM01 (circular)            2.8629       8.5827e+23     564.92    0.602     0.3493    0.00e+0
TE10 (rectangular)         3.7400       1.1212e+24     738.00    0.787     0.2674    0.00e+0
TE101 (cube cavity)        5.2891       1.5856e+24    1043.69    1.112     0.1891    0.00e+0
Sphere (scalar, j0=0)      3.7400       1.1212e+24     738.00    0.787     0.2674    0.00e+0
Sphere (vector, TE/TM)     3.2663       9.7922e+23     644.53    0.687     0.3062    0.00e+0

[2] Dispersion relation sweep (base: TE11 (circular), Ec = 432.52 MeV)
ratio  regime        E [MeV]  k [fm^-1]  kappa [fm^-1]    xi [fm]  exp(-kappa*1fm)
 0.00  cutoff           0.00          -         2.1919     0.4562         1.117e-1
 0.50  cutoff         216.26          -         1.8982     0.5268         1.498e-1
 0.90  cutoff         389.27          -         0.9554     1.0467         3.847e-1
 0.99  cutoff         428.19          -         0.3092     3.2341         7.340e-1
 1.00  threshold      432.52     0.0000         0.0000   Infinity         1.000e+0
 1.20  propagating    519.02     1.4539              -          -                -
 1.50  propagating    648.78     2.4506              -          -                -
 2.00  propagating    865.04     3.7965              -          -                -

[3] EM vacuum constants & color-dielectric sweep
  Z_VACUUM_OHM = 376.7303 ohm, L_eff = 1.2566e-6 H/m, C_eff = 8.8542e-12 F/m, L_p = 2.6156e-37 H*m
  relErr: v_ph=0.00e+0, Z_eff=0.00e+0, omega_c=2.04e-16


=== [PART 2] Hypothesis A (Sphere) vs Hypothesis B (Tube) | Variational Minima ===
Input: B^(1/4) = 145.00 MeV, B = 57.532414 MeV/fm^3, Z0 = 1.84, tubeKappa = 1.000

Hypothesis  Model                 R* [fm]  Mass [MeV]  Sigma [GeV/fm]  r_charge [fm]  res_min   Comparison target
A: Sphere   Proton (3q - Z0)      1.0401    1084.745             N/A          0.757   0.0e+0  p/Delta avg ~1085 (p=938)
A: Sphere   Glueball (2g, TE)     1.1063    1305.074             N/A            N/A  2.6e-16  Lattice 0++ ~1500-1700 (est)
B: Tube     Flux tube TE11        1.1907         N/A           0.513            N/A  1.1e-16  String sigma ~0.9-1.0 GeV/fm
B: Tube     Flux tube TM01        1.2729         N/A           0.586            N/A  9.7e-17  String sigma ~0.9-1.0 GeV/fm

```

### A.5 Intuitive Explanation of the Three Physical Models and Key Takeaways

At the reference size `R0 = 0.84 fm`, the measured results can be summarized across **three physical models**:

| Physical Model | Mental Image | Characteristic Energy (`R0 = 0.84 fm`) | Comparison with Proton Mass (`938 MeV`) |
| --- | --- | --- | --- |
| **1. Circular Waveguide (Tube)** | Thin straw | `432.52 – 564.92 MeV` | **~0.46–0.60×** (lowest) |
| **3. Spherical Proton Cavity (Sphere)** | Round marble | `644.53 – 738.00 MeV` (3q var.: `1084.7 MeV`) | **~0.69–0.79×** (matches `p/Delta` avg in 3q var.) |
| **2. Rectangular / Cubic Cavity (Box)** | Square pipe / box | `738.00 – 1043.69 MeV` | **~0.79–1.11×** (highest; 3D confinement) |

* **1. Circular Waveguide (Flux Tube / Cylinder):**
Models the narrow tube connecting two quarks. It yields the lowest cutoff energies (`TE11`: `432.52 MeV`, `TM01`: `564.92 MeV`), and below cutoff (`ratio < 1.00`) waves decay rapidly over `1 fm` (down to ~11%–73%). In PART 2, variational minimization gives string tensions of `0.513 GeV/fm` (`TE11`) and `0.586 GeV/fm` (`TM01`).
* **2. Rectangular Waveguide / Cubic Cavity (Square Pipe / Box):**
Serves as the simplest reference solvable using only the Pythagorean theorem. Rectangular `TE10` gives `738.00 MeV`, while the closed cubic cavity `TE101` confines waves in all three directions and yields the highest value (`1043.69 MeV`, `1.112×` the proton mass).
* **3. Spherical Proton Cavity (3D Sphere):**
Sits right between the circular tube and cubic box (vector mode: `644.53 MeV`, scalar mode: `738.00 MeV`). In PART 2, the MIT bag proton model (`3q - Z0`) finds an optimal radius `R* = 1.0401 fm` and mass **`1084.745 MeV`** (matching the `p/Delta` average benchmark `~1085 MeV`). The 2-gluon glueball (`2g, TE`) yields `1305.074 MeV` (within tens of percent of lattice QCD `~1500–1700 MeV`).
* **Numerical Verification Precision (`relErr` / `res_min`):**
All `relErr` values in PART 1 (`0.00e+0` to `2.04e-16`) and all minimization residuals `res_min` in PART 2 (`0.0e+0` to `2.6e-16`) stay within IEEE 754 double-precision rounding error.

> **Important Note — Choosing Between Sphere (Proton) and Tube (Inter-Quark), and Rectangular vs. Circular:**
> While the underlying theory ($SU(3)$ Yang–Mills / QCD) is unified, **the spherical model is closer to the overall mass and shape of a single proton**, whereas **the circular waveguide (tube) model is closer to the strong-force confinement between separated quarks**.
> Furthermore, **because this script takes geometry (eigenvalues) as external inputs, its numerical output alone cannot definitively prove whether nature behaves as a rectangular or circular waveguide.** Physically, however, **rotational symmetry** (the absence of corners or preferred directions in space) strongly favors the circular waveguide (a round flux tube).

---

## License & Disclaimer

* **License:** MIT License (see [LICENSE](https://www.google.com/search?q=./LICENSE) for details).
* **Disclaimer:** This is an exploratory personal research draft (`v0.2.0-draft`) and does not claim to be a peer-reviewed publication or an official proof of the Clay Mathematics Institute Millennium Prize Problem.

```
