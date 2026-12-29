# A Physical Model of the Yang–Mills Mass Gap via Nonlinear Transmission Lines and Self-Resonance Analogies
### — An Intuitive Guide to "Mass Generation by Confinement" for High School Seniors, and Mathematical Formulation with Calculus and Tensors —

> **Status:** Personal Research Draft (`v0.3.2-draft` / Full preservation of `v0.2.0-draft`, `v0.3.0-draft`, & `v0.3.1-draft` + Re-review revisions & tightened statements) / MIT License  
> **Author:** Yoshiaki Koizumi (SWL: `JA142397` / GitHub: `YoshiakiKoizumija142397`)  
> **Co-authoring, Mathematical Organization & Implementation Verification:** Google Gemini  
> **Peer Review & Structural Review:** Microsoft Windows Copilot (`v0.3.0-draft` onwards)  
> **Key Revisions (v0.2.0 / Post-review):** Added the effective correspondence table between Yang–Mills fields and nonlinear transmission lines, derivation of cutoff angular frequency $\omega_c$ from transverse wavenumber $k_\perp$, distinction between Compton wavelength and confinement size, and energy conservation law for reflection/transmission. Updated the unified verification script `scripts/verify-yang-mills.js` with `algErr` / `res_alg` (algebraic consistency checks), wave amplitude decay ratio `amp(-kappa*1fm)`, color-dielectric sweep and reflection coefficient $\Gamma$ under the constant wave-speed model (`mu_r * eps_r = 1, v = c`), and scope notes for `--R0` and `--mu-r`. Separated the notation for $\Delta_{\mathrm{model}}$ and $\Delta_{\mathrm{YM}}$, and scoped the opening conclusion and 3-model comparisons.  
> **Key Revisions (v0.3.0-draft Additions):** Added **Chapter 6**, covering the prohibition of perpetual motion machines and "presence/absence of a power supply (open dissipative vs. ideal conservative systems)," role allocation among Intuitive Model A (Esaki diode oscillator), Intuitive Model B (crystal / germanium radio), and the Primary Model (ideal lossless NLTL with varactor $C_d(V)$ and Josephson junction $L_d(I)$), and evaluation metrics for the discrete ladder circuit (periodic boundary conditions and leapfrog method).  
> **Key Revisions (v0.3.1-draft Strict Peer-Review Revisions):** Unified the definitions of nonlinear capacitance and inductance across Chapters 5 and 6 to differential capacitance $C_d(V)=dQ/dV$ and differential inductance $L_d(I)=d\Phi/dI$. Updated the varactor update in `scripts/nltl-conservative-sim.js` to a **charge-conserving scheme ($Q \leftrightarrow V$ analytical inverse)**, removed direct phase (`phi`) damping in the Josephson model, and added CLI argument validation. Conducted amplitude sweeps, `dt` convergence tests, system-size (`N`) dependence, and long-time (`T`) evolution tests under ideal lossless conditions, **clearly distinguishing self-focusing (nonlinear dispersion suppression) from true self-localization**. Also fixed relative links, table numbering, and phrasing in Appendix A.  
> **Key Revisions (v0.3.2-draft Re-review Revisions):** Scoped the conclusion on self-localization so as not to assert non-existence in infinite space ("insufficient numerical evidence for sustained self-localization within the tested initial conditions and finite periodic system; existence/non-existence in infinite space remains undetermined"). Restricted the energy-error convergence phrasing to "a trend consistent with second-order accuracy" achieved via a major improvement from the updated scheme. Explicitly added the Josephson differential inductance $L_d(I)=\frac{\Phi_0}{2\pi I_c\cos\varphi}$, noted the zero-frequency uniform mode of periodic LC ladders, noted the limitations of the circular center-of-mass width $X(t)$, clarified that $\omega_{\mathrm{NLTL}}(A)$ is defined for future FFT verification, and specified the per-model scope of `--R` and `--G`.  
> **Japanese Version:** [README.md](./README.md)

---

## Repository Structure

```text
yang-mills-transmission-line-model/
├── LICENSE                        # MIT License
├── README.md                      # Japanese draft (includes Appendix A)
├── README.en.md                   # English draft (includes Appendix A)
└── scripts/
    ├── verify-yang-mills.js       # Unified verification script (cutoff / color-dielectric sweep / sphere vs. tube variational comparison)
    └── nltl-conservative-sim.js   # Conservative / weakly-dissipative NLTL verification script (linear / varactor / josephson)

```

---

## Introduction: In a Nutshell

The core analogy explored in this draft can be summarized in a single sentence:

> **"Massless waves confined by appropriate boundary conditions can acquire a positive lowest excitation energy. This energy can be interpreted as an effective mass. In this study, we examine this mechanism as an analogy for the Yang–Mills mass gap."**

*Note:* **Chapters 1–4** offer an intuitive explanation accessible with high-school physics knowledge. **Chapter 5** presents a university-level mathematical formulation using calculus, tensors, and partial differential equations. **Chapter 6** covers the nonlinear transmission line (NLTL) and self-oscillation/self-resonance analogy specifications and numerical simulation results added and refined in `v0.3.0-draft`–`v0.3.2-draft`. **Appendix A** describes the purpose, usage, and numerical outputs of the unified verification script alongside a comparison of the three physical models. High-school students are encouraged to start with Chapters 1–4 (and Appendix A.1 / A.4).

---

## Chapter 1: What Is the Mystery? (Light vs. the "Strong Force")

Two fundamental forces taught in high-school physics behave very differently:

* **Light (Electromagnetism / $U(1)$ Theory):**
The particle of light (photon) has **zero** mass. Because photons do not collide with and obstruct one another (*classical approximation ignoring higher-order processes in QED*), even arbitrarily weak (low-energy) light can travel across the universe forever.
* **The "Strong Force" Inside Atomic Nuclei ($SU(N)$ Theory):**
Positively charged protons at the center of an atom repel each other electrically, yet they stay tightly bound together. The waves carrying this "strong force" (gluons) also have **zero** mass in their original blueprint (equations).

