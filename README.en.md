# Physical Model of the Yang–Mills Mass Gap via Nonlinear Transmission Lines and Self-Resonance Analogy
### — Intuitive "Mass from Confinement" Explanation for High School Seniors, Paired with Calculus and Tensor Formulations —

> **Status:** Exploratory personal research draft (`v0.2.0-draft`) / MIT License  
> **Authors:** Yoshiaki Koizumi (SWL: `JA142397` / GitHub: `YoshiakiKoizumija142397`), co-drafted with Google Gemini  
> **Major Revisions (v0.2.0):** Added an effective correspondence table between Yang–Mills fields and nonlinear transmission lines, explicitly derived the cutoff angular frequency $\omega_c$ from the transverse wavenumber $k_\perp$, clarified the distinction between the Compton wavelength and confinement box size (boundary-condition coefficients), refined the reflection/transmission conservation law and equivalent-circuit units, and added the verification script `scripts/verify-cutoff.js` with its code walkthrough and measured output (Appendix A)  
> **Japanese version:** [README.md](./README.md)

---

## Repository Structure

```text
yang-mills-transmission-line-model/
├── LICENSE                    # MIT License
├── README.md                  # Japanese draft (including Appendix A)
├── README.en.md               # English draft (this file, including Appendix A)
└── scripts/
    └── verify-cutoff.js       # Numerical verification script for Section 5.2.2 (zero dependencies)
```

---

## Introduction: The Core Takeaway

The simplest and most important conclusion we reached in this draft fits in a single sentence:

> **"Mass arises when massless light (waves) are confined within an extremely small region of space."**

We usually think of "weight (mass)" as something bolted onto an object from the very beginning.  
In microscopic physics, however, **even waves that are inherently massless (like energy waves of light) become trapped bundles of energy when squeezed tightly into a tiny space—and that trapped energy itself manifests as 'mass.'**

*In this README, **Part 1 (Chapters 1–4)** presents an intuitive explanation accessible to high school seniors, **Chapter 5** collects the mathematical formulation using calculus, tensors, and partial differential equations, and **Appendix A** documents the purpose, JavaScript code walkthrough, and verified output of the accompanying numerical check script. High school readers are welcome to enjoy Chapters 1–4 first (along with Section A.1 in Appendix A).*

---

## Chapter 1: What Is the Mystery? (Light vs. the "Strong Force")

As taught in high school physics, nature features several fundamental forces:

- **Light (Electromagnetism / U(1) Theory):**  
  The particles of light (photons) have **zero mass**. Because light waves pass right through one another without interfering, even the weakest, lowest-energy light wave can travel effortlessly across the universe.
- **The "Strong Force" Inside Atomic Nuclei (SU(N) Theory):**  
  Inside an atomic nucleus, positively charged protons repel one another electrically, yet they stay tightly bound instead of flying apart. The waves that carry this "strong force" (gluons) are also supposed to have **zero mass** in their original classical equations.

Yet in the real world, strong-force waves cannot freely escape outside the nucleus—**they cannot appear at all unless they exceed a certain minimum energy (a "mass barrier").**  
This puzzle—why a minimum energy step (a barrier of mass) emerges even though the original equations specify zero mass—is the **mass gap problem (Δ > 0)**.

---

## Chapter 2: A Clearer Picture with Electrical Cables (Transmission Lines)

Why can light travel freely forever while strong-force waves get trapped?  
Comparing them to electrical cables (transmission lines) makes the difference easy to picture:

1. **The Cable for Light = A Straight, Ideal Linear Cable**  
   Because the signal (wave) never alters the properties of the cable itself, waves of arbitrarily low energy zip through without reflecting back. Therefore, the minimum barrier (mass) is zero.
2. **The Cable for the Strong Force = A Special Cable That Builds Its Own "Wall"**  
   Strong-force waves strongly **interact with themselves** (they tangle with one another).  
   When wave energy gathers in a narrow region (radius R₀ ≈ 1 fm), the cable's electrical opposition to wave propagation (impedance) spikes sharply, forming an **"invisible wall" resembling total internal reflection** at the boundary.
3. **Confinement and Standing Waves (Self-Resonance)**  
   Inside a narrow space surrounded by walls—just like a guitar string or the air column inside a wind instrument—only "standing waves" (resonant modes) that fit the geometry can survive. Unable to escape, the waves remain trapped inside that tiny space.

---

## Chapter 3: Why Does Confinement Create Mass? (Equations & Proton-Scale Numbers)

Let us use familiar high school physics formulas to see what numbers actually come out.

