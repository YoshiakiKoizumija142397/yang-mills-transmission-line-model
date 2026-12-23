# 非線形伝送線路と自己共振アナロジーによるヤン–ミルズ質量ギャップの物理モデル
### — 高校3年生にも分かる「閉じ込めによる質量生成」の直感解説と、微積分・テンソルを用いた数理定式化 —

> **ステータス:** 個人研究ドラフト (`v0.2.0-draft` / 再査読反映・区切り版) / MIT License  
> **作成者:** 小泉 嘉章（SWL: `JA142397` / GitHub: `YoshiakiKoizumija142397`） & Google Gemini（共同執筆・整理）  
> **主な改訂内容 (v0.2.0 / 再査読反映版):** ヤン–ミルズ場と非線形伝送線路の有効対応表、横波数 $k_\perp$ からのカットオフ角周波数 $\omega_c$ の導出、コンプトン波長と閉じ込めサイズの区別、反射・透過のエネルギー保存則を整理。統合検証スクリプト `scripts/verify-yang-mills.js` において、`algErr` / `res_alg`（代数的整合性の再確認）、波の振幅減衰比 `amp(-kappa*1fm)`、波動速度一定モデル（`Constant wave-speed model: mu_r * eps_r = 1, v = c`）による色誘電体スイープと反射係数 $\Gamma$ の実装、`--R0` および `--mu-r` の適用範囲注記を反映。さらに $\Delta_{\mathrm{model}}$ と $\Delta_{\mathrm{YM}}$ の記号分離、冒頭の結論および3モデル比較表現の限定を反映。  
> **English Version:** [README.en.md](./README.en.md)

---

## リポジトリ構成

```text
yang-mills-transmission-line-model/
├── LICENSE                    # MIT License
├── README.md                  # 日本語版ドラフト（付録 A 含む）
├── README.en.md               # 英語版ドラフト（付録 A 含む）
└── scripts/
    └── verify-yang-mills.js   # 統合検証スクリプト（カットオフ / 色誘電体sweep / 球 vs 筒 変分比較）

```

---

## はじめに：ひとことで言うと？

本ドラフトが検討する中心的なアナロジーは、次の1文で表せます。

> **「適切な境界条件で閉じ込められた質量ゼロの波動には、正の最低励起エネルギーが生じる場合がある。このエネルギーは有効質量として解釈できる。本研究では、その仕組みをヤン–ミルズ質量ギャップのアナロジーとして検討する。」**

※**第1章〜第4章**は高校3年生までの知識で直感的に読める解説です。**第5章以降**は大学レベルの微積分・テンソル・偏微分方程式による数理定式化、**付録 A** は統合検証スクリプトの目的・使い方・最新の実測結果と3つの物理モデルの解説です。高校生の方はまず第1章〜第4章（および付録 A.1・A.4）をお楽しみください。

---

## 第1章：何が謎なのか？（光と「強い力」の違い）

高校物理で登場する代表的な力には、次のような違いがあります。

* **光（電磁気力 / $U(1)$ 理論）：**
光の粒（光子）の質量は **ゼロ** です。光どうしはぶつかり合って邪魔をしないため、どんなに弱い（低エネルギーの）光でも宇宙の果てまで飛んでいけます。
* **原子核の中の「強い力」（$SU(N)$ 理論）：**
原子の中心にあるプラスの陽子どうしは電気的に反発するのに、バラバラにならず強く結びついています。この「強い力」を伝える波（グルーオン）も、元々の設計図（方程式）の上では **質量ゼロ** です。

ところが現実には、強い力の波は原子核の外に自由に出てこられず、「ある一定のエネルギー（質量の壁）を超えないと現れることができない」ように振る舞います。

もともとは質量ゼロの理論から、なぜ「正の最低エネルギーの壁（質量ギャップ）」が生まれるのか？ これが **ヤン–ミルズ質量ギャップ問題（$\Delta_{\mathrm{YM}} > 0$）** です。

---

## 第2章：電気のケーブル（伝送線路）にたとえてみよう

なぜ光は遠くまで飛べて、強い力は閉じ込められるのでしょうか？ 電気を運ぶケーブル（伝送線路）にたとえると直感的に分かります。

