> 🌐 English version: [README.en.md](./README.en.md)

# インピーダンス不整合と非線形共振による自己閉じ込め：ヤン–ミルズ質量ギャップの伝送線路定式化

> **位置づけ（Status / Note）：**
> 本ドキュメントは、非線形伝送線路理論および導波管の遮断（カットオフ）動力学のアナロジーに基づき、4次元ヤン–ミルズ理論における質量ギャップ問題をモデル化した**個人研究・仮説ドラフト（Version 0.1.0-draft）**です。
> 第1節〜第3節では物理モデルおよび解析的計算の導出過程（途中式・次元検算を含む）を記述し、第4節ではクレイ数学研究所の基準を満たす厳密な数学的証明（オスターワルダー・シュレーダー公理系および Lean / Mathlib 形式化）に向けた残された課題を整理しています。

---

## 要旨（Abstract）

本稿では、非線形伝送線路理論および導波管の遮断（カットオフ）動力学に基づき、4次元ユークリッド／ミンコフスキー時空におけるヤン–ミルズ質量ギャップ問題に対する解析的枠組みを提案する。質量ゼロの伝播モード（$\Delta = 0$）を許す無損失線形伝送線路に対応する可換なマクスウェル理論とは異なり、非可換なヤン–ミルズ理論は分布型非線形フィードバック・インピーダンスとして機能する2次の自己相互作用項 $g f^{abc} A_\mu^b A_\nu^c$ を持つ。

本モデルでは、この非線形自己結合が特徴的な閉じ込め半径 $R_0$ において空間インピーダンスの発散 $Z_{\mathrm{YM}}(r) \to \infty$ を引き起こし、全反射（$\Gamma = +1$）を生じさせることで自己共振空洞を形成することを示す。その結果、すべての漸近的な場の励起は厳密に正の減衰定数 $\alpha = \Delta / (\hbar c) > 0$ に支配されるエバネッセント（減衰）モードとして振る舞い、2点相関関数の指数関数的減衰 $\langle F(0)F(r) \rangle \sim e^{-\Delta r}$ が導かれる。

---

## 1. 序論：線形マクスウェル回路から非線形ヤン–ミルズ回路網へ

### 1.1 可換 $U(1)$ ゲージ理論（線形伝送線路）
古典電磁気学（$U(1)$ ゲージ理論）において、場の強さのテンソルは純粋に線形である：

$$F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$$

これは、一定の特性インピーダンス

$$Z_0 = \sqrt{\frac{\mu_0}{\varepsilon_0}} \approx 376.73\,\Omega$$

を持つ理想的な無損失線形伝送線路を記述している。自己相互作用（$A$ 同士の積）が存在しないため、重ね合わせの原理が成り立ち、波の伝播は下限の遮断（カットオフ）周波数を持たない純粋な分散性となり、質量ゼロの光子（$\Delta = 0$）が導かれる。

### 1.2 非可換 $SU(N)$ ゲージ理論（非線形フィードバック回路網）
対照的に、$SU(N)$ などのコンパクトな非可換ゲージ群 $G$ においては、ヤン–ミルズ場の強さのテンソルは非可換な自己結合項を獲得する：

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

回路理論の観点からは、この $g f^{abc} A_\mu^b A_\nu^c$ という2次の項がゲージ自由度間に非線形なリアクティブ（誘導性・容量性）および散逸性フィードバックを導入し、真空のインピーダンス分布を根本的に変化させる。

---

## 2. 自己共振条件と最小エネルギー下限

空間スケール $R$ の内部に閉じ込められた局在ゲージ場の配位を考える。全ハミルトニアン $H$ に対応するエネルギー $E(R)$ は、運動（容量性／分散性）項と非線形自己相互作用（誘導性／閉じ込め）項に分解される：

$$E(R) = \frac{1}{2} \int_{\mathbb{R}^3} \left( \mathbf{E}^a \cdot \mathbf{E}^a + \mathbf{B}^a \cdot \mathbf{B}^a \right) d^3x \approx \frac{\hbar c}{R} + \sigma R$$

ここで、$\sigma > 0$ は非可換自己結合によって生成される有効弦張力（非線形誘導エネルギー密度）を表す。

変分法による共振条件 $\dfrac{dE}{dR} = 0$（LC共振器におけるリアクタンスエネルギーの釣り合い $\omega L = \dfrac{1}{\omega C}$ に相当）を適用すると、自己共振半径 $R_0$ は次のようになる：