In reality, however, strong-force waves cannot freely escape outside the atomic nucleus; they behave as if "a certain minimum energy barrier (mass wall) must be overcome before they can appear."

How does a positive minimum energy barrier (mass gap) emerge from a fundamentally massless theory? This is the **Yang–Mills mass gap problem ($\Delta_{\mathrm{YM}} > 0$)**. (*While gluon confinement and the mass gap are deeply related, they are not strictly the same mathematical statement.*)

---

## Chapter 2: An Analogy with Electrical Cables (Transmission Lines)

Why can light travel arbitrarily far while the strong force stays confined? An analogy with electrical cables (transmission lines) makes this intuitive.

1. **Cable for Light = Straight, Ideal Linear Cable**
Even when a signal (wave) passes through, the cable's properties remain unchanged. With nothing to cause reflections, even the weakest wave passes straight through. The "minimum barrier (mass)" is zero.
2. **Cable for the Strong Force = Special Cable That Builds a "Wall" Where Energy Gathers**
Strong-force waves **strongly intertwine with one another (self-interaction)**.
When waves gather in a narrow region (radius $R_0 \approx 1\text{ fm}$), the cable's electrical resistance to wave propagation (impedance) spikes sharply, creating an **"invisible wall akin to total internal reflection"** at the boundary.
3. **Confinement and Standing Waves (Self-Resonance)**
Inside a narrow space surrounded by mirror-like walls, just like a guitar string or resonance in an air column, only "standing waves (resonant modes)" that fit the size of the space can survive. The wave cannot escape and stays confined.

---

## Chapter 3: Why Does Confinement Become Mass? (Formulas and Proton-Scale Numbers)

We can estimate the actual numbers using just four familiar high-school physics formulas.

### 1. The Four Formulas

* **Fundamental wave equation:** $c = \lambda\nu$ (speed of light $c$ = wavelength $\lambda \times$ frequency $\nu$)
* **Frequency:** $\nu = c / \lambda$
* **Energy of a light (wave) quantum:** $E = h\nu = hc / \lambda$ ($h$: Planck constant)
* **Mass–energy equivalence:** $E = mc^2$ (Einstein's relation)

When a wave is confined to an extremely narrow space, its **wavelength $\lambda$** becomes very short.

Consequently, its **frequency $\nu = c/\lambda$** skyrockets, its energy $E = h\nu$ becomes large, and via $E = mc^2$ this can be interpreted as an **effective mass $m$**.

### 2. Plugging in Proton (Hydrogen Nucleus) Numbers

Let us estimate using the approximate size and mass of a single proton ($c \approx 3.00 \times 10^8\text{ m/s}$, $hc \approx 1240\text{ MeV}\cdot\text{fm}$, $1\text{ fm} = 10^{-15}\text{ m}$). *Note: The proton mass of `938 MeV` is the mass of a real hadron containing quarks, not the mass gap of pure Yang–Mills theory itself.*

* **Confinement size:** $\approx 0.85\text{–}1\text{ fm}$ ($10^{-15}\text{ m}$, roughly 1/100,000 the size of an atom)
* **Reference mass-energy:** $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$)
* **Wavelength:** $\lambda \approx hc / E \approx 1240\text{ MeV}\cdot\text{fm} / 938\text{ MeV} \approx$ **1.32 fm** ($\approx 1.3 \times 10^{-15}\text{ m}$)
* **Frequency:** $\nu = c / \lambda \approx (3.00 \times 10^8\text{ m/s}) / (1.32 \times 10^{-15}\text{ m}) \approx$ **2.27 × 10²³ Hz**

| Physical Quantity | Formula / Estimate | Intuitive Picture |
| --- | --- | --- |
| **Confinement size** | $\approx 0.85\text{–}1\text{ fm}$ ($10^{-15}\text{ m}$) | If an atom ($\sim 10^{-10}\text{ m}$) is a stadium, the nucleus is a marble inside |
| **Wavelength ($\lambda$)** | $\lambda \approx hc / E \approx 1240 / 938 \approx 1.3\text{ fm}$ | Ultra-short wave on the scale of one quadrillionth of a meter |
| **Frequency ($\nu$)** | $\nu = c / \lambda \approx 2.3 \times 10^{23}\text{ Hz}$ | 9 orders of magnitude higher than visible light ($\sim 5 \times 10^{14}\text{ Hz}$) |
| **Energy equivalent ($E=mc^2$)** | $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$) | ~375 million times the energy of one visible-light photon ($\sim 2.5\text{ eV}$) |

---

## Chapter 4: How Should We Think About Differences of Several to Tens of Percent?

The simple estimate (Compton wavelength $\lambda \approx 1.32\text{ fm}$) and the experimentally measured proton charge radius ($\approx 0.84\text{–}0.88\text{ fm}$) are different physical quantities and differ by tens of percent even in a direct comparison. Rather than treating this numerical closeness as a proof of the theory, we treat it as an order-of-magnitude check:

1. **Geometry and boundary conditions introduce factors like $\pi$ and $2$**
Just as the wavelength formula for a guitar string or air column shifts by factors of 2 or 4 depending on whether the ends are fixed or open, switching between a sphere and a cylinder easily changes results by tens of percent.
2. **Bold simplification to "a single cable"**
Inside a real proton, three quarks and countless gluons interact in complex ways. Here we simplify aggressively to isolate the core mechanism.
3. **Matching the order of magnitude ($10^{-15}\text{ m}$) and mechanism comes first**
This exploratory draft (`v0.3.2-draft`) focuses on organizing the nuclear scale ($10^{-15}\text{ m}$ rather than the atomic scale $10^{-10}\text{ m}$) and the mechanism by which an effective gap arises.