1. **光のケーブル ＝ まっすぐで理想的な線形ケーブル**
信号（波）が通ってもケーブルの性質は変わりません。邪魔するもの（反射）がないため、どんなに弱い波もそのまま通過します。つまり「最低限の壁（質量）」はゼロです。
2. **強い力のケーブル ＝ エネルギーが集まると「壁」を作る特殊なケーブル**
強い力の波は、**波どうしが強く絡み合います（自己相互作用）。**
狭い範囲（半径 $R_0 \approx 1\text{ fm}$）に波が集まると、ケーブルの電気的な通りにくさ（インピーダンス）が急上昇し、境界で **「全反射のような見えない壁」** を作るという描像を考えます。
3. **閉じ込めと定常波（自己共振）**
鏡のような壁に囲まれた狭い空間では、ギターの弦や気柱の共鳴と同じように、空間のサイズにぴったり合う「定常波（共振モード）」しか生き残れません。波は外へ逃げられず、その場に閉じ込められます。

---

## 第3章：なぜ閉じ込めると質量になるの？（公式と陽子スケールの数字）

高校物理でおなじみの4つの公式だけで、実際の数字を見積もってみましょう。

### 1. 使う4つの公式

* **波の基本式：** $c = \lambda\nu$ （光速 $c$ ＝ 波長 $\lambda \times$ 振動数 $\nu$）
* **振動数：** $\nu = c / \lambda$
* **光（波）のエネルギー：** $E = h\nu = hc / \lambda$ （$h$：プランク定数）
* **質量とエネルギーの等価性：** $E = mc^2$ （アインシュタインの式）

波を極端に狭い空間に閉じ込めると、**波長 $\lambda$** が非常に短くなります。

すると $\nu = c/\lambda$ で **振動数 $\nu$** が跳ね上がり、$E = h\nu$ でエネルギー $E$ が大きくなり、最終的に $E = mc^2$ によって **有効質量 $m$** として解釈できます。

### 2. 陽子（水素の原子核）の数字を入れてみる

陽子1個のだいたいの大きさと質量で計算してみます（$c \approx 3.00 \times 10^8\text{ m/s}$、$hc \approx 1240\text{ MeV}\cdot\text{fm}$、$1\text{ fm} = 10^{-15}\text{ m}$）。

* **閉じ込めサイズ：** $\approx 0.85\text{〜}1\text{ fm}$（$10^{-15}\text{ m}$、原子の約10万分の1）
* **質量エネルギーの目安：** $E = mc^2 \approx 938\text{ MeV}$（$\approx 1.67 \times 10^{-27}\text{ kg}$）
* **波長：** $\lambda \approx hc / E \approx 1240\text{ MeV}\cdot\text{fm} / 938\text{ MeV} \approx$ **1.32 fm**（$\approx 1.3 \times 10^{-15}\text{ m}$）
* **振動数：** $\nu = c / \lambda \approx (3.00 \times 10^8\text{ m/s}) / (1.32 \times 10^{-15}\text{ m}) \approx$ **2.27 × 10²³ Hz**

| 物理量 | 計算式・目安 | 高校生向けイメージ |
| --- | --- | --- |
| **閉じ込めサイズ** | $\approx 0.85\text{〜}1\text{ fm}$ ($10^{-15}\text{ m}$) | 原子（$\sim 10^{-10}\text{ m}$）がドーム球場なら、原子核は中のビー玉1個 |
| **波長 ($\lambda$)** | $\lambda \approx hc / E \approx 1240 / 938 \approx 1.3\text{ fm}$ | 1000兆分の1メートル級の超極短波 |
| **振動数 ($\nu$)** | $\nu = c / \lambda \approx 2.3 \times 10^{23}\text{ Hz}$ | 可視光（$\sim 5 \times 10^{14}\text{ Hz}$）より9桁も高い周波数 |
| **エネルギー換算 ($E=mc^2$)** | $E = mc^2 \approx 938\text{ MeV}$ ($\approx 1.67 \times 10^{-27}\text{ kg}$) | 可視光の粒1個（$\sim 2.5\text{ eV}$）の約3億7500万倍のエネルギー |

---

## 第4章：数％〜数十％のズレはどう考えるべきか？

単純な見積もり（$\lambda \approx 1.3\text{ fm}$）と、実験で測られる陽子の荷電半径（$\approx 0.84\text{〜}0.88\text{ fm}$）には数％〜数十％の差があります。これは物理のモデリングにおいて極めて自然なことです。