$$\frac{dE}{dR} = -\frac{\hbar c}{R^2} + \sigma = 0 \implies R_0 = \sqrt{\frac{\hbar c}{\sigma}}$$

この自己共振半径 $R_0$ において $E(R)$ を評価すると、厳密に正のエネルギー下限（質量ギャップ $\Delta$）が得られる：

$$\Delta = E(R_0) = 2\sqrt{\hbar c \sigma} > 0$$

---

## 3. インピーダンス不整合、全反射、および相関関数のエバネッセント減衰

自己共振をクレイ数学研究所の基準（相関関数の指数関数的クラスタリング）と結びつけるため、真空を有効インピーダンス $Z_{\mathrm{YM}}(r) \propto g_{\mathrm{eff}}(r)^2$ を持つ空間変化型の伝送線路としてモデル化する。

1. **漸近的自由性（$r \to 0$）：** $g_{\mathrm{eff}}(r) \to 0$ となり、コア内部での自由な伝播が許される。
2. **赤外インピーダンス発散（$r \to R_0$）：** 非線形フィードバックにより $Z_L(R_0) \to \infty$（実質的な開放端終端）へと駆動される。

境界 $r = R_0$ における反射係数 $\Gamma(r)$ は $+1$（全反射）に達する：

$$\Gamma(R_0) = \lim_{Z_L \to \infty} \frac{Z_L(R_0) - Z_0}{Z_L(R_0) + Z_0} = +1 \quad (\text{全反射})$$

距離 $r > R_0$ の領域では、伝播定数 $\gamma = \alpha + j\beta$ は純粋な遮断（エバネッセント）領域へと移行し、位相定数 $\beta = 0$ となるとともに、減衰定数 $\alpha > 0$ が基本空洞モード $k_{\min} = \pi / R_0$（オーダーとしては $\Delta / (\hbar c)$）によって固定される：

$$\alpha = \frac{\Delta}{\hbar c} \sim \frac{\pi}{R_0} > 0$$

その結果、ユークリッド2点シュウィンガー関数（相関関数）は、正の質量ギャップに要求される指数関数的減衰の上限に従う：

$$G(r) = \langle F_{\mu\nu}^a(0) F_{\mu\nu}^a(r) \rangle \le C e^{-\alpha r} = C \exp\!\left(-\frac{\Delta}{\hbar c} r\right) \quad (r \to \infty)$$

---

## 4. 残された数学的証明の課題（今後のステップ）

本モデルを、査読付き数学専門誌に受理される形式的な証明（および Lean / Mathlib における形式化）へと発展させるために、厳密に確立すべき残りの核心補題（Core Lemma）は以下の通りである。

* **核心補題（非可換強制性／減衰定数の下限）：**
  摂動近似を用いることなく、オスターワルダー・シュレーダー（Osterwalder–Schrader）の公理系および非可換ゲージ不変性から直接、非線形交換子項 $[A_\mu, A_\nu]$ が転送行列のスペクトルギャップ（ハミルトニアン $H \ge \Delta > 0$）に対して一様な下限 $\alpha \ge \alpha_{\min} > 0$ を強制することを証明する。

---

## 付録：計算の途中式・次元解析・検算メモ（Verification Notes）

### A.1 特性インピーダンス $Z_0$ の次元検算
* 真空の透磁率：$[\mu_0] = \mathrm{H/m} = \mathrm{\Omega \cdot s / m}$
* 真空の誘電率：$[\varepsilon_0] = \mathrm{F/m} = \mathrm{s / (\Omega \cdot m)}$
* 特性インピーダンスの次元：

$$[Z_0] = \sqrt{\frac{\mathrm{\Omega \cdot s / m}}{\mathrm{s / (\Omega \cdot m)}}} = \sqrt{\Omega^2} = \Omega$$

### A.2 非可換場の強さテンソル $F_{\mu\nu}^a$ の導出
共変微分 $D_\mu = \partial_\mu - i g A_\mu^a T^a$ の交換関係 $[D_\mu, D_\nu] = -i g F_{\mu\nu}^a T^a$ と、リー代数の構造定数 $[T^b, T^c] = i f^{abc} T^a$ を用いると、次のように展開される：