> ### Column: What Length Is the "~1.3 fm" in Chapter 3? (Compton Wavelength)
> 
> 
> The value $\lambda = hc / E \approx 1.32\text{ fm}$ computed in Chapter 3 is the **Compton wavelength** of a wave carrying the energy of a single proton ($938\text{ MeV}$).
> The "size of the confining box," however, differs by a geometric factor depending on boundary conditions. For example, in a 1D box with reflecting walls at both ends, the fundamental standing wave fits half a wavelength inside, giving a box length of $L = \lambda / 2 \approx 0.66\text{ fm}$.
> The actual proton charge radius ($\approx 0.84\text{ fm}$) and the Compton wavelength ($\approx 1.32\text{ fm}$) are distinct quantities, but they belong to the same nuclear scale ($10^{-15}\text{ m}$).

---

## Chapter 5: Mathematical Formulation (Calculus, Tensors, NLTL, and the Mass Gap)

*Note: This chapter uses university-level calculus, tensors, partial differential equations, and action integrals. High-school students may skip it.*

### 5.1 Yang–Mills Action and Field Strength Tensor

With Minkowski metric $\eta_{\mu\nu} = \mathrm{diag}(+1, -1, -1, -1)$ and generators $T^a$ of the non-Abelian Lie group $SU(N)$ ($[T^a, T^b] = i f^{abc} T^c$, $\mathrm{Tr}(T^a T^b) = \frac{1}{2}\delta^{ab}$), we define the gauge field $A_\mu = A_\mu^a T^a$ and covariant derivative as:

$$D_\mu = \partial_\mu - i g A_\mu, \qquad F_{\mu\nu} = F_{\mu\nu}^a T^a = \partial_\mu A_\nu - \partial_\nu A_\mu - i g [A_\mu, A_\nu]$$

In component form:

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

The Yang–Mills action $S_{\mathrm{YM}}$ and equation of motion are:

$$S_{\mathrm{YM}} = -\frac{1}{4} \int d^4x \, F_{\mu\nu}^a F^{a,\mu\nu} = -\frac{1}{2} \int d^4x \, \mathrm{Tr}(F_{\mu\nu} F^{\mu\nu})$$

$$(D_\mu F^{\mu\nu})^a = \partial_\mu F^{a,\mu\nu} + g f^{abc} A_\mu^b F^{c,\mu\nu} = 0$$

In Abelian electromagnetism $U(1)$, the structure constants vanish ($f^{abc} = 0$), yielding linear wave equations. In non-Abelian $SU(N)$ ($N \ge 2$), the nonlinear self-interaction term $g f^{abc} A_\mu^b F^{c,\mu\nu}$ appears.

### 5.2 Nonlinear Transmission Line (NLTL) PDEs and Correspondence with Yang–Mills Fields

To maintain mathematical consistency with the discrete circuit model in Chapter 6, we introduce the **flux linkage per unit length $\Phi(I, x)$** and **charge per unit length $Q(V, x)$**, defining the **differential inductance $L_d$** and **differential capacitance $C_d$** as:

$$L_d(I, x) = \frac{\partial \Phi(I, x)}{\partial I}, \qquad C_d(V, x) = \frac{\partial Q(V, x)}{\partial V}$$

The 1D nonlinear telegrapher's equations are then given by:

$$-\frac{\partial V(x,t)}{\partial x} = \frac{\partial \Phi(I, x)}{\partial t} + R(I, x)\, I(x,t) = L_d(I, x)\frac{\partial I}{\partial t} + R(I, x)\, I(x,t)$$

$$-\frac{\partial I(x,t)}{\partial x} = \frac{\partial Q(V, x)}{\partial t} + G(V, x)\, V(x,t) = C_d(V, x)\frac{\partial V}{\partial t} + G(V, x)\, V(x,t)$$

*Note:* In the lossless limit ($R=0, G=0$) under local small-signal linearization ($L_{\mathrm{eff}} = L_d, C_{\mathrm{eff}} = C_d$ evaluated at an operating point), the effective phase velocity $v_{\mathrm{ph}}$ and characteristic impedance $Z_0$ are given by the relations below. The propagation speed of finite-amplitude waves is not generally given by $1/\sqrt{L_d C_d}$.

$$v_{\mathrm{ph}}(x, \mathcal{E}) = \frac{1}{\sqrt{L_{\mathrm{eff}}(x, \mathcal{E})\, C_{\mathrm{eff}}(x, \mathcal{E})}}, \qquad Z_0(x, \mathcal{E}) = \sqrt{\frac{L_{\mathrm{eff}}(x, \mathcal{E})}{C_{\mathrm{eff}}(x, \mathcal{E})}}$$

The reflection coefficient $\Gamma$ and transmission coefficient $\mathcal{T}$ at a boundary ($\lvert x \rvert \sim R_0$) are:

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \mathcal{T} = \frac{2 Z_2}{Z_2 + Z_1}$$

For a positive real incident impedance $Z_1 > 0$, energy conservation generally reads (in a purely reactive cutoff region $Z_2 = i X_2$, $\mathrm{Re}(Z_2) = 0$ gives total reflection $\lvert \Gamma \rvert = 1$):

$$\lvert \Gamma \rvert^2 + \frac{Z_1\,\mathrm{Re}(Z_2)}{\lvert Z_2 \rvert^2}\lvert \mathcal{T} \rvert^2 = 1$$

#### 5.2.1 Effective Correspondence Table: Yang–Mills Fields vs. NLTL Model

This is an **effective analog correspondence table** for building physical intuition, not a strict mathematical isomorphism.