1. **形や境界条件で $\pi$ や $2$ などの係数が付く**
ギターの弦の両端が固定されているか、管の片側が開いているかで波長の公式が2倍・4倍変わるのと同様に、球か円筒かという形状の違いで数十％は簡単に変わります。
2. **「1本のケーブル」に大胆に単純化している**
実際の陽子の中は3個のクォークと無数のグルーオンが複雑に絡み合っていますが、ここでは本質だけを取り出すために単純化しています。
3. **まずは桁（$10^{-15}\text{ m}$）と仕組みが合うことが重要**
探索的ドラフト（`v0.2.0-draft`）では、原子サイズ（$10^{-10}\text{ m}$）ではなく原子核サイズ（$10^{-15}\text{ m}$）に収まるスケール感と、有効ギャップが生じる機構を整理しています。

> ### コラム：第3章の「約 1.3 fm」とは何の長さ？（コンプトン波長）
> 
> 
> 第3章で計算した $\lambda = hc / E \approx 1.32\text{ fm}$ は、陽子1個分のエネルギー（$938\text{ MeV}$）を持つ波の **コンプトン波長** です。
> 一方、「閉じ込める箱の大きさ」は境界条件によって係数だけ異なります。たとえば両端を壁で塞いだ1次元の箱では、基本の定常波が箱の中に「半波長」収まるため、箱の長さは $L = \lambda / 2 \approx 0.66\text{ fm}$ になります。
> 実際の陽子の荷電半径（$\approx 0.84\text{ fm}$）とコンプトン波長（$\approx 1.32\text{ fm}$）は、「同じ原子核スケール（$10^{-15}\text{ m}$）の仲間であり、形による係数（$2$ や $\pi$）の分だけ違う」と理解すれば大丈夫です。

---

## 第5章：数理定式化（微積分・テンソル・非線形伝送線路と質量ギャップ）

※ここからは大学レベルの微積分・テンソル・偏微分方程式・作用積分を用います。高校生の方は読み飛ばして構いません。

### 5.1 ヤン–ミルズ作用と場の強さテンソル

ミンコフスキー計量 $\eta_{\mu\nu} = \mathrm{diag}(+1, -1, -1, -1)$ と、非可換リー群 $SU(N)$ の生成元 $T^a$（$[T^a, T^b] = i f^{abc} T^c$, $\mathrm{Tr}(T^a T^b) = \frac{1}{2}\delta^{ab}$）に対し、ゲージ場 $A_\mu = A_\mu^a T^a$ と共変微分を次で定義します。

$$D_\mu = \partial_\mu - i g A_\mu, \qquad F_{\mu\nu} = F_{\mu\nu}^a T^a = \partial_\mu A_\nu - \partial_\nu A_\mu - i g [A_\mu, A_\nu]$$

成分表示では、

$$F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g f^{abc} A_\mu^b A_\nu^c$$

ヤン–ミルズ作用 $S_{\mathrm{YM}}$ と運動方程式は次の通りです。

$$S_{\mathrm{YM}} = -\frac{1}{4} \int d^4x \, F_{\mu\nu}^a F^{a,\mu\nu} = -\frac{1}{2} \int d^4x \, \mathrm{Tr}(F_{\mu\nu} F^{\mu\nu})$$

$$(D_\mu F^{\mu\nu})^a = \partial_\mu F^{a,\mu\nu} + g f^{abc} A_\mu^b F^{c,\mu\nu} = 0$$

可換な電磁気学 $U(1)$ では構造定数がゼロ（$f^{abc} = 0$）で線形波動方程式になりますが、非可換な $SU(N)$ ($N \ge 2$) では非線形自己相互作用項 $g f^{abc} A_\mu^b F^{c,\mu\nu}$ が現れます。

### 5.2 非線形伝送線路（NLTL）偏微分方程式とヤン–ミルズ場の対応

単位長さあたりの直列インダクタンス $L(I, x)$ および並列静電容量 $C(V, x)$ が電流・電圧や局所的な閉じ込め領域（$R_0 \sim 1\text{ fm}$）に依存する1次元非線形伝送線路の電信方程式は、次式で与えられます。

