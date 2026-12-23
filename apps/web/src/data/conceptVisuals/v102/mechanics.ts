import type { TopicVisualMap } from '../types';
import {
  angle, arrow, barChart, box, circle, dim, distLoad, dot,   flow, frame, ground, hatchRect, line, lineChart, moment, node, oblique, path, pill, pin,
  polar, polygon, polyline, rect, rightAngle, roller, signedFill, svg, text, wall,
} from '../kit';

/** V10.2 基礎工程力學新增 26 幅專業教學向量圖解與數據圖表 */
export const mechanicsVisualsV102: TopicVisualMap = {
  'units-vectors': [
    {
      concept: '力的可傳性原則與外效應限制',
      kind: 'diagram',
      title: '剛體外效應（可傳性成立）vs 變形體內效應（不可移力）對照圖',
      caption: '將柱頂壓力沿同作用線移至柱底：地基總反力 R 保持不變（外效應相同），但柱身由全段受壓變為無內力（內效應截然不同）。',
      svg: (() => {
        let s = '';
        // Left: Force at top
        s += box(18, 12, 240, 26, '情況 A：力作用於柱頂（全柱受壓）', { tone: 'blue', size: 12 });
        s += rect(108, 72, 48, 118, { tone: 'ink', fill: 'blue', soft: true, w: 1.8 });
        s += hatchRect(108, 72, 48, 118, { spacing: 9, tone: 'blue', deg: 45 });
        s += ground(66, 198, 190);
        s += arrow(132, 44, 132, 70, { tone: 'red', w: 2.6, label: 'P', labelOffset: [10, -4] });
        s += arrow(132, 224, 132, 192, { tone: 'green', w: 2.4, label: 'R = P', labelPos: 'start', labelOffset: [12, 0] });
        s += text(132, 132, 'σ = −P/A', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        // Right: Force moved to base
        s += box(292, 12, 250, 26, '情況 B：沿作用線移至柱底（柱身零內力）', { tone: 'amber', size: 12 });
        s += rect(392, 72, 48, 118, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += line(416, 48, 416, 190, { tone: 'muted', dash: 'center', w: 1.2 });
        s += ground(350, 482, 190);
        s += arrow(416, 152, 416, 188, { tone: 'red', w: 2.6, label: 'P (移至柱底)', labelPos: 'start', labelOffset: [10, 4] });
        s += arrow(416, 224, 416, 192, { tone: 'green', w: 2.4, label: 'R = P（外效應相同）', labelPos: 'start', labelOffset: [10, 0] });
        s += text(416, 112, '柱身 σ = 0', { tone: 'muted', size: 12, weight: 'bold', anchor: 'middle' });
        return svg(560, 240, s);
      })(),
      takeaways: [
        '求支承反力（外效應）時，力可沿同一作用線任意滑移。',
        '求軸力、剪力、彎矩與變形（內效應）時，嚴禁移動力的作用點。',
      ],
    },
    {
      concept: '3-4-5 與 5-12-13 勾股比例法',
      kind: 'diagram',
      title: '統測免計算機兩大勾股斜率三角形（3-4-5 與 5-12-13）分力速解圖',
      caption: '斜力標示整數斜率三角形時，水平分力乘水平邊除以斜邊、垂直分力乘垂直邊除以斜邊，完全免查反三角函數。',
      svg: (() => {
        let s = '';
        // 3-4-5
        s += polygon([[50, 180], [210, 180], [210, 60]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += rightAngle(210, 180, 180, 90, 10, 'blue');
        s += arrow(50, 180, 210, 60, { tone: 'red', w: 2.6, label: 'F = 10 kN (斜 5)', labelPos: 'mid', labelOffset: [-8, -8] });
        s += arrow(50, 180, 206, 180, { tone: 'blue', w: 2.2, label: 'Fx = 10×4/5 = 8 kN', labelPos: 'mid', labelOffset: [0, 20] });
        s += arrow(210, 180, 210, 64, { tone: 'green', w: 2.2, label: 'Fy = 6 kN', labelPos: 'mid', labelOffset: [8, 0] });
        // 5-12-13
        s += polygon([[320, 180], [500, 180], [500, 105]], { tone: 'violet', fill: 'violet', soft: true, w: 1.8 });
        s += rightAngle(500, 180, 180, 90, 10, 'violet');
        s += arrow(320, 180, 500, 105, { tone: 'red', w: 2.6, label: 'F = 26 kN (斜 13)', labelPos: 'mid', labelOffset: [-8, -10] });
        s += text(410, 198, 'Fx = 26×12/13 = 24 kN', { tone: 'violet', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(508, 145, 'Fy = 10 kN', { tone: 'green', size: 12, weight: 'bold' });
        s += pill(130, 24, '3 : 4 : 5 黃金斜率', 'blue', 12);
        s += pill(420, 24, '5 : 12 : 13 黃金斜率', 'violet', 12);
        return svg(575, 220, s);
      })(),
      takeaways: [
        '3-4-5 對應 cos = 0.8、sin = 0.6；5-12-13 對應 cos = 12/13、sin = 5/13。',
        '分解後必用 √(Fx² + Fy²) = F 心算驗算。',
      ],
    },
  ],
  'force-equilibrium': [
    {
      concept: '三力平衡必共點或平行',
      kind: 'diagram',
      title: '三力構件幾何共點破題圖（光滑牆靠梯反力方向定位）',
      caption: '剛體僅受三非平行力平衡時，三條作用線必交於同一共點 O，免列聯立方程即可直接畫出鉸支／粗地總反力方向。',
      svg: (() => {
        let s = '';
        s += wall(390, 36, 200, 'right');
        s += ground(80, 415, 200);
        // Ladder
        s += line(170, 200, 390, 62, { tone: 'ink', w: 4.5 });
        s += dot(280, 131, 4, 'ink');
        // Vertical W line & horizontal N_B line meeting at O(280, 62)
        s += line(280, 42, 280, 200, { tone: 'blue', dash: 'dash', w: 1.3 });
        s += line(210, 62, 390, 62, { tone: 'green', dash: 'dash', w: 1.3 });
        s += line(170, 200, 280, 62, { tone: 'red', dash: 'dash', w: 1.5 });
        s += dot(280, 62, 5, 'amber');
        s += text(270, 52, '共點 O（三力必交此點）', { tone: 'amber', size: 12, weight: 'bold', anchor: 'end' });
        s += arrow(280, 131, 280, 190, { tone: 'blue', w: 2.4, label: 'W (自重)', labelOffset: [8, -4] });
        s += arrow(390, 62, 326, 62, { tone: 'green', w: 2.4, label: 'N_B (光滑牆)', labelPos: 'mid', labelOffset: [0, -14] });
        s += arrow(170, 200, 218, 140, { tone: 'red', w: 2.6, label: 'R_A (指向 O)', labelOffset: [-12, -4] });
        return svg(460, 224, s);
      })(),
      takeaways: [
        '先延長兩已知方向之力（W 與光滑面法力 N_B）得交點 O。',
        '第三力 R_A 的作用線必通過 O，隨即構成閉合力三角形。',
      ],
    },
    {
      concept: '滑輪與連續繩索張力判別',
      kind: 'chart',
      title: '雙對稱鋼索吊重 W = 100 N：鋼索傾角 θ 與單繩張力 T 關係曲線',
      caption: '由 T = W / (2 sin θ) 可見，鋼索越接近水平（θ 越小），單繩張力呈雙曲線暴增，工地吊掛應避免夾角過扁。',
      svg: lineChart({
        w: 520, h: 270,
        x: { min: 10, max: 90, ticks: [15, 30, 45, 60, 75, 90], label: '與水平夾角 θ (°)' },
        y: { min: 0, max: 220, ticks: [0, 50, 100, 150, 200], label: '單繩張力 T (N)' },
        series: [{
          name: 'T = 100 / (2 sin θ)',
          tone: 'red',
          smooth: true,
          markers: true,
          points: [[15, 193.2], [20, 146.2], [30, 100], [45, 70.7], [60, 57.7], [75, 51.8], [90, 50]],
        }],
        overlay: (f) =>
          line(f.X(10), f.Y(100), f.X(90), f.Y(100), { tone: 'amber', dash: 'dash', w: 1.2 }) +
          text(f.X(68), f.Y(106), 'T = W = 100 N (θ = 30° 臨界點)', { tone: 'amber', size: 11, weight: 'bold' }) +
          text(f.X(84), f.Y(62), '最小 T=50N', { tone: 'green', size: 11, weight: 'bold', anchor: 'end' }),
      }),
      table: {
        headers: ['與水平夾角 θ', 'sin θ', '單繩張力 T (W=100N)', '相對於垂吊倍率'],
        rows: [
          ['90°（鉛直雙索）', '1.000', '50.0 N', '1.00×（最省力）'],
          ['60°', '0.866', '57.7 N', '1.15×'],
          ['45°', '0.707', '70.7 N', '1.41×'],
          ['30°（關鍵基準）', '0.500', '100.0 N', '2.00×（等於全重）'],
          ['15°（過扁危險）', '0.259', '193.2 N', '3.86×（極易斷索）'],
        ],
      },
      takeaways: [
        'θ = 30° 時每條鋼索張力恰好等於物體全部重量 W。',
        '吊索越扁平（θ < 30°），張力劇烈上升，極具斷裂風險。',
      ],
    },
  ],
  'parallel-force-systems': [
    {
      concept: '純力偶平衡與等效力偶轉換',
      kind: 'diagram',
      title: '等效力偶置換圖：不同力值與力臂只要同向且 F·d 相等即完全等效',
      caption: '力偶為自由向量，左組 20 kN × 3 m 與右組 15 kN × 4 m 均產生 60 kN·m 順時針純轉矩，外效應完全相同。',
      svg: (() => {
        let s = '';
        s += rect(34, 46, 200, 128, { tone: 'blue', fill: 'blue', soft: true, rx: 10 });
        s += arrow(84, 152, 84, 68, { tone: 'blue', w: 2.5, label: '20 kN', labelOffset: [-6, 14] });
        s += arrow(184, 68, 184, 152, { tone: 'blue', w: 2.5, label: '20 kN', labelOffset: [8, 0] });
        s += dim(84, 110, 184, 110, 'd₁ = 3 m', { tone: 'muted' });
        s += moment(134, 110, 22, 'cw', { tone: 'red', label: '60', from: 20, span: 200 });
        s += text(270, 114, '≡ 等效 ≡', { tone: 'amber', size: 14, weight: 'bold', anchor: 'middle' });
        s += rect(308, 46, 220, 128, { tone: 'green', fill: 'green', soft: true, rx: 10 });
        s += arrow(346, 146, 346, 74, { tone: 'green', w: 2.5, label: '15 kN', labelOffset: [4, -6] });
        s += arrow(486, 74, 486, 146, { tone: 'green', w: 2.5, label: '15 kN', labelOffset: [4, 14] });
        s += dim(346, 110, 486, 110, 'd₂ = 4 m', { tone: 'muted' });
        s += moment(416, 110, 22, 'cw', { tone: 'red', label: '60', from: 20, span: 200 });
        s += text(270, 198, 'ΣF = 0，M = F₁d₁ = F₂d₂ = 60 kN·m（順時針自由向量）', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        return svg(550, 215, s);
      })(),
      takeaways: [
        '等效力偶三條件：同平面、同旋轉方向、力偶矩 F·d 相等。',
        '單一力無法平衡純力偶，必須以等值反向之力偶抵銷。',
      ],
    },
    {
      concept: '平行力系平衡的「雙點取矩驗算法」',
      kind: 'diagram',
      title: '簡支梁雙支承反力「雙點取矩＋ΣFy 獨立驗算」三步圖解',
      caption: '分別對 A、B 兩支承獨立取矩求解 R_B 與 R_A，最後以 R_A + R_B = 總下荷載獨立驗證，徹底杜絕連鎖算錯。',
      svg: (() => {
        let s = '';
        s += rect(70, 118, 360, 12, { tone: 'ink', fill: 'muted', soft: true, w: 1.6 });
        s += pin(70, 130);
        s += roller(430, 130);
        s += arrow(190, 56, 190, 116, { tone: 'red', w: 2.6, label: 'P = 30 kN', labelPos: 'start', labelOffset: [-34, -8] });
        s += distLoad(250, 430, 116, 36, 36, { tone: 'blue', label: 'w = 10 kN/m (R=30 kN)' });
        s += arrow(70, 192, 70, 152, { tone: 'green', w: 2.4, label: 'R_A = 27.5 kN', labelPos: 'start', labelOffset: [8, 2] });
        s += arrow(430, 192, 430, 152, { tone: 'green', w: 2.4, label: 'R_B = 32.5 kN', labelPos: 'start', labelOffset: [-98, 2] });
        s += dim(70, 134, 190, 134, '2 m', { offset: 22 });
        s += dim(190, 134, 250, 134, '1 m', { offset: 22 });
        s += dim(250, 134, 430, 134, '3 m', { offset: 22 });
        s += box(54, 206, 420, 32, '獨立驗算：R_A + R_B = 27.5 + 32.5 = 60 kN ＝ 30 + 10×3 ✓', { tone: 'green', size: 12 });
        return svg(520, 248, s);
      })(),
      takeaways: [
        '對 A 取矩直接求 R_B，對 B 取矩直接求 R_A，兩步彼此獨立。',
        '最後檢查 R_A + R_B 是否等於總載重，錯一項立刻揪出。',
      ],
    },
  ],
  'nonconcurrent-force-systems': [
    {
      concept: '平面複合結構拆解法',
      kind: 'diagram',
      title: '三鉸拱內鉸拆解隔離體圖（M_C = 0 提供第四條平衡方程）',
      caption: '將靜定三鉸拱從頂端內鉸 C 切為左右兩隔離體，內鉸處僅傳遞等大反向之剪力與軸力 (H_C, V_C)，不傳彎矩。',
      svg: (() => {
        let s = '';
        // Left half arch
        s += polyline([[55, 175], [115, 78], [210, 56]], { tone: 'blue', w: 4 });
        s += pin(55, 175);
        s += node(210, 56, 5, 'red');
        s += arrow(214, 56, 256, 56, { tone: 'red', w: 2, label: 'H_C', labelOffset: [4, -4] });
        s += arrow(210, 62, 210, 98, { tone: 'red', w: 2, label: 'V_C', labelOffset: [6, 0] });
        s += arrow(115, 22, 115, 74, { tone: 'amber', w: 2.4, label: 'P', labelPos: 'start', labelOffset: [8, 2] });
        // Right half arch
        s += polyline([[320, 56], [415, 78], [475, 175]], { tone: 'green', w: 4 });
        s += pin(475, 175);
        s += node(320, 56, 5, 'red');
        s += arrow(316, 56, 274, 56, { tone: 'red', w: 2, label: '−H_C', labelOffset: [-42, -4] });
        s += arrow(320, 50, 320, 18, { tone: 'red', w: 2, label: '−V_C', labelOffset: [6, 4] });
        s += box(145, 198, 250, 28, '未知反力 r = 4 ＝ 3 平衡式 + 1 內鉸條件', { tone: 'violet', size: 11.5 });
        return svg(540, 236, s);
      })(),
      takeaways: [
        '切開內鉸接點時，兩側內鉸力必須大小相等、方向相反。',
        '對內鉸取矩 M_C = 0 可瞬間解出支承水平推力。',
      ],
    },
    {
      concept: '不穩定結構的幾何陷阱',
      kind: 'diagram',
      title: '反力數 r = 3 卻幾何不穩定的兩大地雷：全平行 vs 全共點',
      caption: '檢查靜定穩定度除確認 r = 3 外，更要延伸三條支承反力線：不可全互相平行，也不可交於同一共點。',
      svg: (() => {
        let s = '';
        // Left: All parallel
        s += box(16, 12, 236, 26, '地雷 1：三反力全平行（水平滑移）', { tone: 'red', size: 11.5 });
        s += rect(34, 88, 200, 12, { tone: 'ink', fill: 'muted', soft: true });
        s += roller(56, 100); s += roller(134, 100); s += roller(212, 100);
        s += arrow(8, 94, 32, 94, { tone: 'red', w: 2.2, label: '風力', labelPos: 'start', labelOffset: [0, -14] });
        s += text(134, 152, '無法抵抗水平外力 → 失穩！', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Right: All concurrent
        s += box(286, 12, 246, 26, '地雷 2：三反力全共點（繞 O 旋轉）', { tone: 'red', size: 11.5 });
        s += rect(316, 88, 190, 12, { tone: 'ink', fill: 'muted', soft: true });
        s += pin(332, 100);
        s += line(332, 100, 506, 100, { tone: 'red', dash: 'dash', w: 1.5 });
        s += arrow(510, 100, 480, 100, { tone: 'red', w: 2.4, label: 'R_B 指向 A', labelOffset: [-68, -14] });
        s += dot(332, 100, 5, 'amber');
        s += moment(332, 100, 26, 'cw', { tone: 'red', from: 15, span: 150 });
        s += text(410, 152, '對 A 取矩無法抗外力矩 → 失穩！', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(550, 174, s);
      })(),
      takeaways: [
        'r = 3 只是必要條件，必須再做「非全平行、非全共點」幾何核對。',
        '三滾支承必水平不穩；滾支法線指向鉸心必轉動不穩。',
      ],
    },
  ],
  'spatial-force-systems': [
    {
      concept: '空間平行力系的三大平衡式',
      kind: 'diagram',
      title: '三腳支撐水平板之空間平行力系（ΣFz = 0、ΣMx = 0、ΣMy = 0）',
      caption: '斜投影展示沿 Z 軸分布的空間平行力系：三個不共線垂直支柱恰可由 3 條獨立平衡式唯一解出。',
      svg: (() => {
        const P = oblique(230, 165, 36);
        let s = '';
        s += arrow(...P(0, 0, 0), ...P(3.4, 0, 0), { tone: 'muted', w: 1.4, label: 'X' });
        s += arrow(...P(0, 0, 0), ...P(0, 5.2, 0), { tone: 'muted', w: 1.4, label: 'Y' });
        s += arrow(...P(0, 0, 0), ...P(0, 0, 3.6), { tone: 'muted', w: 1.4, label: 'Z' });
        // Horizontal plate
        s += polygon([P(0, 0, 1.5), P(2.4, 0, 1.5), P(2.4, 4, 1.5), P(0, 4, 1.5)], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        // Supports
        const sups: [string, number, number][] = [['R_A', 0, 0], ['R_B', 2.4, 0], ['R_C', 1.2, 4]];
        for (const [lbl, x, y] of sups) {
          s += arrow(...P(x, y, 0.3), ...P(x, y, 1.45), { tone: 'green', w: 2.3, label: lbl, labelPos: 'start', labelOffset: [8, 2] });
        }
        s += arrow(...P(1.2, 2.0, 3.3), ...P(1.2, 2.0, 1.55), { tone: 'red', w: 2.8, label: 'W = 120 kN', labelPos: 'start', labelOffset: [10, 0] });
        s += box(384, 20, 196, 70, ['空間平行力系 3 方程', 'ΣFz = 0', 'ΣMx = 0（消去 X 軸柱）', 'ΣMy = 0'], { tone: 'violet', size: 11.5 });
        return svg(596, 230, s);
      })(),
      takeaways: [
        '沿 Z 軸的平行力系最多剛好可解 3 個不共線支柱反力。',
        '選通過兩支柱的座標軸取矩，可一式直解第三支柱反力。',
      ],
    },
    {
      concept: '空間力對座標軸之力矩判讀',
      kind: 'diagram',
      title: '空間力對三座標軸力矩的 x→y→z 循環對稱判別圖',
      caption: '凡與目標座標軸「平行」或「相交」之分力皆產生零力矩，其餘兩垂直分力依右手循環公式取矩。',
      svg: (() => {
        let s = '';
        s += flow(20, 26, [
          ['求 Mx（對 X 軸）', 'Fx 平行歸零', 'y·Fz − z·Fy'],
          ['求 My（對 Y 軸）', 'Fy 平行歸零', 'z·Fx − x·Fz'],
          ['求 Mz（對 Z 軸）', 'Fz 平行歸零', 'x·Fy − y·Fx'],
        ], { w: 158, h: 74, gap: 20, tones: ['blue', 'green', 'violet'], size: 12 });
        s += box(54, 122, 430, 36, '黃金原則：與該軸「平行」或「相交」的分力，對該軸力矩恆為 0', { tone: 'amber', size: 12 });
        return svg(540, 174, s);
      })(),
      takeaways: [
        '對 Z 軸取矩只需看 XY 平面投影（Fz 與 Z 軸平行不貢獻）。',
        '循環順序 x→y→z 取正，逆序取負。',
      ],
    },
  ],
  'truss': [
    {
      concept: '零力桿快速掃描四型',
      kind: 'diagram',
      title: '桁架零力桿快速掃描三型圖解（L 型、無載 T 型、沿桿載重 T 型）',
      caption: '拆除零力桿後鄰近節點可能轉變成新 L/T 型，考場務必執行「連鎖重掃」直到無剩餘零力桿。',
      svg: (() => {
        let s = '';
        // L-type
        s += box(14, 14, 160, 24, '1. 無外力 L 型（兩皆零）', { tone: 'red', size: 11.5 });
        s += line(44, 125, 144, 125, { tone: 'red', dash: 'dash', w: 2.5 });
        s += line(144, 125, 144, 62, { tone: 'red', dash: 'dash', w: 2.5 });
        s += node(144, 125, 5, 'ink');
        s += text(94, 145, 'F₁ = F₂ = 0', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        // T-type
        s += box(192, 14, 166, 24, '2. 無外力 T 型（支桿為零）', { tone: 'blue', size: 11.5 });
        s += line(210, 82, 342, 82, { tone: 'blue', w: 2.8 });
        s += line(276, 82, 276, 138, { tone: 'red', dash: 'dash', w: 2.5 });
        s += node(276, 82, 5, 'ink');
        s += text(276, 154, '垂／斜支桿 F₃ = 0', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        // T-type with collinear load
        s += box(374, 14, 174, 24, '3. 載重沿共線（支桿仍零）', { tone: 'green', size: 11.5 });
        s += line(396, 82, 524, 82, { tone: 'green', w: 2.8 });
        s += line(460, 82, 492, 136, { tone: 'red', dash: 'dash', w: 2.5 });
        s += arrow(378, 82, 412, 82, { tone: 'amber', w: 2.4, label: 'P', labelPos: 'start', labelOffset: [4, -12] });
        s += node(460, 82, 5, 'ink');
        s += text(460, 154, '斜支桿 F₃ 仍 = 0！', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        return svg(562, 172, s);
      })(),
      takeaways: [
        '有支承反力作用之節點視同有外力，不可直接套用無外力零力桿定理。',
        '每刪一根零力桿，立刻回頭檢視相鄰節點是否連鎖產生新零力桿。',
      ],
    },
    {
      concept: '剖面法「三桿切線與交點取矩」',
      kind: 'diagram',
      title: '平行弦桁架剖面法黃金切線（一刀三桿：取矩求弦、ΣFy 直求斜腹）',
      caption: '將桁架一刀切為左右獨立體，求上弦對下交點取矩、求下弦對上交點取矩、求斜腹桿直接用 ΣFy = 0 免取矩。',
      svg: (() => {
        let s = '';
        // Truss left section
        const pts = [[46, 160], [166, 160], [286, 160], [106, 70], [226, 70]] as [number, number][];
        s += polyline([pts[0], pts[1], pts[3], pts[0]], { tone: 'ink', w: 2.2 });
        s += polyline([pts[3], pts[4], pts[1]], { tone: 'ink', w: 2.2 });
        s += pin(46, 160);
        // Cut line
        s += line(262, 34, 212, 196, { tone: 'red', dash: 'center', w: 2 });
        s += text(268, 42, '剖切線 a–a（切 3 桿）', { tone: 'red', size: 11.5, weight: 'bold' });
        // 3 cut forces
        s += arrow(226, 70, 304, 70, { tone: 'blue', w: 2.6, label: 'F_上弦 (對 D 取矩)', labelOffset: [6, -4] });
        s += arrow(166, 160, 294, 160, { tone: 'green', w: 2.6, label: 'F_下弦 (對 C 取矩)', labelOffset: [6, 4] });
        s += arrow(226, 70, 274, 128, { tone: 'amber', w: 2.6, label: 'F_斜腹 (ΣFy=0 直解)', labelOffset: [8, 0] });
        s += node(226, 70, 4.5, 'violet'); s += text(218, 58, 'C', { tone: 'violet', size: 12, weight: 'bold' });
        s += node(166, 160, 4.5, 'violet'); s += text(158, 180, 'D', { tone: 'violet', size: 12, weight: 'bold' });
        return svg(468, 206, s);
      })(),
      takeaways: [
        '單次剖切最多切斷 3 根未知桿（對應 3 條平面平衡方程式）。',
        '上下弦平行時，斜腹桿垂直分量直接等於剖面剪力 V。',
      ],
    },
  ],
  'friction': [
    {
      concept: '滑動與傾倒競爭',
      kind: 'chart',
      title: '推箱臨界力競爭圖（W = 400 N, b = 40 cm, μs = 0.4）：施力高度 h 決定先滑或先倒',
      caption: '水平推力高度超過臨界高 h_cr = b/(2μs) = 50 cm 時，傾倒臨界力 P_tip 跌破滑動門檻 P_slide = 160 N，箱體改為先傾倒。',
      svg: lineChart({
        w: 520, h: 270,
        x: { min: 20, max: 100, ticks: [20, 40, 50, 60, 80, 100], label: '推力作用高度 h (cm)' },
        y: { min: 0, max: 420, ticks: [0, 100, 160, 200, 300, 400], label: '臨界推力 P (N)' },
        series: [
          { name: '滑動門檻 P_slide = 160 N', tone: 'blue', dash: 'dash', points: [[20, 160], [100, 160]] },
          { name: '傾倒門檻 P_tip = 8000 / h', tone: 'red', smooth: true, markers: true, points: [[20, 400], [30, 266.7], [40, 200], [50, 160], [60, 133.3], [80, 100], [100, 80]] },
        ],
        overlay: (f) =>
          line(f.X(50), f.Y(0), f.X(50), f.Y(160), { tone: 'amber', dash: 'dot', w: 1.4 }) +
          dot(f.X(50), f.Y(160), 4.5, 'amber') +
          text(f.X(35), f.Y(125), '← 先滑動區', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(78), f.Y(115), '先傾倒區 →', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' }),
      }),
      table: {
        headers: ['施力高度 h (cm)', '滑動臨界 P_slide', '傾倒臨界 P_tip', '實際先發生模式'],
        rows: [
          ['20 cm', '160 N', '400.0 N', '先滑動（160 N）'],
          ['40 cm', '160 N', '200.0 N', '先滑動（160 N）'],
          ['50 cm (h_cr)', '160 N', '160.0 N', '同時臨界'],
          ['80 cm', '160 N', '100.0 N', '先傾倒（100 N）'],
          ['100 cm', '160 N', '80.0 N', '先傾倒（80 N）'],
        ],
      },
      takeaways: [
        '永遠取 P_slide 與 P_tip 兩者「較小值」作為實際臨界荷載。',
        '推力位置越低越不易傾倒；推力越高則越容易翻倒。',
      ],
    },
    {
      concept: '楔塊與多接觸面摩擦系統',
      kind: 'diagram',
      title: '雙疊塊抽出下塊之上下接觸面反作用摩擦力隔離體圖',
      caption: '抽動下塊 B 時，上塊 A 被拉繩固定，下塊同時承受頂面 f₁ 與底面 f₂ 兩道向左摩擦阻力，且底面正向力為總重 W₁ + W₂。',
      svg: (() => {
        let s = '';
        s += wall(44, 42, 198, 'left');
        s += ground(44, 340, 198);
        // Upper block A
        s += rect(116, 74, 110, 48, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(171, 102, '上塊 A (W₁)', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += line(44, 98, 116, 98, { tone: 'ink', w: 2 });
        s += text(80, 90, '繫繩 T', { tone: 'ink', size: 11, anchor: 'middle' });
        // Lower block B
        s += rect(102, 134, 140, 56, { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += text(172, 166, '下塊 B (W₂)', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });
        s += arrow(242, 162, 310, 162, { tone: 'red', w: 2.6, label: '拉力 P', labelOffset: [6, 4] });
        // Friction pairs
        s += arrow(150, 124, 196, 124, { tone: 'amber', w: 2, label: 'f₁ 對 A (→)', labelOffset: [48, 2] });
        s += arrow(196, 133, 150, 133, { tone: 'red', w: 2, label: 'f₁ 對 B (←)', labelOffset: [-32, 2] });
        s += arrow(196, 194, 136, 194, { tone: 'red', w: 2.4, label: 'f₂ = μ₂(W₁+W₂)', labelPos: 'end', labelOffset: [82, 18] });
        s += box(352, 62, 184, 96, ['抽出下塊 B 門檻', 'N₁ = W₁', 'N₂ = W₁ + W₂', 'P_min = μ₁W₁ + μ₂(W₁+W₂)'], { tone: 'violet', size: 11.5 });
        return svg(550, 224, s);
      })(),
      takeaways: [
        '接觸面間作用力與反作用力必大小相等、方向相反。',
        '底面正向力務必加計上方所有疊放物重 (W₁ + W₂)。',
      ],
    },
  ],
  'centroid': [
    {
      concept: '迴轉半徑 k 與斷面模數 S',
      kind: 'chart',
      title: '同面積 200 cm² 矩形梁不同高寬比（立放 vs 正方 vs 平放）抗彎效率對比',
      caption: '維持完全相同的材料截面積 200 cm²，只要把高寬比拉高（立放），斷面模數 S 與慣性矩 I 便大幅倍增。',
      svg: barChart({
        w: 520, h: 265,
        categories: ['平放 20×10', '正方形 14.1²', '立放 10×20', '深梁 8×25'],
        series: [
          { name: '斷面模數 S (cm³)', tone: 'blue', values: [333, 471, 667, 833] },
        ],
        y: { min: 0, max: 950, ticks: [0, 200, 400, 600, 800], label: '斷面模數 S = bh²/6 (cm³)' },
        values: true,
      }),
      table: {
        headers: ['斷面尺寸 (A=200 cm²)', '斷面模數 S (cm³)', '慣性矩 I (cm⁴)', '迴轉半徑 r (cm)'],
        rows: [
          ['平放 20 × 10 cm', '333', '1,667', '2.89'],
          ['正方 14.14 × 14.14 cm', '471', '3,333', '4.08'],
          ['立放 10 × 20 cm', '667', '6,667', '5.77'],
          ['深梁 8 × 25 cm', '833', '10,417', '7.22'],
        ],
      },
      takeaways: [
        '相同用料下，梁立放 (h > b) 的抗彎應力容量遠高於平放。',
        '迴轉半徑 r = √(I/A) 越大，細長比 KL/r 越小、柱越不易挫屈。',
      ],
    },
    {
      concept: '底邊軸慣性矩與平行軸陷阱',
      kind: 'diagram',
      title: '平行軸定理正誤路徑圖：移軸必以「自身形心軸 Ic」為起點',
      caption: '三角形與矩形皆對自身形心軸有最小慣性矩；要移至任何新軸必須先由 Ic 加上 Ad²，絕不可從底邊軸直接再加 Ad²。',
      svg: (() => {
        let s = '';
        // Triangle diagram
        s += polygon([[50, 172], [190, 172], [120, 52]], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += line(28, 132, 224, 132, { tone: 'red', dash: 'center', w: 1.6 });
        s += line(28, 172, 224, 172, { tone: 'green', w: 1.8 });
        s += dot(120, 132, 4, 'red');
        s += text(230, 136, '形心軸 Ic = bh³/36 (最小)', { tone: 'red', size: 11.5, weight: 'bold' });
        s += text(230, 176, '底邊軸 I_base = bh³/12', { tone: 'green', size: 11.5, weight: 'bold' });
        s += dim(50, 132, 50, 172, 'h/3', { offset: -16, tone: 'amber' });
        // Correct vs wrong boxes
        s += box(268, 26, 252, 44, ['✓ 正確：I_x = I_c + A·d²', '由自身形心軸出發平移'], { tone: 'green', size: 11.5 });
        s += box(268, 82, 252, 38, ['✕ 錯誤：I_x = I_base + A·d²', '跳過形心軸直接二次平移！'], { tone: 'red', size: 11.5 });
        return svg(540, 200, s);
      })(),
      takeaways: [
        '三角形對形心軸為 bh³/36，對底邊軸為 bh³/12（恰好差 3 倍）。',
        '挖孔斷面應先將外板與圓孔移到同一基準軸後再相減。',
      ],
    },
  ],
  'stress-strain': [
    {
      concept: '串聯與並聯複合桿變形分析',
      kind: 'diagram',
      title: '串聯階梯桿（逐段切軸力）vs 並聯 RC 短柱（應變相等協調）對照圖',
      caption: '串聯桿各段內力不同但總伸長量直接相加；並聯短柱總壓重共同分擔且鋼筋與混凝土縮短應變必須完全一致。',
      svg: (() => {
        let s = '';
        // Series stepped bar
        s += box(16, 12, 240, 24, '串聯階梯桿（靜定：逐段求 N_i）', { tone: 'blue', size: 11.5 });
        s += wall(36, 56, 152, 'left');
        s += rect(36, 78, 100, 48, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += rect(136, 90, 96, 24, { tone: 'violet', fill: 'violet', soft: true, w: 1.8 });
        s += arrow(136, 62, 168, 62, { tone: 'red', w: 2.2, label: 'P₁' });
        s += arrow(232, 102, 268, 102, { tone: 'red', w: 2.2, label: 'P₂' });
        s += text(136, 172, 'ΔL = N₁L₁/(E₁A₁) + N₂L₂/(E₂A₂)', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Parallel RC column
        s += box(294, 12, 246, 24, '並聯複合柱（靜不定：ε_s = ε_c）', { tone: 'green', size: 11.5 });
        s += rect(350, 62, 134, 12, { tone: 'ink', fill: 'ink', w: 1.5 });
        s += arrow(417, 38, 417, 60, { tone: 'red', w: 2.6, label: 'P', labelPos: 'start', labelOffset: [10, 16] });
        s += rect(364, 74, 106, 82, { tone: 'green', fill: 'green', soft: true, w: 1.6 });
        s += line(386, 74, 386, 156, { tone: 'red', w: 4 });
        s += line(448, 74, 448, 156, { tone: 'red', w: 4 });
        s += ground(340, 494, 156);
        s += text(417, 176, 'ΔL_s = ΔL_c ⇒ σ_s / σ_c = E_s / E_c', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(556, 196, s);
      })(),
      takeaways: [
        '串聯桿內力 N₁ = P₁ + P₂，絕不可直接拿單一外力代入整桿。',
        '並聯 RC 柱中鋼筋彈性模數約為混凝土 8–10 倍，分擔應力亦為 8–10 倍。',
      ],
    },
    {
      concept: '梁的彎曲應力公式與非對稱斷面拉壓極值',
      kind: 'diagram',
      title: 'T 型梁受正彎矩之非對稱彎曲正應力分布（c_bot > c_top）',
      caption: '中性軸通過 T 型斷面形心而非幾何半高處，底緣距中性軸更遠，因此在同一正彎矩下底緣拉應力遠高於頂緣壓應力。',
      svg: (() => {
        let s = '';
        // T-beam cross section
        s += polygon([[44, 42], [184, 42], [184, 72], [132, 72], [132, 186], [96, 186], [96, 72], [44, 72]], { tone: 'ink', fill: 'blue', soft: true, w: 1.8 });
        s += line(24, 92, 470, 92, { tone: 'amber', dash: 'center', w: 1.5 });
        s += text(190, 86, '中性軸 NA (σ = 0)', { tone: 'amber', size: 11.5, weight: 'bold' });
        s += dim(38, 42, 38, 92, 'c_top', { offset: -10, tone: 'blue' });
        s += dim(38, 92, 38, 186, 'c_bot', { offset: -10, tone: 'red' });
        // Linear stress diagram
        s += line(366, 42, 366, 186, { tone: 'ink', w: 1.8 });
        s += polygon([[366, 42], [316, 42], [366, 92]], { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += polygon([[366, 92], [460, 186], [366, 186]], { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += arrow(316, 42, 362, 42, { tone: 'blue', w: 2 });
        s += arrow(366, 186, 456, 186, { tone: 'red', w: 2.2 });
        s += text(316, 30, '頂壓 σ_c = M·c_top/I', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(432, 204, '底拉 σ_t = M·c_bot/I (主控!)', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(520, 220, s);
      })(),
      takeaways: [
        '均質彈性梁之中性軸必通過截面形心。',
        '非對稱斷面拉壓極值距離 c_top ≠ c_bot，須分開計算比對容許應力。',
      ],
    },
  ],
  'shear-properties': [
    {
      concept: '梁內橫向剪應力通式 VQ/Ib',
      kind: 'diagram',
      title: '矩形梁 vs 工字鋼梁（I-Beam）橫向剪應力分布對照圖',
      caption: '矩形斷面剪應力呈平滑拋物線、中性軸最大為 1.5 V/A；工字梁在翼腹交界處因寬度 b 驟減而暴增，逾 90% 剪力由腹板承擔。',
      svg: (() => {
        let s = '';
        // Rect + parabola
        s += rect(36, 40, 70, 140, { tone: 'ink', fill: 'blue', soft: true, w: 1.8 });
        s += line(140, 40, 140, 180, { tone: 'ink', w: 1.6 });
        s += path('M140,40 Q235,110 140,180 Z', { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += arrow(140, 110, 185, 110, { tone: 'red', w: 2.2, label: 'τ_max = 1.5 V/A', labelOffset: [6, 4] });
        s += text(120, 24, '矩形斷面（拋物線）', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        // I-beam + jump shear
        s += polygon([[310, 40], [390, 40], [390, 62], [358, 62], [358, 158], [390, 158], [390, 180], [310, 180], [310, 158], [342, 158], [342, 62], [310, 62]], { tone: 'ink', fill: 'green', soft: true, w: 1.8 });
        s += line(416, 40, 416, 180, { tone: 'ink', w: 1.6 });
        s += path('M416,40 L432,62 L494,62 Q514,110 494,158 L432,158 L416,180 Z', { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += text(418, 24, '工字梁（腹板承擔剪力）', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(496, 114, '腹板高剪區', { tone: 'red', size: 11, weight: 'bold' });
        return svg(565, 200, s);
      })(),
      takeaways: [
        '頂底最外緣處 Q = 0，因此剪應力必為零（與彎曲正應力恰相反）。',
        '工字鋼梁翼板主扛彎矩、薄腹板主扛剪力。',
      ],
    },
    {
      concept: '三大彈性常數換算公式',
      kind: 'chart',
      title: '蒲松比 ν 與剪力模數比值 G/E 及體積模數比值 K/E 變化曲線',
      caption: '由 G/E = 1/[2(1+ν)] 可見剪力模數恆介於 E/3 與 E/2 之間；隨 ν 趨近 0.5（不可壓縮），體積模數 K 急劇發散。',
      svg: lineChart({
        w: 520, h: 265,
        x: { min: 0, max: 0.45, ticks: [0, 0.1, 0.2, 0.25, 0.3, 0.4, 0.45], label: '蒲松比 ν' },
        y: { min: 0, max: 3.5, ticks: [0, 0.5, 1.0, 2.0, 3.0], label: '模數比值 (G/E 與 K/E)' },
        series: [
          { name: 'G / E = 1 / [2(1+ν)]', tone: 'blue', smooth: true, markers: true, points: [[0, 0.5], [0.1, 0.455], [0.2, 0.417], [0.25, 0.4], [0.3, 0.385], [0.4, 0.357], [0.45, 0.345]] },
          { name: 'K / E = 1 / [3(1−2ν)]', tone: 'red', smooth: true, markers: true, points: [[0, 0.333], [0.1, 0.417], [0.2, 0.556], [0.25, 0.667], [0.3, 0.833], [0.4, 1.667], [0.45, 3.333]] },
        ],
      }),
      table: {
        headers: ['蒲松比 ν', '代表材料', 'G / E', 'K / E'],
        rows: [
          ['0.15', '普通混凝土', '0.435', '0.476'],
          ['0.25', '鑄鐵／統測巧數', '0.400', '0.667'],
          ['0.30', '結構低碳鋼', '0.385', '0.833'],
          ['0.45', '近不可壓縮彈性體', '0.345', '3.333'],
        ],
      },
      takeaways: [
        '計算完剪力模數 G 後立刻檢核是否落在 E/3 至 E/2 區間。',
        'ν = 0.25 時 G = 0.4 E、K = 2/3 E，是考場極常見巧數。',
      ],
    },
  ],
  'beam': [
    {
      concept: '剪力彎矩圖跳躍與斜率對照表',
      kind: 'diagram',
      title: '集中外力偶 M₀ 與分布載重作用下的 V 圖、M 圖跳躍與拋物線對照',
      caption: '跨中施加順時針外力偶 M₀ 時，剪力圖連續不跳躍，彎矩圖垂直向上突跳 +M₀，並清楚呈現斜率與面積積分關係。',
      svg: (() => {
        let s = '';
        // Beam
        s += rect(56, 36, 360, 10, { tone: 'ink', fill: 'muted', soft: true });
        s += pin(56, 46); s += roller(416, 46);
        s += moment(236, 41, 18, 'cw', { tone: 'red', label: 'M₀ (順時針)', from: 20, span: 210, labelDeg: 90 });
        // V diagram
        const fv = frame([0, 6], [-20, 20], { left: 56, top: 84, width: 360, height: 52 });
        s += line(56, fv.Y(0), 426, fv.Y(0), { tone: 'muted', w: 1.2 });
        s += signedFill(fv, [[0, 0], [0, -10], [6, -10], [6, 0]]);
        s += text(434, fv.Y(0) + 4, 'V 圖（連續無跳躍）', { tone: 'red', size: 11, weight: 'bold' });
        // M diagram
        const fm = frame([0, 6], [-35, 35], { left: 56, top: 152, width: 360, height: 74 });
        s += line(56, fm.Y(0), 426, fm.Y(0), { tone: 'muted', w: 1.2 });
        s += signedFill(fm, [[0, 0], [3, -30], [3, 30], [6, 0]]);
        s += text(244, fm.Y(24), '向上突跳 +M₀', { tone: 'blue', size: 11.5, weight: 'bold' });
        s += text(434, fm.Y(0) + 4, 'M 圖（+M₀ 階躍）', { tone: 'blue', size: 11, weight: 'bold' });
        return svg(548, 240, s);
      })(),
      takeaways: [
        '順時針外力偶使彎矩圖向上突跳 +M₀；逆時針使彎矩圖向下突跳 −M₀。',
        '剪力圖數值即彎矩圖斜率（此處 V < 0，故兩段彎矩線斜率皆向右下傾）。',
      ],
    },
    {
      concept: '簡支梁與懸臂梁六大典型最大彎矩速查',
      kind: 'chart',
      title: '同跨度 L、同總荷載 W 條件下四種基本梁型最大彎矩倍率比較',
      caption: '將簡支梁均布載重最大彎矩 wL²/8 設為基準 1，懸臂梁自由端受同量集中力 WL 之固定端彎矩高達其 8 倍！',
      svg: barChart({
        w: 520, h: 260,
        horizontal: true,
        categories: ['簡支・均布 (WL/8)', '簡支・跨中集中 (WL/4)', '懸臂・均布 (WL/2)', '懸臂・端點集中 (WL)'],
        series: [{ name: '相對最大彎矩倍率', tone: 'blue', values: [1, 2, 4, 8] }],
        y: { min: 0, max: 9, ticks: [0, 2, 4, 6, 8], label: '相對最大彎矩倍率（基準 = WL/8）' },
        values: true,
        valueFmt: (v) => `${v}×`,
        pad: { l: 158 },
      }),
      table: {
        headers: ['梁型與載重（總載重 W = wL）', '最大彎矩 |M_max|', '相對倍率', '危險斷面位置'],
        rows: [
          ['簡支梁・全跨均布', 'WL / 8 = wL²/8', '1×', '跨中 L/2'],
          ['簡支梁・跨中集中力', 'WL / 4 = PL/4', '2×', '跨中 L/2'],
          ['懸臂梁・全跨均布', 'WL / 2 = wL²/2', '4×', '固定端支承'],
          ['懸臂梁・自由端集中力', 'WL = PL', '8×', '固定端支承'],
        ],
      },
      takeaways: [
        '1 : 2 : 4 : 8 倍率鎖死四大基本梁型，統測 5 秒直寫答案。',
        '相同跨度下懸臂構造彎矩極大，必須特別加強固定端頂部負彎矩鋼筋。',
      ],
    },
  ],
  'plane-stress': [
    {
      concept: '莫爾圓雙倍角轉向與軸壓主應力',
      kind: 'diagram',
      title: '莫爾圓雙倍角幾何圖解（圓心 C、半徑 R 與 2θp 轉向對應）',
      caption: '由右側面 X(σx, τxy) 與頂面 Y(σy, −τxy) 連成直徑，繞圓心轉 2θp 至水平軸即得最大／最小主應力 σ₁, σ₂。',
      svg: (() => {
        let s = '';
        s += arrow(36, 130, 480, 130, { tone: 'ink', w: 1.5, label: '+σ', labelOffset: [-6, -10] });
        s += arrow(92, 235, 92, 22, { tone: 'ink', w: 1.5, label: 'τ (cw↓)', labelOffset: [8, 4] });
        const cx = 270, cy = 130, r = 90;
        s += circle(cx, cy, r, { tone: 'blue', fill: 'blue', soft: true, w: 2.2 });
        const px = polar(cx, cy, r, -37);
        const py = polar(cx, cy, r, 143);
        s += line(px[0], px[1], py[0], py[1], { tone: 'red', w: 2 });
        s += dot(cx, cy, 4, 'ink');
        s += dot(px[0], px[1], 4.5, 'red');
        s += dot(cx + r, cy, 4.5, 'green');
        s += dot(cx - r, cy, 4.5, 'green');
        s += dot(cx, cy - r, 4.5, 'amber');
        s += angle(cx, cy, 34, -37, 0, '2θp', { tone: 'amber', labelR: 48 });
        s += text(cx - 2, cy + 20, 'C = (σx+σy)/2', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'end' });
        s += text(px[0] + 8, px[1] + 6, 'X(σx, τxy)', { tone: 'red', size: 11.5, weight: 'bold' });
        s += text(cx + r + 8, cy + 16, 'σ₁ = C+R', { tone: 'green', size: 11.5, weight: 'bold' });
        s += text(cx - r - 8, cy + 16, 'σ₂ = C−R', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'end' });
        s += text(cx + 8, cy - r - 6, 'τ_max = R', { tone: 'amber', size: 11.5, weight: 'bold' });
        return svg(520, 248, s);
      })(),
      takeaways: [
        '莫爾圓上角度恆為真實物體旋轉角度的 2 倍（2θ）。',
        '主平面（τ = 0）與最大剪應力面在圓上差 90°，在實物上差 45°。',
      ],
    },
    {
      concept: '純剪應力與單軸拉伸之 45° 破壞面',
      kind: 'diagram',
      title: '純剪應力轉換為 45° 主拉裂縫（RC 梁端斜拉剪力開裂力學本質）',
      caption: '純剪元件轉 45° 後等效於主拉 +τ₀ 與主壓 −τ₀，這正是混凝土梁靠近支承處產生 45° 斜裂並需加密箍筋的原因。',
      svg: (() => {
        let s = '';
        // Left: pure shear square
        s += rect(66, 62, 92, 92, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += arrow(66, 54, 158, 54, { tone: 'red', w: 2, label: 'τ₀', labelPos: 'mid', labelOffset: [0, -8] });
        s += arrow(166, 154, 166, 62, { tone: 'red', w: 2 });
        s += arrow(158, 162, 66, 162, { tone: 'red', w: 2 });
        s += arrow(58, 62, 58, 154, { tone: 'red', w: 2 });
        s += text(112, 186, '純剪狀態 (σx=σy=0)', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += arrow(198, 108, 266, 108, { tone: 'amber', w: 2.2, label: '轉 45°', labelPos: 'mid', labelOffset: [0, -10] });
        // Right: rotated 45 deg principal stress square
        s += polygon([[370, 44], [434, 108], [370, 172], [306, 108]], { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += arrow(402, 76, 444, 34, { tone: 'red', w: 2.4, label: '+τ₀ (主拉開裂)', labelOffset: [4, 0] });
        s += arrow(338, 140, 296, 182, { tone: 'red', w: 2.4 });
        s += arrow(296, 34, 338, 76, { tone: 'blue', w: 2.4, label: '−τ₀ (主壓)', labelPos: 'start', labelOffset: [-6, -6] });
        s += arrow(444, 182, 402, 140, { tone: 'blue', w: 2.4 });
        s += line(328, 66, 412, 150, { tone: 'red', dash: 'dash', w: 2 });
        s += text(370, 202, '45° 斜張主拉裂縫（RC 梁箍筋抗此力）', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(540, 218, s);
      })(),
      takeaways: [
        '純剪應力會在 45° 斜面誘發與 τ₀ 等值的最大主拉應力。',
        '混凝土抗拉極弱，因此梁端高剪力區須配置垂直箍筋拉住 45° 斜裂縫。',
      ],
    },
  ],
  'structural-failures': [
    {
      concept: '短柱剪力破壞與強柱弱梁機制',
      kind: 'diagram',
      title: '教室矮牆造成的「短柱剪力爆裂」vs「伸縮縫脫開設計」對比圖',
      caption: '窗台矮牆束制柱身下半部使有效淨高 L₀ 驟減為 1/3，地震剪力需求 V = 2Mp/L₀ 暴增 3 倍而誘發 X 型脆性剪壞。',
      svg: (() => {
        let s = '';
        // Left: Short column trapped by half-wall
        s += box(16, 10, 236, 24, '✕ 短柱陷阱：磚牆緊夾主柱', { tone: 'red', size: 11.5 });
        s += rect(34, 48, 200, 14, { tone: 'ink', fill: 'muted', soft: true });
        s += rect(108, 62, 52, 140, { tone: 'red', fill: 'red', soft: true, w: 2 });
        s += rect(34, 118, 74, 84, { tone: 'amber', fill: 'amber', soft: true });
        s += rect(160, 118, 74, 84, { tone: 'amber', fill: 'amber', soft: true });
        s += line(112, 66, 156, 114, { tone: 'red', w: 2.5 });
        s += line(156, 66, 112, 114, { tone: 'red', w: 2.5 });
        s += dim(166, 62, 166, 118, 'L₀ 過短', { offset: 14, tone: 'red' });
        s += text(134, 218, 'V = 2Mp/L₀ 暴增 → X 型脆斷！', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Right: Isolated full-height column
        s += box(286, 10, 246, 24, '✓ 耐震正解：矮牆與主柱設縫脫開', { tone: 'green', size: 11.5 });
        s += rect(304, 48, 210, 14, { tone: 'ink', fill: 'muted', soft: true });
        s += rect(384, 62, 52, 140, { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += rect(304, 118, 70, 84, { tone: 'muted', fill: 'muted', soft: true });
        s += rect(446, 118, 68, 84, { tone: 'muted', fill: 'muted', soft: true });
        s += text(379, 154, '縫', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(441, 154, '縫', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(410, 218, '保留全柱淨高 L → 延性消能安全', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(550, 232, s);
      })(),
      takeaways: [
        '矮牆夾住柱體會把延性長柱硬生生變成脆性短柱。',
        '耐震設計採「強柱弱梁、強剪弱彎」，並將非結構磚牆與主柱留縫脫開。',
      ],
    },
    {
      concept: '圓軸扭轉剪應力與空心管優勢',
      kind: 'chart',
      title: '相同鋼材用料面積下：實心圓柱 vs 空心圓鋼管極慣性矩 J 效率比',
      caption: '將同樣截面積 A 的鋼材向外移形成空心圓管（內外徑比 d/D = 0.8），抗扭極慣性矩 J 暴增為實心軸的 4.56 倍！',
      svg: barChart({
        w: 520, h: 255,
        categories: ['實心軸 (d/D=0)', '厚壁管 (d/D=0.5)', '標準管 (d/D=0.7)', '薄壁管 (d/D=0.8)'],
        series: [{ name: '同用料面積下極慣性矩倍率 J/J₀', tone: 'violet', values: [1.0, 1.67, 2.92, 4.56] }],
        y: { min: 0, max: 5.2, ticks: [0, 1, 2, 3, 4, 5], label: '抗扭剛度倍率 J / J_solid' },
        values: true,
        valueFmt: (v) => `${v}×`,
      }),
      table: {
        headers: ['內外徑比 α = d/D（等截面積）', '倍率公式 (1+α²)/(1−α²)', '相對極慣性矩 J/J₀'],
        rows: [
          ['0.0（實心圓軸）', '1.00 / 1.00', '1.00×'],
          ['0.5（厚壁管）', '1.25 / 0.75', '1.67×'],
          ['0.7（中壁管）', '1.49 / 0.51', '2.92×'],
          ['0.8（結構薄壁圓管）', '1.64 / 0.36', '4.56×'],
        ],
      },
      takeaways: [
        '扭轉與彎曲應力皆集中在斷面外緣，實心中心區材料利用率極低。',
        '大跨距空間桁架與超高層巨柱多採空心箱柱或圓鋼管以兼顧輕量與高剛度。',
      ],
    },
  ],
};