| Yang–Mills Theory ($SU(N)$ Gauge Field) | NLTL / Waveguide Model | Physical Role & Notes |
| --- | --- | --- |
| Color electric field $E_i^a = F_{0i}^a$ | Line voltage $V(x,t)$ | Corresponds to electric energy stored in shunt capacitance $C_d$ |
| Color magnetic field $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ | Line current $I(x,t)$ | Corresponds to magnetic flux energy in series inductance $L_d$ |
| Abelian limit ($U(1)$, $f^{abc} = 0$) | Linear lossless line ($L, C = \mathrm{const}$) | No self-interaction; gapless free propagation at all frequencies |
| Non-Abelian self-interaction $g f^{abc} A_\mu^b F^{c,\mu\nu}$ | Nonlinear differential parameters $L_d(I,x),\; C_d(V,x)$ | Effective constants ($\mu_{\mathrm{eff}}, \varepsilon_{\mathrm{eff}}$) vary with field strength/scale |
| Infrared coupling growth / color-dielectric vacuum | Sharp rise in characteristic impedance $Z_0(x, \mathcal{E})$ | Effective picture yielding $\Gamma \to +1$ under constant wave speed ($v=c$) |
| Flux-tube radius $R_0 \sim 1\text{ fm}$ | Waveguide cross-section & transverse wavenumber $k_\perp$ | Transverse confinement sets the cutoff condition |
| Mass gap $\Delta_{\mathrm{YM}} > 0$ | Effective cutoff $\Delta_{\mathrm{model}} = \hbar \omega_c > 0$ | Correspondence $\Delta_{\mathrm{model}} \stackrel{?}{\longleftrightarrow} \Delta_{\mathrm{YM}}$ is an unproven open question |
| Correlation length (screening length) $\xi = \hbar c / \Delta$ | Evanescent decay length $1/\kappa$ | Distance over which amplitude $\psi(x) \propto e^{-\kappa \lvert x \rvert}$ decays in cutoff |

> **Connection to the Constant Wave-Speed Model (Effective Color-Dielectric Model):**
> Under the fixed wave-speed condition ($\varepsilon_{\mathrm{eff}} \mu_{\mathrm{eff}} = 1/c^2$), if the color permittivity vanishes at large distances ($\varepsilon_{\mathrm{eff}} \to 0$), then the color permeability diverges ($\mu_{\mathrm{eff}} \to \infty$). In transmission-line terms, $Z_0 \to \infty$ while preserving $v = c$, so $\Gamma = (Z_2 - Z_1)/(Z_2 + Z_1) \to +1$. (*Note: $\varepsilon_{\mathrm{eff}}\mu_{\mathrm{eff}} = 1/c^2$ preserves wave speed $c$ but does not guarantee Lorentz invariance of the full theory.*)

#### 5.2.2 Deriving Cutoff Angular Frequency $\omega_c$ from Transverse Wavenumber $k_\perp$

In a locally uniform waveguide (radius $R_0$) whose transverse eigenvalue satisfies $-\nabla_\perp^2 \chi_\perp = k_\perp^2 \chi_\perp$ ($k_\perp > 0$), the axial profile $\phi(x)$ obeys:

$$\frac{d^2 \phi}{dx^2} + \left(\omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} - k_\perp^2\right)\phi = 0$$

For specific modes (such as TE modes) in a 1D equivalent-circuit model, this matches a lossless LC line with an added **shunt inductance $L_p$** (units $\text{H}\cdot\text{m}$, $k_\perp^2 \equiv L_{\mathrm{eff}}/L_p$). Setting $k = 0$ yields the **cutoff angular frequency $\omega_c$**:

$$\omega_c = \frac{k_\perp}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}} = v_{\mathrm{ph}} k_\perp = \frac{1}{\sqrt{L_p C_{\mathrm{eff}}}} > 0$$

With $v_{\mathrm{ph}} = c$, $E = \hbar\omega$, $p = \hbar k$, and $m_{\mathrm{eff}} c^2 = \hbar\omega_c$, this matches the relativistic dispersion relation:

$$\omega^2 = (v_{\mathrm{ph}} k)^2 + \omega_c^2 \quad \Longleftrightarrow \quad E^2 = (pc)^2 + \left(m_{\mathrm{eff}} c^2\right)^2$$

### 5.3 Distinguishing Confined-Mode Eigenvalues from the Mass Gap ($\Delta_{\mathrm{model}}$ vs. $\Delta_{\mathrm{YM}}$)

We define the lowest excitation energy (effective gap) of the waveguide/cavity model as:

$$\Delta_{\mathrm{model}} = \hbar \omega_c = \frac{hc}{\lambda_{\max}} > 0, \qquad m_{\mathrm{eff}} = \frac{\Delta_{\mathrm{model}}}{c^2} > 0$$

In contrast, the mass gap of quantum Yang–Mills theory is defined from the lower bound of the spectrum of the Hamiltonian $\hat{H}$ on the physical Hilbert space $\mathcal{H}_\perp$ orthogonal to the vacuum:

$$\Delta_{\mathrm{YM}} = \inf \mathrm{Spec}(\hat{H}\vert_{\mathcal{H}_\perp}) - E_0$$

The correspondence $\Delta_{\mathrm{model}} \stackrel{?}{\longleftrightarrow} \Delta_{\mathrm{YM}}$ is a **subject for future research, not an established equality**.

### 5.4 Mathematical Challenges Toward a Rigorous Proof (Millennium Prize Perspective)

1. **Axioms of Constructive QFT:** Construct Schwinger functions $S_n$ in 4D spacetime satisfying the Osterwalder–Schrader axioms.
2. **Spectral Gap of the Hamiltonian:** Prove a strictly positive lower bound $\Delta_{\mathrm{YM}} > 0$ above the ground state on the physical Hilbert space (*distinguishing the pure Yang–Mills mass gap problem from quark-containing proton bag models*).
3. **Continuum Limit and Non-Perturbative Confinement:** Show that $\Delta_{\mathrm{YM}} > 0$ and dynamical scale generation from non-Abelian self-interaction survive in the continuum ($a \to 0$) and infinite-volume limits.