$$-\frac{\partial V(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[L\bigl(I(x,t), x\bigr)\, I(x,t)\Bigr] + R(I, x)\, I(x,t)$$

$$-\frac{\partial I(x,t)}{\partial x} = \frac{\partial}{\partial t}\Bigl[C\bigl(V(x,t), x\bigr)\, V(x,t)\Bigr] + G(V, x)\, V(x,t)$$

無損失極限（$R=0, G=0$）では、局所的な実効位相速度 $v_{\mathrm{ph}}$ と特性インピーダンス $Z_0$ は次で与えられます。

$$v_{\mathrm{ph}}(x, \mathcal{E}) = \frac{1}{\sqrt{L_{\mathrm{eff}}(x, \mathcal{E})\, C_{\mathrm{eff}}(x, \mathcal{E})}}, \qquad Z_0(x, \mathcal{E}) = \sqrt{\frac{L_{\mathrm{eff}}(x, \mathcal{E})}{C_{\mathrm{eff}}(x, \mathcal{E})}}$$

境界（$\vert{}x\vert{} \sim R_0$）での反射係数 $\Gamma$ および透過係数 $\mathcal{T}$ は、

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \mathcal{T} = \frac{2 Z_2}{Z_2 + Z_1}$$

正の実数入射インピーダンス $Z_1 > 0$ に対するエネルギー保存則は一般には次式で表されます（純リアクティブな遮断域 $Z_2 = i X_2$ では $\mathrm{Re}(Z_2) = 0$ より $\vert{}\Gamma\vert{} = 1$ の全反射）。

$$\vert{}\Gamma\vert{}^2 + \frac{Z_1\,\mathrm{Re}(Z_2)}{\vert{}Z_2\vert{}^2}\vert{}\mathcal{T}\vert{}^2 = 1$$

#### 5.2.1 ヤン–ミルズ場と NLTL モデルの有効対応表

以下は厳密な数学的同型ではなく、物理的役割を理解するための **有効なアナログ対応表** です。

| ヤン–ミルズ理論（$SU(N)$ ゲージ場） | NLTL / 導波管モデル | 物理的役割と注記 |
| --- | --- | --- |
| 色電場 $E_i^a = F_{0i}^a$ | 線路電圧 $V(x,t)$ | 並列静電容量 $C$ に蓄えられる電気エネルギーに対応 |
| 色磁場 $B_i^a = -\frac{1}{2}\epsilon_{ijk} F^{a,jk}$ | 線路電流 $I(x,t)$ | 直列インダクタンス $L$ の磁束エネルギーに対応 |
| 可換極限（$U(1)$, $f^{abc} = 0$） | 線形無損失線路（$L, C = \mathrm{const}$） | 自己相互作用なし。全周波数でギャップなく自由伝播 |
| 非可換自己相互作用 $g f^{abc} A_\mu^b F^{c,\mu\nu}$ | 非線形定数 $L(I,x),\; C(V,x)$ | 場の強さ・スケールに応じて実効定数（$\mu_{\mathrm{eff}}, \varepsilon_{\mathrm{eff}}$）が変化 |
| 赤外での結合増大・色誘電体真空 | 特性インピーダンス $Z_0(x, \mathcal{E})$ の急上昇 | 波動速度一定モデル（$v=c$）で $\Gamma \to +1$ となる有効描像 |
| フラックスチューブ半径 $R_0 \sim 1\text{ fm}$ | 導波管の断面サイズと横波数 $k_\perp$ | 横方向の閉じ込めが遮断条件を決める |
| 質量ギャップ $\Delta_{\mathrm{YM}} > 0$ | 有効カットオフ $\Delta_{\mathrm{model}} = \hbar \omega_c > 0$ | 対応関係 $\Delta_{\mathrm{model}} \stackrel{?}{\longleftrightarrow} \Delta_{\mathrm{YM}}$ は未証明の研究対象 |
| 相関長（遮蔽距離）$\xi = \hbar c / \Delta$ | エバネッセント減衰長 $1/\kappa$ | 遮断域で振幅 $\psi(x) \propto e^{-\kappa \lvert x \rvert}$ が減衰する距離 |

> **波動速度一定モデルとの接続（有効色誘電体モデル）：**
> 本モデルで波動速度を $c$ に固定する条件（$\varepsilon_{\mathrm{eff}} \mu_{\mathrm{eff}} = 1/c^2$）のもとで、遠方で色誘電率 $\varepsilon_{\mathrm{eff}} \to 0$ となると色透磁率 $\mu_{\mathrm{eff}} \to \infty$ となります。伝送線路的には $v = c$ を保ったまま特性インピーダンス $Z_0 \to \infty$ となり、反射係数 $\Gamma = (Z_2 - Z_1)/(Z_2 + Z_1) \to +1$ に近づきます。（※$\varepsilon_{\mathrm{eff}}\mu_{\mathrm{eff}} = 1/c^2$ は波動速度が $c$ であることを保つ条件であり、理論全体のローレンツ不変性を保証するものではありません。）

#### 5.2.2 横波数 $k_\perp$ からのカットオフ角周波数 $\omega_c$ の導出

局所一様な導波管（半径 $R_0$）において、横方向固有値が $-\nabla_\perp^2 \chi_\perp = k_\perp^2 \chi_\perp$ ($k_\perp > 0$) を満たすとき、軸方向波形 $\phi(x)$ は次式に従います。

$$\frac{d^2 \phi}{dx^2} + \left(\omega^2 L_{\mathrm{eff}} C_{\mathrm{eff}} - k_\perp^2\right)\phi = 0$$

これは無損失 LC 線路に **並列インダクタンス $L_p$**（単位 $\text{H}\cdot\text{m}$、$k_\perp^2 \equiv L_{\mathrm{eff}}/L_p$）を加えた導波管等価回路と一致し、$k = 0$ から **カットオフ角周波数 $\omega_c$** が得られます。

$$\omega_c = \frac{k_\perp}{\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}} = v_{\mathrm{ph}} k_\perp = \frac{1}{\sqrt{L_p C_{\mathrm{eff}}}} > 0$$

$v_{\mathrm{ph}} = c$、$E = \hbar\omega$、$p = \hbar k$、$m_{\mathrm{eff}} c^2 = \hbar\omega_c$ とおくと、相対論的分散関係に一致します。

$$\omega^2 = (v_{\mathrm{ph}} k)^2 + \omega_c^2 \quad \Longleftrightarrow \quad E^2 = (pc)^2 + \left(m_{\mathrm{eff}} c^2\right)^2$$

### 5.3 閉じ込めモード固有値と質量ギャップの区別（$\Delta_{\mathrm{model}}$ と $\Delta_{\mathrm{YM}}$）

導波管・空洞モデルの最低励起エネルギー（有効ギャップ）を次で定義します。

$$\Delta_{\mathrm{model}} = \hbar \omega_c = \frac{hc}{\lambda_{\max}} > 0, \qquad m_{\mathrm{eff}} = \frac{\Delta_{\mathrm{model}}}{c^2} > 0$$

一方、量子ヤン–ミルズ理論の質量ギャップは、物理的ヒルベルト空間 $\mathcal{H}_\perp$ 上のハミルトニアン $\hat{H}$ のスペクトル下限から定義されます。

$$\Delta_{\mathrm{YM}} = \inf \mathrm{Spec}(\hat{H}\vert_{\mathcal{H}_\perp}) - E_0$$

両者の対応関係 $\Delta_{\mathrm{model}} \stackrel{?}{\longleftrightarrow} \Delta_{\mathrm{YM}}$ は **今後の研究対象であり、確立された等式ではありません。**

### 5.4 厳密証明に向けた数理的課題（ミレニアム懸賞問題の観点）

1. **構成的場の量子論の公理系:** 4次元時空でオスターヴァルダー・シュレーダー公理を満たすシュウィンガー関数 $S_n$ を構成すること。
2. **ハミルトニアンのスペクトルギャップ:** 物理的ヒルベルト空間上で基底状態からの厳密な正の下界 $\Delta_{\mathrm{YM}} > 0$ を証明すること。
3. **連続極限と非摂動的閉じ込め:** 格子間隔 $a \to 0$ の連続極限・無限体積極限の下でも $\Delta_{\mathrm{YM}} > 0$ と非可換自己相互作用による動的スケール生成が生き残ることを示すこと。

---

## 付録 A：統合数値検証スクリプト ([scripts/verify-yang-mills.js](https://www.google.com/search?q=./scripts/verify-yang-mills.js))

### A.1 このスクリプトは何を検証しているか？

依存パッケージなしの Node.js スクリプトで、以前の `verify-cutoff.js` と `compare-sphere-vs-tube.js` を1本化したものです。

1. **PART 1 (`--mode cutoff`)：**
円形導波管（`TE11` / `TM01`）、方形導波管（`TE10`）、立方体空洞（`TE101`）、球形空洞（スカラー / ベクトル）のカットオフ・共振エネルギーを陽子質量（`938.272 MeV`）と比較します。また分散関係と **波の振幅減衰比 `amp(-kappa*1fm)`**、および波動速度一定モデル（`Constant wave-speed model: mu_r * eps_r = 1, v = c`）の色誘電体スイープにおける反射係数 **$\Gamma$** を計算します。
2. **PART 2 (`--mode compare`)：**
同じバッグ定数 $B$ に対し、仮説A（球：MITバッグ陽子・2グルーオン球）と仮説B（筒：`TE11` / `TM01` フラックスチューブ）の変分極小（最適半径 $R^*$・質量・弦張力 $\sigma$）を比較します。

> **査読反映による重要なスコープ注記：**
> * `algErr`（PART 1）および `res_alg`（PART 2）は、**恒等式および停留条件の代数的整合性の再確認**であり、独立した物理的検証やヤン–ミルズ質量ギャップの証明ではありません。
> * `amp(-kappa*1fm)` は **波の振幅減衰比** であり、エネルギー透過率ではありません。
> * `--R0` は **PART 1 専用** であり、PART 2 の変分最適半径には使われません。
> * `--mu-r` は **`Active (input)` のみ** に適用され、固定5点スイープ（`MU_R_SWEEP`）は変更しません。
> * 本スクリプトは非可換自己相互作用項 $g f^{abc} A_\mu^b F^{c,\mu\nu}$ を直接計算しておらず、バッグ定数 $B$・固有値・筒モデルの $1/R^2$ 項係数（`--tube-kappa`）を外部入力とした **有効模型の検算プログラム** です。
> 
> 

### A.2 使い方

```powershell
# 両パートを一括実行（デフォルト: R0 = 0.84 fm, B^(1/4) = 145 MeV, Z0 = 1.84）
node scripts/verify-yang-mills.js

# PART 1 のみ（カットオフ・分散関係・色誘電体スイープ）
node scripts/verify-yang-mills.js --mode cutoff --R0 0.84

# PART 2 のみ（仮説A: 球 vs 仮説B: 筒の変分比較）
node scripts/verify-yang-mills.js --mode compare --B14 145 --Z0 1.84 --tube-kappa 1.0

# オプション一覧を表示
node scripts/verify-yang-mills.js --help

```

### A.3 実測出力（デフォルト条件：`R0 = 0.84 fm`, `B^(1/4) = 145 MeV`, `Z0 = 1.84`）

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

### A.4 3つの物理モデルの比較と読み方

基準サイズ `R0 = 0.84 fm` での結果は、**3つの物理モデル**に分けて整理できます。

| 物理モデル | イメージ | 特徴的なエネルギー (`R0 = 0.84 fm`) | 陽子質量 (`938.272 MeV`) との比較 |
| --- | --- | --- | --- |
| **1. 円形導波管（筒）** | 細いストロー | `432.52 〜 564.92 MeV` | **約0.46〜0.60倍**（本条件で最小） |
| **3. 球形陽子空洞（球）** | 丸いビー玉 | `644.53 〜 738.00 MeV`（3q変分：`1084.745 MeV`） | **約0.69〜0.79倍**（変分値は `p/Delta` 平均 `~1085 MeV` に対応／陽子より約15.6%高い） |
| **2. 方形導波管／立方体空洞（箱）** | 四角いパイプ・サイコロ | `738.00 〜 1043.69 MeV` | **約0.79〜1.11倍**（本条件で固有値が最大） |

* **比較条件の限定：** 同じ `R0 = 0.84 fm` でも球の半径と立方体の一辺では容積が異なり、また立方体空洞 `TE101` は3つのモード指数のうち1つがゼロであるため、上記の大小関係はあくまで**この比較条件のもとでの固有値の大小**であり、形状の物理的な安定性の比較ではありません。
* **色誘電体スイープの読み方：** `mu_r` を `1` から `10^6` まで上げると（$\mu_r \varepsilon_r = 1$ のもとで）、特性インピーダンス `Z_eff` が増大して反射係数 **`Gamma` が `0.000000` から `0.999998` へ近づく**ことが確認できます（これは指定したインピーダンスモデルにおける計算結果であり、ヤン–ミルズ場の色電場が実際に同じ反射係数に従うことを示したものではありません）。
* **今後の最優先課題（`v0.3.0-draft`）：** 外部境界やバッグ定数 $B$ を仮定せず、古典的ヤン–ミルズ場のエネルギー $E_{\mathrm{YM}}[A(R)]$ の半径 $R$ 依存性を直接導出することです。

---

## ライセンスと免責事項

* **ライセンス:** MIT License（詳細は [LICENSE](https://www.google.com/search?q=./LICENSE) を参照）。
* **免責事項:** 本稿は個人の探索的研究ドラフト（`v0.2.0-draft`）であり、査読付き論文やクレイ数学研究所ミレニアム懸賞問題の公式証明を主張するものではありません。

```