$$
\begin{aligned}
[D_\mu, D_\nu] &= (\partial_\mu - i g A_\mu^b T^b)(\partial_\nu - i g A_\nu^c T^c) - (\partial_\nu - i g A_\nu^c T^c)(\partial_\mu - i g A_\mu^b T^b) \\
&= -i g (\partial_\mu A_\nu^a - \partial_\nu A_\mu^a) T^a - g^2 A_\mu^b A_\nu^c [T^b, T^c] \\
&= -i g (\partial_\mu A_\nu^a - \partial_\nu A_\mu^a) T^a - i g^2 f^{abc} A_\mu^b A_\nu^c T^a \\
&= -i g \left( \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c \right) T^a
\end{aligned}
$$

両辺を比較することで、非可換場の強さテンソルが得られる：

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

### A.3 エネルギー式 $E(R)$ の次元検算・極値判定・最小値代入
1. **次元（単位）の一致：**
   * $[\hbar c] = (\mathrm{J \cdot s}) \cdot (\mathrm{m/s}) = \mathrm{J \cdot m} \implies \left[\dfrac{\hbar c}{R}\right] = \dfrac{\mathrm{J \cdot m}}{\mathrm{m}} = \mathrm{J}$
   * $[\sigma] = \mathrm{J/m} \implies [\sigma R] = \left(\dfrac{\mathrm{J}}{\mathrm{m}}\right) \cdot \mathrm{m} = \mathrm{J}$

2. **1階微分による停留点の導出：**

$$
\begin{aligned}
E(R) &= \hbar c \, R^{-1} + \sigma R \\
\frac{dE}{dR} &= -\hbar c \, R^{-2} + \sigma = -\frac{\hbar c}{R^2} + \sigma = 0 \\
&\implies \sigma = \frac{\hbar c}{R^2} \implies R^2 = \frac{\hbar c}{\sigma} \implies R_0 = \sqrt{\frac{\hbar c}{\sigma}} \quad (R > 0)
\end{aligned}
$$

3. **2階微分による極小性（安定共振点）の確認：**

$$\frac{d^2 E}{dR^2} = \frac{d}{dR}\left(-\hbar c \, R^{-2} + \sigma\right) = \frac{2\hbar c}{R^3} > 0 \quad (\hbar > 0, c > 0, R > 0)$$

4. **最小エネルギー $\Delta = E(R_0)$ の代入計算：**

$$
\begin{aligned}
\Delta = E(R_0) &= \frac{\hbar c}{R_0} + \sigma R_0 \\
&= \frac{\hbar c}{\sqrt{\dfrac{\hbar c}{\sigma}}} + \sigma \sqrt{\frac{\hbar c}{\sigma}} \\
&= \hbar c \sqrt{\frac{\sigma}{\hbar c}} + \sqrt{\sigma^2 \cdot \frac{\hbar c}{\sigma}} \\
&= \sqrt{\frac{(\hbar c)^2 \sigma}{\hbar c}} + \sqrt{\hbar c \sigma} \\
&= \sqrt{\hbar c \sigma} + \sqrt{\hbar c \sigma} \\
&= 2\sqrt{\hbar c \sigma}
\end{aligned}
$$

※ LC共振におけるリアクタンスエネルギーの釣り合い（$\omega L = \frac{1}{\omega C}$）と同様に、$R = R_0$ では運動項 $\frac{\hbar c}{R_0} = \sqrt{\hbar c \sigma}$ と閉じ込め項 $\sigma R_0 = \sqrt{\hbar c \sigma}$ が $1:1$ で等しくなる。

### A.4 反射係数 $\Gamma(R_0)$ の極限計算

$$
\begin{aligned}
\Gamma(R_0) &= \lim_{Z_L(R_0) \to \infty} \frac{Z_L(R_0) - Z_0}{Z_L(R_0) + Z_0} \\
&= \lim_{Z_L(R_0) \to \infty} \frac{1 - \dfrac{Z_0}{Z_L(R_0)}}{1 + \dfrac{Z_0}{Z_L(R_0)}} = \frac{1 - 0}{1 + 0} = +1
\end{aligned}
$$

### A.5 減衰定数 $\alpha$ における係数（$2$ と $\pi$）の整合性メモ
* 第2節の変分式から直接換算した場合：
  $$\alpha_{\Delta} = \frac{\Delta}{\hbar c} = \frac{2\sqrt{\hbar c \sigma}}{\hbar c} = \frac{2}{R_0}$$
* 第3節の1次元半波長空洞共振（$R_0 = \lambda / 2$）の基本遮断波数から定義した場合：
  $$k_{\min} = \frac{2\pi}{\lambda} = \frac{\pi}{R_0}$$