---

## Chapter 6: `v0.3.2-draft` Extended Specification — Ideal Lossless NLTL and Self-Resonance Analogy

In Chapter 5, we examined cutoffs and the effective gap ($\Delta_{\mathrm{model}}$) induced by external boundary conditions. In Chapter 6, we numerically investigate whether localized structures can form purely through nonlinearity in a periodic NLTL without external reflecting walls.

> **Important (Difference in Spectral Structure):** The waveguide cutoff in Chapter 5 and the periodic LC ladder in Chapter 6 have different spectral structures. A periodic LC ladder normally possesses a **zero-frequency uniform mode**; therefore, obtaining a lowest nonzero eigenfrequency in a finite system cannot be directly interpreted as a positive mass gap ($\Delta_{\mathrm{model}} > 0$ or $\Delta_{\mathrm{YM}} > 0$).

### 6.1 Prohibition of Perpetual Motion and Clarification of "Power Supply"

To avoid confusing "sustained oscillation/localization without a power supply" with a perpetual motion machine, we clearly distinguish real circuits from ideal conservative systems:

| Category | External Power | Resistance (Loss) | Energy Balance | Physical / Engineering Interpretation |
| --- | --- | --- | --- | --- |
| **Real oscillator circuit** | Yes | Yes ($R > 0$) | Power supplied = heat dissipation + radiation | Open dissipative system; continuous external energy input is required for sustained oscillation. |
| **Perpetual motion (impossible)** | No | Yes | Consumed energy reappears | Impossible because it violates thermodynamics. |
| **Ideal conservative system** | No | Zero ($R = 0$) | Always constant ($E = \text{const.}$) | No work extracted externally; initial energy $E$ stays inside (Hamiltonian system). |

* In **real electronic circuits**, stored energy decreases due to losses or external output unless continuously supplied. However, transient oscillation from initial stored energy (e.g., a charged capacitor connected to an inductor) occurs even without an external power supply.
* In an **ideal conservative system**, total energy is conserved, but **spatial localization or sustained periodic oscillation still requires separate verification** (energy may redistribute across many modes).
* Quantum computers in vacuum (trapped-ion, neutral-atom, or superconducting qubits) approximate conservative systems in their ideal Hamiltonian description, but real hardware still involves laser drives, environmental coupling, and decoherence.

### 6.2 Model Composition and Role Allocation

Among infinitely many circuit topologies, we divide our investigation into three roles based on **conservativeness, symmetry/threshold, and self-oscillation/self-resonance vs. external drive**:

| Role | Model Name | Circuit Elements | Power / Drive | Conservativeness | Primary Purpose |
| --- | --- | --- | --- | --- | --- |
| **Intuitive Model A** | **Esaki diode oscillator** | Tunnel diode (N-shaped negative resistance) + LC | DC bias required (e.g., ~0.1–0.3 V) | Dissipative (limit cycle) | Understanding minimal (2-terminal) self-oscillation and frequency selection |
| **Intuitive Model B** | **Crystal (germanium) radio** | LC tuning circuit + Ge diode (detector) | Battery-free (driven by external radio waves) | Open, driven dissipative | Intuition for frequency selection (LC tuning) and nonlinear detection |
| **Primary Model** | **Ideal lossless NLTL** | **Varactor $C_d(V)$** / **Josephson junction $L_d(I)$** | **No power supply** (initial pulse only) | **Ideal lossless model** ($R=0, G=0$) | Exploring potential self-localization without walls/resistance and defining $\omega_{\mathrm{NLTL}}(A)$ for future verification |

#### (1) Intuitive Model A: Esaki Diode Oscillator (Textbook Model)

* **Role:** While transistors and FETs are widely used in practical oscillators, the Esaki (tunnel) diode is a useful textbook model for understanding self-oscillation driven by quantum-tunneling negative differential resistance.
* **Reference approximation (Van der Pol type):**

$$\frac{d^2 V}{dt^2} - \mu(1 - V^2)\frac{dV}{dt} + \omega_0^2 V = 0$$

* Under appropriate conditions, trajectories from non-exceptional initial conditions (excluding the origin) approach a stable limit cycle. The oscillation frequency depends on the nonlinearity and generally differs from the linear natural angular frequency $\omega_0$.

#### (2) Intuitive Model B: Crystal (Germanium) Radio (Externally Driven Model)

* **Role:** Needs no battery (DC supply), but is an **externally driven dissipative system** that receives radio-wave energy via an antenna and dissipates it in an earpiece. It combines frequency selection (LC tuning circuit) with nonlinear detection (germanium diode).

#### (3) Primary Model: Ideal Lossless Nonlinear Transmission Line (NLTL)

* **Exclusion of forward-biased diodes:** The forward $I(V)$ characteristic of an ordinary diode acts as a nonlinear resistance that dissipates energy as heat, so it is excluded from the primary model.
* **Selected nonlinear reactive elements:**
1. **Varactor diode (voltage-dependent differential capacitance $C_d(V)$):**

$$C_d(V) = \frac{dQ}{dV} = \frac{C_0}{\left(1 + \frac{V}{V_b}\right)^m}$$



In an idealized reverse-biased varactor, leakage current and parasitic resistance are neglected to model conservative nonlinearity via voltage-dependent capacitance.
2. **Josephson junction (nonlinear differential inductance $L_d(I)$):**
Operates in the superconducting state ($R=0$). From the current–phase relation $I = I_c \sin\varphi$ and flux linkage $\Phi = \frac{\Phi_0}{2\pi}\varphi$, the local differential inductance ($\cos\varphi \ne 0$) is:

$$L_d(I) = \frac{d\Phi}{dI} = \frac{\Phi_0}{2\pi I_c \cos\varphi}$$