### 1. Only Four Familiar High School Formulas
- **Fundamental wave equation:** c = λν (speed of light/wave c = wavelength λ × frequency ν)
- **Frequency from wavelength:** ν = c / λ
- **Energy of a wave (photon):** E = hν = hc / λ (where h is Planck's constant)
- **Mass–energy equivalence:** E = mc² (Einstein's famous equation)

When a wave is squeezed into a tiny space, its **wavelength λ** becomes drastically shorter.  
From `ν = c / λ`, its **frequency ν** skyrockets; via `E = hν`, its energy E climbs accordingly; and through `E = mc²`, that dense bundle of energy is observed as **mass m**.

### 2. Plugging in the Scale of a Hydrogen Nucleus (One Proton)
Let us insert approximate numbers for the size and mass energy of a single proton:  
(Speed of light c ≈ 3.00×10⁸ m/s, conversion constant hc ≈ 1240 MeV·fm, 1 fm = 10⁻¹⁵ m)

- **Confinement region size:** approx. 0.85–1 fm (10⁻¹⁵ m, roughly 1/100,000 the size of an atom)
- **Reference mass energy:** E = mc² ≈ 938 MeV (mass approx. 1.67×10⁻²⁷ kg)
- **Wavelength calculation:**  
  λ ≈ hc / E ≈ 1240 MeV·fm / 938 MeV ≈ **1.32 fm** (approx. 1.3 fm = 1.3×10⁻¹⁵ m)
- **Frequency calculation:**  
  ν = c / λ ≈ (3.00×10⁸ m/s) / (1.32×10⁻¹⁵ m) ≈ **2.27×10²³ Hz** (approx. 2.3×10²³ Hz)

| Quantity | Formula & Approximate Value | Intuitive Picture |
| :--- | :--- | :--- |
| **Confinement size** | ~0.85–1 fm (10⁻¹⁵ m) | If an atom (~10⁻¹⁰ m) were the size of Tokyo Dome, the nucleus would be a single marble inside it |
| **Wavelength (λ)** | λ ≈ hc / E ≈ 1240 / 938 ≈ 1.3 fm (~1.3×10⁻¹⁵ m) | Ultra-microscopic wavelength on the order of one quadrillionth of a meter |
| **Frequency (ν)** | ν = c / λ ≈ 2.3×10²³ Hz | Nine orders of magnitude higher than visible light (~5×10¹⁴ Hz) |
| **Emergent mass (E = mc²)** | E = mc² ≈ 938 MeV (~1.67×10⁻²⁷ kg) | Roughly 375 million times the energy of one visible-light photon (~2.5 eV) packed into a single particle |

---

## Chapter 4: How Should We View the Few-to-Tens-of-Percent Discrepancy?

Comparing the simple calculation above (e.g., wavelength ~1.3 fm) with the experimentally measured size of a proton (charge radius ~0.84–0.88 fm) shows a difference of **several to tens of percent**.

Rather than a failure, this is completely natural when building a first-principles physical model, for three reasons:

1. **Box geometry and reflection conditions introduce factors like π or 2**  
   Just as the wavelength formula for a guitar string shifts by a factor of 2 or 4 depending on whether its ends are fixed or free, trapping waves in a sphere versus a cylinder introduces factors like **π (3.14…)** or **2**, easily shifting the estimate by tens of percent.
2. **It simplifies the system down to "a single cable"**  
   Inside a real proton, three quarks and countless gluons interact in a complex web. This model strips away those details deliberately to highlight the core mechanism.
3. **Getting the order of magnitude (10⁻¹⁵ m) and mechanism right comes first**  
   At this exploratory stage (`v0.2.0-draft`), matching every decimal place matters less than **landing squarely at the nuclear scale (10⁻¹⁵ m) rather than the atomic scale (10⁻¹⁰ m)** and **giving a coherent pathway for why a positive mass gap Δ > 0 emerges.**

> ### Sidebar: What That "~1.3 fm" Value Actually Is (the Compton Wavelength)
> The value **~1.32 fm** found in Chapter 3 from $\lambda = hc / E$ is known in physics as the **Compton wavelength**. It represents the characteristic wavelength of a single wave carrying the rest energy of a given mass (here, a 938 MeV proton).
>
> By contrast, the **size of the confining box** differs slightly from that wavelength. For instance, on a one-dimensional string fixed at both ends (a 1D box), the lowest standing wave fits exactly *half* a wavelength inside, making the box length $L = \lambda / 2 \approx 0.66\text{ fm}$.
>
> Because a real proton comprises three quarks and countless gluons spread across three dimensions, its charge radius (~0.84 fm) and its Compton wavelength (~1.32 fm) are not identical—they are best understood as **companion lengths on the same nuclear scale ($10^{-15}\text{ m}$)** separated by geometric factors such as 2 or $\pi$.

---

## Chapter 5: Mathematical Formulation (Calculus, Tensors, Nonlinear Transmission Lines & the Mass Gap)

*From this point onward, we present the mathematical formulation using calculus, tensors, partial differential equations, and action integrals. High school readers may freely skip this chapter.*

### 5.1 Yang–Mills Action and Field-Strength Tensor
With Minkowski metric $\eta_{\mu\nu} = \mathrm{diag}(+1, -1, -1, -1)$ (or Euclidean metric $\delta_{\mu\nu}$) and generators $T^a$ of the non-Abelian Lie group $SU(N)$ satisfying $[T^a, T^b] = i f^{abc} T^c$ and $\mathrm{Tr}(T^a T^b) = \frac{1}{2}\delta^{ab}$, the gauge field $A_\mu = A_\mu^a T^a$ and covariant derivative are defined by

$$D_\mu = \partial_\mu - i g A_\mu, \qquad F_{\mu\nu} = F_{\mu\nu}^a T^a = \partial_\mu A_\nu - \partial_\nu A_\mu - i g [A_\mu, A_\nu].$$

In component form:

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c.$$

The Yang–Mills action $S_{\mathrm{YM}}$ and equations of motion (Yang–Mills equations) are given by

$$S_{\mathrm{YM}} = -\frac{1}{4} \int d^4x \, F_{\mu\nu}^a F^{a,\mu\nu} = -\frac{1}{2} \int d^4x \, \mathrm{Tr}(F_{\mu\nu} F^{\mu\nu}),$$

$$(D_\mu F^{\mu\nu})^a = \partial_\mu F^{a,\mu\nu} + g f^{abc} A_\mu^b F^{c,\mu\nu} = 0.$$

In Abelian $U(1)$ electromagnetism, the structure constants vanish ($f^{abc} = 0$), so $[A_\mu, A_\nu] = 0$ and the system reduces to linear wave equations $\partial_\mu F^{\mu\nu} = 0$. For $SU(N)$ ($N \ge 2$), the nonlinear self-interaction term $g f^{abc} A_\mu^b F^{c,\mu\nu}$ remains active.

### 5.2 Nonlinear Transmission Line (NLTL) PDEs and Correspondence to Yang–Mills Fields
Consider a one-dimensional nonlinear transmission line parameterized by spatial coordinate $x$ and time $t$, whose series inductance per unit length $L(I, x)$ and shunt capacitance per unit length $C(V, x)$ depend on current $I(x,t)$, voltage $V(x,t)$, or position within a local confinement scale ($R_0 \sim 1\text{ fm}$). The telegrapher's equations take the coupled PDE form

$$-\frac{\partial V(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[L\bigl(I(x,t), x\bigr)\, I(x,t)\Bigr] + R(I, x)\, I(x,t),$$

$$-\frac{\partial I(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[C\bigl(V(x,t), x\bigr)\, V(x,t)\Bigr] + G(V, x)\, V(x,t).$$

In the lossless limit ($R = 0, G = 0$), the effective local phase velocity $v_{\mathrm{ph}}$ and characteristic impedance $Z_0$ are

$$v_{\mathrm{ph}}(x, \mathcal{E}) = \frac{1}{\sqrt{L_{\mathrm{eff}}(x, \mathcal{E})\, C_{\mathrm{eff}}(x, \mathcal{E})}}, \qquad Z_0(x, \mathcal{E}) = \sqrt{\frac{L_{\mathrm{eff}}(x, \mathcal{E})}{C_{\mathrm{eff}}(x, \mathcal{E})}},$$

where $\mathcal{E}$ denotes the local energy density or field-strength scale. When the effective impedance changes discontinuously or steeply near a boundary or confinement region $|x| \sim R_0$, the reflection coefficient $\Gamma$ and transmission coefficient $\mathcal{T}$ are

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \mathcal{T} = \frac{2 Z_2}{Z_2 + Z_1}.$$

For a positive real incident impedance $Z_1 > 0$, power conservation takes the general form below (reducing to $|\Gamma|^2 + \frac{Z_1}{Z_2}|\mathcal{T}|^2 = 1$ for positive real $Z_2$, and yielding total reflection $|\Gamma| = 1$ in the cutoff regime where $Z_2 = i X_2$ is purely imaginary and $\mathrm{Re}(Z_2) = 0$):

$$|\Gamma|^2 + \frac{Z_1\,\mathrm{Re}(Z_2)}{|Z_2|^2}|\mathcal{T}|^2 = 1.$$

#### 5.2.1 Effective Correspondence Between Yang–Mills Fields and Nonlinear Transmission Lines
Using the conventions of Section 5.1 ($\eta_{\mu\nu} = \mathrm{diag}(+1,-1,-1,-1)$, natural units $c=1$), we map the chromoelectric field $E_i^a = F_{0i}^a$ and chromomagnetic field $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ to nonlinear transmission-line and waveguide concepts below. Note that this table represents **an effective physical analogy rather than a rigorous mathematical isomorphism.**

| Yang–Mills Theory ($SU(N)$ Gauge Field) | Nonlinear Transmission Line / Waveguide Model | Physical Role / Notes |
| :--- | :--- | :--- |
| Chromoelectric field $E_i^a = F_{0i}^a$ | Line voltage $V(x,t)$ | Corresponds to electric energy stored in shunt capacitance $C$ |
| Chromomagnetic field $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ | Line current $I(x,t)$ | Corresponds to magnetic flux energy in series inductance $L$ |
| Abelian limit ($U(1)$, $f^{abc} = 0$) | Linear lossless line ($L, C = \mathrm{const}$) | Non-interacting waves; free propagation at all frequencies (no gap) |
| Self-interaction term $g f^{abc} A_\mu^b F^{c,\mu\nu}$ | Nonlinear parameters $L(I,x),\; C(V,x)$ | Field- and scale-dependent effective constants ($\mu_{\mathrm{eff}}, \varepsilon_{\mathrm{eff}}$) |
| Infrared coupling growth / color dielectric vacuum | Steep rise in characteristic impedance $Z_0(x, \mathcal{E})$ | Boundary mismatch drives total reflection ($\Gamma \to +1$) and flux-tube formation |
| Flux-tube radius $R_0 \sim 1\text{ fm}$ | Cross-section size and transverse wavenumber $k_\perp$ | Transverse confinement fixes the cutoff condition |
| Mass gap $\Delta = \inf_{E > E_0}(E - E_0) > 0$ | Cutoff energy $\hbar \omega_c = \hbar v_{\mathrm{ph}} k_\perp > 0$ | No propagating modes exist below this energy threshold |
| Correlation (screening) length $\xi = \hbar c / \Delta$ | Evanescent decay length $1/\kappa$ | Distance over which low-frequency fields decay exponentially as $\psi(x) \propto e^{-\kappa \lvert x \rvert}$ |

> **Connection to Lorentz Invariance (Color Dielectric / Dual Superconductor Picture):**  
> In a medium maintaining constant light speed ($\varepsilon_{\mathrm{eff}} \mu_{\mathrm{eff}} = 1/c^2$), vanishing color permittivity at long distance ($\varepsilon_{\mathrm{eff}} \to 0$) implies $\mu_{\mathrm{eff}} \to \infty$. In transmission-line terms, keeping phase velocity $v_{\mathrm{ph}} = 1/\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}} = c$ fixed while $Z_0 = \sqrt{L_{\mathrm{eff}}/C_{\mathrm{eff}}} \to \infty$ sends $\Gamma = (Z_2 - Z_1)/(Z_2 + Z_1) \to +1$, capturing the picture of chromoelectric flux being excluded from the outer vacuum.

#### 5.2.2 Derivation of the Cutoff Angular Frequency $\omega_c$ from Transverse Wavenumber $k_\perp$
In a locally uniform region ($L_{\mathrm{eff}}, C_{\mathrm{eff}} \approx \mathrm{const}$), suppose non-Abelian self-interaction squeezes the field into a flux tube (effective waveguide) of characteristic cross-sectional radius $R_0$ aligned along the $x$-axis. Separating variables in the 3D wave equation with longitudinal coordinate $x$ and transverse coordinates $\mathbf{r}_\perp$, substitute a monochromatic mode $\psi(x, \mathbf{r}_\perp, t) = \phi(x)\chi_\perp(\mathbf{r}_\perp)e^{-i\omega t}$:

$$\left(\frac{1}{v_{\mathrm{ph}}^2}\frac{\partial^2}{\partial t^2} - \frac{\partial^2}{\partial x^2} - \nabla_\perp^2\right)\psi = 0, \qquad v_{\mathrm{ph}} = \frac{1}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}}.$$

When the transverse profile satisfies the boundary-value eigenproblem $-\nabla_\perp^2 \chi_\perp = k_\perp^2 \chi_\perp$ ($k_\perp > 0$), the longitudinal amplitude $\phi(x)$ obeys

$$\frac{d^2 \phi}{dx^2} + \left(\omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} - k_\perp^2\right)\phi = 0.$$

This matches the propagation equation of an **equivalent waveguide circuit** formed by adding a **shunt inductance $L_p$** (units $\text{H}\cdot\text{m}$, giving shunt admittance per unit length $Y = i\omega C_{\mathrm{eff}} + \frac{1}{i\omega L_p}$) to a lossless LC line. Indeed, the propagation constant $\gamma$ satisfies the relation below; setting $k^2 = -\gamma^2$ yields the dispersion relation.

$$\gamma^2 = ZY = (i\omega L_{\mathrm{eff}})\left(i\omega C_{\mathrm{eff}} + \frac{1}{i\omega L_p}\right) = -\omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} + \frac{L_{\mathrm{eff}}}{L_p}$$