* **検算結果：** どちらも次元は $[\alpha] = \mathrm{m}^{-1}$ で一致しており、第2節の $E(R) \approx \hbar c/R + \sigma R$ が無次元幾何学係数（$O(1)$）を省略したオーダー評価であるため、幾何学的形状因子 $c_{\mathrm{geom}} \sim O(1)$ の範囲内（$\alpha = c_{\mathrm{geom}} / R_0 > 0$）で整合している。

---

## 著者・共同執筆（Authors & Collaboration）

* **小泉 嘉章 / Yoshiaki Koizumi**（企画・物理モデルの着想・伝送線路および自己共振定式化の設計）
* **Google Gemini**（数式展開の整理・数理物理的定式化の補助・形式証明課題の構成・英訳）

本稿および本リポジトリ（`yang-mills-transmission-line-model`）は、**小泉 嘉章（Yoshiaki Koizumi）** と **Google Gemini** の協働（AI支援による仕様・数理定式化）によって作成された共同論文ドラフトです。


## 直観的解説：極小空間への閉じ込めと質量の発生（高校生〜入門向け）

本モデルの最もシンプルな直観的結論は、**「質量は、質量のない光（波）が極狭い空間に閉じ込められることによって発生する」**という点にあります。

### 1. なぜ「閉じ込め」で質量が生まれるのか？（波長と周波数の関係）
* 質量ゼロの光や波であっても、ごく狭い空間に閉じ込められると、その領域に収まる波の**波長 $\lambda$** が短くなります。
* 波の基本関係 $c = \lambda\nu$ より、波長 $\lambda$ が短くなるほど**周波数 $\nu$** は高くなり、量子エネルギーの式 $E = h\nu$ にしたがってエネルギーが増大します。
* 非線形伝送線路や遮断（カットオフ）空洞のアナロジーでは、自己相互作用によるインピーダンス不整合や境界での反射・減衰によって波が局所領域に閉じ込められ、外部へ自由に伝播できない最小エネルギー段差（質量ギャップ $\Delta > 0$）として現れます。

### 2. 水素原子核（陽子）スケールの具体的な数値例
陽子（水素原子核）のスケールを基準にすると、空間サイズ・波長・周波数・質量エネルギーの規模感は次のように整理できます。

| 項目 | 目安の数値 | 補足・イメージ |
| :--- | :--- | :--- |
| **閉じ込め空間サイズ** | 約 $0.85\text{--}1\text{ fm}$（$10^{-15}\text{ m}$） | 陽子電荷半径（約 $0.84\text{--}0.88\text{ fm}$）の規模；原子（約 $0.1\text{ nm} = 10^{-10}\text{ m}$）の約 $10\text{万分の}1$ |
| **対応する波長スケール** | 約 $1.3\text{ fm}$（$hc \approx 1240\text{ MeV}\cdot\text{fm}$ 換算） | フェムトメートル領域の極短波長スケール |
| **対応する周波数スケール** | 約 $2.3 \times 10^{23}\text{ Hz}$ | 可視光（約 $500\text{ nm}$、約 $5\text{--}6 \times 10^{14}\text{ Hz}$）を大きく超える超高周波領域 |
| **質量エネルギー換算** | 約 $938\text{ MeV}$（約 $1.67 \times 10^{-27}\text{ kg}$） | 可視光光子1個（約 $2.5\text{ eV}$）の約 $3.7\text{億倍}$ に相当 |

### 3. 実験値との「数％〜数十％のズレ」をどう捉えるか
単純化した伝送線路・共振モデルによる計算と実際の実験値（陽子半径約 $0.85\text{ fm}$ や質量約 $938\text{ MeV}$ など）を比較すると、数％〜数十％程度の差が生じることがあります。このズレは主に次の要因によるものです。

* **境界条件と幾何学係数：** 1次元線路か3次元空洞か、球対称や境界条件の違いによって、半波長・全波長や $\pi$、$2$ などの係数（幾何学因子）が変化し、数値に数十％規模の差を生みます。
* **理想化モデルと多体相互作用の差：** 本ドラフトのモデルは直観と定性構造を捉えるための理想化表現であり、実際の陽子内部ではクォークやグルーオンの多体・非可換相互作用が複雑に絡み合います。
* **初期ドラフトでの評価軸：** 仮説構築の初期段階（`v0.1.0-draft` 系）では、小数点以下の完全一致よりも、**$10^{-15}\text{ m}$（フェムトメートル）の桁に収まること**、**正のギャップが生じるメカニズムを明快にすること**、そして**ズレの原因を構造的に説明できること**を重視しています。