(*Because expressing this purely in terms of current $I$ requires specifying a phase branch, the simulation in Section 6.3 uses the phase variable $\varphi_k$ directly as a state variable.*)



### 6.3 Discrete Ladder Equations and Simulation Implementation

* **Spatial discretization and boundary conditions:** We discretize space into $N$ LC nodes ($k = 0, 1, \dots, N-1$) with **periodic boundary conditions** ($k+1 \equiv (k+1) \bmod N$) to eliminate external reflecting walls.
* **Charge-conserving varactor equations (dimensionless: $L_0 = 1, C_0 = 1, v_0 = 1$):**
$$\frac{dI_k}{dt} = V_k - V_{k+1} - R I_k, \qquad \frac{dQ_k}{dt} = I_{k-1} - I_k - G V_k$$


Under periodic boundaries with $G=0$, total charge $\sum_k Q_k$ is discretely conserved. For $m \ne 1$, the charge $Q(V) = \int_0^V C_d(v)\,dv$ and its inverse $V(Q)$ have closed-form expressions:
$$Q(V) = \frac{V_b}{1 - m}\left[\left(1 + \frac{V}{V_b}\right)^{1-m} - 1\right], \qquad V(Q) = V_b\left[\left(1 + \frac{1 - m}{V_b} Q\right)^{\frac{1}{1-m}} - 1\right]$$


* **Varactor Hamiltonian (lossless):**
$$E = \sum_k \left( \frac{1}{2} I_k^2 + \int_0^{V_k} v C_d(v)\,dv \right) = \text{const.}$$


* **Josephson Hamiltonian (phase variable $\varphi_k$, lossless):**
$$I_k = I_c \sin(\varphi_k - \varphi_{k+1}), \qquad E = \sum_k \left( \frac{1}{2} V_k^2 + I_c\bigl(1 - \cos(\varphi_k - \varphi_{k+1})\bigr) \right) = \text{const.}$$


* **Time integration and initial condition:** We use the staggered leapfrog method with a Gaussian initial pulse $V_k(0) = A \exp\left(-\frac{(k - N/2)^2}{2 w^2}\right)$ centered at $N/2$. The amplitude-dependent characteristic frequency $\omega_{\mathrm{NLTL}}(A)$ is **defined as a target for future FFT verification** and is clearly separated from the quantum spectral gap $\Delta_{\mathrm{YM}}$ and waveguide cutoff $\Delta_{\mathrm{model}}$.

### 6.4 Evaluation Metrics and Criteria for Self-Localization

Because any spatial width $X(t)$ on a finite periodic lattice is automatically finite, **$X(t) < \infty$ alone does not prove self-localization**. Furthermore, the circular center-of-mass width $X(t)$ can **become unstable when counter-propagating wave packets reach opposite sides of the periodic circle**. Future work will combine the inverse participation ratio (IPR), local energy retention, and spatiotemporal energy-density plots.

| Metric | Definition | Caveats for Judging Self-Localization |
| --- | --- | --- |
| **Energy conservation ratio** | $E_{\text{ratio}} = E(T) / E(0)$ | Charge conservation and energy conservation are distinct. Verify convergence toward $1.0$ as $\Delta t$ is refined under $R=0, G=0$. |
| **Spatial width** | Periodic circular standard deviation $X(t)$ around the energy center of mass | May become unstable for split packets or near-uniform distributions; do not interpret raw $X$ directly as nonlinear dispersion strength. |
| **Maximum amplitude ratio** | $\max_k \lvert V_k(T) \rvert / A$ | Must be distinguished from transient peak recovery caused by re-interference across the periodic boundary. |
| **Amplitude dependence** | Waveform and $\omega_{\mathrm{NLTL}}(A)$ across an amplitude-$A$ sweep | FFT analysis has not yet been performed; remains a future verification target. |

### 6.5 Reference: Transfer Functions of Four Elements in Dissipative Systems

For contrast with the ideal lossless NLTL, we summarize simplified models of four elements when used as shunt nonlinear currents $I_{\text{nl}}(V)$ (*actual transistor characteristics depend on terminal conditions and biasing*):

| Element | Transfer Function | Characteristics & Role |
| --- | --- | --- |
| **Diode (forward)** | $I = I_s (e^{V/nV_T} - 1)$ | Smooth but grows exponentially; prone to numerical overflow (dissipative). |
| **BJT (symmetrized)** | $I = 2 I_s \sinh(V/nV_T)$ | Symmetric exponential characteristic (dissipative). |
| **J-FET** | $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$ | Quadratic polynomial; pinch-off voltage $V_P$ acts as an upper bound. |
| **MOSFET** | $I_D = K(V_{GS} - V_{\text{th}})^2 \ (V_{GS} > V_{\text{th}})$ | Quadratic; clear threshold structure (zero below $V_{\text{th}}$). |

### 6.6 Numerical Simulation Results: `scripts/nltl-conservative-sim.js` (`v0.3.1-draft` Run Data)

Using Node.js with dimensionless parameters `width=6 (w=6)`, `Vb=1, m=0.5, Ic=1`, and `R=0, G=0` (ideal lossless condition), we ran four verification tests with the **charge-conserving varactor update ($Q \leftrightarrow V$ analytical inverse)**.

*Note:* `Status = OK` indicates the run completed without abort or `NaN`; it does not imply self-localization or a mass gap. In the current script, `--R` applies only to `linear` and `varactor` (not `josephson`), while `--G` applies to all three models.

#### (1) Amplitude Sweep Under Ideal Lossless Conditions (`R=0, G=0, N=128, dt=0.05, steps=2000, T=100.00`)

```powershell
node scripts/nltl-conservative-sim.js --sweep

```