$$k^2 = \omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} - k_\perp^2, \qquad k_\perp^2 \equiv \frac{L_{\mathrm{eff}}}{L_p}$$

Setting $k = 0$ gives the **cutoff angular frequency $\omega_c$**:

$$\omega_c = \frac{k_\perp}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}} = v_{\mathrm{ph}} k_\perp = \frac{1}{\sqrt{L_p C_{\mathrm{eff}}}} > 0.$$

Under the correspondence $v_{\mathrm{ph}} = c$, $E = \hbar\omega$, $p = \hbar k$, and $m_{\mathrm{eff}} c^2 = \hbar\omega_c$, the resulting dispersion relation mirrors that of a massive relativistic particle:

$$\omega^2 = (v_{\mathrm{ph}} k)^2 + \omega_c^2 \quad \Longleftrightarrow \quad E^2 = (pc)^2 + \left(m_{\mathrm{eff}} c^2\right)^2$$

Two distinct frequency regimes emerge:

1. **Propagating regime ($\omega > \omega_c$):** The longitudinal wavenumber $k = \frac{1}{v_{\mathrm{ph}}}\sqrt{\omega^2 - \omega_c^2}$ is real, and energy $\hbar\omega$ travels along the flux tube.
2. **Cutoff / evanescent regime ($\omega < \omega_c$):** The longitudinal wavenumber becomes purely imaginary, $k = i\kappa$ with $\kappa = \frac{1}{v_{\mathrm{ph}}}\sqrt{\omega_c^2 - \omega^2} > 0$, producing exponential spatial decay $\phi(x) \propto e^{-\kappa |x|}$. In the zero-frequency limit ($\omega \to 0$), the decay (correlation) length $\xi = 1/\kappa$ approaches $\xi \to 1/k_\perp = v_{\mathrm{ph}}/\omega_c = \hbar v_{\mathrm{ph}}/(m_{\mathrm{eff}} c^2)$, which equals the reduced Compton wavelength $\bar{\lambda}_C$ when $v_{\mathrm{ph}} = c$.

