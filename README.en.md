# A Physical Model of the Yang–Mills Mass Gap via Nonlinear Transmission Lines and Self-Resonance Analogies
### — An Intuitive Guide to "Mass Generation by Confinement" for High School Seniors, and Mathematical Formulation with Calculus and Tensors —

> **Status:** Personal Research Draft (`v0.3.0-draft` / Full `v0.2.0-draft` retained + Conservative NLTL & Self-Resonance Specification integrated) / MIT License  
> **Authors:** Yoshiaki Koizumi (SWL: `JA142397` / GitHub: `YoshiakiKoizumija142397`) & Google Gemini (Co-writing and organization)  
> **Key Revisions (v0.2.0 / Post-review):** Organized the effective correspondence table between Yang–Mills fields and nonlinear transmission lines, derivation of the cutoff angular frequency $\omega_c$ from the transverse wavenumber $k_\perp$, distinction between Compton wavelength and confinement size, and energy conservation for reflection and transmission. Updated the integrated verification script `scripts/verify-yang-mills.js` to reflect `algErr` / `res_alg` (algebraic consistency re-checks), wave amplitude decay ratio `amp(-kappa*1fm)`, color-dielectric sweep and reflection coefficient $\Gamma$ under the constant wave-speed model (`mu_r * eps_r = 1, v = c`), and scope notes for `--R0` and `--mu-r`. Separated the notation of $\Delta_{\mathrm{model}}$ and $\Delta_{\mathrm{YM}}$, and refined the opening conclusion and three-model comparison phrasing.  
> **Key Revisions (v0.3.0-draft Additions):** Added **Section 6** in full, clarifying the prohibition of perpetual motion and the distinction of "presence/absence of a power supply (open dissipative vs. ideal conservative systems)," the role division among Intuitive Model A (Esaki diode oscillator: limited practical use, but a textbook model with high mathematical/physical purity), Intuitive Model B (crystal/germanium radio: externally driven/detection model), and the Primary Model (conservative NLTL using varactor $C(V)$ and Josephson junction $L(I)$, excluding forward-biased diodes), as well as evaluation metrics for the discrete ladder circuit (periodic boundary conditions, Leapfrog integration). Further added **Section 6.6** with actual benchmark results from `scripts/nltl-conservative-sim.js` (ideal conservative `R=0, G=0` vs. weakly dissipative `R=0.001, G=0.001`).  
> **Japanese Version:** [README.md](./README.md)

---

## Repository Structure

```text
yang-mills-transmission-line-model/
├── LICENSE                        # MIT License
├── README.md                      # Japanese draft (including Appendix A)
├── README.en.md                   # English draft (including Appendix A)
└── scripts/
    ├── verify-yang-mills.js       # Integrated verification script (cutoff / color-dielectric sweep / sphere vs. tube variational comparison)
    └── nltl-conservative-sim.js   # Conservative / weakly-dissipative NLTL verification script (linear / varactor / josephson)


```

---

## Introduction: In One Sentence

The central analogy explored in this draft can be summarized in a single sentence:

> **"Massless waves confined by appropriate boundary conditions can acquire a positive minimum excitation energy. This energy can be interpreted as an effective mass. In this study, we explore this mechanism as an analogy for the Yang–Mills mass gap."**

*Note:* **Sections 1–4** provide an intuitive explanation accessible with high school physics. **Section 5 onward** presents the mathematical formulation using university-level calculus, tensors, and partial differential equations. **Section 6** contains the specifications and actual measurements added in `v0.3.0-draft` for the nonlinear transmission line (NLTL) and self-resonance analogy (perpetual motion vs. conservative systems, the role of Esaki diodes, etc.). **Appendix A** explains the purpose, usage, latest outputs, and three-model comparison of the integrated verification script. High school students are encouraged to enjoy Sections 1–4 (and Appendix A.1 / A.4) first.

---

## Section 1: What Is the Mystery? (Light vs. the "Strong Force")

The fundamental forces encountered in high school physics differ in the following ways:

* **Light (Electromagnetic force / $U(1)$ theory):**
Particles of light (photons) have **zero mass**. Because photons do not collide and interfere with each other, even the weakest (lowest-energy) light can travel to the edge of the universe.
* **The "Strong Force" inside atomic nuclei ($SU(N)$ theory):**
Protons inside a nucleus repel each other electrically yet remain tightly bound together. The waves (gluons) that carry this "strong force" also have **zero mass** in the original blueprint (equations).

In reality, however, the waves of the strong force cannot escape freely from the nucleus; they behave as if they cannot appear unless they overcome a certain energy barrier (a mass wall).

How does a positive minimum energy barrier (mass gap) arise from a fundamentally massless theory? This is the **Yang–Mills mass gap problem ($\Delta_{\mathrm{YM}} > 0$)**.

---

## Section 2: Analogy with Electrical Cables (Transmission Lines)

Why can light travel arbitrarily far while the strong force is confined? An analogy with electrical cables (transmission lines) makes this intuitive:

1. **Cable for light = Straight, ideal linear cable**
The properties of the cable do not change when a signal (wave) passes through. Because there is no obstacle (reflection), even the weakest wave passes straight through. Thus, the minimum energy barrier (mass) is zero.
2. **Cable for the strong force = Special cable that forms a "wall" when energy gathers**
Waves of the strong force **strongly interact with themselves (self-interaction).**
We consider a picture in which, when waves gather in a narrow region (radius $R_0 \approx 1\text{ fm}$), the electrical resistance to passage (impedance) of the cable rises sharply, creating an **"invisible wall like total reflection"** at the boundary.
3. **Confinement and standing waves (self-resonance)**
In a narrow space surrounded by mirror-like walls—just like a guitar string or resonance in an air column—only "standing waves (resonant modes)" that fit the size of the space can survive. The waves cannot escape outward and remain confined.

---

## Section 3: Why Does Confinement Create Mass? (Formulas and Proton-Scale Numbers)

Let us estimate the actual numbers using only four formulas familiar from high school physics.

### 1. The Four Formulas Used

* **Basic wave equation:** $c = \lambda\nu$ (speed of light $c$ = wavelength $\lambda \times$ frequency $\nu$)
* **Frequency:** $\nu = c / \lambda$
* **Energy of a wave (photon):** $E = h\nu = hc / \lambda$ ($h$: Planck's constant)
* **Mass–energy equivalence:** $E = mc^2$ (Einstein's equation)

When a wave is confined to an extremely narrow space, its **wavelength $\lambda$** becomes very short.

Then **frequency $\nu$** jumps up via $\nu = c/\lambda$, energy $E$ increases via $E = h\nu$, and finally it can be interpreted as an **effective mass $m$** via $E = mc^2$.

### 2. Plugging in the Numbers for a Proton (Hydrogen Nucleus)

Using the approximate size and mass of a single proton ($c \approx 3.00 \times 10^8\text{ m/s}$, $hc \approx 1240\text{ MeV}\cdot\text{fm}$, $1\text{ fm} = 10^{-15}\text{ m}$):

* **Confinement size:** $\approx 0.85\text{–}1\text{ fm}$ ($10^{-15}\text{ m}$, about 1/100,000 the size of an atom)
* **Typical mass-energy:** $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$)
* **Wavelength:** $\lambda \approx hc / E \approx 1240\text{ MeV}\cdot\text{fm} / 938\text{ MeV} \approx$ **1.32 fm** ($\approx 1.3 \times 10^{-15}\text{ m}$)
* **Frequency:** $\nu = c / \lambda \approx (3.00 \times 10^8\text{ m/s}) / (1.32 \times 10^{-15}\text{ m}) \approx$ **2.27 × 10²³ Hz**

| Physical Quantity | Formula / Estimate | Intuitive Picture |
| --- | --- | --- |
| **Confinement size** | $\approx 0.85\text{–}1\text{ fm}$ ($10^{-15}\text{ m}$) | If an atom ($\sim 10^{-10}\text{ m}$) is a dome stadium, the nucleus is a marble inside |
| **Wavelength ($\lambda$)** | $\lambda \approx hc / E \approx 1240 / 938 \approx 1.3\text{ fm}$ | Ultra-short wave on the scale of a quadrillionth of a meter |
| **Frequency ($\nu$)** | $\nu = c / \lambda \approx 2.3 \times 10^{23}\text{ Hz}$ | 9 orders of magnitude higher than visible light ($\sim 5 \times 10^{14}\text{ Hz}$) |
| **Energy equivalent ($E=mc^2$)** | $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$) | About 375 million times the energy of one visible light photon ($\sim 2.5\text{ eV}$) |

---

## Section 4: How Should We Think About Differences of Several Percent to Tens of Percent?

There is a difference of several percent to tens of percent between the simple estimate ($\lambda \approx 1.3\text{ fm}$) and the experimentally measured charge radius of the proton ($\approx 0.84\text{–}0.88\text{ fm}$). This is completely natural in physical modeling:

1. **Shape and boundary conditions introduce factors like $\pi$ or $2$**
Just as the wavelength formula for a guitar string or pipe changes by a factor of 2 or 4 depending on whether the ends are fixed or open, differences in geometry (sphere vs. cylinder) easily shift results by tens of percent.
2. **Bold simplification to a "single cable"**
Inside a real proton, three quarks and countless gluons interact in complex ways; here we simplify to extract the essence.
3. **Matching the order of magnitude ($10^{-15}\text{ m}$) and mechanism comes first**
In this exploratory draft (`v0.2.0-draft`), we focus on the scale fitting the nuclear size ($10^{-15}\text{ m}$) rather than the atomic size ($10^{-10}\text{ m}$), and on organizing the mechanism by which an effective gap arises.

> ### Sidebar: What Length Is the "~1.3 fm" in Section 3? (Compton Wavelength)
> 
> 
> The $\lambda = hc / E \approx 1.32\text{ fm}$ calculated in Section 3 is the **Compton wavelength** of a wave carrying the energy of one proton ($938\text{ MeV}$).
> Meanwhile, the "size of the confining box" differs only by a coefficient depending on boundary conditions. For example, in a 1D box closed by walls at both ends, the fundamental standing wave fits "half a wavelength" inside, so the box length is $L = \lambda / 2 \approx 0.66\text{ fm}$.
> The actual charge radius of the proton ($\approx 0.84\text{ fm}$) and the Compton wavelength ($\approx 1.32\text{ fm}$) can be understood as "members of the same nuclear scale ($10^{-15}\text{ m}$), differing only by geometric factors ($2$ or $\pi$)."