| Model | amp ($A$) | E(0) | E(T)/E(0) | X(0) | X(T)/X(0) | max|V|(T)/A | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| linear | 0.100 | 0.0532 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.250 | 0.3323 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.500 | 1.3293 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.750 | 2.9910 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.900 | 4.3071 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| varactor | 0.100 | 0.0518 | 1.000009 | 4.261 | 6.4980 | 0.4994 | OK |
| varactor | 0.250 | 0.3121 | 1.000009 | 4.286 | 6.2002 | 0.5009 | OK |
| varactor | 0.500 | 1.1826 | 1.000010 | 4.321 | 5.7564 | 0.5108 | OK |
| varactor | 0.750 | 2.5364 | 1.000012 | 4.351 | 5.3646 | 0.5346 | OK |
| varactor | 0.900 | 3.5576 | 1.000013 | 4.366 | 5.1497 | 0.5495 | OK |
| josephson | 0.100 | 0.0532 | 0.999996 | 4.243 | 6.7204 | 0.4982 | OK |
| josephson | 0.250 | 0.3323 | 0.999996 | 4.243 | 6.7442 | 0.4973 | OK |
| josephson | 0.500 | 1.3293 | 0.999996 | 4.243 | 6.8303 | 0.4934 | OK |
| josephson | 0.750 | 2.9910 | 0.999996 | 4.243 | 6.9764 | 0.4897 | OK |
| josephson | 0.900 | 4.3071 | 0.999995 | 4.243 | 7.0945 | 0.4858 | OK |

#### (2) Time-Step (`dt`) Convergence Test for Varactor (`amp=0.9, N=128, T=100.00`)

In `v0.3.0-draft`, the direct voltage update gave `E(T)/E(0) = 0.994433` (~0.557% loss). Changing to the charge-conserving update produced a major improvement to `1.000013`. Under these conditions, the energy error decreases as `dt` is refined, showing **a trend consistent with second-order accuracy ($O(\Delta t^2)$)**. Confirming the exact convergence order requires smaller time steps, unrounded values, and convergence checks on the numerical solution ($V_k, Q_k, I_k$) itself.

| `dt` | `steps` | `T` | `E(T)/E(0)` | Error `|E(T)/E(0) - 1|` | `X(T)/X(0)` | `max|V|(T)/A` |
| --- | --- | --- | --- | --- | --- | --- |
| `0.05` | `2000` | `100.00` | `1.000013` | `1.3e-5` | `5.1497` | `0.5495` |
| `0.025` | `4000` | `100.00` | `1.000003` | `3.0e-6` | `5.1512` | `0.5500` |
| `0.0125` | `8000` | `100.00` | `1.000001` | `1.0e-6` | `5.1520` | `0.5503` |

#### (3) System-Size (`N`) Dependence Test (`varactor, amp=0.9, dt=0.05, T=100.00`)

| `N` | `E(T)/E(0)` | `X(T)/X(0)` | `max|V|(T)/A` | Interpretation & Caveats |
| --- | --- | --- | --- | --- |
| `128` | `1.000013` | `5.1497` | `0.5495` | Baseline (counter-propagating packets near boundary) |
| `256` | `1.000014` | `5.2880` | `0.5587` | Before reaching boundary (free propagation) |
| `512` | `1.000014` | `24.1588` | `0.5587` | `max|V|/A` matches `N=256`; `X` fluctuates strongly due to circular center-of-mass width behavior |

#### (4) Long-Time (`T`) Evolution Test (`varactor, amp=0.9, N=256, dt=0.05`)

| `T` | `steps` | `E(T)/E(0)` | `X(T)/X(0)` | `max|V|(T)/A` | Interpretation & Caveats |
| --- | --- | --- | --- | --- | --- |
| `100.00` | `2000` | `1.000014` | `5.2880` | `0.5587` | Free propagation |
| `300.00` | `6000` | `1.000042` | `13.8111` | `0.7544` | Consistent with collision/overlap across the periodic boundary |
| `500.00` | `10000` | `0.999206` | `3.7510` | `0.8260` | Consistent with transient peak recovery via constructive interference (periodic recurrence) |

#### (5) Conclusions at the Current Stage

1. **Improvement from the charge-conserving update:** Changing the update scheme substantially reduced energy error under ideal lossless conditions, producing an error-reduction trend consistent with second-order accuracy as `dt` decreases.
2. **Scoped conclusion on self-localization:** Within the tested initial conditions and finite periodic system, **insufficient numerical evidence was obtained to support sustained self-localization**. The observed behavior is consistent with wave-packet splitting, propagation, and re-interference across the periodic boundary. **Existence or non-existence of localized solutions in infinite space remains undetermined.**
3. **Josephson dispersion tendency:** Under the tested conditions, spatial spreading increased with amplitude (`6.7204 → 7.0945`). Detailed analysis of the underlying dispersion mechanism remains for future work.
4. **Weakly dissipative runs (`R, G > 0`):** Because direct damping of the phase variable `phi` was removed from the Josephson model, direct 3-model attenuation comparisons with `R > 0` are omitted.

---

## Appendix A: Unified Numerical Verification Script ([scripts/verify-yang-mills.js](https://www.google.com/search?q=./scripts/verify-yang-mills.js))

### A.1 What Does This Script Verify?

A zero-dependency Node.js script consolidating the earlier `verify-cutoff.js` and `compare-sphere-vs-tube.js`:

1. **PART 1 (`--mode cutoff`):**
Compares cutoff/resonance energies of circular waveguides (`TE11` / `TM01`), rectangular waveguides (`TE10`), cubic cavities (`TE101`), and spherical cavities (scalar / vector) against the proton mass (`938.272 MeV`). Also computes the dispersion relation, **wave amplitude decay ratio `amp(-kappa*1fm)`**, and reflection coefficient **$\Gamma$** for the color-dielectric sweep under the constant wave-speed model (`mu_r * eps_r = 1, v = c`).
2. **PART 2 (`--mode compare`):**
For a given bag constant $B$, compares the variational minima (optimal radius $R^*$, mass, and string tension $\sigma$) of Hypothesis A (Sphere: MIT bag proton / 2-gluon sphere) and Hypothesis B (Tube: `TE11` / `TM01` flux tube).