**Illustrative Estimate (Flux-Tube Radius $R_0 = 1.0\text{ fm}$):**  
Setting $v_{\mathrm{ph}} = c$ ($\hbar c \approx 197.3\text{ MeV}\cdot\text{fm}$), representative lowest transverse modes yield cutoff energies $\hbar\omega_c = \hbar c k_\perp$ squarely in the characteristic hadronic scale (hundreds of MeV):

- Circular waveguide lowest $\mathrm{TE}_{11}$ mode ($k_\perp R_0 \approx 1.841$): $\hbar\omega_c \approx 363\text{ MeV}$
- Circular waveguide lowest $\mathrm{TM}_{01}$ mode ($k_\perp R_0 \approx 2.405$): $\hbar\omega_c \approx 475\text{ MeV}$
- 1D slab of width $R_0 = 1.0\text{ fm}$ ($k_\perp = \pi / R_0$): $\hbar\omega_c \approx 620\text{ MeV}$

> **Self-Consistency Caveat:**  
> In a metallic waveguide, an external physical wall imposes $k_\perp$ (or $L_p$). Pure Yang–Mills theory has no external walls. Moving closer to a rigorous theory therefore requires showing that the non-Abelian self-interaction $g f^{abc} A_\mu^b F^{c,\mu\nu}$ **dynamically and self-consistently generates a finite flux-tube radius $R_0$ ($k_\perp > 0$)** without external boundaries or ad hoc assumptions (connecting directly to Section 5.4).