---

## Section 5: Mathematical Formulation (Calculus, Tensors, Nonlinear Transmission Lines, and the Mass Gap)

*Note:* From here on, university-level calculus, tensors, partial differential equations, and action integrals are used. High school students may skip this section.

### 5.1 Yang–Mills Action and Field Strength Tensor

With the Minkowski metric $\eta_{\mu\nu} = \mathrm{diag}(+1, -1, -1, -1)$ and generators $T^a$ of the non-Abelian Lie group $SU(N)$ ($[T^a, T^b] = i f^{abc} T^c$, $\mathrm{Tr}(T^a T^b) = \frac{1}{2}\delta^{ab}$), we define the gauge field $A_\mu = A_\mu^a T^a$ and covariant derivative as:

$$D_\mu = \partial_\mu - i g A_\mu, \qquad F_{\mu\nu} = F_{\mu\nu}^a T^a = \partial_\mu A_\nu - \partial_\nu A_\mu - i g [A_\mu, A_\nu]$$

In component form:

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

The Yang–Mills action $S_{\mathrm{YM}}$ and equations of motion are:

$$S_{\mathrm{YM}} = -\frac{1}{4} \int d^4x \, F_{\mu\nu}^a F^{a,\mu\nu} = -\frac{1}{2} \int d^4x \, \mathrm{Tr}(F_{\mu\nu} F^{\mu\nu})$$

$$(D_\mu F^{\mu\nu})^a = \partial_\mu F^{a,\mu\nu} + g f^{abc} A_\mu^b F^{c,\mu\nu} = 0$$

In Abelian electromagnetism $U(1)$, the structure constants vanish ($f^{abc} = 0$), yielding linear wave equations. In non-Abelian $SU(N)$ ($N \ge 2$), the nonlinear self-interaction term $g f^{abc} A_\mu^b F^{c,\mu\nu}$ appears.

### 5.2 Correspondence Between 1D NLTL PDEs and Yang–Mills Fields

The telegrapher's equations for a 1D nonlinear transmission line whose series inductance per unit length $L(I, x)$ and shunt capacitance per unit length $C(V, x)$ depend on current/voltage and the local confinement region ($R_0 \sim 1\text{ fm}$) are:

$$-\frac{\partial V(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[L\bigl(I(x,t), x\bigr)\, I(x,t)\Bigr] + R(I, x)\, I(x,t)$$

$$-\frac{\partial I(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[C\bigl(V(x,t), x\bigr)\, V(x,t)\Bigr] + G(V, x)\, V(x,t)$$

In the lossless limit ($R=0, G=0$), the local effective phase velocity $v_{\mathrm{ph}}$ and characteristic impedance $Z_0$ are:

$$v_{\mathrm{ph}}(x, \mathcal{E}) = \frac{1}{\sqrt{L_{\mathrm{eff}}(x, \mathcal{E})\, C_{\mathrm{eff}}(x, \mathcal{E})}}, \qquad Z_0(x, \mathcal{E}) = \sqrt{\frac{L_{\mathrm{eff}}(x, \mathcal{E})}{C_{\mathrm{eff}}(x, \mathcal{E})}}$$

The reflection coefficient $\Gamma$ and transmission coefficient $\mathcal{T}$ at a boundary ($\lvert x \rvert \sim R_0$) are:

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \mathcal{T} = \frac{2 Z_2}{Z_2 + Z_1}$$

For a positive real incident impedance $Z_1 > 0$, energy conservation generally reads (in a purely reactive cutoff region $Z_2 = i X_2$, $\mathrm{Re}(Z_2) = 0$ gives total reflection $\lvert \Gamma \rvert = 1$):

$$\lvert \Gamma \rvert^2 + \frac{Z_1\,\mathrm{Re}(Z_2)}{\lvert Z_2 \rvert^2}\lvert \mathcal{T} \rvert^2 = 1$$

#### 5.2.1 Effective Correspondence Table Between Yang–Mills Fields and the NLTL Model

The following is not an exact mathematical isomorphism, but an **effective analog correspondence table** to clarify physical roles:

| Yang–Mills Theory ($SU(N)$ Gauge Field) | NLTL / Waveguide Model | Physical Role and Notes |
| --- | --- | --- |
| Color electric field $E_i^a = F_{0i}^a$ | Line voltage $V(x,t)$ | Corresponds to electric energy stored in shunt capacitance $C$ |
| Color magnetic field $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ | Line current $I(x,t)$ | Corresponds to magnetic flux energy in series inductance $L$ |
| Abelian limit ($U(1)$, $f^{abc} = 0$) | Linear lossless line ($L, C = \mathrm{const}$) | No self-interaction; gapless free propagation at all frequencies |
| Non-Abelian self-interaction $g f^{abc} A_\mu^b F^{c,\mu\nu}$ | Nonlinear constants $L(I,x),\; C(V,x)$ | Effective constants ($\mu_{\mathrm{eff}}, \varepsilon_{\mathrm{eff}}$) vary with field strength/scale |
| Infrared coupling growth / color-dielectric vacuum | Sharp rise in characteristic impedance $Z_0(x, \mathcal{E})$ | Effective picture giving $\Gamma \to +1$ in constant wave-speed model ($v=c$) |
| Flux-tube radius $R_0 \sim 1\text{ fm}$ | Waveguide cross-section and transverse wavenumber $k_\perp$ | Transverse confinement determines the cutoff condition |
| Mass gap $\Delta_{\mathrm{YM}} > 0$ | Effective cutoff $\Delta_{\mathrm{model}} = \hbar \omega_c > 0$ | Whether $\Delta_{\mathrm{model}} \stackrel{?}{\longleftrightarrow} \Delta_{\mathrm{YM}}$ remains an unproven research question |
| Correlation length (screening distance) $\xi = \hbar c / \Delta$ | Evanescent decay length $1/\kappa$ | Distance over which amplitude $\psi(x) \propto e^{-\kappa \lvert x \rvert}$ decays in the cutoff region |

> **Connection to the Constant Wave-Speed Model (Effective Color-Dielectric Model):**
> Under the condition fixing the wave speed to $c$ ($\varepsilon_{\mathrm{eff}} \mu_{\mathrm{eff}} = 1/c^2$), as the color permittivity vanishes at large distances ($\varepsilon_{\mathrm{eff}} \to 0$), the color permeability diverges ($\mu_{\mathrm{eff}} \to \infty$). In transmission-line terms, the characteristic impedance $Z_0 \to \infty$ while keeping $v = c$, so the reflection coefficient $\Gamma = (Z_2 - Z_1)/(Z_2 + Z_1) \to +1$. (*Note:* $\varepsilon_{\mathrm{eff}}\mu_{\mathrm{eff}} = 1/c^2$ preserves wave speed $c$ only and does not guarantee full Lorentz invariance of the theory.)

#### 5.2.2 Derivation of the Cutoff Angular Frequency $\omega_c$ from Transverse Wavenumber $k_\perp$

In a locally uniform waveguide (radius $R_0$), when the transverse eigenfunction satisfies $-\nabla_\perp^2 \chi_\perp = k_\perp^2 \chi_\perp$ ($k_\perp > 0$), the axial waveform $\phi(x)$ obeys:

$$\frac{d^2 \phi}{dx^2} + \left(\omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} - k_\perp^2\right)\phi = 0$$

This matches a waveguide equivalent circuit formed by adding a **shunt inductance $L_p$** (units $\text{H}\cdot\text{m}$, $k_\perp^2 \equiv L_{\mathrm{eff}}/L_p$) to a lossless LC line. Setting $k = 0$ gives the **cutoff angular frequency $\omega_c$**:

$$\omega_c = \frac{k_\perp}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}} = v_{\mathrm{ph}} k_\perp = \frac{1}{\sqrt{L_p C_{\mathrm{eff}}}} > 0$$

Setting $v_{\mathrm{ph}} = c$, $E = \hbar\omega$, $p = \hbar k$, and $m_{\mathrm{eff}} c^2 = \hbar\omega_c$ reproduces the relativistic dispersion relation:

$$\omega^2 = (v_{\mathrm{ph}} k)^2 + \omega_c^2 \quad \Longleftrightarrow \quad E^2 = (pc)^2 + \left(m_{\mathrm{eff}} c^2\right)^2$$

### 5.3 Distinguishing Confined Mode Eigenvalues from the Mass Gap ($\Delta_{\mathrm{model}}$ vs. $\Delta_{\mathrm{YM}}$)

The minimum excitation energy (effective gap) of the waveguide/cavity model is defined as:

$$\Delta_{\mathrm{model}} = \hbar \omega_c = \frac{hc}{\lambda_{\max}} > 0, \qquad m_{\mathrm{eff}} = \frac{\Delta_{\mathrm{model}}}{c^2} > 0$$

Meanwhile, the mass gap of quantum Yang–Mills theory is defined from the lower bound of the spectrum of the Hamiltonian $\hat{H}$ on the physical Hilbert space $\mathcal{H}_\perp$:

$$\Delta_{\mathrm{YM}} = \inf \mathrm{Spec}(\hat{H}\vert_{\mathcal{H}_\perp}) - E_0$$

The correspondence $\Delta_{\mathrm{model}} \stackrel{?}{\longleftrightarrow} \Delta_{\mathrm{YM}}$ is a **subject for future research, not an established identity.**

### 5.4 Mathematical Challenges Toward a Rigorous Proof (Millennium Prize Perspective)

1. **Axioms of constructive quantum field theory:** Constructing Schwinger functions $S_n$ satisfying the Osterwalder–Schrader axioms in 4D spacetime.
2. **Spectral gap of the Hamiltonian:** Proving a strict positive lower bound $\Delta_{\mathrm{YM}} > 0$ above the vacuum state on the physical Hilbert space.
3. **Continuum limit and non-perturbative confinement:** Showing that $\Delta_{\mathrm{YM}} > 0$ and dynamical scale generation via non-Abelian self-interaction survive the continuum limit $a \to 0$ and infinite-volume limit.

---

## Section 6: `v0.3.0-draft` Extended Specification — Conservative NLTL and Self-Resonance Analogies

This section advances beyond the linear waveguide model of `v0.2.0-draft` (which requires metallic walls and external boundary conditions) to define the specification for verifying self-localization (spatial width $X < \infty$) and intrinsic resonance/threshold scales ($\Delta_{\mathrm{model}}$) under the condition of **"no external walls, no resistance, and no power supply."**

### 6.1 Prohibition of Perpetual Motion and Clarification of "Power Supply"

To prevent the phrase "continues to oscillate/localize without a power supply" from being confused with perpetual motion, real circuits and ideal conservative systems are clearly distinguished as follows:

| Category | External Power Supply | Resistance (Loss) | Energy Balance | Physical / Engineering Interpretation |
| --- | --- | --- | --- | --- |
| **Real oscillator circuit** | Yes | Yes ($R > 0$) | Power supplied = heat dissipation + radiation | Open dissipative system. A power supply is mandatory no matter how low the power draw. |
| **Perpetual motion (impossible)** | No | Yes | Consumed energy appears from nowhere | Impossible because it violates the laws of thermodynamics. |
| **Ideal conservative system** | No | Zero ($R = 0$) | Always constant ($E = \text{const.}$) | Extracts no work externally and retains initial energy $E$ internally (Hamiltonian system). |

* In **real electronic circuits**, "no power supply" is impossible as long as losses or external outputs exist.
* In theoretical physics models (conservative NLTL), assuming a closed system with $R=0$ and zero external energy exchange allows energy conservation to hold without a power supply.
* Even in vacuum-based quantum computers (ion-trap or neutral-atom systems), while the overall apparatus requires power for vacuum pumps and lasers, the physical laws (Hamiltonian) governing the atoms/ions themselves closely resemble a pure conservative system without external DC bias or resistance.

### 6.2 Model Configuration and Role Division

Although infinitely many circuit topologies exist, this specification divides roles into three models along the axes of **"conservative vs. dissipative," "presence of symmetry/threshold,"** and **"self-resonance vs. external driving."**

| Role | Model Name | Circuit Elements | Power / Drive | Conservation | Primary Purpose |
| --- | --- | --- | --- | --- | --- |
| **Intuitive Model A** | **Esaki diode oscillator** | Tunnel diode (N-shaped negative resistance) + LC | DC bias required (low power, ~0.1–0.3 V) | Dissipative (limit cycle) | Understanding self-resonance and frequency locking with a minimal (2-terminal) configuration |
| **Intuitive Model B** | **Crystal (germanium) radio** | LC tuning circuit + Ge diode (detector) | No battery (driven by external radio waves) | Open, driven dissipative | Intuition for extracting a specific frequency from external input via resonance + nonlinearity |
| **Primary Model** | **Conservative NLTL** | **Varactor $C(V)$** / **Josephson junction $L(I)$** | **No power supply** (initial pulse only) | **Fully conservative** ($R=0$, $E=\text{const.}$) | Verifying self-localization ($X < \infty$) and energy lower bounds with no walls or resistance |

#### (1) Intuitive Model A: Esaki Diode Oscillator (Textbook Model)

* **Positioning:** Because its 2-terminal structure makes input/output isolation and bias adjustment demanding, **in practical applications it gave way to 3-terminal devices (such as Colpitts oscillators using transistors/FETs).**
* **Reason for adoption:** It exhibits N-shaped negative resistance driven by **pure quantum tunneling** (a Nobel Prize phenomenon), producing self-resonance (van der Pol limit cycle) simply by combining it with an LC resonant circuit without a feedback network. It is adopted as a "textbook intuitive model with limited practical deployment but exceptionally high mathematical and physical purity."
* **Governing equation (van der Pol type):**

$$\frac{d^2 V}{dt^2} - \mu(1 - V^2)\frac{dV}{dt} + \omega_0^2 V = 0$$

* Acts as negative resistance (amplification) for $\lvert V \rvert < 1$ (small amplitude) and positive resistance (saturation/damping) for $\lvert V \rvert > 1$ (large amplitude), converging to a specific natural frequency $\omega_0 = 1/\sqrt{LC}$ and finite-amplitude limit cycle regardless of initial conditions.
* **Note:** As a widely deployed practical engineering circuit, the capacitive-divider feedback **Colpitts oscillator** using J-FET / MOSFET / BJT serves as the reference counterpart.

#### (2) Intuitive Model B: Crystal (Germanium) Radio (Externally Driven Model)

* **Positioning:** Requires no battery (DC supply), but is an **externally driven dissipative system** that receives radio-wave energy via an antenna and dissipates it in an earpiece (load).
* **Reason for adoption:** Serves as a comparison illustrating the analogy of "extracting a specific frequency component from broadband input/fluctuations using resonance (LC) and nonlinear response (detection)."

#### (3) Primary Model: Conservative Nonlinear Transmission Line (NLTL)

* **Exclusion of forward-biased diodes:** The forward $I(V)$ characteristic of an ordinary diode acts as a nonlinear resistor that dissipates energy as heat, so it is excluded from the primary model.
* **Adopted nonlinear reactive elements:**
1. **Varactor diode (voltage-dependent capacitance $C(V)$):**


$$C(V) = \frac{C_0}{\left(1 + \frac{V}{V_b}\right)^m}$$


Operates in the reverse-bias region with no DC current, realizing capacitive nonlinearity with zero resistance.
2. **Josephson junction (nonlinear inductor $L(I)$):**
Operates in the superconducting state ($R=0$) and behaves as an ideal nonlinear inductor with current-phase relation $I = I_c \sin(\varphi)$, placing it on the same physical footing (Hamiltonian system) as superconducting qubits in quantum computers.



### 6.3 Discrete Ladder Equations and Simulation Design (Pre-implementation Specification)

* **Spatial discretization and boundary conditions:** Discretize space into $N$ LC nodes ($k = 0, 1, \dots, N-1$) and adopt **periodic boundary conditions** ($k+1 \equiv (k+1) \bmod N$) to eliminate reflections from external walls.
* **Governing equations (example of conservative NLTL: varactor type):**

$$L \frac{dI_k}{dt} = V_k - V_{k+1}, \qquad C(V_k) \frac{dV_k}{dt} = I_{k-1} - I_k$$

* **Hamiltonian (total energy):**

$$E = \sum_k \left( \frac{1}{2} L I_k^2 + \int_0^{V_k} v C(v)\,dv \right) = \text{const.}$$

* **Time integration and initial condition:** Use **Staggered Leapfrog** integration for superior energy conservation, apply a Gaussian pulse $V_k(0) = A \exp\left(-\frac{(k - N/2)^2}{2 w^2}\right)$ at the center of the line, and sweep the amplitude $A$.

### 6.4 Evaluation Metrics and Success/Failure Criteria

| Metric | Definition | Expected Behavior in Conservative NLTL |
| --- | --- | --- |
| **Energy conservation ratio** | $E_{\text{ratio}} = E(T) / E(0)$ | Remains at $1.0$ within numerical error (no dissipation). |
| **Spatial width (effective width)** | Standard deviation $X(t)$ of energy density $u_k$ | Does not spread and flatten indefinitely like a linear line; maintains a finite width $X(t) < \infty$ (self-localization). |
| **Maximum amplitude** | $\max_k \lvert V_k(t) \rvert$ | Does not decay to zero over time; sustains a localized peak. |
| **Threshold / anharmonicity** | Waveform/spectral changes across amplitude $A$ sweep | Exhibits amplitude-dependent frequency shift or self-modulation (nonlinearity). |

### 6.5 Reference: Transfer Function Comparison of Four Elements in Dissipative Systems (Auxiliary Verification)

In contrast to the primary model (conservative NLTL), the characteristics of four elements with a shunt nonlinear current $I_{\text{nl}}(V)$ are summarized below:

| Element | Transfer Function Form | Characteristics / Positioning |
| --- | --- | --- |
| **Diode (forward)** | $I = I_s (e^{V/nV_T} - 1)$ | Smooth but grows exponentially and easily diverges numerically (dissipative). |
| **BJT (symmetrized)** | $I = 2 I_s \sinh(V/nV_T)$ | Symmetric exponential characteristic for positive and negative polarity (dissipative). |
| **J-FET** | $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$ | Easy to analyze as a quadratic polynomial; pinch-off voltage $V_P$ acts as an upper limit. |
| **MOSFET** | $I_D = K(V_{GS} - V_{\text{th}})^2 \ (V_{GS} > V_{\text{th}})$ | Simple quadratic form with a clear "zero below threshold $V_{\text{th}}$" structure. |

### 6.6 Actual Results from `scripts/nltl-conservative-sim.js` (`v0.3.0-draft`)

Using Node.js `v26.15.1` with `N=128, width=6, dt=0.05, steps=2000 (T=100.00)` and `Vb=1, m=0.5, Ic=1`, three models—`linear` (linear baseline), `varactor` (reverse-bias enforced: $\lvert A \rvert < V_b$), and `josephson` (phase variable $\varphi_k$)—were compared. A weakly dissipative regime incorporating **inductor ESR (series resistance `R`)** and **capacitor dielectric loss $\tan\delta$ approximation (shunt conductance `G`)** was also evaluated against the ideal conservative regime.

#### Commands

```powershell
# 1. Amplitude sweep for the ideal conservative system (R=0, G=0)
node scripts/nltl-conservative-sim.js --sweep

# 2. Amplitude sweep for the weakly dissipative system (ESR R=0.001, dielectric loss approx G=0.001)
node scripts/nltl-conservative-sim.js --R 0.001 --G 0.001 --sweep

```

#### Measured Result 1: Ideal Conservative System (`R=0, G=0`)

| Model | amp | E(0) | E(T)/E(0) | X(0) | X(T)/X(0) | max|V|(T)/A | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| linear | 0.100 | 0.0532 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.250 | 0.3323 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.500 | 1.3293 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.750 | 2.9910 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| linear | 0.900 | 4.3071 | 1.000009 | 4.243 | 6.7129 | 0.4988 | OK |
| varactor | 0.100 | 0.0518 | 0.999454 | 4.261 | 6.4980 | 0.4994 | OK |
| varactor | 0.250 | 0.3121 | 0.998648 | 4.286 | 6.2002 | 0.5008 | OK |
| varactor | 0.500 | 1.1826 | 0.997267 | 4.321 | 5.7572 | 0.5106 | OK |
| varactor | 0.750 | 2.5364 | 0.995647 | 4.351 | 5.3666 | 0.5346 | OK |
| varactor | 0.900 | 3.5576 | 0.994433 | 4.366 | 5.1529 | 0.5502 | OK |
| josephson | 0.100 | 0.0532 | 0.999996 | 4.243 | 6.7204 | 0.4982 | OK |
| josephson | 0.250 | 0.3323 | 0.999996 | 4.243 | 6.7442 | 0.4973 | OK |
| josephson | 0.500 | 1.3293 | 0.999996 | 4.243 | 6.8303 | 0.4934 | OK |
| josephson | 0.750 | 2.9910 | 0.999996 | 4.243 | 6.9764 | 0.4897 | OK |
| josephson | 0.900 | 4.3071 | 0.999995 | 4.243 | 7.0945 | 0.4858 | OK |

#### Measured Result 2: Weakly Dissipative System (`R=0.001, G=0.001`)

Linear theoretical approximation: $\exp(-(R+G)T) = \exp(-0.2) = 0.8187$

| Model | amp | E(0) | E(T)/E(0) | X(0) | X(T)/X(0) | max|V|(T)/A | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| linear | 0.100 | 0.0532 | 0.818762 | 4.243 | 6.7135 | 0.4513 | OK |
| linear | 0.250 | 0.3323 | 0.818762 | 4.243 | 6.7135 | 0.4513 | OK |
| linear | 0.500 | 1.3293 | 0.818762 | 4.243 | 6.7135 | 0.4513 | OK |
| linear | 0.750 | 2.9910 | 0.818762 | 4.243 | 6.7135 | 0.4513 | OK |
| linear | 0.900 | 4.3071 | 0.818762 | 4.243 | 6.7135 | 0.4513 | OK |
| varactor | 0.100 | 0.0518 | 0.816863 | 4.261 | 6.5072 | 0.4509 | OK |
| varactor | 0.250 | 0.3121 | 0.814152 | 4.286 | 6.2216 | 0.4504 | OK |
| varactor | 0.500 | 1.1826 | 0.809876 | 4.321 | 5.7967 | 0.4538 | OK |
| varactor | 0.750 | 2.5364 | 0.805713 | 4.351 | 5.4222 | 0.4732 | OK |
| varactor | 0.900 | 3.5576 | 0.803167 | 4.366 | 5.2172 | 0.4896 | OK |
| josephson | 0.100 | 0.0532 | 0.854038 | 4.243 | 6.7185 | 0.4597 | OK |
| josephson | 0.250 | 0.3323 | 0.854072 | 4.243 | 6.7407 | 0.4587 | OK |
| josephson | 0.500 | 1.3293 | 0.854194 | 4.243 | 6.8208 | 0.4554 | OK |
| josephson | 0.750 | 2.9910 | 0.854401 | 4.243 | 6.9565 | 0.4520 | OK |
| josephson | 0.900 | 4.3071 | 0.854566 | 4.243 | 7.0663 | 0.4487 | OK |

#### Comparison Summary (`amp = 0.900`) and Key Findings

| Model | Condition | E(T)/E(0) | X(T)/X(0) | max|V|(T)/A | Characteristic |
| --- | --- | --- | --- | --- | --- |
| linear | `R=0, G=0` | 1.000009 | 6.7129 | 0.4988 | Lossless baseline (amplitude-independent) |
| linear | `R=0.001, G=0.001` | 0.818762 | 6.7135 | 0.4513 | Matches theory `0.8187` to 4 decimal places |
| varactor | `R=0, G=0` | 0.994433 | 5.1529 | 0.5502 | Self-focusing tendency (narrower spread, higher peak than linear) |
| varactor | `R=0.001, G=0.001` | 0.803167 | 5.2172 | 0.4896 | Attenuation weakens nonlinearity, increasing spread (drifting back toward linear) |
| josephson | `R=0, G=0` | 0.999995 | 7.0945 | 0.4858 | High-precision energy conservation; stronger dispersion |
| josephson | `R=0.001, G=0.001` | 0.854566 | 7.0663 | 0.4487 | Slightly milder decay due to simplified damping in phase variable |

1. **Conservation and numerical validity:** In the ideal conservative system (`R=0, G=0`), `linear` (`1.000009`) and the phase-variable `josephson` model (`0.999995–0.999996`) conserved energy with high precision. In the weakly dissipative system, `linear` gave `0.818762`, matching the theoretical value `0.8187`.
2. **Self-focusing in the varactor model ($C(V)$):** Under lossless conditions, increasing amplitude suppressed the spatial spread ratio `X(T)/X(0)` from `6.4980` → `5.1529` and increased `max|V|(T)/A` from `0.4994` → `0.5502`.
3. **Dispersion in the Josephson model ($L(I)$):** Because higher current increases effective inductance, raising amplitude widened `X(T)/X(0)` from `6.7204` → `7.0945` and lowered `max|V|(T)/A`.
4. **Impact of real-component losses (ESR and $\tan\delta$):** Even small losses (`R=0.001, G=0.001`) dissipate ~18–20% of the energy as heat by $T=100$. In the varactor model in particular, reduced capacitance $C(V)$ at high voltage amplifies the relative effect of shunt dielectric loss $G$, weakening nonlinear self-focusing as the amplitude decays.

---

## Appendix A: Integrated Numerical Verification Script ([scripts/verify-yang-mills.js](https://www.google.com/search?q=./scripts/verify-yang-mills.js))

### A.1 What Does This Script Verify?

A zero-dependency Node.js script combining the former `verify-cutoff.js` and `compare-sphere-vs-tube.js` into one tool:

1. **PART 1 (`--mode cutoff`):**
Compares cutoff/resonance energies of circular waveguides (`TE11` / `TM01`), rectangular waveguides (`TE10`), cubic cavities (`TE101`), and spherical cavities (scalar / vector) against the proton mass (`938.272 MeV`). Also computes the dispersion relation, **wave amplitude decay ratio `amp(-kappa*1fm)`**, and reflection coefficient **$\Gamma$** in the color-dielectric sweep under the constant wave-speed model (`mu_r * eps_r = 1, v = c`).
2. **PART 2 (`--mode compare`):**
Compares the variational minima (optimal radius $R^*$, mass, string tension $\sigma$) of Hypothesis A (Sphere: MIT bag proton / 2-gluon sphere) and Hypothesis B (Tube: `TE11` / `TM01` flux tube) for the same bag constant $B$.

> **Important Scope Notes (Post-review):**
> * `algErr` (PART 1) and `res_alg` (PART 2) are **algebraic consistency re-checks** of identities and stationarity conditions, not independent physical verifications or proofs of the Yang–Mills mass gap.
> * `amp(-kappa*1fm)` is a **wave amplitude decay ratio**, not energy transmittance.
> * `--R0` is used **only in PART 1** and is not used for variational optimization in PART 2.
> * `--mu-r` applies **only to `Active (input)`** and does not alter the fixed 5-point sweep (`MU_R_SWEEP`).
> * This script does not directly compute the non-Abelian self-interaction term $g f^{abc} A_\mu^b F^{c,\mu\nu}$; it is an **effective-model checker** taking the bag constant $B$, eigenvalues, and tube $1/R^2$ coefficient (`--tube-kappa`) as external inputs.
> 
> 

### A.2 Usage

```powershell
# Run both parts together (defaults: R0 = 0.84 fm, B^(1/4) = 145 MeV, Z0 = 1.84)
node scripts/verify-yang-mills.js

# PART 1 only (cutoff / dispersion / color-dielectric sweep)
node scripts/verify-yang-mills.js --mode cutoff --R0 0.84

# PART 2 only (Hypothesis A: Sphere vs. Hypothesis B: Tube variational comparison)
node scripts/verify-yang-mills.js --mode compare --B14 145 --Z0 1.84 --tube-kappa 1.0

# Show option list
node scripts/verify-yang-mills.js --help


```

### A.3 Actual Output (Default Conditions: `R0 = 0.84 fm`, `B^(1/4) = 145 MeV`, `Z0 = 1.84`)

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

### A.4 Comparison and Interpretation of the Three Physical Models

Results at the reference size `R0 = 0.84 fm` can be organized into **three physical models**:

| Physical Model | Intuitive Image | Characteristic Energy (`R0 = 0.84 fm`) | Comparison with Proton Mass (`938.272 MeV`) |
| --- | --- | --- | --- |
| **1. Circular waveguide (tube)** | Thin straw | `432.52 – 564.92 MeV` | **~0.46–0.60×** (smallest under these conditions) |
| **3. Spherical proton cavity (sphere)** | Round marble | `644.53 – 738.00 MeV` (3q variational: `1084.745 MeV`) | **~0.69–0.79×** (variational value matches `p/Delta` avg `~1085 MeV`, ~15.6% above proton) |
| **2. Rectangular waveguide / cubic cavity (box)** | Square pipe / die | `738.00 – 1043.69 MeV` | **~0.79–1.11×** (largest eigenvalues under these conditions) |

* **Limitation on comparison conditions:** Even at the same `R0 = 0.84 fm`, the volume differs between a sphere of radius `R0` and a cube of side `R0`, and one of the three mode indices of the cubic cavity `TE101` is zero. Thus, the ordering above reflects only the **relative size of eigenvalues under this comparison setup**, not physical stability of the shapes.
* **Reading the color-dielectric sweep:** As `mu_r` increases from `1` to `10^6` (with $\mu_r \varepsilon_r = 1$), the characteristic impedance `Z_eff` increases and the reflection coefficient **`Gamma` approaches `0.999998` from `0.000000`** (this is a calculation within the specified impedance model and does not show that Yang–Mills color-electric fields obey the same reflection coefficient).
* **Top-priority next steps (`v0.3.0-draft`):** Directly deriving the radius $R$ dependence of the classical Yang–Mills field energy $E_{\mathrm{YM}}[A(R)]$ without assuming external boundaries or a bag constant $B$, and further refining/comparing the conservative NLTL verification script (varactor $C(V)$ and Josephson junction $L(I)$) specified in Section 6.

---

## License and Disclaimer

* **License:** MIT License (see [LICENSE](https://www.google.com/search?q=./LICENSE) for details).
* **Disclaimer:** This document is a personal exploratory research draft (`v0.3.0-draft`) and does not claim to be a peer-reviewed paper or an official proof of the Clay Mathematics Institute Millennium Prize Problem.

```