> **Important Scope Notes from Peer Review:**
> * `algErr` (PART 1) and `res_alg` (PART 2) are **algebraic consistency checks** of identities and stationarity conditions, not independent physical verifications or proofs of the Yang–Mills mass gap.
> * `amp(-kappa*1fm)` is the **wave amplitude decay ratio**, not energy transmittance.
> * `--R0` applies **only to PART 1** and is not used for the variational optimal radii in PART 2.
> * `--mu-r` applies **only to `Active (input)`** and does not alter the fixed 5-point sweep (`MU_R_SWEEP`).
> * Following the 2019 SI redefinition, vacuum permeability `MU_0` is treated as an approximate value rather than an exact defined constant. Finding an optimal radius does not prove physical stability.
> * This script does not directly compute the non-Abelian self-interaction term $g f^{abc} A_\mu^b F^{c,\mu\nu}$; it is an **effective-model checker** taking bag constant $B$, mode eigenvalues, and the tube $1/R^2$ coefficient (`--tube-kappa`) as external inputs.
> 
> 

### A.2 Usage

```powershell
# Run both parts (defaults: R0 = 0.84 fm, B^(1/4) = 145 MeV, Z0 = 1.84)
node scripts/verify-yang-mills.js

# Run PART 1 only (cutoff, dispersion, color-dielectric sweep)
node scripts/verify-yang-mills.js --mode cutoff --R0 0.84

# Run PART 2 only (variational comparison: Hypothesis A sphere vs. Hypothesis B tube)
node scripts/verify-yang-mills.js --mode compare --B14 145 --Z0 1.84 --tube-kappa 1.0

# Show help
node scripts/verify-yang-mills.js --help

```

### A.3 Numerical Output (Default Conditions: `R0 = 0.84 fm`, `B^(1/4) = 145 MeV`, `Z0 = 1.84`)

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
ratio  regime        E [MeV]  k [fm^-1]  kappa [fm^-1]    xi [fm]  amp(-kappa*1fm)
 0.00  cutoff           0.00          -         2.1919     0.4562         1.117e-1
 0.50  cutoff         216.26          -         1.8982     0.5268         1.498e-1
 0.90  cutoff         389.27          -         0.9554     1.0467         3.847e-1
 0.99  cutoff         428.19          -         0.3092     3.2341         7.340e-1
 1.00  threshold      432.52     0.0000         0.0000   Infinity         1.000e+0
 1.20  propagating    519.02     1.4539              -          -                -
 1.50  propagating    648.78     2.4506              -          -                -
 2.00  propagating    865.04     3.7965              -          -                -

[3] EM vacuum constants & color-dielectric sweep (with reflection coeff Gamma)
  Active (input): Z_VACUUM_OHM = 376.7303 ohm, L_eff = 1.2566e-6 H/m, C_eff = 8.8542e-12 F/m, L_p = 2.6156e-37 H*m
  algErr (identity checks): v_ph=0.00e+0, Z_eff=0.00e+0, omega_c=2.04e-16

  Color-dielectric sweep (Constant wave-speed model: mu_r * eps_r = 1, v = c)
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

### A.4 Comparison and Reading of the Three Physical Models

Results at the reference size `R0 = 0.84 fm` can be grouped into **three physical models**:

| Physical Model | Mental Picture | Characteristic Energy (`R0 = 0.84 fm`) | Comparison with Proton Mass (`938.272 MeV`) |
| --- | --- | --- | --- |
| **1. Circular waveguide (tube)** | Thin straw | `432.52 – 564.92 MeV` | **~0.46–0.60×** (lowest under these conditions) |
| **2. Spherical proton cavity (sphere)** | Round marble | `644.53 – 738.00 MeV` (3q variational: `1084.745 MeV`) | **~0.69–0.79×** (variational value matches `p/Delta` avg `~1085 MeV` / ~15.6% above proton) |
| **3. Rectangular waveguide / cubic cavity (box)** | Square pipe / die | `738.00 – 1043.69 MeV` | **~0.79–1.11×** (highest eigenvalues under these conditions) |

* **Scope of comparison:** Even at the same `R0 = 0.84 fm`, a sphere's radius and a cube's side length give different volumes, and the cubic `TE101` mode has one zero mode index. Thus, the ordering above reflects eigenvalue magnitudes *under this specific comparison condition*, not physical stability of the geometries.
* **Reading the color-dielectric sweep:** Increasing `mu_r` from `1` to `10^6` (with $\mu_r \varepsilon_r = 1$) raises `Z_eff` and drives the reflection coefficient **`Gamma` from `0.000000` toward `0.999998`** (a result of the specified impedance model, not a demonstration that color-electric fields in Yang–Mills theory obey the same reflection coefficient).
* **Top priorities moving forward (`v0.3.2-draft` onwards):**
1. Derive the radius-$R$ dependence of the classical Yang–Mills field energy $E_{\mathrm{YM}}[A(R)]$ directly, without assuming external boundaries or a bag constant $B$.
2. In the ideal lossless NLTL of Chapter 6, introduce inverse participation ratio (IPR), spatiotemporal waveform $V_k(t)$ plots, and FFT analysis for $\omega_{\mathrm{NLTL}}(A)$, and explore soliton/breather initial conditions for steady self-localized solutions.



---

## License and Disclaimer

* **License:** MIT License (see [LICENSE](https://www.google.com/search?q=./LICENSE) for details).
* **Disclaimer:** This document is a personal exploratory research draft (`v0.3.2-draft`). It does not claim to be a peer-reviewed paper or an official solution to the Clay Mathematics Institute Millennium Prize Problem.

```