### 5.3 Confined-Mode Eigenvalues and the Mass-Gap Condition ($\Delta > 0$)
For standing-wave eigenmodes with wavenumbers $k_n$ inside a confinement scale $L_{\mathrm{conf}} \sim R_0 \sim 1\text{ fm}$ (e.g., $k_n \sim \pi n / L_{\mathrm{conf}}$ for $n = 1, 2, \dots$ under Dirichlet/Neumann or resonant boundary conditions), the lowest excited mode ($n = 1$) relates angular frequency $\omega_1$, frequency $\nu_1 = \omega_1/(2\pi)$, wavelength $\lambda_1 = 2\pi/k_1$, energy $E_1$, and mass gap $\Delta$ via

$$\Delta = \inf_{E > E_0} (E - E_0) = \hbar \omega_{\min} = h \nu_{\min} = \frac{hc}{\lambda_{\max}} > 0,$$

where $E_0$ is the vacuum (ground-state) energy and $\hbar = h/(2\pi)$ is the reduced Planck constant. Applying $E = m c^2$ defines the effective mass scale

$$m_{\mathrm{eff}} = \frac{\Delta}{c^2} = \frac{\hbar \omega_{\min}}{c^2} = \frac{h \nu_{\min}}{c^2} = \frac{h}{c \lambda_{\max}} > 0.$$

Using the proton mass energy $m_p c^2 \approx 938.272\text{ MeV}$ ($\approx 1.6726 \times 10^{-27}\text{ kg}$) and $hc \approx 1239.84\text{ MeV}\cdot\text{fm}$, the reference conversion gives

$$\lambda_{\mathrm{ref}} = \frac{hc}{m_p c^2} \approx \frac{1239.84\text{ MeV}\cdot\text{fm}}{938.272\text{ MeV}} \approx 1.3214\text{ fm} \approx 1.3214 \times 10^{-15}\text{ m},$$

$$\nu_{\mathrm{ref}} = \frac{c}{\lambda_{\mathrm{ref}}} = \frac{m_p c^2}{h} \approx \frac{2.99792 \times 10^{8}\text{ m/s}}{1.3214 \times 10^{-15}\text{ m}} \approx 2.2687 \times 10^{23}\text{ Hz}.$$

> **Note on Compton Wavelength vs. Cavity Size and Boundary Factors:**  
> Strictly speaking, $\lambda_{\mathrm{ref}}$ equals the proton's **(unreduced) Compton wavelength** $\lambda_C = h / (m_p c) \approx 1.3214\text{ fm}$, while its **reduced Compton wavelength** is $\bar{\lambda}_C = \hbar / (m_p c) = \lambda_C / (2\pi) \approx 0.2103\text{ fm}$. For a fixed mass $m_p$, the geometric size of the confining region ($L_{\mathrm{conf}}$ or cavity radius $R$) shifts with boundary conditions:
>
> - **1D infinite well (Dirichlet boundary, $k_1 = \pi / L$):** $L = \lambda_C / 2 \approx 0.6607\text{ fm}$
> - **3D spherical scalar cavity (Dirichlet boundary, $j_0(kR) = 0 \Rightarrow kR = \pi$):** $R = \lambda_C / 2 \approx 0.6607\text{ fm}$
> - **3D spherical cavity lowest vector mode (e.g., $\frac{d}{dx}[x j_1(x)] = 0 \Rightarrow x \approx 2.744$):** $R = x \bar{\lambda}_C \approx 0.577\text{ fm}$
>
> In a real proton (charge radius $r_p \approx 0.84\text{ fm}$), energy is shared across three quarks alongside gluon fields, zero-point energy, and vacuum pressure; thus a discrepancy of tens of percent against a single-mode estimate is naturally expected from model simplification.

