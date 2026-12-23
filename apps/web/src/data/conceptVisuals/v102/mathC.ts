import type { TopicVisualMap } from '../types';
import {
  angle, arrow, axes, box, circle, curve, dim, dot, flow, frame, line,
  lineChart, path, pill, point, polar, polygon, rect, rightAngle, shadeUnder,
  svg, text,
} from '../kit';

/** V10.2 數學 C 新增 26 幅專業教學向量圖解與數據圖表 */
export const mathCVisualsV102: TopicVisualMap = {
  'functions-graphs': [
    {
      concept: '分點公式與三角形重心坐標',
      kind: 'diagram',
      title: '線段內分點「交叉相乘權重」與三角形重心坐標幾何圖',
      caption: '點 P 將線段 AB 分為 m : n 時，P 越靠近 A 則 A 權重越大（n 乘 A、m 乘 B）；重心 G 即三頂點等權平均。',
      svg: (() => {
        let s = '';
        // Section formula bar
        s += line(52, 86, 304, 86, { tone: 'blue', w: 2.8 });
        s += dot(52, 86, 5, 'blue'); s += text(52, 108, 'A(x₁, y₁)', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += dot(148, 86, 5.5, 'red'); s += text(148, 108, 'P', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += dot(304, 86, 5, 'green'); s += text(304, 108, 'B(x₂, y₂)', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += dim(52, 74, 148, 74, 'm', { offset: -14, tone: 'amber' });
        s += dim(148, 74, 304, 74, 'n', { offset: -14, tone: 'violet' });
        s += path('M100,44 Q190,14 294,74', { tone: 'amber', dash: 'dash', w: 1.4 });
        s += path('M226,44 Q146,14 62,74', { tone: 'violet', dash: 'dash', w: 1.4 });
        s += pill(178, 146, 'P = (n·A + m·B) / (m + n)（交叉乘對端點）', 'red', 11.5);
        // Centroid triangle
        s += polygon([[390, 142], [516, 142], [446, 40]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += dot(451, 108, 4.5, 'red');
        s += text(451, 96, '重心 G = (A+B+C)/3', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(546, 174, s);
      })(),
      takeaways: [
        '內分點公式記憶法：比例交叉乘上「對面」端點坐標，再除 (m + n)。',
        '三角形重心坐標與工程力學三角形形心公式完全相同。',
      ],
    },
    {
      concept: '一元二次不等式「大於取兩邊、小於夾中間」與恆正判別式',
      kind: 'diagram',
      title: '拋物線判別式 D 與 x 軸交點三態：何時 f(x) > 0 對所有實數恆成立？',
      caption: '開口向上（a > 0）且判別式 D < 0 時，整條拋物線懸浮於 x 軸上方，故對所有實數 x 恆正！',
      svg: (() => {
        let s = '';
        const cases: { x0: number; title: string; sub: string; dy: number; tone: 'blue' | 'amber' | 'green' }[] = [
          { x0: 18, title: 'D > 0 (兩交點)', sub: '>0取兩側・<0夾中間', dy: -26, tone: 'blue' },
          { x0: 196, title: 'D = 0 (相切一點)', sub: '僅頂點為 0，餘皆 >0', dy: 0, tone: 'amber' },
          { x0: 374, title: 'D < 0 (恆正！)', sub: 'a > 0 且 D < 0 恆 > 0', dy: 24, tone: 'green' },
        ];
        for (const cs of cases) {
          s += box(cs.x0, 12, 162, 24, cs.title, { tone: cs.tone, size: 11.5 });
          const f = frame([-2.4, 2.4], [-1.5, 3.2], { left: cs.x0 + 12, top: 44, width: 138, height: 100 });
          s += line(f.box.left, f.Y(0), f.box.left + f.box.width, f.Y(0), { tone: 'ink', w: 1.3 });
          const shift = cs.dy === -26 ? -0.9 : cs.dy === 0 ? 0 : 0.9;
          s += curve(f, (x) => 0.7 * x * x + shift, { tone: cs.tone, w: 2.3 });
          s += text(cs.x0 + 81, 162, cs.sub, { tone: cs.tone, size: 10.5, weight: 'bold', anchor: 'middle' });
        }
        return svg(554, 178, s);
      })(),
      takeaways: [
        '解二次不等式第一步永遠先把首項係數整理為正（a > 0）。',
        '若首項係數含參數 k，檢查恆正時務必額外驗證 k = 0 之退化情形。',
      ],
    },
  ],
  'trigonometry': [
    {
      concept: '廣義角化簡「奇變偶不變、符號看象限」',
      kind: 'diagram',
      title: '四象限三角函數正負 CAST 羅盤與「奇變偶不變」快速查表圖',
      caption: '將 θ 視作銳角：基準為 90°/270°（奇倍）換函數名、180°/360°（偶倍）不換名，正負號一律看「原函數在原象限」的符號。',
      svg: (() => {
        let s = '';
        const cx = 148, cy = 104;
        s += arrow(40, cy, 258, cy, { tone: 'ink', w: 1.5, label: '0° / 360° (偶不變)', labelOffset: [-4, 18] });
        s += arrow(cx, 198, cx, 18, { tone: 'ink', w: 1.5, label: '90° (奇變)', labelOffset: [8, 8] });
        s += circle(cx, cy, 68, { tone: 'grid', w: 1.3 });
        s += text(cx + 38, cy - 30, 'I: All (+)', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(cx - 38, cy - 30, 'II: Sin (+)', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(cx - 38, cy + 36, 'III: Tan (+)', { tone: 'amber', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(cx + 38, cy + 36, 'IV: Cos (+)', { tone: 'violet', size: 12, weight: 'bold', anchor: 'middle' });
        s += box(302, 34, 240, 140, ['實戰兩秒範例', '例 1：cos(270° − θ)', '  奇倍 → 換成 sin θ', '  第三象限原 cos 為負 → −sin θ', '例 2：sin(180° − θ)', '  偶倍不變、二象限 sin 正 → +sin θ'], { tone: 'blue', size: 11.5 });
        return svg(558, 212, s);
      })(),
      takeaways: [
        'CAST 口訣（四→一→二→三逆時針）：Cos → All → Sin → Tan 為正。',
        '負角特性：僅 cos(−θ) = cos θ 吃掉負號，sin 與 tan 皆提負號。',
      ],
    },
    {
      concept: '正弦定理與餘弦定理實戰選用',
      kind: 'diagram',
      title: '解任意三角形定理選用決策圖（SAS/SSS 用餘弦、對角對邊與外接圓 R 用正弦）',
      caption: '依已知條件三秒擇定正確公式，並同步檢查鈍角判別（a²+b² < c²）與外接圓直徑 2R。',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['已知 SAS 或 SSS', '用「餘弦定理」', 'c² = a²+b²−2ab cosC'],
          ['已知對邊與對角 / R', '用「正弦定理」', 'a/sinA = b/sinB = 2R'],
          ['求面積（兩邊夾角）', '三角面積公式', 'Δ = ½ ab sin C'],
        ], { w: 162, h: 86, gap: 18, tones: ['blue', 'green', 'amber'], size: 11.5 });
        return svg(542, 124, s);
      })(),
      takeaways: [
        '正弦定理右側是外接圓「直徑 2R」，求半徑 R 務必除以 2。',
        '三邊長平方和 a² + b² < c² 時，最大邊 c 所對之角為鈍角。',
      ],
    },
  ],
  'vectors': [
    {
      concept: '向量正射影與正射影長',
      kind: 'diagram',
      title: '向量 a 在向量 b 上之「正射影向量 p」與「正射影長 |p|」幾何辨析圖',
      caption: '投在誰身上，分母與方向就全寫誰：正射影向量沿 b 方向（分母 |b|²），正射影長則為非負純量（分母 |b|）。',
      svg: (() => {
        let s = '';
        s += arrow(56, 152, 326, 152, { tone: 'muted', w: 2, label: 'b', labelOffset: [8, 4] });
        s += arrow(56, 152, 224, 48, { tone: 'blue', w: 2.6, label: 'a', labelPos: 'mid', labelOffset: [-16, -10] });
        s += line(224, 48, 224, 152, { tone: 'muted', dash: 'dash', w: 1.5 });
        s += rightAngle(224, 152, 180, 90, 10, 'muted');
        s += arrow(56, 152, 224, 152, { tone: 'red', w: 3.4, label: '正射影向量 p', labelPos: 'mid', labelOffset: [0, 22] });
        s += box(352, 36, 194, 128, ['投誰就除誰！', '• 正射影（向量）：', '  [(a·b) / |b|²] · b', '• 正射影長（純量）：', '  |a·b| / |b| ≥ 0'], { tone: 'red', size: 11.5 });
        return svg(560, 186, s);
      })(),
      takeaways: [
        '統測選擇題務必看清最後三個字是問「正射影（坐標）」還是「正射影長（數值）」。',
        '若夾角為鈍角（a·b < 0），正射影向量方向與 b 相反，但正射影長仍取絕對值為正。',
      ],
    },
    {
      concept: '柯西不等式與二階行列式求三角形面積',
      kind: 'diagram',
      title: '向量張成平行四邊形面積（二階行列式絕對值）與柯西不等式架構圖',
      caption: '內積 |u·v| ≤ |u||v| 平方展開即得柯西不等式；兩向量二階行列式絕對值即所張平行四邊形面積（除 2 得三角形面積）。',
      svg: (() => {
        let s = '';
        s += polygon([[44, 156], [190, 156], [244, 72], [98, 72]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += line(190, 156, 98, 72, { tone: 'red', dash: 'dash', w: 1.5 });
        s += arrow(44, 156, 190, 156, { tone: 'blue', w: 2.4, label: 'u(x₁,y₁)', labelPos: 'mid', labelOffset: [0, 18] });
        s += arrow(44, 156, 98, 72, { tone: 'green', w: 2.4, label: 'v(x₂,y₂)', labelPos: 'mid', labelOffset: [-44, -4] });
        s += text(144, 118, '面積 = |x₁y₂−x₂y₁|', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(282, 34, 256, 128, ['二維柯西不等式極值模板', '(a² + b²)(x² + y²) ≥ (ax + by)²', '• 給圓 x²+y² = r² 求 ax+by 極值', '• 等號成立條件：x / a = y / b', '• 三角形面積 = ½ |x₁y₂ − x₂y₁|'], { tone: 'violet', size: 11.5 });
        return svg(554, 188, s);
      })(),
      takeaways: [
        '給圓方程求線性式極值，套柯西不等式三秒即得 ±r√(a²+b²)。',
        '三頂點求三角形面積須先相減化為同起點兩向量 AB、AC 再列行列式。',
      ],
    },
  ],
  'algebra': [
    {
      concept: '綜合除法與連續綜合除法（泰勒展開）',
      kind: 'diagram',
      title: '非首一除式 (ax − b) 綜合除法「商除以 a、餘數不變」防呆流程圖',
      caption: '以 x − b/a 執行綜合除法後，餘數直接沿用完全不變，唯有商式各係數必須全部除以領導係數 a！',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['1. 缺項補 0', '被除式係數降冪', '寫齊缺項之 0'],
          ['2. 放右欄 b/a', '令 ax−b=0 解根', '逐欄相乘下加'],
          ['3. 商除 a、餘不動', '商式係數全 ÷ a', '末項餘數完全不改！'],
        ], { w: 162, h: 88, gap: 18, tones: ['blue', 'amber', 'red'], size: 11.5 });
        return svg(542, 128, s);
      })(),
      takeaways: [
        '最常犯錯誤：除以 (2x − 1) 後忘記把商式除以 2，或誤把餘數也除以 2。',
        '對 (x − c) 連續做綜合除法即可直接讀出泰勒展開係數求近似值。',
      ],
    },
    {
      concept: '韋達定理（根與係數）與複數虛根成對',
      kind: 'diagram',
      title: '虛數單位 i 的 4 次方正交循環輪盤與實係數共軛虛根對稱圖',
      caption: 'i 的次方每 4 次循環一次（連續 4 項和恆為 0）；實係數多項式若含虛根 p + qi，其共軛鏡像 p − qi 必成對出現。',
      svg: (() => {
        let s = '';
        const cx = 136, cy = 98, r = 56;
        s += arrow(52, cy, 224, cy, { tone: 'muted', w: 1.3, label: 'Re' });
        s += arrow(cx, 178, cx, 18, { tone: 'muted', w: 1.3, label: 'Im', labelOffset: [8, 6] });
        s += circle(cx, cy, r, { tone: 'blue', dash: 'dash', w: 1.4 });
        s += dot(cx + r, cy, 4.5, 'green'); s += text(cx + r + 8, cy + 18, 'i⁴ = +1', { tone: 'green', size: 11, weight: 'bold' });
        s += dot(cx, cy - r, 4.5, 'blue'); s += text(cx + 12, cy - r - 6, 'i¹ = +i', { tone: 'blue', size: 11, weight: 'bold' });
        s += dot(cx - r, cy, 4.5, 'red'); s += text(cx - r - 12, cy - 8, 'i² = −1', { tone: 'red', size: 11, weight: 'bold', anchor: 'end' });
        s += dot(cx, cy + r, 4.5, 'amber'); s += text(cx + 12, cy + r + 12, 'i³ = −i', { tone: 'amber', size: 11, weight: 'bold' });
        s += box(282, 34, 256, 128, ['韋達定理 & 虛根成對', '• 二次兩根和 α + β = −b/a', '• 二次兩根積 α · β = c/a', '• 實係數若 p+qi 為根 ⇒ p−qi 必為根', '• 連續 4 次方和：i+i²+i³+i⁴ = 0'], { tone: 'violet', size: 11.5 });
        return svg(554, 192, s);
      })(),
      takeaways: [
        '虛根成共軛對出現的前提是「方程式所有係數皆為實數」。',
        '每乘一次 i 在複數平面上相當於逆時針旋轉 90°。',
      ],
    },
  ],
  'lines-circles': [
    {
      concept: '圓一般式判別與點到直線距離',
      kind: 'diagram',
      title: '直線與圓位置關係（d < r 弦長、d = r 相切、d > r 最遠最近距）幾何總圖',
      caption: '全數以圓心至直線距離 d 與半徑 r 比較：相交時由直角三角形得弦長 = 2√(r² − d²)，免解二次聯立！',
      svg: (() => {
        let s = '';
        const cx = 148, cy = 112, r = 68;
        s += circle(cx, cy, r, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += dot(cx, cy, 4, 'ink'); s += text(cx - 14, cy + 4, 'O', { tone: 'ink', size: 12, weight: 'bold' });
        // Secant chord (d < r)
        s += line(188, 34, 188, 190, { tone: 'green', w: 2.2 });
        s += line(cx, cy, 188, 112, { tone: 'red', w: 1.8 });
        s += line(cx, cy, 188, 56, { tone: 'blue', w: 1.8 });
        s += rightAngle(188, 112, 180, 90, 8, 'red');
        s += text(168, 126, 'd', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(162, 76, 'r', { tone: 'blue', size: 12, weight: 'bold' });
        // Tangent (d = r)
        s += line(216, 34, 216, 190, { tone: 'amber', w: 2 });
        s += text(224, 52, '切線 (d=r)', { tone: 'amber', size: 11, weight: 'bold' });
        // Disjoint (d > r)
        s += line(256, 34, 256, 190, { tone: 'muted', dash: 'dash', w: 1.6 });
        s += text(262, 174, '相離 (d>r)', { tone: 'muted', size: 10.5 });
        s += box(326, 36, 218, 146, ['d 與 r 三大速算公式', '• d < r (割線)：', '  弦長 = 2√(r² − d²)', '• d = r (切線)：', '  求未知切線截距主方程', '• d > r (相離)：', '  最近 d−r、最遠 d+r'], { tone: 'green', size: 11.5 });
        return svg(558, 206, s);
      })(),
      takeaways: [
        '半弦長、圓心距 d 與半徑 r 構成直角三角形。',
        '圓一般式 x² + y² + dx + ey + f = 0 之圓心為 (−d/2, −e/2)。',
      ],
    },
    {
      concept: '切線長公式與圓外一點作雙切線',
      kind: 'diagram',
      title: '圓外一點 P 作兩切線：畢氏定理求切線長 PT = √(PO² − r²) 幾何圖',
      caption: '圓心連線與切線在切點 T 垂直，直接將點 P 代入首項係數為 1 的圓方程左式開根號即得切線段長。',
      svg: (() => {
        let s = '';
        const cx = 132, cy = 104, r = 56;
        const px = 304, py = 104;
        s += circle(cx, cy, r, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += dot(cx, cy, 4, 'blue'); s += text(cx - 12, cy + 4, 'O', { tone: 'blue', size: 12, weight: 'bold' });
        s += dot(px, py, 4.5, 'red'); s += text(px + 10, py + 4, 'P(x₀, y₀)', { tone: 'red', size: 12, weight: 'bold' });
        const tx = cx + (r * r) / (px - cx);
        const ty = cy - Math.sqrt(r * r - (tx - cx) ** 2);
        s += line(cx, cy, px, py, { tone: 'muted', dash: 'dash', w: 1.5 });
        s += line(cx, cy, tx, ty, { tone: 'blue', w: 2 });
        s += line(px, py, tx, ty, { tone: 'red', w: 2.6 });
        s += line(px, py, tx, 2 * cy - ty, { tone: 'red', w: 2.2, dash: 'dash' });
        s += dot(tx, ty, 4, 'green'); s += text(tx, ty - 10, '切點 T (⊥)', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(232, 68, '切線長 PT = √(PO²−r²)', { tone: 'red', size: 11.5, weight: 'bold' });
        s += box(374, 48, 174, 108, ['雙切線防漏秘訣', '圓外一點必有 2 條切線！', '若點斜式只解出 1 個 m，', '第 2 條必是鉛直線', 'x = x₀！'], { tone: 'amber', size: 11 });
        return svg(562, 184, s);
      })(),
      takeaways: [
        '求切線長前必先把圓方程 x²、y² 係數化為 1 再代點開根號。',
        '過圓外一點作切線只求得單一斜率 m 時，切記補回鉛直切線 x = x₀。',
      ],
    },
  ],
  'sequences-series': [
    {
      concept: '等差與等比中項雙劍合璧',
      kind: 'diagram',
      title: '等差（a−d, a, a+d）與等比（a/r, a, ar）三數對稱設法消元圖',
      caption: '利用對稱設法讓三數相加立刻消掉公差 d、三數相乘立刻消掉公比 r，一秒求得正中央中項 a。',
      svg: (() => {
        let s = '';
        s += box(16, 20, 250, 118, ['三數成等差：對稱設法', '設為 (a − d), a, (a + d)', '三數和 = 3a（立消 d！）', '等差中項 b = (a+c)/2（唯一）'], { tone: 'blue', size: 11.5 });
        s += box(284, 20, 254, 118, ['三數成等比：對稱設法', '設為 (a / r), a, (a · r)', '三數積 = a³（立消 r！）', '等比中項 b = ±√(ac)（正負兩解）'], { tone: 'green', size: 11.5 });
        return svg(554, 156, s);
      })(),
      takeaways: [
        '同號兩數的等比中項有正負兩個解，選擇題切忌漏掉負值。',
        '已知前 n 項和 S_n 反推一般項 a_n = S_n − S_{n−1}，必單獨檢查 a₁ = S₁。',
      ],
    },
    {
      concept: '三大 Σ 求和公式與分項對消法（裂項相消）',
      kind: 'diagram',
      title: '分項對消法（裂項相消）連鎖抵銷示意圖：1/[k(k+2)] 頭尾保留機制',
      caption: '將分母差 d 的連乘分式拆為 (1/d)[1/k − 1/(k+d)]，展開後中間正負成對連鎖消除，僅剩頭尾精確分數！',
      svg: (() => {
        let s = '';
        s += box(16, 20, 520, 44, '1/[k(k+2)] = ½ · [ 1/k − 1/(k+2) ]（差 d = 2 ⇒ 外面提 1/2）', { tone: 'blue', size: 12 });
        s += box(28, 86, 114, 42, '(1/1 − 1/3)', { tone: 'green', size: 12 });
        s += text(154, 112, '+', { tone: 'ink', size: 14, weight: 'bold', anchor: 'middle' });
        s += box(166, 86, 114, 42, '(1/3 − 1/5)', { tone: 'amber', size: 12 });
        s += text(292, 112, '+ … +', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' });
        s += box(318, 86, 134, 42, '(1/19 − 1/21)', { tone: 'red', size: 12 });
        // Slash cancel arcs
        s += path('M114,84 Q154,64 194,84', { tone: 'red', dash: 'dash', w: 1.6 });
        s += text(154, 72, '抵銷!', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += pill(274, 156, '中間全數抵銷 → 總和 = ½ · (1 − 1/21) = 10/21', 'violet', 12);
        return svg(552, 180, s);
      })(),
      takeaways: [
        '常數項求和 Σ_{k=1}^n c = c·n，絕不是 c。',
        '拆開分母差 d 時外面一定要補提係數 1/d。',
      ],
    },
  ],
  'permutations-combinations': [
    {
      concept: '相鄰「綁一起」、不相鄰「先排別人再插空隙」',
      kind: 'diagram',
      title: '排列限制兩大經典模型：相鄰綁包（×k!）vs 不相鄰插空隙（P(m+1, k)）',
      caption: '三人以上不相鄰絕不可用「全部 − 全部相鄰」，必須先排好無限制的 m 人，再從產生的 m+1 個空隙挑位插入！',
      svg: (() => {
        let s = '';
        // Adjacent
        s += box(16, 14, 246, 24, '1. 甲乙必相鄰：綁成一包再自排', { tone: 'blue', size: 11.5 });
        s += rect(34, 54, 86, 42, { tone: 'red', fill: 'red', soft: true, rx: 8, w: 2 });
        s += text(77, 79, '[ 甲 ⇄ 乙 ]', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += box(132, 54, 44, 42, '丙', { tone: 'blue', size: 12 });
        s += box(186, 54, 44, 42, '丁', { tone: 'blue', size: 12 });
        s += text(138, 122, '外排 3! × 包內自排 2! = 12', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Non-adjacent
        s += box(286, 14, 256, 24, '2. 甲乙不相鄰：先排丙丁再插 3 空隙', { tone: 'green', size: 11.5 });
        s += box(348, 54, 44, 42, '丙', { tone: 'green', size: 12 });
        s += box(434, 54, 44, 42, '丁', { tone: 'green', size: 12 });
        for (const gx of [320, 412, 504]) {
          s += arrow(gx, 114, gx, 86, { tone: 'red', w: 2 });
          s += text(gx, 126, '空', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        }
        s += text(414, 148, '先排 2! × 插空隙 P(3, 2) = 12', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(558, 166, s);
      })(),
      takeaways: [
        '棋盤網格向右 a 格、向上 b 格之捷徑數即同物排列 (a+b)!/(a!b!)。',
        '「至少一個」問題一律優先用扣除法「全部 − 全部不符」。',
      ],
    },
    {
      concept: '巴斯卡恆等式與「不重複分堆 vs 分給特定人」',
      kind: 'diagram',
      title: '分堆分組「何時該除以階乘 k!？」決策流程圖（6 人分堆三比較）',
      caption: '人數相同且無組名的 k 堆必除以 k! 消除重複；若再分派給指定甲乙丙對象，則乘回 k! 互相抵銷。',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['人數各異（4人, 2人）', '無重複可能', 'C(6,4)C(2,2) = 15'],
          ['同人數不記名（2,2,2）', '3 堆相同必 ÷ 3!', 'C(6,2)C(4,2) / 3! = 15'],
          ['同人數分給甲乙丙', '分堆後再 × 3!', '15 × 3! = 90'],
        ], { w: 162, h: 86, gap: 18, tones: ['blue', 'red', 'green'], size: 11.5 });
        return svg(542, 126, s);
      })(),
      takeaways: [
        '只有「人數完全相同」且「不區分堆名」的那幾堆才需要除以堆數階乘。',
        '巴斯卡恆等式：C(n, r) + C(n, r−1) = C(n+1, r)。',
      ],
    },
  ],
  'trig-applications': [
    {
      concept: '正餘弦疊合與二倍角／半角降次公式',
      kind: 'chart',
      title: '正餘弦疊合波形圖：3 sin x + 4 cos x = 5 sin(x + φ) 振幅合成驗證',
      caption: '同角正弦（振幅 3）與餘弦（振幅 4）疊合為單一正弦波，最大振幅恆為 √(3² + 4²) = 5（絕非 3 + 4 = 7）。',
      svg: lineChart({
        w: 520, h: 255,
        x: { min: 0, max: 360, ticks: [0, 90, 180, 270, 360], label: '角度 x (°)' },
        y: { min: -6, max: 6, ticks: [-5, -3, 0, 3, 5], label: '函數值 y' },
        series: [
          { name: '3 sin x', tone: 'blue', dash: 'dash', smooth: true, points: [[0, 0], [45, 2.12], [90, 3], [135, 2.12], [180, 0], [225, -2.12], [270, -3], [315, -2.12], [360, 0]] },
          { name: '4 cos x', tone: 'green', dash: 'dot', smooth: true, points: [[0, 4], [45, 2.83], [90, 0], [135, -2.83], [180, -4], [225, -2.83], [270, 0], [315, 2.83], [360, 4]] },
          { name: '疊合 5 sin(x+53°)', tone: 'red', w: 2.6, smooth: true, points: [[0, 4], [37, 5], [90, 3], [127, 0], [180, -4], [217, -5], [270, -3], [307, 0], [360, 4]] },
        ],
      }),
      table: {
        headers: ['角度 x', '3 sin x', '4 cos x', '疊合總值'],
        rows: [
          ['0°', '0.0', '+4.0', '+4.0'],
          ['37° (極大點)', '+1.8', '+3.2', '+5.0（最大值）'],
          ['90°', '+3.0', '0.0', '+3.0'],
          ['217° (極小點)', '−1.8', '−3.2', '−5.0（最小值）'],
        ],
      },
      takeaways: [
        'a sin θ + b cos θ 極值恆為 ±√(a² + b²)，前提是兩項角度 θ 相同。',
        'cos 2θ 三種變形（2cos²θ−1、1−2sin²θ）是降次與配方法核心橋樑。',
      ],
    },
    {
      concept: '複數極式與隸美弗定理（De Moivre）',
      kind: 'diagram',
      title: '複數平面極式旋轉與隸美弗定理：z = 2(cos 60° + i sin 60°) 乘冪旋轉軌跡',
      caption: '複數每平方一次，長度取平方、輻角乘 2 倍；乘上單位複數相當於純粹在複數平面上逆時針旋轉 θ 角。',
      svg: (() => {
        let s = '';
        const cx = 152, cy = 148;
        s += arrow(46, cy, 272, cy, { tone: 'muted', w: 1.4, label: 'Re' });
        s += arrow(cx, 196, cx, 24, { tone: 'muted', w: 1.4, label: 'Im' });
        const p1 = polar(cx, cy, 56, 60);
        const p2 = polar(cx, cy, 98, 120);
        s += arrow(cx, cy, p1[0], p1[1], { tone: 'blue', w: 2.4, label: 'z¹ (r=2, 60°)', labelOffset: [8, -4] });
        s += arrow(cx, cy, p2[0], p2[1], { tone: 'red', w: 2.6, label: 'z² (r²=4, 120°)', labelOffset: [-8, -4] });
        s += angle(cx, cy, 34, 0, 60, '60°', { tone: 'blue', labelR: 46 });
        s += angle(cx, cy, 48, 0, 120, undefined, { tone: 'red' }); s += text(cx - 17, cy - 60, '120°', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(298, 42, 244, 128, ['隸美弗定理速算', 'z = r(cosθ + i sinθ)', 'zⁿ = rⁿ(cos nθ + i sin nθ)', '例：(1 + √3 i)⁶', '= [2(cos 60° + i sin 60°)]⁶', '= 64(cos 360° + i sin 360°) = 64'], { tone: 'violet', size: 11.5 });
        return svg(556, 208, s);
      })(),
      takeaways: [
        '標準極式必為 r(cos θ + i sin θ)，遇到 sin 在前或中間減號必先轉換。',
        '1 的 n 次方根均勻分佈於單位圓周上，相鄰兩根夾角 360° / n。',
      ],
    },
  ],
  'exponents-logarithms': [
    {
      concept: '對數運算五大律與換底連鎖消去',
      kind: 'diagram',
      title: '對數不等式底數翻轉規則（a > 1 保向 vs 0 < a < 1 反號）與連鎖換底圖',
      caption: '底數大於 1 為嚴格遞增函數、去 log 不變號；底數介於 0 與 1 為嚴格遞減函數、去 log 必須反轉不等號且必檢真數 > 0！',
      svg: (() => {
        let s = '';
        s += box(16, 18, 250, 96, ['底數 a > 1（嚴格遞增）', 'log_a M > log_a N', '⇔ M > N > 0（方向不變）'], { tone: 'blue', size: 11.5 });
        s += box(284, 18, 254, 96, ['底數 0 < a < 1（嚴格遞減！）', 'log_a M > log_a N', '⇔ 0 < M < N（不等號翻轉！）'], { tone: 'red', size: 11.5 });
        s += pill(278, 144, '換底連鎖消去：log₂ 3 · log₃ 5 · log₅ 8 = log₂ 8 = 3', 'green', 12);
        return svg(554, 168, s);
      })(),
      takeaways: [
        '解對數方程式與不等式最後一步永遠要檢核「所有真數皆 > 0」。',
        '次方係數搬到前面：真數次方放分子、底數次方放分母。',
      ],
    },
    {
      concept: '首數與尾數估計大數幾位數、小數點後第幾位始不為零',
      kind: 'diagram',
      title: '常用對數首數 n 與尾數 β 判定大數位數與小數起位對照圖',
      caption: '尾數必須非負（0 ≤ β < 1）！負對數如 −2.301 必改寫為 −3 + 0.699，首數為 −3 代表小數點後第 3 位始不為零。',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['log x = +6.4771', '首數 n = +6', '整數位數 = 6 + 1 = 7 位', '尾 0.4771 → 首位數 3'],
          ['log x = −2.3010', '改寫 −3 + 0.6990', '首數 n = −3（非 −2！）', '小數第 3 位始非零（5）'],
        ], { w: 248, h: 102, gap: 24, tones: ['blue', 'red'], size: 11.5 });
        return svg(548, 142, s);
      })(),
      takeaways: [
        '必背常用值：log 2 ≈ 0.3010、log 3 ≈ 0.4771、log 5 = 1 − log 2 ≈ 0.6990。',
        '負數改寫口訣「整數再減 1，小數用 1 去減」。',
      ],
    },
  ],
  'space-vectors': [
    {
      concept: '空間向量外積（Cross Product）',
      kind: 'diagram',
      title: '空間向量外積 u × v 右手定則：同時垂直兩向量且長度等於平行四邊形面積',
      caption: '外積 u × v 垂直於 u 與 v 所張平面，直接作為空間平面法向量 n，且面積 Δ = ½ |u × v|。',
      svg: (() => {
        let s = '';
        // Plane parallelogram
        s += polygon([[76, 152], [238, 152], [292, 108], [130, 108]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += arrow(76, 152, 238, 152, { tone: 'blue', w: 2.5, label: 'u', labelOffset: [8, 4] });
        s += arrow(76, 152, 130, 108, { tone: 'green', w: 2.5, label: 'v', labelOffset: [-18, -4] });
        s += arrow(76, 152, 76, 36, { tone: 'red', w: 3, label: 'n = u × v (⊥ u, ⊥ v)', labelOffset: [10, 4] });
        s += rightAngle(76, 152, 0, 90, 10, 'red');
        s += text(186, 134, '面積 = |u × v|', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += box(316, 36, 224, 128, ['外積防錯三檢核', '1. 抄兩遍坐標去頭尾作三行列式', '2. 必驗 n·u = 0 且 n·v = 0', '3. 順序反則變號：v×u = −(u×v)', '4. 空間三角形面積 = ½ |AB×AC|'], { tone: 'violet', size: 11 });
        return svg(554, 184, s);
      })(),
      takeaways: [
        '求完外積立刻與原兩向量心算內積皆為 0，能 100% 抓出計算粗心。',
        '三向量混合積 |(a×b)·c| = 0 代表四點共平面。',
      ],
    },
    {
      concept: '空間平面方程式與點到平面距離',
      kind: 'diagram',
      title: '兩平行平面距離公式（先對齊相同法向量係數 a, b, c 再相減 d₁, d₂）',
      caption: '平面 ax + by + cz = d 的係數 (a, b, c) 即法向量；求兩平行面距前必先縮放成相同 (a, b, c) 再套 |d₁ − d₂|/√(a²+b²+c²)。',
      svg: (() => {
        let s = '';
        s += polygon([[44, 158], [244, 158], [296, 122], [96, 122]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += polygon([[44, 86], [244, 86], [296, 50], [96, 50]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += dim(170, 68, 170, 140, 'D = |d₁−d₂| / |n|', { offset: -54, tone: 'red' });
        s += text(78, 72, 'E₁: ax+by+cz = d₁', { tone: 'green', size: 11, weight: 'bold' });
        s += text(78, 144, 'E₂: ax+by+cz = d₂', { tone: 'blue', size: 11, weight: 'bold' });
        s += box(334, 40, 208, 118, ['空間截距與對稱', '• 截距式：x/p + y/q + z/r = 1', '• 兩平面垂直 ⇔ n₁ · n₂ = 0', '• 兩平面夾角 = 法向量夾角'], { tone: 'amber', size: 11 });
        return svg(556, 180, s);
      })(),
      takeaways: [
        '將 E₂: 4x−2y+4z=−8 先除以 2 對齊 2x−y+2z=−4 才可相減常數項！',
        '點到平面距離與平面點到直線距離結構完全平行對稱。',
      ],
    },
  ],
  'matrices': [
    {
      concept: '矩陣乘法維度規則與二階反方陣口訣',
      kind: 'diagram',
      title: '矩陣乘法「內碼相等、外碼定維度」與二階反方陣口訣視覺卡',
      caption: '左行數必等於右列數方可相乘；二階反方陣口訣「主對角互換、副對角變號、除行列式 ad−bc」。',
      svg: (() => {
        let s = '';
        s += box(22, 24, 110, 56, ['A 矩陣', '(m × p)'], { tone: 'blue', size: 12 });
        s += text(144, 56, '×', { tone: 'ink', size: 16, weight: 'bold', anchor: 'middle' });
        s += box(156, 24, 110, 56, ['B 矩陣', '(p × n)'], { tone: 'green', size: 12 });
        s += text(280, 56, '=', { tone: 'ink', size: 16, weight: 'bold', anchor: 'middle' });
        s += box(294, 24, 116, 56, ['AB 乘積', '(m × n)'], { tone: 'violet', size: 12 });
        s += path('M102,82 Q144,104 186,82', { tone: 'red', w: 2 });
        s += text(144, 112, '內碼 p 必相等！', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(22, 130, 514, 48, '二階反方陣：[[a, b], [c, d]]⁻¹ = 1/(ad−bc) · [[d, −b], [−c, a]]（限 ad−bc ≠ 0）', { tone: 'amber', size: 12 });
        return svg(554, 194, s);
      })(),
      takeaways: [
        '長方矩陣（如 2×3 乘 3×2）相乘前無個別行列式，須先乘出 2×2 方陣再算。',
        '解 AX = B 時兩邊「左乘」A⁻¹；解 XA = B 時兩邊「右乘」A⁻¹。',
      ],
    },
    {
      concept: '三階行列式降階與性質速算',
      kind: 'diagram',
      title: '克拉瑪公式（Δ、Δx、Δy）對應兩直線「相交、重合、平行」幾何判別圖',
      caption: 'Δ ≠ 0 唯一交點；Δ = Δx = Δy = 0 兩線重合無限多解；Δ = 0 但 Δx 或 Δy 非零則兩線平行無解。',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['唯一組解（相交）', 'Δ ≠ 0', 'x = Δx/Δ, y = Δy/Δ'],
          ['無限多解（重合）', 'Δ = Δx = Δy = 0', '兩方程式成比例'],
          ['無解（平行分離）', 'Δ = 0 且 Δx/Δy 非全 0', '同斜率不同截距'],
        ], { w: 162, h: 86, gap: 18, tones: ['green', 'blue', 'red'], size: 11.5 });
        s += pill(278, 134, '必防陷阱：n 階方陣提出係數 k ⇒ det(kA) = kⁿ · det(A)', 'amber', 11.5);
        return svg(544, 158, s);
      })(),
      takeaways: [
        '列運算（某列乘倍數加到另一列）不改變行列式值，最適合先造 0 再降階。',
        '兩列（行）互換變一次負號；兩列成比例行列式立歸 0。',
      ],
    },
  ],
  'linear-programming': [
    {
      concept: '目標函數斜率與等值線平行移動',
      kind: 'diagram',
      title: '線性規劃可行解區域、平行等值線推進與最佳頂點鎖定圖',
      caption: '在 x, y ≥ 0、x+y ≤ 7、2x+y ≤ 10 下，將目標等值線 5x+3y = k 向右上方平移，最後離開區域的頂點 (3, 4) 即得最大值 27！',
      svg: (() => {
        const f = frame([-0.5, 8.5], [-0.5, 11], { left: 48, top: 24, width: 300, height: 196 });
        let s = axes(f, { xLabel: 'x', yLabel: 'y', xTicks: [2, 4, 6, 8], yTicks: [2, 4, 6, 8, 10], grid: true });
        s += polygon([f.P(0, 0), f.P(5, 0), f.P(3, 4), f.P(0, 7)], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += line(...f.P(0, 7), ...f.P(7, 0), { tone: 'blue', w: 1.8 });
        s += line(...f.P(0, 10), ...f.P(5, 0), { tone: 'green', w: 1.8 });
        // Iso-profit line 5x+3y=27 passing (3,4)
        s += line(...f.P(0, 9), ...f.P(5.4, 0), { tone: 'red', dash: 'dash', w: 2.2 });
        s += point(f, 3, 4, '最佳頂點 (3,4) → 27', { tone: 'red', dx: 10, dy: -6 });
        s += point(f, 5, 0, '(5,0)→25', { tone: 'blue', dx: 6, dy: -8 });
        s += point(f, 0, 7, '(0,7)→21', { tone: 'blue', dx: 8, dy: 4 });
        s += box(374, 34, 170, 144, ['頂點比較表', '(0, 0) → 0', '(0, 7) → 21', '(5, 0) → 25', '(3, 4) → 27 ★最大', '平行邊界則全邊最佳'], { tone: 'red', size: 11 });
        return svg(558, 240, s);
      })(),
      takeaways: [
        '求最大／最小值必列出可行區域全部角點（含兩軸截點）代入比較。',
        '若題目限定整數解，於最高頂點附近檢驗可行格子點即可。',
      ],
    },
  ],
  'geometry': [
    {
      concept: '拋物線、橢圓、雙曲線核心參數關係與正焦弦長總對照',
      kind: 'diagram',
      title: '橢圓（a 最大：a²=b²+c²）vs 雙曲線（c 最大：c²=a²+b²）與漸近線幾何對照',
      caption: '橢圓焦點在內部故 a 最大；雙曲線焦點在兩分支內側故 c 最大，且雙曲線標準式右邊 1 改 0 即得兩條漸近線。',
      svg: (() => {
        let s = '';
        // Ellipse
        s += box(16, 12, 244, 24, '橢圓：a 最大 (a² = b² + c²)', { tone: 'blue', size: 11.5 });
        const fx = frame([-6, 6], [-4.5, 4.5], { left: 26, top: 44, width: 224, height: 140 });
        s += axes(fx, { xLabel: 'x' });
        s += path(`M${fx.X(-5)},${fx.Y(0)} A${fx.X(5) - fx.X(0)},${fx.Y(0) - fx.Y(3)} 0 1 0 ${fx.X(5)},${fx.Y(0)} A${fx.X(5) - fx.X(0)},${fx.Y(0) - fx.Y(3)} 0 1 0 ${fx.X(-5)},${fx.Y(0)}`, { tone: 'blue', fill: 'blue', soft: true, w: 2.2 });
        s += point(fx, 4, 0, 'F(c,0)', { tone: 'red', dx: -16, dy: 16 });
        s += point(fx, -4, 0, 'F′', { tone: 'red', dx: -10, dy: 16 });
        s += text(138, 198, '正焦弦長 = 2b²/a；分母大者是 a²', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        // Hyperbola
        s += box(290, 12, 250, 24, '雙曲線：c 最大 (c² = a² + b²)', { tone: 'red', size: 11.5 });
        const fh = frame([-6, 6], [-4.5, 4.5], { left: 300, top: 44, width: 230, height: 140 });
        s += axes(fh, { xLabel: 'x' });
        s += line(...fh.P(-5, -3.75), ...fh.P(5, 3.75), { tone: 'amber', dash: 'dash', w: 1.3 });
        s += line(...fh.P(-5, 3.75), ...fh.P(5, -3.75), { tone: 'amber', dash: 'dash', w: 1.3 });
        s += curve(fh, (x) => (Math.abs(x) >= 3 ? (4 / 3) * Math.sqrt(x * x - 9) : NaN), { tone: 'red', w: 2.2 });
        s += curve(fh, (x) => (Math.abs(x) >= 3 ? -(4 / 3) * Math.sqrt(x * x - 9) : NaN), { tone: 'red', w: 2.2 });
        s += point(fh, 5, 0, 'F(c,0)', { tone: 'green', dx: -18, dy: 16 });
        s += text(415, 198, '漸近線：x/a ± y/b = 0；正係數是 a²', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(556, 212, s);
      })(),
      takeaways: [
        '一般式判別：缺一平方項為拋物線、同號不等為橢圓、異號必為雙曲線。',
        '建築拋物線拱橋建模時，把拱頂設於原點 (0,0) 算式最精簡。',
      ],
    },
  ],
  'calculus': [
    {
      concept: '一階與二階導數判別極值、凹向與反曲點',
      kind: 'diagram',
      title: '三次函數 f(x) = x³ − 3x 之極大、極小、凹向與反曲點全覽圖',
      caption: 'f′(x) = 0 定出水平切線極值點；f″(x) < 0 凹向下得極大、f″(x) > 0 凹向上得極小，f″(x) 變號處即為反曲點！',
      svg: (() => {
        const f = frame([-2.4, 2.4], [-3.5, 3.5], { left: 46, top: 24, width: 300, height: 196 });
        let s = axes(f, { xLabel: 'x', yLabel: 'y', xTicks: [-2, -1, 1, 2], yTicks: [-2, 2], grid: true });
        s += curve(f, (x) => x * x * x - 3 * x, { tone: 'blue', w: 2.4 });
        s += line(...f.P(-1.6, 2), ...f.P(-0.4, 2), { tone: 'red', dash: 'dash', w: 1.8 });
        s += line(...f.P(0.4, -2), ...f.P(1.6, -2), { tone: 'green', dash: 'dash', w: 1.8 });
        s += point(f, -1, 2, '極大 (−1, 2) f″<0', { tone: 'red', dx: -18, dy: -12 });
        s += point(f, 0, 0, '反曲點 (0,0)', { tone: 'amber', dx: 10, dy: -6 });
        s += point(f, 1, -2, '極小 (1,−2) f″>0', { tone: 'green', dx: -10, dy: 18 });
        s += box(370, 34, 174, 148, ['微積分極值三檢核', '1. 解 f′(x) = 0 找臨界點', '2. f″ < 0 凹下 → 極大', '   f″ > 0 凹上 → 極小', '3. 閉區間 [a, b] 絕對最值', '   必納兩端點 f(a), f(b)!'], { tone: 'violet', size: 11 });
        return svg(558, 240, s);
      })(),
      takeaways: [
        '反曲點必須同時滿足 f″(c) = 0 且左右凹向確實變號（例如 x⁴ 在 0 處無反曲點）。',
        '切線斜率 m = f′(a)，法線斜率為 −1/f′(a)。',
      ],
    },
  ],
  'integration': [
    {
      concept: '定積分對稱奇偶消去術與有號面積 vs 總面積辨析',
      kind: 'diagram',
      title: '對稱區間 [−a, a] 奇函數歸零 vs 偶函數加倍與有號面積視覺對照圖',
      caption: '奇函數（如 x³）在 [−a, a] 正負面積等大相消定積分為 0；偶函數（如 x²）左右對稱故直接算 2 倍右半區！',
      svg: (() => {
        let s = '';
        // Odd function x^3
        s += box(16, 12, 244, 24, '奇函數 ∫_{−a}^a x³ dx = 0（正負抵銷）', { tone: 'red', size: 11.5 });
        const f1 = frame([-2, 2], [-6, 6], { left: 32, top: 44, width: 212, height: 128 });
        s += axes(f1, { xLabel: 'x' });
        s += shadeUnder(f1, (x) => x * x * x, 0, 1.7, 'blue');
        s += shadeUnder(f1, (x) => x * x * x, -1.7, 0, 'red');
        s += curve(f1, (x) => x * x * x, { tone: 'ink', w: 2 });
        s += text(f1.X(1.1), f1.Y(2.2), '+面積', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(f1.X(-1.6), f1.Y(-2.2), '−面積', { tone: 'red', size: 11, weight: 'bold' });
        // Even function x^2
        s += box(288, 12, 250, 24, '偶函數 ∫_{−a}^a x² dx = 2 ∫_0^a x² dx', { tone: 'green', size: 11.5 });
        const f2 = frame([-2, 2], [-1, 5], { left: 304, top: 44, width: 218, height: 128 });
        s += axes(f2, { xLabel: 'x' });
        s += shadeUnder(f2, (x) => x * x, -1.8, 1.8, 'green');
        s += curve(f2, (x) => x * x, { tone: 'ink', w: 2 });
        s += text(f2.X(0), f2.Y(3.6), '左右對稱 → 2 倍算', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(554, 192, s);
      })(),
      takeaways: [
        '定積分可為負數（代表淨位移或剪力圖淨面積）；問「總面積」須分段取絕對值。',
        '無窮等比級數收斂條件是嚴格 |r| < 1（不含 r = 1），總和 S = a₁/(1−r)。',
      ],
    },
  ],
};