### 5.4 Mathematical Requirements for a Rigorous Proof (Millennium Prize Perspective)
The nonlinear transmission-line, resonance, and effective-mass formulas in this draft provide physical intuition and order-of-magnitude estimates. A rigorous proof of the $SU(N)$ Yang–Mills mass gap in four-dimensional Euclidean/Minkowski spacetime must establish the following:

1. **Axioms of Constructive Quantum Field Theory:** Construct correlation functions (Schwinger functions $S_n(x_1, \dots, x_n)$) in 4D spacetime and prove they satisfy the Osterwalder–Schrader axioms (reflection positivity, Euclidean invariance, cluster decomposition, etc.).
2. **Spectral Gap of the Hamiltonian:** For the self-adjoint Hamiltonian $\hat{H}$ on the physical Hilbert space $\mathcal{H}$ with vacuum state $|\Omega\rangle$ ($\hat{H}\vert{}\Omega\rangle = E_0\vert{}\Omega\rangle$), prove a strict lower bound $\Delta = \inf \mathrm{Spec}(\hat{H}\vert_{\mathcal{H}_{\perp}}) - E_0 > 0$.
3. **Continuum Limit and Non-Perturbative Confinement:** Show that taking the continuum limit (lattice spacing $a \to 0$) and infinite-volume limit from a lattice regularization preserves renormalization-group scaling, confinement, and a strictly positive gap $\Delta > 0$.

---

## Appendix A: Numerical Verification Script for Section 5.2.2 ([scripts/verify-cutoff.js](./scripts/verify-cutoff.js))

### A.1 What Does This Script Verify?

In short, this is a **sanity-check and cross-verification tool** to confirm that the "mass from confinement" model presented in this draft contains no arithmetic mistakes, unit mismatches, or internal contradictions. Using standard Node.js with zero external dependencies, it checks three points:

1. **Does the energy scale land in the right ballpark? (`[1]`):**  
   Confining a wave to a radius of `1 fm` should produce a minimum energy barrier in the **hundreds-of-MeV hadronic range (`363–620 MeV`)**, matching the hand calculations in Section 5.2.2 rather than the atomic or macroscopic scale.
2. **Are waves below the barrier truly trapped? (`[2]`):**  
   Below the cutoff (`363.32 MeV`), waves decay rapidly with distance (e.g., at `ratio = 0.00`, amplitude drops to ~16% within just `1 fm`). Only above the threshold do they switch to propagating waves.
3. **Is the "electrical cable" analogy mathematically consistent? (`[3]`):**  
   Starting from the electromagnetic vacuum constants ($\mu_0,\; \varepsilon_0,\; Z_0$), strengthening the confining wall ($\mu_r \to \infty,\; \varepsilon_r = 1/\mu_r \to 0$) keeps light speed constant, drives the reflection coefficient $\Gamma$ toward total reflection (`1.0`), leaves the cutoff energy (`363.32 MeV`) invariant, and confirms all algebraic round-trips match within double-precision rounding (~$10^{-16}$).

> **Scope note (what this script does *not* prove):**  
> The tube radius ($R_0 = 1\text{ fm}$) is supplied as an external input to verify the consistency of the equations. This script does **not** prove how pure Yang–Mills self-interaction dynamically creates a finite wall of size $R_0$ without external boundaries (the open problem outlined in Section 5.4).

### A.2 JavaScript Structure and Code Walkthrough

[`scripts/verify-cutoff.js`](./scripts/verify-cutoff.js) is deliberately kept flat and readable so that both physicists and software engineers can trace every constant and unit conversion directly:

| Code Block / Symbol | Role & Calculation | Design Rationale & Physical Basis |
| :--- | :--- | :--- |
| `"use strict";`, zero dependencies | Runs on plain Node.js built-ins only | No `npm install` needed; anyone can clone and reproduce the output |
| Physical constants (`C`, `H`, `HBAR`, `MEV_TO_J`, `FM`, `HBAR_C_MEV_FM`) | Post-2019 SI exact base values (`c`, `h`, `e`) written as plain numeric literals | Avoids JavaScript numeric separators (`_`) to prevent digit-reading mistakes and simplify porting to other languages |
| EM vacuum constants (`MU_0`, `EPS_0`, `Z0`) | `MU_0 = 4 * Math.PI * 1e-7`, `EPS_0 = 1 / (MU_0 * C * C)`, `Z0 = Math.sqrt(MU_0 / EPS_0)` | Uses electromagnetic symbols instead of circuit names (`L0`/`C0`) to avoid confusion. Since experimental $\mu_0, \varepsilon_0$ carry ~9–10 significant digits, IEEE 754 double precision (~15–17 digits) provides ample headroom |
| CLI parsing & validation (`R0_fm`, `beta`, `mu_r`) | Reads `[R0_fm] [beta=v_ph/c] [mu_r]` from `process.argv.slice(2)` (defaults: `1.0, 1.0, 1.0`) | Rejects non-finite or non-positive inputs via `Number.isFinite`; enforces `eps_r = 1 / (beta * beta * mu_r)` so phase velocity stays fixed at $v_{\mathrm{ph}} = \beta c$ |
| `relError(a, b)` helper | Computes `Math.abs(a - b) / Math.abs(b)` | Automates inverse-formula sanity checks against double-precision rounding (~$10^{-16}$) |
| `MODES` array & Section `[1]` | Stores eigenvalues $x = k_\perp R_0$ ($\mathrm{TE}_{11}$: `1.841183781340659`, $\mathrm{TM}_{01}$: `2.404825557695773`, 1D slab: `Math.PI`) and outputs $\omega_c, f_c, \hbar\omega_c, \xi_0$ | Checks that for $\beta = 1$, the zero-frequency decay length $\xi_0 = 1/k_\perp$ matches the reduced Compton wavelength $\bar{\lambda}_C = \hbar c / (\hbar\omega_c)$ |
| `ratios` sweep & Section `[2]` | Sweeps `omega/omega_c = [0.0, 0.5, 0.9, 0.99, 1.0, 1.2, 1.5, 2.0]` for $\mathrm{TE}_{11}$ across three branches | Reports $\kappa, \xi = 1/\kappa$, and $e^{-\kappa \cdot 1\mathrm{fm}}$ for `r < 1` (cutoff), boundary values at `r === 1`, and real wavenumber $k$ for `r > 1` (propagating) |
| Equivalent circuit & color-dielectric sweep (Section `[3]`) | Scales vacuum constants to $\mu_{\mathrm{eff}} = \mu_r \mu_0$, $\varepsilon_{\mathrm{eff}} = \varepsilon_r \varepsilon_0$, mapping to $L_{\mathrm{eff}}, C_{\mathrm{eff}}, L_p$ at $g = 1$ | Verifies four round-trip checks (`v_ph`, `Z_eff`, `omega_c`, `k_perp`) and sweeps `MU_R_SWEEP = [1, 10, 100, 1000, 1000000]` under $\mu_r \varepsilon_r = 1$ to show $\Gamma \to +1$ with invariant `Ec [MeV]` |

The core constants and electromagnetic-to-transmission-line mapping read as follows:

```js
// Physical constants (no numeric separators; 2019 SI baseline)
const C = 299792458; // speed of light [m/s]
const H = 6.62607015e-34; // Planck constant [J·s]
const HBAR = H / (2 * Math.PI); // reduced Planck constant [J·s]
const MEV_TO_J = 1.602176634e-13; // 1 MeV [J]
const FM = 1e-15; // 1 fm [m]

// Electromagnetic vacuum constants (U(1) free space)
const MU_0 = 4 * Math.PI * 1e-7; // vacuum permeability [H/m] (9-10 digits match post-2019 SI)
const EPS_0 = 1 / (MU_0 * C * C); // vacuum permittivity [F/m]
const Z0 = Math.sqrt(MU_0 / EPS_0); // free-space wave impedance [ohm]

// Effective medium constants -> distributed line parameters for unit geometric factor g = 1
const mu_eff = mu_r * MU_0;
const eps_eff = eps_r * EPS_0;
const L_eff = mu_eff; // [H/m]
const C_eff = eps_eff; // [F/m]
const L_p = L_eff / (te11.kPerp_mInv * te11.kPerp_mInv); // shunt inductance [H·m]
```

### A.3 Usage

Run from the repository root in PowerShell (or any shell):

```powershell
# Default parameters (R0 = 1.0 fm, v_ph = c, mu_r = 1.0)
node scripts/verify-cutoff.js

# Custom radius example (R0 = 0.84 fm, v_ph = c, mu_r = 1.0)
node scripts/verify-cutoff.js 0.84

# Custom radius and phase velocity example (R0 = 1.0 fm, v_ph = 0.8 c, mu_r = 1.0)
node scripts/verify-cutoff.js 1.0 0.8

# Color-dielectric relative permeability example (R0 = 1.0 fm, v_ph = c, mu_r = 100 -> eps_r = 0.01)
node scripts/verify-cutoff.js 1.0 1.0 100
```

### A.4 Verified Output (Node.js `v26.15.1` / Default: `R0 = 1.0 fm`, `v_ph = c`, `mu_r = 1.0`)

```text
=== Yang-Mills NLTL v0.2.0-draft | Section 5.2.2 Verification ===
Input: R0 = 1.0000 fm, v_ph/c = 1.0000, mu_r = 1.0000, hbar*c = 197.326980 MeV·fm

[1] Cutoff quantities and zero-frequency decay length (omega -> 0)
Mode                k_perp [fm^-1]  omega_c [rad/s]     f_c [Hz]   Ec [MeV]  xi_0 [fm]     relErr
TE11 (circular)             1.8412       5.5197e+23   8.7849e+22     363.32     0.5431    0.00e+0
TM01 (circular)             2.4048       7.2095e+23   1.1474e+23     474.54     0.4158    0.00e+0
1D slab (width R0)          3.1416       9.4183e+23   1.4990e+23     619.92     0.3183    0.00e+0

[2] Dispersion relation sweep (base: TE11 (circular), Ec = 363.32 MeV)
ratio  regime        E [MeV]  k [fm^-1]  kappa [fm^-1]    xi [fm]  exp(-kappa*1fm)
 0.00  cutoff           0.00          -         1.8412     0.5431         1.586e-1
 0.50  cutoff         181.66          -         1.5945     0.6272         2.030e-1
 0.90  cutoff         326.98          -         0.8026     1.2460         4.482e-1
 0.99  cutoff         359.68          -         0.2597     3.8501         7.713e-1
 1.00  threshold      363.32     0.0000         0.0000   Infinity         1.000e+0
 1.20  propagating    435.98     1.2213              -          -                -
 1.50  propagating    544.97     2.0585              -          -                -
 2.00  propagating    726.63     3.1890              -          -                -

[3] EM vacuum constants (mu_0, eps_0, Z0) and color-dielectric ratios
  U(1) vacuum constants: mu_0 = 1.2566e-6 H/m, eps_0 = 8.8542e-12 F/m, Z0 = sqrt(mu_0/eps_0) = 376.7303 ohm
  Active medium (input): mu_r = 1.0000, eps_r = 1.0000 (mu_r*eps_r = 1.0000)
    mu_eff  = mu_r * mu_0         = 1.2566e-6 H/m
    eps_eff = eps_r * eps_0       = 8.8542e-12 F/m
    L_eff   = mu_eff (g = 1)      = 1.2566e-6 H/m
    C_eff   = eps_eff (g = 1)     = 8.8542e-12 F/m
    Z_eff   = sqrt(L_eff/C_eff)   = 376.7303 ohm (Z_eff/Z0 = 1.0000)
    L_p     = L_eff / k_perp^2    = 3.7069e-37 H·m
    relErr: v_ph=0.00e+0, Z_eff=0.00e+0, omega_c=1.22e-16, k_perp=0.00e+0

  Color-dielectric sweep (Lorentz-invariant vacuum: mu_r * eps_r = 1, v_ph = c)
       mu_r      eps_r   Z_eff/Z0  Z_eff [ohm]     Gamma  Ec [MeV]
       1e+0       1e+0       1e+0     3.767e+2  0.000000    363.32
       1e+1       1e-1       1e+1     3.767e+3  0.818182    363.32
       1e+2       1e-2       1e+2     3.767e+4  0.980198    363.32
       1e+3       1e-3       1e+3     3.767e+5  0.998002    363.32
       1e+6       1e-6       1e+6     3.767e+8  0.999998    363.32
```

*Note: Running with `mu_r = 100` (`node scripts/verify-cutoff.js 1.0 1.0 100`) yields `eps_r = 0.0100`, `mu_eff = 1.2566e-4 H/m`, `eps_eff = 8.8542e-14 F/m`, `Z_eff = 37673.0313 ohm` (`Z_eff/Z0 = 100.0000`), `L_p = 3.7069e-35 H·m`, and `relErr: v_ph=0.00e+0, Z_eff=1.93e-16, omega_c=1.22e-16, k_perp=0.00e+0` — consistent within double-precision rounding (on the order of $10^{-16}$).*

### A.5 Key Observations

- Section `[1]` reproduces the illustrative cutoff energies from Section 5.2.2 (`TE11`: ~`363 MeV`, `TM01`: ~`475 MeV`, `1D slab`: ~`620 MeV`), and confirms that the zero-frequency decay length $\xi_0 = 1/k_\perp$ matches the reduced Compton wavelength $\bar{\lambda}_C = \hbar c / (\hbar\omega_c)$.
- Section `[2]` shows the transition across the cutoff threshold: for `ratio < 1`, the decay length $\xi$ grows as $\omega \to \omega_c$, diverges at `ratio = 1.00`, and transitions into a real propagating wavenumber $k$ for `ratio > 1`.
- In Section `[3]`, `mu_0`, `eps_0`, and `Z0 = sqrt(mu_0/eps_0)` (~`376.7303 ohm`) are the fundamental electromagnetic ($U(1)$ free-space) vacuum constants. Scaling them by the relative ratios ($\mu_r,\; \varepsilon_r$) gives the effective medium constants $\mu_{\mathrm{eff}} = \mu_r \mu_0$ and $\varepsilon_{\mathrm{eff}} = \varepsilon_r \varepsilon_0$, which map to the distributed transmission-line parameters $L_{\mathrm{eff}} = \mu_{\mathrm{eff}}$ and $C_{\mathrm{eff}} = \varepsilon_{\mathrm{eff}}$ for unit geometric factor $g = 1$ (unit-square cross section). Strong-interaction ($SU(N)$) fields do not possess a fixed SI ohm unit; confinement is captured by the Lorentz-invariant color-dielectric limit $\mu_r \varepsilon_r = 1$ with $\mu_r \to \infty$ and $\varepsilon_r \to 0$, where $Z_{\mathrm{eff}} / Z_0 = \sqrt{\mu_r/\varepsilon_r} = \mu_r = 1/\varepsilon_r$ surges and drives $\Gamma = (Z_{\mathrm{eff}} - Z_0)/(Z_{\mathrm{eff}} + Z_0) \to +1$ (total reflection), while $L_p C_{\mathrm{eff}} = \mu_r \varepsilon_r \mu_0 \varepsilon_0 / k_\perp^2$ keeps $\hbar\omega_c$ invariant.

---

## License and Disclaimer

- **License:** MIT License (see [LICENSE](./LICENSE) for details; free to use with attribution).
- **Disclaimer:** This repository contains an exploratory personal research draft (`v0.2.0-draft`). It does not claim to be a peer-reviewed journal publication or an official proof of the Millennium Prize Problem.