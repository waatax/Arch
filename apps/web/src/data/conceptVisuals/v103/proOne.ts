import type { TopicVisualMap } from '../types';
import {
  angle, area, arrow, barChart, box, circle, dim, distLoad, dot, fixed, flow, frame,
  ground, hatchRect, line, lineChart, moment, node, oblique, path, pill, pin,
  polygon, polyline, rect, rightAngle, roller, signedFill, svg, text, wall,
} from '../kit';

/**
 * V10.3 專業科目一（基礎工程力學 +16、材料與試驗 +15、測量實習 +10，共 41 幅）
 * 全面補齊高權重核心觀念與工程實例之主題相容向量圖解與數據圖表。
 */

// ══════════════════════════════════════════════════════════════════════════════
// 1. 基礎工程力學（mechanicsVisualsV103：涵蓋全 13 主題，共 16 幅）
// ══════════════════════════════════════════════════════════════════════════════

export const mechanicsVisualsV103: TopicVisualMap = {
  'units-vectors': [
    {
      concept: 'SI 字首與因次檢查：算完先看單位對不對',
      kind: 'diagram',
      title: 'SI 工程字首三階梯與 N–mm–MPa 一致單位組檢核圖',
      caption: 'SI 常用工程字首每 10³ 跳一階；計算應力採用「N、mm、MPa」一致單位組可直接免換算，並以因次檢查攔截算術筆誤。',
      svg: (() => {
        let s = '';
        // Top prefix ladder
        s += pill(280, 22, 'SI 常用字首三數量級階梯（每階 ×1000）', 'blue', 12);
        const steps: { x: number; sym: string; pow: string; ex: string; tone: 'muted' | 'ink' | 'blue' | 'violet' | 'red' }[] = [
          { x: 34, sym: 'm (毫)', pow: '10⁻³', ex: '1 mm', tone: 'muted' },
          { x: 138, sym: '基準', pow: '10⁰', ex: '1 m / 1 N', tone: 'ink' },
          { x: 242, sym: 'k (千)', pow: '10³', ex: '1 kN', tone: 'blue' },
          { x: 346, sym: 'M (百萬)', pow: '10⁶', ex: '1 MPa', tone: 'violet' },
          { x: 450, sym: 'G (十億)', pow: '10⁹', ex: '1 GPa', tone: 'red' },
        ];
        steps.forEach((st, i) => {
          s += box(st.x, 42, 86, 54, [st.sym, st.pow, st.ex], { tone: st.tone, size: 11 });
          if (i < steps.length - 1) {
            s += arrow(st.x + 88, 69, st.x + 102, 69, { tone: 'muted', w: 1.5, head: 6 });
            s += text(st.x + 95, 58, '×10³', { tone: 'muted', size: 10, anchor: 'middle' });
          }
        });
        // Bottom left: Golden trio N - mm - MPa
        s += box(34, 118, 252, 112, [
          '黃金一致單位組（應力零失誤）',
          '1 MPa = 1 N / mm²',
          '1 kN·m = 10⁶ N·mm（彎矩換算）',
          '1 kgf ≈ 9.81 N（質量 kg ≠ 重量 N）',
        ], { tone: 'green', size: 11.5 });
        // Bottom right: Dimensional check
        s += box(302, 118, 234, 112, [
          '免費驗算：因次檢查法',
          'σ = P / A → [N] / [mm²] = MPa ✓',
          'δ = PL / EA → [N·mm]/[N] = mm ✓',
          '若應力算出 N·m → 必漏除截面積 ✗',
        ], { tone: 'amber', size: 11.5 });
        return svg(570, 248, s);
      })(),
      takeaways: [
        '力用 N、長度用 mm 時，應力直接得 MPa，彈性模數 E（GPa）乘 10³ 即為 MPa。',
        '等號兩側與加減各項必須同因次，考場算完先核對單位可攔截逾半數計算失誤。',
      ],
    },
  ],

  'force-equilibrium': [
    {
      concept: '工程實例：臺中國家歌劇院 (Taichung Metropolitan Opera House) 曲牆結構節點平衡',
      kind: 'diagram',
      title: '臺中國家歌劇院雙曲牆（Catenoid）交會節點三力平衡示意圖',
      caption: '曲牆結構無傳統垂直梁柱，藉由雙曲面殼體沿切線方向傳遞軸壓拱推力，在節點與自重構成閉合平衡力三角形。',
      svg: (() => {
        let s = '';
        // Left panel: Catenoid curved wall arch geometry
        s += box(20, 12, 246, 26, '曲牆連續殼體傳力路徑（無梁柱）', { tone: 'blue', size: 12 });
        s += ground(24, 264, 224);
        // Catenoid arches
        s += path('M 36,224 Q 98,176 118,74 L 166,74 Q 186,176 248,224 L 222,224 Q 174,174 156,104 L 128,104 Q 110,174 62,224 Z', { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        // Slab line at top
        s += rect(36, 58, 212, 16, { tone: 'ink', fill: 'muted', soft: true, w: 1.4 });
        s += text(142, 69, '樓板與上部載重 W', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        // Highlighted node O
        s += circle(142, 92, 16, { tone: 'red', dash: 'dash', w: 1.6 });
        s += dot(142, 92, 4, 'red');
        s += text(142, 126, '節點 O', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Tangent arch thrust arrows along legs
        s += arrow(128, 108, 92, 184, { tone: 'green', w: 2.2 });
        s += arrow(156, 108, 192, 184, { tone: 'green', w: 2.2 });
        s += text(142, 206, '曲面拱壓傳至基礎', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        // Right panel: Node FBD & Closed Force Triangle
        s += box(288, 12, 256, 26, '節點 O 自由體圖與閉合力三角形', { tone: 'amber', size: 12 });
        // Node FBD
        const nx = 356;
        const ny = 122;
        s += dot(nx, ny, 4.5, 'red');
        s += arrow(nx, ny - 60, nx, ny - 6, { tone: 'red', w: 2.4, label: 'W', labelPos: 'start', labelOffset: [10, 6] });
        s += arrow(nx - 42, ny + 62, nx - 4, ny + 6, { tone: 'blue', w: 2.4, label: 'C_L', labelPos: 'start', labelOffset: [-6, 4] });
        s += arrow(nx + 42, ny + 62, nx + 4, ny + 6, { tone: 'green', w: 2.4, label: 'C_R', labelPos: 'start', labelOffset: [8, 4] });
        s += text(nx, 208, 'ΣFx = 0，ΣFy = 0', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Closed triangle
        const tx = 472;
        const ty = 74;
        s += arrow(tx, ty, tx, ty + 96, { tone: 'red', w: 2.2, label: 'W', labelPos: 'mid', labelOffset: [-10, 4] });
        s += arrow(tx, ty + 96, tx + 46, ty + 48, { tone: 'blue', w: 2.2, label: 'C_L', labelPos: 'mid', labelOffset: [8, 10] });
        s += arrow(tx + 46, ty + 48, tx, ty, { tone: 'green', w: 2.2, label: 'C_R', labelPos: 'mid', labelOffset: [8, -4] });
        s += pill(490, 208, '力向量首尾閉合', 'green', 11);
        return svg(564, 244, s);
      })(),
      takeaways: [
        '雙曲牆將上部垂直載重轉化為沿曲面的雙向斜壓推力，降低梁跨正彎矩需求。',
        '分析曲牆交會點時，先切出節點自由體圖，確認三力共點與水平推力互抵。',
      ],
    },
  ],

  'parallel-force-systems': [
    {
      concept: '梯形分布載重：拆成矩形加三角形',
      kind: 'diagram',
      title: '梯形分布載重「拆矩形＋三角形」等值集中力與形心定位圖',
      caption: '梯形載重免背複雜形心公式：直接拆為均布矩形 R₁ = w₁L（作用於 L/2）與三角形 R₂ = ½(w₂−w₁)L（作用於距高端 L/3）。',
      svg: (() => {
        let s = '';
        // Left: original trapezoidal load
        s += pill(122, 20, '原梯形分布載重', 'blue', 12);
        s += line(36, 152, 212, 152, { tone: 'ink', w: 4 });
        s += pin(36, 152, 12);
        s += roller(212, 152, 12);
        s += distLoad(36, 212, 150, 34, 86, { n: 7, tone: 'blue' });
        s += text(36, 108, 'w₁', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(212, 56, 'w₂', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += dim(36, 182, 212, 182, '跨度 L', { offset: 0, tone: 'muted', textOffset: 14 });
        // Equals sign
        s += text(248, 124, '＝', { tone: 'ink', size: 22, weight: 'bold', anchor: 'middle' });
        // Right: decomposed into rectangle + triangle
        s += pill(412, 20, '拆解為兩等值集中力', 'green', 12);
        s += line(286, 152, 534, 152, { tone: 'ink', w: 4 });
        s += pin(286, 152, 12);
        s += roller(534, 152, 12);
        // Shaded rectangle + triangle outline
        s += rect(286, 118, 248, 32, { tone: 'blue', fill: 'blue', soft: true, dash: 'dash', w: 1.3 });
        s += polygon([[286, 118], [534, 118], [534, 62]], { tone: 'red', fill: 'red', soft: true, dash: 'dash', w: 1.3 });
        // Resultant R1 at L/2 = 410
        s += arrow(410, 74, 410, 149, { tone: 'blue', w: 2.6, label: 'R₁ = w₁L', labelPos: 'start', labelOffset: [-6, -4] });
        // Resultant R2 at 2/3 L = 286 + 165.3 = 451.3
        s += arrow(452, 46, 452, 149, { tone: 'red', w: 2.6, label: 'R₂ = ½(w₂−w₁)L', labelPos: 'start', labelOffset: [8, 4] });
        // Dimension lines for centroids
        s += dim(286, 180, 410, 180, 'L / 2', { offset: 0, tone: 'blue', textOffset: 13 });
        s += dim(452, 206, 534, 206, 'L / 3', { offset: 0, tone: 'red', textOffset: 13 });
        s += dim(286, 206, 452, 206, '2L / 3', { offset: 0, tone: 'muted', textOffset: 13 });
        // Warning banner
        s += pill(280, 240, '提醒：求支承反力可用 R₁、R₂；畫剪力與彎矩圖必回原梯形載重！', 'amber', 11.5);
        return svg(568, 260, s);
      })(),
      takeaways: [
        '將梯形水平切開：下層高 w₁ 為矩形、上層淨高 (w₂−w₁) 為三角形，面積與形心一眼寫出。',
        '三角形合力永遠偏靠較高載重端（距高端 L/3、距零端 2L/3），切勿把左右距離寫反。',
      ],
    },
  ],

  'nonconcurrent-force-systems': [
    {
      concept: '支承反力未知數與靜定判別',
      kind: 'diagram',
      title: '平面結構反力數 r 與靜定／靜不定／不穩定三態判別圖',
      caption: '平面單一剛體僅有 3 條獨立平衡方程，比較支承反力數 r 與 3 即可速判不穩定、靜定或靜不定階數。',
      svg: (() => {
        let s = '';
        // Panel 1: Unstable r < 3
        s += rect(16, 14, 166, 214, { tone: 'red', fill: 'red', soft: true, rx: 8, w: 1.4 });
        s += text(99, 36, 'r < 3：不穩定', { tone: 'red', size: 13, weight: 'bold', anchor: 'middle' });
        s += line(40, 108, 158, 108, { tone: 'ink', w: 4 });
        s += roller(46, 108, 11);
        s += roller(152, 108, 11);
        s += arrow(22, 92, 46, 92, { tone: 'red', w: 2.2, label: 'F_x', labelPos: 'start', labelOffset: [4, -10] });
        s += text(99, 154, '雙滾支承：r = 2', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(99, 174, '缺水平約束', { tone: 'muted', size: 11, anchor: 'middle' });
        s += text(99, 194, '遇橫力即滑動位移', { tone: 'red', size: 11, anchor: 'middle' });
        s += pill(99, 214, 'ΣFx = 0 無法滿足', 'red', 10.5);

        // Panel 2: Statically determinate r = 3
        s += rect(196, 14, 168, 214, { tone: 'green', fill: 'green', soft: true, rx: 8, w: 1.4 });
        s += text(280, 36, 'r = 3：靜定結構', { tone: 'green', size: 13, weight: 'bold', anchor: 'middle' });
        s += line(220, 108, 340, 108, { tone: 'ink', w: 4 });
        s += pin(226, 108, 11);
        s += roller(334, 108, 11);
        s += arrow(280, 66, 280, 104, { tone: 'blue', w: 2.2, label: 'P', labelPos: 'start', labelOffset: [8, 4] });
        s += text(280, 154, '一鉸＋一滾：r = 3', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(280, 174, 'A_x、A_y、B_y 共 3 未知', { tone: 'muted', size: 11, anchor: 'middle' });
        s += text(280, 194, '3 條靜力式唯一求解', { tone: 'green', size: 11, anchor: 'middle' });
        s += pill(280, 214, '反力不可全平行或共點', 'green', 10.5);

        // Panel 3: Statically indeterminate r > 3
        s += rect(378, 14, 168, 214, { tone: 'violet', fill: 'violet', soft: true, rx: 8, w: 1.4 });
        s += text(462, 36, 'r > 3：靜不定結構', { tone: 'violet', size: 13, weight: 'bold', anchor: 'middle' });
        s += fixed(402, 108, 'left', 44);
        s += line(402, 108, 524, 108, { tone: 'ink', w: 4 });
        s += roller(518, 108, 11);
        s += arrow(464, 66, 464, 104, { tone: 'blue', w: 2.2, label: 'P', labelPos: 'start', labelOffset: [8, 4] });
        s += text(462, 154, '固定端＋滾支承：r = 4', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(462, 174, '靜不定度 = r − 3 = 1', { tone: 'muted', size: 11, anchor: 'middle' });
        s += text(462, 194, '須補變形協調條件求解', { tone: 'violet', size: 11, anchor: 'middle' });
        s += pill(462, 214, '多餘支承增剛度與冗餘', 'violet', 10.5);
        return svg(562, 242, s);
      })(),
      takeaways: [
        '滾支承給 1 個反力、鉸支承給 2 個、固定端給 3 個（含反力矩），逐一累加即得 r。',
        '即使 r = 3，若三反力全平行或全交於一點仍屬幾何不穩定，須同步檢視幾何配置。',
      ],
    },
  ],

  'spatial-force-systems': [
    {
      concept: '空間剛體六個平衡方程與三維支承 (Spatial Rigid Body Equilibrium & Supports)',
      kind: 'diagram',
      title: '三維空間剛體六自由度（3 平移＋3 旋轉）與六條平衡方程圖解',
      caption: '空間剛體具沿 x、y、z 三軸平移及繞三軸旋轉共 6 個自由度，須同時滿足三力平衡與三力矩平衡方能完全靜止。',
      svg: (() => {
        let s = '';
        const P = oblique(156, 148, 22, 0.65, 220);
        // Draw 3D coordinate axes
        const o = P(0, 0, 0);
        const ax = P(4.4, 0, 0);
        const ay = P(0, 5.2, 0);
        const az = P(0, 0, 4.6);
        s += arrow(o[0], o[1], ax[0], ax[1], { tone: 'blue', w: 2, label: 'x (ΣFx=0)', labelOffset: [-6, 16], labelSize: 11.5 });
        s += arrow(o[0], o[1], ay[0], ay[1], { tone: 'blue', w: 2, label: 'y (ΣFy=0)', labelOffset: [-14, -10], labelSize: 11.5 });
        s += arrow(o[0], o[1], az[0], az[1], { tone: 'blue', w: 2, label: 'z (ΣFz=0)', labelOffset: [8, 4], labelSize: 11.5 });
        // Draw rigid body cube near origin
        const v000 = P(0.6, 0.8, 0.6);
        const v100 = P(2.2, 0.8, 0.6);
        const v110 = P(2.2, 2.4, 0.6);
        const v010 = P(0.6, 2.4, 0.6);
        const v001 = P(0.6, 0.8, 2.2);
        const v101 = P(2.2, 0.8, 2.2);
        const v111 = P(2.2, 2.4, 2.2);
        const v011 = P(0.6, 2.4, 2.2);
        s += polygon([v001, v101, v111, v011], { tone: 'ink', fill: 'amber', soft: true, w: 1.5 });
        s += polygon([v100, v110, v111, v101], { tone: 'ink', fill: 'blue', soft: true, w: 1.5 });
        s += polygon([v010, v110, v111, v011], { tone: 'ink', fill: 'green', soft: true, w: 1.5 });
        s += line(v000[0], v000[1], v001[0], v001[1], { tone: 'muted', dash: 'hidden', w: 1 });
        s += line(v000[0], v000[1], v100[0], v100[1], { tone: 'muted', dash: 'hidden', w: 1 });
        s += line(v000[0], v000[1], v010[0], v010[1], { tone: 'muted', dash: 'hidden', w: 1 });
        // Rotation arrows around axes
        s += moment(az[0] - 2, az[1] + 24, 14, 'ccw', { tone: 'red', from: -30, span: 230, label: 'M_z', labelDeg: 180 });
        s += moment(ay[0] - 26, ay[1] - 2, 13, 'ccw', { tone: 'red', from: 50, span: 220, label: 'M_y', labelDeg: 270 });
        s += moment(ax[0] + 18, ax[1] - 16, 13, 'ccw', { tone: 'red', from: -110, span: 220, label: 'M_x', labelDeg: 110 });

        // Right summary cards
        s += box(316, 20, 232, 54, [
          '六條獨立平衡方程式',
          '平移：ΣFx = 0，ΣFy = 0，ΣFz = 0',
          '旋轉：ΣMx = 0，ΣMy = 0，ΣMz = 0',
        ], { tone: 'blue', size: 11.5 });
        s += box(316, 86, 232, 42, ['球窩支承 (Ball & Socket)', '限制 3 平移・自由轉動 → r = 3'], { tone: 'green', size: 11.5 });
        s += box(316, 138, 232, 42, ['空間鉸鏈 (Hinge / Bearing)', '限 3 平移＋2 旋轉 → r = 5'], { tone: 'amber', size: 11.5 });
        s += box(316, 190, 232, 42, ['空間固定端 (Fixed Support)', '限 3 平移＋3 旋轉 → r = 6'], { tone: 'red', size: 11.5 });
        return svg(566, 248, s);
      })(),
      takeaways: [
        '平面剛體只有 3 自由度（最多解 3 未知），空間剛體擴增為 6 自由度（最多解 6 未知）。',
        '球窩支承不生任何反力矩（r = 3），空間固定端則具備三力加三力矩共 6 個反力。',
      ],
    },
  ],

  truss: [
    {
      concept: '工程實例：高雄流行音樂中心與高鐵高架橋下大跨距鋼桁架',
      kind: 'diagram',
      title: '大跨距鋼骨 Pratt 桁架傳力路徑（上弦受壓防挫屈・下弦受拉）圖解',
      caption: '簡支大跨距鋼桁架受重力載重時，上弦桿承受壓力須防挫屈，下弦桿承受拉力發揮鋼材強項，斜腹桿則分擔橫向剪力。',
      svg: (() => {
        let s = '';
        const yTop = 76;
        const yBot = 166;
        const xs = [64, 172, 280, 388, 496];
        // Supports
        s += pin(xs[0], yBot, 13);
        s += roller(xs[4], yBot, 13);
        // Bottom chord (Tension - Blue)
        for (let i = 0; i < 4; i++) {
          s += line(xs[i], yBot, xs[i + 1], yBot, { tone: 'blue', w: 3.4 });
        }
        // Top chord (Compression - Red)
        for (let i = 1; i < 3; i++) {
          s += line(xs[i], yTop, xs[i + 1], yTop, { tone: 'red', w: 4.2 });
        }
        // Inclined end posts (Compression - Red)
        s += line(xs[0], yBot, xs[1], yTop, { tone: 'red', w: 3.8 });
        s += line(xs[4], yBot, xs[3], yTop, { tone: 'red', w: 3.8 });
        // Verticals (Compression - Red except center)
        s += line(xs[1], yTop, xs[1], yBot, { tone: 'amber', w: 2.2 });
        s += line(xs[2], yTop, xs[2], yBot, { tone: 'amber', w: 2.2 });
        s += line(xs[3], yTop, xs[3], yBot, { tone: 'amber', w: 2.2 });
        // Pratt diagonals sloping down toward center (Tension - Blue)
        s += line(xs[1], yTop, xs[2], yBot, { tone: 'blue', w: 2.4 });
        s += line(xs[3], yTop, xs[2], yBot, { tone: 'blue', w: 2.4 });
        // Joints
        for (const x of xs) s += node(x, yBot, 4.2, 'ink');
        for (let i = 1; i <= 3; i++) s += node(xs[i], yTop, 4.2, 'ink');
        // External loads at top joints
        for (let i = 1; i <= 3; i++) {
          s += arrow(xs[i], 28, xs[i], yTop - 6, { tone: 'ink', w: 2.2, label: 'P', labelPos: 'start', labelOffset: [8, 4] });
        }
        // Labels
        s += pill(280, 56, '上弦桿受壓 (C)：須防細長挫屈', 'red', 11.5);
        s += pill(280, 198, '下弦桿受拉 (T)：充分發揮高強度鋼抗拉性能', 'blue', 11.5);
        s += text(132, 128, '斜腹桿 (T)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'start' });
        s += text(428, 128, '斜腹桿 (T)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'end' });
        s += text(280, 232, '橋墩支承反力 R_A = R_B = 1.5 P（桁架將整體彎矩化為上下弦軸力偶）', { tone: 'muted', size: 11.5, anchor: 'middle' });
        return svg(560, 248, s);
      })(),
      takeaways: [
        '簡支桁架跨中彎矩主要由上弦壓力與下弦拉力構成的「軸力偶」抵抗，構件零彎曲效率極高。',
        'Pratt 桁架讓較長的斜腹桿受拉、較短的豎桿受壓，可大幅降低長細桿挫屈風險。',
      ],
    },
    {
      concept: '節點法 (Method of Joints) 計算步驟',
      kind: 'diagram',
      title: '桁架桿件拉桿（＋）與壓桿（－）節點受力符號判別與解算流程圖',
      caption: '節點法繪製隔離體時，拉桿箭頭必「拉離節點」、壓桿箭頭必「推向節點」；先一律假設受拉，算出負號即為壓力。',
      svg: (() => {
        let s = '';
        // Left top: Tension convention
        s += rect(16, 14, 254, 100, { tone: 'blue', fill: 'blue', soft: true, rx: 8, w: 1.4 });
        s += text(143, 34, '拉桿 Tension（＋）：拉離節點', { tone: 'blue', size: 12.5, weight: 'bold', anchor: 'middle' });
        s += node(46, 74, 5, 'ink');
        s += node(240, 74, 5, 'ink');
        s += arrow(52, 74, 104, 74, { tone: 'blue', w: 2.4, label: 'F (+)', labelPos: 'end', labelOffset: [4, -8] });
        s += line(112, 74, 174, 74, { tone: 'blue', dash: 'dash', w: 1.8 });
        s += arrow(234, 74, 182, 74, { tone: 'blue', w: 2.4, label: 'F (+)', labelPos: 'end', labelOffset: [-4, -8] });
        s += text(143, 102, '桿件被拉長，對兩端節點施加向外拉力', { tone: 'muted', size: 11, anchor: 'middle' });

        // Left bottom: Compression convention
        s += rect(16, 128, 254, 100, { tone: 'red', fill: 'red', soft: true, rx: 8, w: 1.4 });
        s += text(143, 148, '壓桿 Compression（－）：推向節點', { tone: 'red', size: 12.5, weight: 'bold', anchor: 'middle' });
        s += node(46, 188, 5, 'ink');
        s += node(240, 188, 5, 'ink');
        s += arrow(104, 188, 53, 188, { tone: 'red', w: 2.4, label: 'F (−)', labelPos: 'start', labelOffset: [2, -8] });
        s += line(112, 188, 174, 188, { tone: 'red', dash: 'dash', w: 1.8 });
        s += arrow(182, 188, 233, 188, { tone: 'red', w: 2.4, label: 'F (−)', labelPos: 'start', labelOffset: [-2, -8] });
        s += text(143, 216, '桿件被壓短，對兩端節點施加頂推壓力', { tone: 'muted', size: 11, anchor: 'middle' });

        // Right panel: Step-by-step Joint A FBD
        s += rect(288, 14, 260, 214, { tone: 'green', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(418, 34, '節點 A 解算順序（未知數 ≤ 2）', 'green', 11.5);
        const ax = 360;
        const ay = 148;
        s += node(ax, ay, 5, 'ink');
        s += text(ax - 14, ay + 6, 'A', { tone: 'ink', size: 13, weight: 'bold', anchor: 'end' });
        // Reaction upward
        s += arrow(ax, ay + 54, ax, ay + 6, { tone: 'green', w: 2.4, label: 'R_Ay = 30 kN', labelPos: 'start', labelOffset: [8, -2] });
        // Horizontal bottom chord assumed tension
        s += arrow(ax + 6, ay, ax + 116, ay, { tone: 'blue', w: 2.4, label: 'F_AC', labelPos: 'end', labelOffset: [6, 4] });
        // Diagonal chord assumed tension (3-4-5)
        s += arrow(ax + 5, ay - 4, ax + 93, ay - 70, { tone: 'red', w: 2.4, label: 'F_AB (斜 3:4:5)', labelPos: 'end', labelOffset: [4, -4] });
        // 3-4-5 mini triangle
        s += polyline([[ax + 44, ay - 33], [ax + 64, ay - 33], [ax + 64, ay - 48]], { tone: 'muted', w: 1.2 });
        s += text(ax + 54, ay - 22, '4', { tone: 'muted', size: 10, anchor: 'middle' });
        s += text(ax + 70, ay - 38, '3', { tone: 'muted', size: 10 });
        // Calculation notes
        s += text(418, 178, '① ΣFy = 0 → 3/5 F_AB + 30 = 0 ⇒ F_AB = −50 (壓)', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(418, 198, '② ΣFx = 0 → F_AC + 4/5(−50) = 0 ⇒ F_AC = +40 (拉)', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(418, 217, '口訣：全設拉離節點・負號自動翻轉為壓桿', { tone: 'muted', size: 10.5, anchor: 'middle' });
        return svg(564, 242, s);
      })(),
      takeaways: [
        '節點法每點僅 2 條方程（ΣFx = 0、ΣFy = 0），必須從「最多只剩 2 根未知桿」的節點下手。',
        '一律先把未知桿假設為拉桿（箭頭拉離節點），若算出負數只需保留負號代入下一個節點即可，絕不混亂。',
      ],
    },
  ],

  friction: [
    {
      concept: '斜面摩擦題的固定解法：先判斷會不會動',
      kind: 'chart',
      title: '粗糙斜面物塊（W = 100 N, μs = 0.3）維持靜止之外推力 P 上下限帶圖',
      caption: '斜面上物塊要維持靜止，平行斜面外力 P 須落在 [W(sinθ−μs cosθ), W(sinθ+μs cosθ)] 區間內；超過上限將上滑、低於下限則下滑。',
      svg: lineChart({
        w: 540,
        h: 280,
        x: { min: 0, max: 45, ticks: [0, 10, 16.7, 25, 30, 40, 45], label: '斜面傾角 θ (°)', fmt: (v) => `${v}°` },
        y: { min: -40, max: 105, ticks: [-30, 0, 30, 60, 90], label: '平行斜面外推力 P (N)' },
        series: [
          {
            name: '上限 P_max（即將上滑）',
            tone: 'red',
            smooth: true,
            markers: true,
            points: [[0, 30], [10, 46.9], [16.7, 57.5], [25, 69.5], [30, 76.0], [40, 87.3], [45, 91.9]],
          },
          {
            name: '下限 P_min（即將下滑）',
            tone: 'blue',
            smooth: true,
            markers: true,
            points: [[0, -30], [10, -12.2], [16.7, 0], [25, 15.1], [30, 24.0], [40, 41.3], [45, 49.5]],
          },
        ],
        overlay: (f) =>
          line(f.X(0), f.Y(0), f.X(45), f.Y(0), { tone: 'muted', dash: 'dash', w: 1.2 }) +
          dot(f.X(16.7), f.Y(0), 4.5, 'amber') +
          text(f.X(18), f.Y(-10), '摩擦角 θ = 16.7° (P=0 自鎖界線)', { tone: 'amber', size: 11, weight: 'bold' }) +
          pill(f.X(30), f.Y(50), '靜止平衡區（f ≤ μsN）', 'green', 11) +
          text(f.X(12), f.Y(82), '上方：向上滑動', { tone: 'red', size: 11, weight: 'bold' }) +
          text(f.X(34), f.Y(8), '下方：向下滑動', { tone: 'blue', size: 11, weight: 'bold' }),
      }),
      table: {
        headers: ['斜面傾角 θ', '下滑分力 W sinθ', '最大靜摩擦 μsN', '防下滑下限 P_min (N)', '防上滑上限 P_max (N)'],
        rows: [
          ['0°（水平）', '0.0 N', '30.0 N', '−30.0（下推極限）', '30.0'],
          ['10°', '17.4 N', '29.5 N', '−12.2（無外力自鎖）', '46.9'],
          ['16.7°（= φ）', '28.7 N', '28.7 N', '0.0（臨界下滑）', '57.5'],
          ['25°', '42.3 N', '27.2 N', '15.1', '69.5'],
          ['30°', '50.0 N', '26.0 N', '24.0', '76.0'],
          ['45°', '70.7 N', '21.2 N', '49.5', '91.9'],
        ],
      },
      takeaways: [
        '只要外力 P 落在紅線與藍線之間的帶狀靜止區，物塊不動且實際靜摩擦力 f 須由平衡式反求，切勿直接代 μsN。',
        '當傾角 θ < 16.7°（tanθ < μs）時，下限 P_min ≤ 0，代表不施任何外力物塊也不會下滑（自鎖）。',
      ],
    },
  ],

  centroid: [
    {
      concept: '工程實例：臺北101大樓 (Taipei 101) 巨型箱型鋼柱截面形心與慣性矩',
      kind: 'diagram',
      title: '臺北101巨型箱型複合鋼柱截面幾何與挖空慣性矩公式示意圖',
      caption: '箱型鋼柱將高強度鋼鈑配置於距形心軸最遠之外緣，並於核心灌注高強混凝土，以最小鋼重榨出最大抗彎剛度 EI。',
      svg: (() => {
        let s = '';
        const cx = 152;
        const cy = 128;
        // Outer steel box B=150, H=150
        s += rect(cx - 72, cy - 72, 144, 144, { tone: 'blue', fill: 'blue', soft: true, w: 2.2 });
        s += hatchRect(cx - 72, cy - 72, 144, 144, { spacing: 9, tone: 'blue', deg: 45 });
        // Inner high-strength concrete core b=106, h=106
        s += rect(cx - 50, cy - 50, 100, 100, { tone: 'amber', fill: 'paper', w: 1.8 });
        s += rect(cx - 50, cy - 50, 100, 100, { tone: 'amber', fill: 'amber', soft: true, w: 1.6 });
        // Centroid axes
        s += line(cx - 94, cy, cx + 94, cy, { tone: 'red', dash: 'center', w: 1.4 });
        s += line(cx, cy - 92, cx, cy + 92, { tone: 'red', dash: 'center', w: 1.4 });
        s += dot(cx, cy, 4.2, 'red');
        s += text(cx + 8, cy - 8, '形心 C', { tone: 'red', size: 11.5, weight: 'bold' });
        s += text(cx, cy + 20, '10,000 psi', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(cx, cy + 34, '高強混凝土核心', { tone: 'ink', size: 10.5, anchor: 'middle' });
        // Outer & inner dims
        s += dim(cx - 72, cy - 84, cx + 72, cy - 84, '外寬 B', { offset: 0, tone: 'blue', textOffset: -6 });
        s += dim(cx - 88, cy - 72, cx - 88, cy + 72, '外深 H', { offset: 0, tone: 'blue', textOffset: -8 });
        s += dim(cx - 50, cy + 88, cx + 50, cy + 88, '內空 b', { offset: 0, tone: 'amber', textOffset: 13 });
        // Right side analytical boxes
        s += box(288, 22, 256, 62, [
          '空心箱型鋼鈑慣性矩（負面積扣減法）',
          'I_steel = (B·H³ − b·h³) / 12',
          '內外同形心，無需另加 Ad² 移軸項',
        ], { tone: 'blue', size: 11.5 });
        s += box(288, 98, 256, 62, [
          '為何巨柱愛採「外鋼鈑＋內混凝土」？',
          '鋼材遠離中立軸 → H³ 放大抗彎慣性矩',
          '核心混凝土防鋼鈑局部挫屈且分擔軸壓',
        ], { tone: 'green', size: 11.5 });
        s += box(288, 174, 256, 54, [
          '雙軸對稱（I_x = I_y）設計效益',
          '同時抵抗強颱任意方向風振與地震側力',
        ], { tone: 'violet', size: 11.5 });
        return svg(562, 246, s);
      })(),
      takeaways: [
        '計算中空對稱箱型截面慣性矩時，直接以「外矩形慣性矩減去內矩形慣性矩」最快速不易錯。',
        '慣性矩與深度三次方成正比，將高剛度鋼材佈置於最外側比實心配置抗彎效率高出甚多。',
      ],
    },
  ],

  'stress-strain': [
    {
      concept: '體積應變與三軸應力體積模數 (Volumetric Strain & Bulk Modulus)',
      kind: 'diagram',
      title: '三軸應力體積應變 ε_v 與體積模數 K 幾何意義圖解',
      caption: '微小立方體受三軸正應力時，體積應變等於三軸正應變之和；當蒲松比趨近 0.5 時，體積模數 K 趨近無窮大（不可壓縮）。',
      svg: (() => {
        let s = '';
        const P = oblique(116, 154, 26, 0.58, 222);
        // Original cube (solid)
        const v000 = P(0, 0, 0);
        const v100 = P(3, 0, 0);
        const v110 = P(3, 3, 0);
        const v010 = P(0, 3, 0);
        const v001 = P(0, 0, 3);
        const v101 = P(3, 0, 3);
        const v111 = P(3, 3, 3);
        const v011 = P(0, 3, 3);
        // Deformed expanded cube outline (dashed)
        const d100 = P(3.4, -0.1, -0.1);
        const d110 = P(3.4, 3.4, -0.1);
        const d010 = P(-0.1, 3.4, -0.1);
        const d001 = P(-0.1, -0.1, 3.4);
        const d101 = P(3.4, -0.1, 3.4);
        const d111 = P(3.4, 3.4, 3.4);
        const d011 = P(-0.1, 3.4, 3.4);
        s += polygon([d001, d101, d111, d011], { tone: 'amber', dash: 'dash', w: 1.3 });
        s += polygon([d100, d110, d111, d101], { tone: 'amber', dash: 'dash', w: 1.3 });
        s += polygon([d010, d110, d111, d011], { tone: 'amber', dash: 'dash', w: 1.3 });
        // Solid cube faces
        s += polygon([v001, v101, v111, v011], { tone: 'blue', fill: 'blue', soft: true, w: 1.7 });
        s += polygon([v100, v110, v111, v101], { tone: 'blue', fill: 'blue', soft: true, w: 1.7 });
        s += polygon([v010, v110, v111, v011], { tone: 'blue', fill: 'green', soft: true, w: 1.7 });
        s += line(v000[0], v000[1], v001[0], v001[1], { tone: 'muted', dash: 'hidden', w: 1 });
        s += line(v000[0], v000[1], v100[0], v100[1], { tone: 'muted', dash: 'hidden', w: 1 });
        s += line(v000[0], v000[1], v010[0], v010[1], { tone: 'muted', dash: 'hidden', w: 1 });
        // Triaxial stress arrows
        const topC = P(1.5, 1.5, 3);
        const rightC = P(1.5, 3, 1.5);
        const frontC = P(3, 1.5, 1.5);
        s += arrow(topC[0], topC[1], topC[0], topC[1] - 42, { tone: 'red', w: 2.3, label: 'σ_z', labelOffset: [8, 4] });
        s += arrow(rightC[0], rightC[1], rightC[0] + 44, rightC[1], { tone: 'red', w: 2.3, label: 'σ_y', labelOffset: [6, 4] });
        s += arrow(frontC[0], frontC[1], frontC[0] - 32, frontC[1] + 28, { tone: 'red', w: 2.3, label: 'σ_x', labelOffset: [-6, 12] });
        s += text(132, 232, '實線：原體積 V　虛線：變形後 V+ΔV', { tone: 'muted', size: 11, anchor: 'middle' });

        // Right formula panels
        s += box(284, 20, 260, 56, [
          '① 體積應變定義（微變形線性疊加）',
          'ε_v = ΔV / V = ε_x + ε_y + ε_z',
        ], { tone: 'blue', size: 11.5 });
        s += box(284, 88, 260, 58, [
          '② 廣義虎克定律推導結果',
          'ε_v = (1 − 2ν) / E × (σ_x + σ_y + σ_z)',
        ], { tone: 'violet', size: 11.5 });
        s += box(284, 158, 260, 72, [
          '③ 靜水壓與體積模數 K',
          'K = p / (−ε_v) = E / [3(1 − 2ν)]',
          '特例：ν = 0.5（橡膠）→ ε_v = 0，體積不變',
        ], { tone: 'amber', size: 11.5 });
        return svg(562, 248, s);
      })(),
      takeaways: [
        '只要知道三軸正應力總和與 (E, ν)，即可一步求出體積應變，不必先分開算三軸應變。',
        '由 K = E / [3(1−2ν)] > 0 可推出等向性彈性材料蒲松比理論上限為 ν < 0.5。',
      ],
    },
    {
      concept: '工程實例：臺北101巨柱 SN490 應力變形與高程預補償 (Pre-camber) 設計',
      kind: 'diagram',
      title: '超高層巨柱累積軸向縮短 δ 與施工高程預補償（Pre-camber）示意圖',
      caption: '高樓柱身在逐層重力載重下會累積數公分軸向彈性縮短；施工時預先抬升吊裝高程 +δ_pre，竣工載滿後恰好精準回落設計線。',
      svg: (() => {
        let s = '';
        // Target design elevation line across both panels
        s += line(24, 62, 540, 62, { tone: 'green', dash: 'dash', w: 1.5 });
        s += text(282, 52, '設計目標樓板高程（±0.0 mm）', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });

        // Left panel: Without Pre-camber
        s += pill(132, 24, '未做高程預補償（樓板下陷）', 'red', 11.5);
        s += ground(44, 220, 224);
        // Nominal column outline (dashed)
        s += rect(108, 62, 48, 162, { tone: 'muted', dash: 'dash', w: 1.2 });
        // Shortened column (solid red)
        s += rect(108, 92, 48, 132, { tone: 'red', fill: 'red', soft: true, w: 1.8 });
        s += hatchRect(108, 92, 48, 132, { spacing: 10, tone: 'red' });
        s += arrow(132, 36, 132, 60, { tone: 'ink', w: 2.2, label: '累積載重 P', labelOffset: [8, 4] });
        s += dim(166, 62, 166, 92, '縮短 δ', { offset: 0, tone: 'red', textOffset: 24 });
        s += text(132, 162, 'SN490', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(132, 242, '竣工頂層偏低 −δ（電梯／帷幕錯位）', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });

        // Right panel: With Pre-camber
        s += pill(414, 24, '採高程預補償 Pre-camber（精準歸位）', 'green', 11.5);
        s += ground(304, 524, 224);
        // Pre-cambered erection column (dashed above target line)
        s += rect(350, 34, 46, 190, { tone: 'blue', dash: 'dash', w: 1.5 });
        s += text(373, 128, '吊裝預抬', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(373, 144, '+δ_pre', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += dim(334, 34, 334, 62, '+δ_pre', { offset: 0, tone: 'blue', textOffset: -24 });
        // Arrow from pre-camber to final
        s += arrow(402, 118, 434, 118, { tone: 'ink', w: 2, label: '加載', labelPos: 'mid', labelOffset: [0, -10] });
        // Final settled column landing exactly on green target line
        s += rect(442, 62, 46, 162, { tone: 'green', fill: 'green', soft: true, w: 1.9 });
        s += hatchRect(442, 62, 46, 162, { spacing: 10, tone: 'green' });
        s += dot(465, 62, 4.5, 'green');
        s += text(465, 134, '精準落回', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(465, 150, '設計線 ✓', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(418, 242, 'δ = Σ(PᵢLᵢ / AᵢE) 預先反補，完工水平零誤差', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(564, 256, s);
      })(),
      takeaways: [
        '超高層鋼柱累積縮短量隨樓高線性累加，可達數公分，不可忽略軸向變形公式 δ = PL/(AE)。',
        '預補償（Pre-camber）將計算所得縮短量提前反加於鋼柱製作與吊裝高程，確保竣工樓板齊平。',
      ],
    },
  ],

  'shear-properties': [
    {
      concept: '直接剪應力',
      kind: 'diagram',
      title: '螺栓搭接（單剪）與蓋板對接（雙剪）剪切面數與抗剪面積對照圖',
      caption: '拉開搭接接頭只需剪斷 1 個螺栓截面（單剪 A_s = A）；夾心對接接頭須同時剪斷上下 2 個截面（雙剪 A_s = 2A），剪應力減半。',
      svg: (() => {
        let s = '';
        // Left: Single Shear
        s += box(18, 12, 248, 26, '單剪 Single Shear（1 個剪切面）', { tone: 'red', size: 12 });
        // Two overlapping plates
        s += rect(34, 72, 136, 30, { tone: 'ink', fill: 'blue', soft: true, w: 1.6 });
        s += rect(108, 102, 136, 30, { tone: 'ink', fill: 'amber', soft: true, w: 1.6 });
        // Bolt passing through
        s += rect(126, 60, 26, 12, { tone: 'ink', fill: 'muted', soft: true, w: 1.5 });
        s += rect(132, 72, 14, 60, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += rect(126, 132, 26, 12, { tone: 'ink', fill: 'muted', soft: true, w: 1.5 });
        // Single shear plane
        s += line(114, 102, 166, 102, { tone: 'red', dash: 'dash', w: 2.4 });
        s += text(172, 98, '剪切面 ×1', { tone: 'red', size: 11, weight: 'bold' });
        // Pulling forces
        s += arrow(74, 87, 22, 87, { tone: 'red', w: 2.4, label: 'P', labelPos: 'end', labelOffset: [4, -10] });
        s += arrow(204, 117, 256, 117, { tone: 'red', w: 2.4, label: 'P', labelPos: 'end', labelOffset: [-4, -10] });
        s += box(32, 162, 220, 62, [
          '剪力 V = P　有效面積 A_s = πd² / 4',
          'τ = P / A（每顆螺栓獨扛全載重）',
        ], { tone: 'red', size: 11.5 });

        // Right: Double Shear
        s += box(292, 12, 256, 26, '雙剪 Double Shear（2 個剪切面）', { tone: 'green', size: 12 });
        // Top cover plate, middle main plate, bottom cover plate
        s += rect(380, 58, 138, 22, { tone: 'ink', fill: 'amber', soft: true, w: 1.6 });
        s += rect(314, 80, 142, 28, { tone: 'ink', fill: 'blue', soft: true, w: 1.6 });
        s += rect(380, 108, 138, 22, { tone: 'ink', fill: 'amber', soft: true, w: 1.6 });
        // Bolt passing through all 3 plates
        s += rect(406, 48, 24, 10, { tone: 'ink', fill: 'muted', soft: true, w: 1.5 });
        s += rect(412, 58, 12, 72, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += rect(406, 130, 24, 10, { tone: 'ink', fill: 'muted', soft: true, w: 1.5 });
        // Two shear planes
        s += line(396, 80, 444, 80, { tone: 'green', dash: 'dash', w: 2.4 });
        s += line(396, 108, 444, 108, { tone: 'green', dash: 'dash', w: 2.4 });
        s += text(448, 97, '剪切面 ×2', { tone: 'green', size: 11, weight: 'bold' });
        // Pulling forces
        s += arrow(350, 94, 298, 94, { tone: 'green', w: 2.4, label: 'P', labelPos: 'end', labelOffset: [4, -10] });
        s += arrow(486, 69, 536, 69, { tone: 'green', w: 2, label: 'P/2', labelPos: 'end', labelOffset: [-4, -9] });
        s += arrow(486, 119, 536, 119, { tone: 'green', w: 2, label: 'P/2', labelPos: 'end', labelOffset: [-4, 14] });
        s += box(308, 162, 226, 62, [
          '每面剪力 V = P / 2　面積 A_s = 2A',
          'τ = P / (2A)（抗剪承載力直接翻倍！）',
        ], { tone: 'green', size: 11.5 });
        return svg(564, 240, s);
      })(),
      takeaways: [
        '判別直接剪應力先「數剪切面」：螺栓穿過幾個板縫就會被切幾刀，雙剪分母務必乘 2。',
        '若接頭共有 n 顆同徑螺栓受雙剪，總抗剪面積為 A_s = 2·n·(πd²/4)。',
      ],
    },
  ],

  beam: [
    {
      concept: '危險斷面在哪裡：四種基本梁的最大值',
      kind: 'diagram',
      title: '四種基本靜定梁危險斷面（V_max 與 M_max）精準定位總圖',
      caption: '簡支梁危險斷面（M_max）位於跨中正彎矩處；懸臂梁的 V_max 與 M_max 則同時集中在固定端根部（上緣受拉）。',
      svg: (() => {
        let s = '';
        // 2x2 cards
        const card = (x: number, y: number, title: string, tone: 'blue' | 'violet' | 'red' | 'amber') =>
          rect(x, y, 260, 112, { tone, fill: 'paper', rx: 8, w: 1.4 }) +
          text(x + 130, y + 18, title, { tone, size: 12, weight: 'bold', anchor: 'middle' });

        // 1. Simple beam + Mid P
        s += card(14, 12, '① 簡支梁・跨中集中力 P', 'blue');
        s += line(44, 72, 244, 72, { tone: 'ink', w: 3.5 });
        s += pin(44, 72, 9);
        s += roller(244, 72, 9);
        s += arrow(144, 38, 144, 70, { tone: 'blue', w: 2.2, label: 'P', labelPos: 'start', labelOffset: [8, 6] });
        s += line(144, 62, 144, 88, { tone: 'red', dash: 'dash', w: 2 });
        s += dot(144, 72, 4, 'red');
        s += text(144, 108, '危險斷面：跨中 M_max = +PL/4，支承 V = P/2', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });

        // 2. Simple beam + Uniform w
        s += card(290, 12, '② 簡支梁・全跨均布載重 w', 'violet');
        s += line(320, 72, 520, 72, { tone: 'ink', w: 3.5 });
        s += pin(320, 72, 9);
        s += roller(520, 72, 9);
        s += distLoad(320, 520, 70, 22, 22, { n: 6, tone: 'violet', label: 'w' });
        s += line(420, 62, 420, 88, { tone: 'red', dash: 'dash', w: 2 });
        s += dot(420, 72, 4, 'red');
        s += text(420, 108, '危險斷面：跨中 M_max = +wL²/8，支承 V = wL/2', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });

        // 3. Cantilever + Tip P
        s += card(14, 136, '③ 懸臂梁・自由端集中力 P', 'red');
        s += fixed(52, 196, 'left', 34);
        s += line(52, 196, 236, 196, { tone: 'ink', w: 3.5 });
        s += arrow(236, 162, 236, 194, { tone: 'red', w: 2.2, label: 'P', labelPos: 'start', labelOffset: [-10, 6] });
        s += circle(56, 196, 11, { tone: 'red', dash: 'dash', w: 1.6 });
        s += dot(52, 196, 4.2, 'red');
        s += text(144, 232, '危險斷面：固定端 M_max = −PL，V_max = P', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });

        // 4. Cantilever + Uniform w
        s += card(290, 136, '④ 懸臂梁・全跨均布載重 w', 'amber');
        s += fixed(328, 196, 'left', 34);
        s += line(328, 196, 512, 196, { tone: 'ink', w: 3.5 });
        s += distLoad(328, 512, 194, 22, 22, { n: 6, tone: 'amber', label: 'w' });
        s += circle(332, 196, 11, { tone: 'red', dash: 'dash', w: 1.6 });
        s += dot(328, 196, 4.2, 'red');
        s += text(420, 232, '危險斷面：固定端 M_max = −wL²/2（上緣受拉）', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' });
        return svg(564, 260, s);
      })(),
      takeaways: [
        '危險斷面必發生在剪力圖 V 通過零軸處，或固定端、外伸支承等反力突變處。',
        '懸臂梁固定端承受負彎矩（上緣受拉、下緣受壓），因此懸臂陽台主筋必配於板頂上層。',
      ],
    },
    {
      concept: '工程實例：新北淡江大橋與高鐵高架樑柱結構彎矩控制',
      kind: 'diagram',
      title: '無拉索簡支長跨（單一巨峰）vs 斜張鋼索多點支撐（彎矩削峰）對照圖',
      caption: '大跨度橋梁若僅靠兩端支撐，跨中彎矩將隨跨度平方暴增；加入高強度斜張鋼索向上彈性拉撐，可將巨峰彎矩切碎削平。',
      svg: (() => {
        let s = '';
        // Top: Unstayed long span BMD
        s += pill(148, 20, '無斜索大跨簡支梁：彎矩成 L² 暴衝', 'red', 11.5);
        const f1 = frame([0, 10], [-20, 100], { left: 46, top: 38, width: 472, height: 74 });
        const pts1: [number, number][] = [];
        for (let i = 0; i <= 40; i++) {
          const x = (10 * i) / 40;
          pts1.push([x, 4 * 88 * (x / 10) * (1 - x / 10)]);
        }
        s += signedFill(f1, pts1, { pos: 'red', neg: 'blue', w: 2 });
        s += line(f1.X(0), f1.Y(0), f1.X(10), f1.Y(0), { tone: 'ink', w: 2 });
        s += pin(f1.X(0), f1.Y(0), 9);
        s += roller(f1.X(10), f1.Y(0), 9);
        s += text(f1.X(5), f1.Y(50), '巨峰正彎矩 M = wL² / 8', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });

        // Bottom: Cable-stayed bridge (Danjiang-style single pylon) + flattened BMD
        s += pill(172, 134, '斜張橋多道斜索拉撐：把單一巨峰切碎削平', 'blue', 11.5);
        // Pylon & cables schematic
        const yDeck = 190;
        const px = 282;
        s += line(46, yDeck, 518, yDeck, { tone: 'ink', w: 3.2 });
        s += polygon([[px - 8, yDeck + 42], [px, 138], [px + 8, yDeck + 42]], { tone: 'ink', fill: 'muted', soft: true, w: 1.6 });
        const anchors = [106, 158, 210, 354, 406, 458];
        for (const ax of anchors) {
          s += line(px, 144, ax, yDeck, { tone: 'blue', w: 1.3 });
          s += arrow(ax, yDeck + 12, ax, yDeck + 2, { tone: 'green', w: 1.5, head: 5 });
        }
        // Small wave BMD below deck
        const f2 = frame([0, 10], [-25, 25], { left: 46, top: 200, width: 472, height: 48 });
        const pts2: [number, number][] = [];
        for (let i = 0; i <= 80; i++) {
          const x = (10 * i) / 80;
          const wave = 13 * Math.sin(x * Math.PI * 1.4) * Math.sin(x * Math.PI * 0.1) + 10 * Math.cos(x * Math.PI * 1.2);
          pts2.push([x, wave * Math.sin((x / 10) * Math.PI)]);
        }
        s += signedFill(f2, pts2, { pos: 'blue', neg: 'red', w: 1.7 });
        s += line(f2.X(0), f2.Y(0), f2.X(10), f2.Y(0), { tone: 'muted', dash: 'dash', w: 1.1 });
        s += text(282, 258, '斜索提供多組向上支撐分力，使正負彎矩大幅均化降低，橋面得以輕薄優雅', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(564, 270, s);
      })(),
      takeaways: [
        '均布載重跨中彎矩與跨度平方 L² 成正比，跨度加倍時無支撐彎矩將暴增為 4 倍。',
        '斜張鋼索相當於在跨內設置多組彈性向上支撐，引入可控負彎矩大幅削低橋面正彎矩峰值。',
      ],
    },
  ],

  'plane-stress': [
    {
      concept: '三種特殊應力狀態的莫耳圓：背起來直接作答',
      kind: 'diagram',
      title: '三大必背特例莫耳圓並排對照：單軸拉伸、純剪與等向雙軸',
      caption: '統測三大高頻特例莫耳圓：單軸拉伸圓過原點、純剪圓心在原點、等向雙軸退化為單點（零剪應力），一眼直寫答案。',
      svg: (() => {
        let s = '';
        const panel = (x: number, title: string, tone: 'blue' | 'red' | 'green', sub1: string, sub2: string) =>
          rect(x, 12, 170, 224, { tone, fill: 'paper', rx: 8, w: 1.4 }) +
          pill(x + 85, 32, title, tone, 11.5) +
          text(x + 85, 206, sub1, { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' }) +
          text(x + 85, 224, sub2, { tone: 'muted', size: 10.5, anchor: 'middle' });

        // 1. Uniaxial tension: passes through origin
        s += panel(14, '① 單軸拉伸 (σx=σ)', 'blue', 'C = (σ/2, 0)，R = σ/2', 'τ_max = σ/2（45° 面）');
        s += arrow(36, 122, 168, 122, { tone: 'muted', w: 1.2, head: 6, label: 'σ', labelOffset: [-4, -8], labelSize: 11 });
        s += arrow(58, 176, 58, 66, { tone: 'muted', w: 1.2, head: 6, label: 'τ', labelOffset: [8, 4], labelSize: 11 });
        s += circle(100, 122, 42, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += dot(58, 122, 3.5, 'ink');
        s += dot(100, 122, 3.5, 'blue');
        s += dot(142, 122, 3.5, 'blue');
        s += dot(100, 80, 3.5, 'red');
        s += text(144, 138, 'σ', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(100, 70, 'τ_max', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });

        // 2. Pure shear: centered at origin
        s += panel(196, '② 純剪狀態 (僅 τ)', 'red', 'C = (0, 0)，R = τ', 'σ₁ = +τ，σ₂ = −τ（45°）');
        s += arrow(218, 122, 350, 122, { tone: 'muted', w: 1.2, head: 6, label: 'σ', labelOffset: [-4, -8], labelSize: 11 });
        s += arrow(281, 176, 281, 66, { tone: 'muted', w: 1.2, head: 6, label: 'τ', labelOffset: [8, 4], labelSize: 11 });
        s += circle(281, 122, 42, { tone: 'red', fill: 'red', soft: true, w: 2 });
        s += dot(281, 122, 3.5, 'ink');
        s += dot(323, 122, 3.5, 'red');
        s += dot(239, 122, 3.5, 'blue');
        s += text(330, 138, '+τ', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(232, 138, '−τ', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(281, 70, '+τ', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });

        // 3. Equal biaxial: collapses to a point
        s += panel(378, '③ 等向雙軸 (σx=σy)', 'green', '圓退化為一點：R = 0', '任意斜面皆 τ = 0！');
        s += arrow(400, 122, 532, 122, { tone: 'muted', w: 1.2, head: 6, label: 'σ', labelOffset: [-4, -8], labelSize: 11 });
        s += arrow(426, 176, 426, 66, { tone: 'muted', w: 1.2, head: 6, label: 'τ', labelOffset: [8, 4], labelSize: 11 });
        s += circle(486, 122, 14, { tone: 'green', dash: 'dash', w: 1.3 });
        s += dot(486, 122, 5.5, 'green');
        s += text(486, 102, '(σ, 0) 退化點', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(486, 148, 'σ₁ = σ₂ = σ', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(562, 248, s);
      })(),
      takeaways: [
        '單軸拉伸莫耳圓恰切於縱軸原點，最大剪應力等於拉應力的一半且發生在 45° 斜面。',
        '純剪圓心就在原點，±45° 面產生等值主拉與主壓應力；等向雙軸則在所有方向皆無剪應力。',
      ],
    },
  ],

  'structural-failures': [
    {
      concept: '延性破壞與脆性破壞：破壞前有沒有預警',
      kind: 'chart',
      title: '延性破壞（適筋梁先降伏）vs 脆性破壞（超筋／剪力突崩）載重–撓度曲線比較',
      caption: '延性適筋梁在鋼筋降伏後能承受大幅撓度並顯現寬裂縫預警；脆性破壞雖峰值較高卻在微小變形下瞬間崩裂，耐震設計必嚴防。',
      svg: lineChart({
        w: 540,
        h: 278,
        x: { min: 0, max: 40, ticks: [0, 5, 10, 15, 20, 25, 30, 35, 40], label: '跨中撓度 Δ (mm)' },
        y: { min: 0, max: 180, ticks: [0, 40, 80, 120, 160], label: '承受載重 P (kN)' },
        series: [
          {
            name: '延性破壞（適筋撓曲・鋼筋先降伏）',
            tone: 'blue',
            smooth: true,
            markers: true,
            points: [[0, 0], [2, 44], [4, 88], [6, 120], [12, 125], [20, 130], [28, 132], [36, 126]],
          },
          {
            name: '脆性破壞（超筋壓碎／剪力突崩）',
            tone: 'red',
            markers: true,
            points: [[0, 0], [2, 48], [4, 96], [6, 136], [8, 156], [9, 32]],
          },
        ],
        overlay: (f) =>
          dot(f.X(6), f.Y(120), 4.5, 'blue') +
          text(f.X(10.5), f.Y(110), '降伏點 Δy', { tone: 'blue', size: 11, weight: 'bold' }) +
          pill(f.X(24), f.Y(148), '長塑性平台＝大吸能＋逃生預警', 'blue', 11) +
          text(f.X(10.5), f.Y(164), '無預警驟斷！', { tone: 'red', size: 11, weight: 'bold' }) +
          text(f.X(24), f.Y(58), '曲線下面積 = 韌性消能能力', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' }),
      }),
      table: {
        headers: ['破壞模式', '降伏撓度 Δy', '極限撓度 Δu', '延性比 μ = Δu/Δy', '破壞前徵兆'],
        rows: [
          ['適筋梁延性破壞（設計目標）', '6 mm', '36 mm', '6.0（高韌性）', '明顯下垂、裂縫張開、有逃生預警'],
          ['超筋壓碎／剪力脆性破壞', '無降伏', '8 mm', '≈ 1.0（零延性）', '變形極小即瞬間爆裂崩塌'],
        ],
      },
      takeaways: [
        '耐震設計寧可選「適筋梁」換取高延性與巨大地震吸能面積，絕不盲目塞入過多主筋變成超筋脆性梁。',
        '加密梁柱接頭與梁端箍筋可防止斜剪脆性破壞，確保構件走入「鋼筋先降伏」的安全路徑。',
      ],
    },
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
// 2. 材料與試驗（materialsVisualsV103：涵蓋全 13 主題，共 15 幅）
// ══════════════════════════════════════════════════════════════════════════════

export const materialsVisualsV103: TopicVisualMap = {
  'basic-properties': [
    {
      concept: '比重與吸水率試驗步驟 (CNS 486 / ASTM C127)',
      kind: 'diagram',
      title: 'CNS 486 粗粒料比重與吸水率試驗三重量（A・B・C）量測流程圖',
      caption: '依 CNS 486 依序測得面乾內飽和重 B、水中吊籃重 C 與 110°C 絕乾重 A，即可一次求得三種比重與吸水率。',
      svg: (() => {
        let s = '';
        // 4-stage lab schematic
        s += box(16, 16, 118, 126, ['① 浸水飽和', '23±2°C 清水', '浸泡 24±4 小時', '孔隙填滿水分'], { tone: 'blue', size: 11 });
        s += arrow(136, 79, 150, 79, { tone: 'muted', w: 1.6, head: 6 });

        s += box(152, 16, 120, 126, ['② 測 SSD 重 B', '濕布擦乾表面', '內部孔隙仍飽和', '天平秤重 = B'], { tone: 'green', size: 11 });
        s += arrow(274, 79, 288, 79, { tone: 'muted', w: 1.6, head: 6 });

        // Step 3 custom tank + submerged basket graphic
        s += rect(290, 16, 130, 126, { tone: 'violet', fill: 'violet', soft: true, rx: 8, w: 1.5 });
        s += text(355, 34, '③ 水中秤重 C', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Water tank
        s += rect(316, 56, 78, 56, { tone: 'blue', fill: 'blue', soft: true, w: 1.4 });
        s += line(316, 66, 394, 66, { tone: 'blue', dash: 'dash', w: 1.2 });
        // Hanging basket
        s += line(355, 42, 355, 76, { tone: 'ink', w: 1.3 });
        s += rect(335, 76, 40, 24, { tone: 'ink', fill: 'amber', soft: true, w: 1.4 });
        s += text(355, 92, '吊籃', { tone: 'ink', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(355, 128, '浮力 = B − C', { tone: 'violet', size: 11, weight: 'bold', anchor: 'middle' });
        s += arrow(422, 79, 436, 79, { tone: 'muted', w: 1.6, head: 6 });

        s += box(438, 16, 114, 126, ['④ 烘乾重 A', '110±5°C 烘箱', '烘至恆重冷卻', '秤絕乾重 = A'], { tone: 'amber', size: 11 });

        // Bottom formula bar
        s += rect(16, 158, 536, 78, { tone: 'ink', fill: 'paper', rx: 8, w: 1.4 });
        s += text(284, 178, '核心計算公式（分母 B − C 為含連通孔隙之粒料體積；A − C 為純固體體積）', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += pill(102, 206, 'SSD 比重 = B/(B−C)', 'green', 11);
        s += pill(252, 206, '乾比重 = A/(B−C)', 'amber', 11);
        s += pill(392, 206, '表觀 = A/(A−C)', 'violet', 11);
        s += pill(500, 206, '吸水率 (B−A)/A', 'blue', 10.5);
        return svg(568, 250, s);
      })(),
      takeaways: [
        'B−C 等於粒料排開水的體積（阿基米德浮力），即烘乾／SSD 體積比重的共同分母。',
        '吸水率分母規定採絕乾重 A（(B−A)/A × 100%），切勿誤用 SSD 重 B 作為分母。',
      ],
    },
    {
      concept: '材料韌性、硬度與疲勞 (Toughness & Fatigue)',
      kind: 'chart',
      title: '反覆循環載重疲勞 S–N 曲線：結構鋼（具疲勞極限）vs 鋁合金（無明顯極限）',
      caption: '在反覆應力下，結構鋼約在 10⁶ 次循環後出現水平疲勞極限（低於此應力理論上可無限循環），非鐵金屬鋁合金則持續緩降。',
      svg: lineChart({
        w: 540,
        h: 278,
        x: { min: 3, max: 8, ticks: [3, 4, 5, 6, 7, 8], label: '破壞循環次數 N（對數尺度）', fmt: (v) => `10^${v}` },
        y: { min: 0, max: 500, ticks: [0, 100, 200, 300, 400, 500], label: '循環應力幅 S (MPa)' },
        series: [
          {
            name: '結構碳鋼（具水平疲勞極限）',
            tone: 'blue',
            markers: true,
            points: [[3, 440], [4, 380], [5, 310], [6, 240], [7, 240], [8, 240]],
          },
          {
            name: '鋁合金（無水平極限・持續緩降）',
            tone: 'amber',
            dash: 'dash',
            markers: true,
            points: [[3, 310], [4, 255], [5, 205], [6, 165], [7, 135], [8, 110]],
          },
        ],
        overlay: (f) =>
          line(f.X(6), f.Y(0), f.X(6), f.Y(240), { tone: 'muted', dash: 'dot', w: 1.2 }) +
          pill(f.X(7), f.Y(272), '鋼材疲勞極限 Se ≈ 240 MPa', 'blue', 11) +
          text(f.X(7.1), f.Y(175), '低於 Se 理論上不疲勞破壞', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(7.0), f.Y(86), '非鐵金屬無明確下限', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' }),
      }),
      table: {
        headers: ['循環次數 N', '結構鋼應力幅 (MPa)', '鋁合金應力幅 (MPa)', '疲勞行為階段'],
        rows: [
          ['10³ 次', '440', '310', '低週疲勞（高應力快速裂紋擴展）'],
          ['10⁴ 次', '380', '255', '有限壽命區（應力愈低壽命愈長）'],
          ['10⁵ 次', '310', '205', '高週有限壽命區'],
          ['10⁶ 次', '240（轉折）', '165', '鋼材進入疲勞極限轉折點'],
          ['10⁷ 次', '240（持平）', '135', '鋼材無限壽命區・鋁材持續下降'],
          ['10⁸ 次', '240（持平）', '110', '橋梁與反覆載重設計須控在安全應力下'],
        ],
      },
      takeaways: [
        '疲勞破壞常發生在遠低於材料靜力降伏強度的反覆應力下，且斷裂前無明顯塑性預警。',
        '碳鋼具備明確疲勞極限（常出現在 10⁶～10⁷ 次循環），鋁與銅等非鐵合金則須規定特定循環次數下的疲勞強度。',
      ],
    },
  ],

  'cement-composition': [
    {
      concept: '從石灰石到水泥：製程四階段與石膏的角色',
      kind: 'diagram',
      title: '卜特蘭水泥「兩磨一燒」四階段製程與 3–5% 石膏緩凝關卡圖',
      caption: '水泥以石灰石與黏土為原料，經生料磨細、1450°C 旋窯燒成熟料，最後必加 3–5% 石膏共磨以抑制 C₃A 瞬時閃凝。',
      svg: (() => {
        let s = '';
        // 4 process blocks
        s += box(16, 22, 118, 96, ['① 生料配製', '石灰石 (CaO)', '＋ 黏土 (Si·Al·Fe)', '【第一磨：生料】'], { tone: 'blue', size: 11 });
        s += arrow(136, 70, 152, 70, { tone: 'muted', w: 1.8, head: 7 });

        // Rotary kiln stylized box
        s += rect(154, 22, 128, 96, { tone: 'red', fill: 'red', soft: true, rx: 8, w: 1.6 });
        s += text(218, 42, '② 旋窯高溫煅燒', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += polygon([[168, 66], [268, 56], [268, 82], [168, 92]], { tone: 'red', fill: 'amber', soft: true, w: 1.4 });
        s += text(218, 76, '約 1450°C', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(218, 108, '【一燒：生成熟料】', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += arrow(284, 70, 300, 70, { tone: 'muted', w: 1.8, head: 7 });

        // Stage 3: Clinker + Gypsum
        s += box(302, 22, 118, 96, ['③ 熟料冷卻', '摻 3–5% 石膏', 'CaSO₄·2H₂O', '調節凝結時間'], { tone: 'amber', size: 11 });
        s += arrow(422, 70, 438, 70, { tone: 'muted', w: 1.8, head: 7 });

        // Stage 4: Finish grinding
        s += box(440, 22, 112, 96, ['④ 成品細磨', '【第二磨：水泥】', '比表面積越大', '早強高・水化熱大'], { tone: 'green', size: 11 });

        // Bottom callout explaining gypsum role
        s += arrow(361, 120, 361, 146, { tone: 'amber', w: 2, head: 7 });
        s += box(28, 148, 514, 76, [
          '核心考點：為何熟料磨粉時必須添加 3–5% 石膏？',
          '• 熟料中 C₃A 遇水反應極快，不加石膏會瞬間「閃凝」失去工作性。',
          '• 石膏與 C₃A 生成鈣礬石薄膜包覆顆粒延緩水化；但石膏過多會致後期膨脹，故規範嚴限 SO₃ 上限。',
        ], { tone: 'violet', size: 11.5 });
        return svg(568, 240, s);
      })(),
      takeaways: [
        '水泥製造口訣「兩磨一燒」：生料粉磨 → 1450°C 旋窯燒成熟料 → 加石膏成品細磨。',
        '石膏唯一核心任務是延緩 C₃A 反應避免閃凝；水泥磨得越細雖早強高，但也更容易受潮風化與乾縮。',
      ],
    },
  ],

  'cement-types': [
    {
      concept: '硫酸鹽侵蝕機制 (Sulfate Attack)',
      kind: 'diagram',
      title: '硫酸鹽侵蝕膨脹開裂微觀機制與第 V 型水泥低 C₃A（≤ 5%）防線圖',
      caption: '海水與鹼土中的硫酸鹽滲入混凝土後，與 C₃A 及氫氧化鈣反應生成體積龐大的鈣礬石晶體，撐裂保護層；第 V 型水泥限制 C₃A ≤ 5% 即為斷源。',
      svg: (() => {
        let s = '';
        // Left: External sulfate environment
        s += rect(16, 20, 128, 134, { tone: 'blue', fill: 'blue', soft: true, rx: 6, w: 1.5 });
        s += text(80, 44, '海水／硫酸鹽土壤', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(80, 74, 'SO₄²⁻', { tone: 'blue', size: 15, weight: 'bold', anchor: 'middle' });
        s += text(80, 102, 'Na₂SO₄ / MgSO₄', { tone: 'muted', size: 11, anchor: 'middle' });
        s += text(80, 130, '沿毛細孔隙滲入', { tone: 'ink', size: 11, anchor: 'middle' });
        s += arrow(146, 86, 174, 86, { tone: 'blue', w: 2.4 });

        // Middle: Chemical reaction inside concrete
        s += rect(176, 20, 198, 134, { tone: 'amber', fill: 'amber', soft: true, rx: 6, w: 1.6 });
        s += text(275, 42, '混凝土內部膨脹反應', { tone: 'amber', size: 12, weight: 'bold', anchor: 'middle' });
        s += box(190, 54, 170, 38, ['SO₄²⁻ ＋ Ca(OH)₂ ＋ C₃A'], { tone: 'ink', size: 11 });
        s += arrow(275, 94, 275, 110, { tone: 'red', w: 2, head: 6 });
        s += pill(275, 126, '二次鈣礬石 (Ettringite) 膨脹', 'red', 11);
        s += arrow(376, 86, 404, 86, { tone: 'red', w: 2.4 });

        // Right: Concrete cracking
        s += rect(406, 20, 142, 134, { tone: 'red', fill: 'paper', rx: 6, w: 1.6 });
        s += text(477, 42, '內應力撐裂剝落', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Star expansion & cracks
        s += circle(477, 94, 18, { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += polyline([[432, 68], [456, 84], [462, 92]], { tone: 'red', w: 2 });
        s += polyline([[524, 70], [498, 86], [492, 94]], { tone: 'red', w: 2 });
        s += polyline([[442, 130], [464, 110], [472, 108]], { tone: 'red', w: 2 });
        s += polyline([[518, 128], [494, 108], [486, 106]], { tone: 'red', w: 2 });
        s += text(477, 97, '膨脹', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(477, 142, '表層酥鬆軟化崩解', { tone: 'muted', size: 10.5, anchor: 'middle' });

        // Bottom defense comparison
        s += box(16, 170, 256, 62, [
          '第 I 型普通水泥（C₃A 約 8–12%）',
          'C₃A 偏高 → 嚴禁單獨用於重度硫酸鹽海工環境',
        ], { tone: 'red', size: 11 });
        s += box(288, 170, 260, 62, [
          '第 V 型抗硫水泥（CNS 61 限 C₃A ≤ 5%）',
          '同步降低水灰比＋摻飛灰／爐石消耗 Ca(OH)₂',
        ], { tone: 'green', size: 11 });
        return svg(564, 246, s);
      })(),
      takeaways: [
        '硫酸鹽侵蝕的破壞元凶是「C₃A 與 SO₄²⁻ 生成過量膨脹性鈣礬石」，由內向外撐裂混凝土。',
        '防治雙策略：選用第 V 型抗硫水泥（限 C₃A ≤ 5%）並搭配低水灰比與卜作嵐摻料阻絕滲透。',
      ],
    },
  ],

  'cement-vicat': [
    {
      concept: '初凝與終凝的工程意義',
      kind: 'diagram',
      title: '水泥加水至終凝時間軸：CNS 786 初凝（≥ 45 min）與終凝（≤ 375 min）施工視窗',
      caption: '初凝下限 45 分鐘保障預拌輸送與澆置搗實時間；終凝上限 375 分鐘（6 小時 15 分）則確保混凝土能準時硬化展開養護。',
      svg: (() => {
        let s = '';
        // Time scale: 0 to 420 min -> x = 36 to 524
        const X = (m: number) => 36 + (m / 420) * 488;
        const yBar = 104;
        // Zone 1: 0 - 45 min (Workable)
        s += rect(X(0), yBar - 26, X(45) - X(0), 52, { tone: 'green', fill: 'green', soft: true, w: 1.5 });
        // Zone 2: 45 - 375 min (Setting / hardening transition)
        s += rect(X(45), yBar - 26, X(375) - X(45), 52, { tone: 'amber', fill: 'amber', soft: true, w: 1.5 });
        // Zone 3: 375 - 420 min (Hardened / curing)
        s += rect(X(375), yBar - 26, X(420) - X(375), 52, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 });
        // Main axis
        s += arrow(26, yBar + 38, 538, yBar + 38, { tone: 'ink', w: 1.6, head: 7 });
        for (const m of [0, 45, 180, 300, 375]) {
          s += line(X(m), yBar + 32, X(m), yBar + 44, { tone: 'ink', w: 1.4 });
          s += text(X(m), yBar + 58, `${m} min`, { tone: 'ink', size: 11, weight: m === 45 || m === 375 ? 'bold' : 'normal', anchor: 'middle' });
        }
        // Threshold vertical lines
        s += line(X(45), 34, X(45), yBar + 38, { tone: 'red', dash: 'dash', w: 2 });
        s += line(X(375), 34, X(375), yBar + 38, { tone: 'blue', dash: 'dash', w: 2 });
        s += pill(X(45) + 48, 30, '初凝 ≥ 45 分鐘（下限）', 'red', 11.5);
        s += pill(X(375) - 52, 30, '終凝 ≤ 375 分鐘（6h15m 上限）', 'blue', 11.5);
        // Zone labels inside bars
        s += text((X(0) + X(45)) / 2, yBar + 4, '塑性', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text((X(45) + X(375)) / 2, yBar - 4, '凝結硬化過渡期（失去塑性・禁止振動擾動）', { tone: 'amber', size: 12, weight: 'bold', anchor: 'middle' });
        s += text((X(45) + X(375)) / 2, yBar + 15, '維卡針貫入深度逐步由 25 mm 降至 0 mm', { tone: 'muted', size: 11, anchor: 'middle' });
        s += text((X(375) + X(420)) / 2, yBar + 4, '養護', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });

        // Bottom engineering significance cards
        s += box(24, 178, 250, 60, [
          '初凝太早（< 45 min）的災害',
          '尚未運達工地或搗實完畢即卡死拌合筒報廢',
        ], { tone: 'red', size: 11 });
        s += box(290, 178, 254, 60, [
          '終凝太晚（> 375 min）的影響',
          '表層遲遲不硬，嚴重拖延養護與拆模工期',
        ], { tone: 'blue', size: 11 });
        return svg(568, 252, s);
      })(),
      takeaways: [
        '初凝控「下限（不得早於 45 分鐘）」以保留拌合、運輸、澆置與振動搗實的黃金作業期。',
        '終凝控「上限（不得晚於 375 分鐘）」確保硬化進度正常；初凝後切忌再加水重拌或擾動。',
      ],
    },
  ],

  'cement-strength': [
    {
      concept: '載重速率與受壓面',
      kind: 'diagram',
      title: 'CNS 1010 砂漿立方試體翻轉 90° 受壓面選擇與加載速率影響圖解',
      caption: '50 mm 砂漿立方體須翻轉 90° 改壓光滑金屬模側面避免局部應力集中，並嚴控加載速率 900–1800 N/s 避免測值虛高或偏低。',
      svg: (() => {
        let s = '';
        // Left: Face selection (Wrong vs Right)
        s += box(16, 14, 258, 26, '受壓面規定：必翻轉 90° 壓光滑側面', { tone: 'blue', size: 11.5 });
        // Wrong top face
        s += rect(34, 72, 74, 74, { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += polyline([[34, 72], [48, 67], [62, 74], [80, 66], [96, 73], [108, 72]], { tone: 'red', w: 2 });
        s += arrow(71, 46, 71, 68, { tone: 'red', w: 2.2 });
        s += text(71, 114, '鏝平面', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += pill(71, 166, '✗ 凹凸應力集中', 'red', 10.5);
        // Right rotated 90 deg
        s += arrow(120, 108, 152, 108, { tone: 'green', w: 2, label: '轉90°', labelPos: 'mid', labelOffset: [0, -10] });
        s += rect(166, 72, 74, 74, { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += line(160, 72, 246, 72, { tone: 'ink', w: 3 });
        s += line(160, 146, 246, 146, { tone: 'ink', w: 3 });
        s += arrow(203, 46, 203, 69, { tone: 'green', w: 2.2 });
        s += text(203, 108, '光滑模側面', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(203, 124, '50 × 50 mm', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += pill(203, 166, '✓ 球座均勻受壓', 'green', 10.5);
        s += text(145, 206, '受壓面積 A = 2,500 mm²，切忌拿鏝平面當頂底面', { tone: 'muted', size: 10.5, anchor: 'middle' });

        // Right: Loading rate gauge
        s += box(292, 14, 256, 26, '加載速率效應（CNS 1010 規格帶）', { tone: 'violet', size: 11.5 });
        // Rate zones
        s += rect(308, 66, 72, 58, { tone: 'blue', fill: 'blue', soft: true, w: 1.4 });
        s += rect(380, 66, 86, 58, { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += rect(466, 66, 72, 58, { tone: 'red', fill: 'red', soft: true, w: 1.4 });
        s += text(344, 88, '過慢', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(344, 108, '< 900 N/s', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += text(423, 88, '標準區間', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(423, 108, '900–1800', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(502, 88, '過快', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(502, 108, '> 1800 N/s', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // Outcome callouts
        s += box(308, 138, 110, 56, ['加載太慢', '潛變裂紋充分發展', '測值偏低 ↓'], { tone: 'blue', size: 10.5 });
        s += box(428, 138, 110, 56, ['加載太快', '微裂來不及擴展', '測值虛高 ↑'], { tone: 'red', size: 10.5 });
        s += text(420, 214, '每組 3 顆試體取平均，並保持濕潤狀態立即施壓', { tone: 'ink', size: 10.5, anchor: 'middle' });
        return svg(564, 232, s);
      })(),
      takeaways: [
        '砂漿方塊的鏝平面微小不平會造成偏心壓裂，必須翻轉 90° 改以光滑金屬模壁接觸壓盤。',
        '加載速率越快測得抗壓強度越「虛高」，反之越慢越低，必須嚴格控制在 900–1800 N/s 內。',
      ],
    },
  ],

  'cement-storage': [
    {
      concept: '水泥風化：受潮後四個性質怎麼變',
      kind: 'diagram',
      title: '水泥吸濕受潮（風化）導致四大物化性質惡化總覽圖',
      caption: '水泥暴露於潮濕空氣中吸收水氣與 CO₂ 發生風化後，比重與強度皆下降，而燒失量與凝結時間則同步上升。',
      svg: (() => {
        let s = '';
        // Center weathered cement particle
        const cx = 280;
        const cy = 108;
        s += circle(cx, cy, 46, { tone: 'amber', fill: 'amber', soft: true, dash: 'dash', w: 2 });
        s += circle(cx, cy, 32, { tone: 'ink', fill: 'muted', soft: true, w: 1.6 });
        s += text(cx, cy - 4, '水泥顆粒', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(cx, cy + 12, '吸 H₂O+CO₂', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        // 4 radiating cards
        s += arrow(232, 86, 198, 68, { tone: 'blue', w: 2 });
        s += box(20, 22, 174, 72, ['① 比重 ↓ 降低', '生成水化與碳化表膜', '比重低於正常 3.15'], { tone: 'blue', size: 11.5 });

        s += arrow(328, 86, 362, 68, { tone: 'red', w: 2 });
        s += box(366, 22, 178, 72, ['② 燒失量 ↑ 增加', '高溫煅燒逸出結合水', '與碳酸鈣分解之 CO₂'], { tone: 'red', size: 11.5 });

        s += arrow(232, 130, 198, 148, { tone: 'violet', w: 2 });
        s += box(20, 122, 174, 72, ['③ 凝結時間 ↑ 延長', '顆粒表面活性鈍化', '初凝與終凝皆變慢'], { tone: 'violet', size: 11.5 });

        s += arrow(328, 130, 362, 148, { tone: 'amber', w: 2 });
        s += box(366, 122, 178, 72, ['④ 強度 ↓ 顯著下降', '早強衰退尤為嚴重', '細水泥（III 型）最不耐放'], { tone: 'amber', size: 11.5 });

        // Bottom field judgment rule
        s += pill(280, 222, '現場初判：輕捏成粉過篩供次要工程・結硬塊禁用・貯存逾 3 個月須重驗', 'green', 11);
        return svg(562, 244, s);
      })(),
      takeaways: [
        '風化四變口訣「兩降兩升」：比重降、強度降；燒失量升、凝結時間升（變慢）。',
        '比表面積越大的早強水泥吸收水氣越快，比普通水泥更易受潮風化結塊。',
      ],
    },
  ],

  concrete: [
    {
      concept: '絕對體積法 (Absolute Volume Method) 配比設計步驟 (ACI 211.1)',
      kind: 'diagram',
      title: 'ACI 211.1 絕對體積法：1.00 m³ 新拌混凝土實質體積堆疊與六步設計流程',
      caption: '絕對體積法確保 1 m³ 混凝土中粗細粒料、水泥、拌合水與空氣之實質體積總和精確等於 1.000 m³，最後以扣減法反求細粒料用量。',
      svg: (() => {
        let s = '';
        // Left: 1.000 m3 stacked volume bar
        s += text(106, 22, '1.000 m³ 絕對體積組成', { tone: 'ink', size: 12.5, weight: 'bold', anchor: 'middle' });
        const x0 = 56;
        const bw = 104;
        const layers: { h: number; label: string; tone: 'muted' | 'blue' | 'violet' | 'amber' | 'green' }[] = [
          { h: 12, label: '空氣 ~2%', tone: 'muted' },
          { h: 36, label: '拌合水 ~18%', tone: 'blue' },
          { h: 28, label: '水泥 ~12%', tone: 'violet' },
          { h: 52, label: '細粒料 ~28%', tone: 'amber' },
          { h: 72, label: '粗粒料 ~40%', tone: 'green' },
        ];
        let cy = 34;
        for (const ly of layers) {
          s += rect(x0, cy, bw, ly.h, { tone: ly.tone, fill: ly.tone, soft: true, w: 1.5 });
          s += text(x0 + bw / 2, cy + ly.h / 2 + 4, ly.label, { tone: 'ink', size: ly.h < 18 ? 9.5 : 11, weight: 'bold', anchor: 'middle' });
          cy += ly.h;
        }
        s += dim(42, 34, 42, 234, 'ΣV = 1.0 m³', { offset: 0, tone: 'ink', textOffset: -10 });
        s += text(108, 250, '換算：V = W / (1000·G)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });

        // Right: 6-step ACI 211.1 grid
        s += pill(374, 22, 'ACI 211.1 配比設計六大步驟', 'blue', 12);
        const stepBoxes: { col: number; row: number; t: string; sub: string; tone: 'blue' | 'violet' | 'green' | 'amber' | 'red' }[] = [
          { col: 0, row: 0, t: '① 決定目標強度', sub: "fcr' = fc' + 1.34s", tone: 'blue' },
          { col: 1, row: 0, t: '② 坍度與 D_max', sub: '依鋼筋淨距選定', tone: 'blue' },
          { col: 0, row: 1, t: '③ 估算水 W 與空氣', sub: '由坍度與 D_max 查表', tone: 'violet' },
          { col: 1, row: 1, t: '④ 選 W/C 求水泥 C', sub: 'C = W / (W/C)', tone: 'violet' },
          { col: 0, row: 2, t: '⑤ 算粗粒料重 G', sub: '查表乾鬆體積 × 單位重', tone: 'green' },
          { col: 1, row: 2, t: '⑥ 扣減得細粒料 S', sub: 'Vs = 1 − (Vw+Vc+Vg+Va)', tone: 'amber' },
        ];
        for (const sb of stepBoxes) {
          const bx = 204 + sb.col * 176;
          const by = 44 + sb.row * 66;
          s += box(bx, by, 160, 50, [sb.t, sb.sub], { tone: sb.tone, size: 11 });
        }
        // Connecting arrows
        s += arrow(366, 69, 378, 69, { tone: 'muted', w: 1.5, head: 6 });
        s += arrow(460, 96, 284, 108, { tone: 'muted', w: 1.3, head: 6 });
        s += arrow(366, 135, 378, 135, { tone: 'muted', w: 1.5, head: 6 });
        s += arrow(460, 162, 284, 174, { tone: 'muted', w: 1.3, head: 6 });
        s += arrow(366, 201, 378, 201, { tone: 'muted', w: 1.5, head: 6 });
        s += text(374, 248, '完工後仍須依現場粒料含水率修正實際秤料與拌合用水！', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(564, 260, s);
      })(),
      takeaways: [
        '絕對體積法最核心步驟是第 6 步：用 1.000 m³ 扣除水、水泥、粗粒料與空氣體積，餘額全歸細粒料。',
        '每項材料的重量除以 (1000 × 該材料比重) 即得其佔用之絕對體積（m³）。',
      ],
    },
    {
      concept: '拌合用水與混凝土氯離子含量試驗',
      kind: 'diagram',
      title: '混凝土氯離子侵蝕鋼筋（海砂屋）機制與 CNS 3090 限值演變圖解',
      caption: '氯離子穿透混凝土破壞鋼筋鹼性鈍化膜，引起鐵鏽膨脹撐裂保護層（海砂屋）；CNS 3090 以新拌混凝土每立方公尺氯離子公斤數嚴格管制。',
      svg: (() => {
        let s = '';
        // Top failure chain
        s += flow(16, 18, [
          ['① 氯離子來源', '未洗海砂／海水', '含氯化學摻料'],
          ['② 鈍化膜破壞', 'Cl⁻ 侵蝕鋼筋表面', '高鹼保護層失效'],
          ['③ 鏽蝕體積膨脹', '鐵鏽膨脹 2–6 倍', '產生巨大內張力'],
          ['④ 海砂屋劣化', '保護層龜裂剝落', '鋼筋斷面劇減'],
        ], { w: 118, h: 78, gap: 20, tones: ['blue', 'amber', 'red', 'red'], size: 11 });

        // Bottom CNS 3090 standard limits comparison
        s += rect(16, 114, 532, 116, { tone: 'ink', fill: 'paper', rx: 8, w: 1.4 });
        s += text(282, 134, 'CNS 3090 預拌混凝土（鋼筋混凝土）新拌水溶性氯離子上限', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += box(32, 146, 238, 52, ['103 年版規範上限', '≤ 0.15 kg/m³（傳統統測記憶值）'], { tone: 'blue', size: 11.5 });
        s += box(294, 146, 238, 52, ['114 年 12 月公告修訂版', '≤ 0.30 kg/m³（參考 JIS A5308）'], { tone: 'violet', size: 11.5 });
        s += pill(282, 214, '兩大必考防雷：單位為 kg/m³（非 %）・檢測對象為新拌混凝土（不適用硬固體）', 'amber', 10.5);
        return svg(564, 244, s);
      })(),
      takeaways: [
        '原則上可飲用水即可拌合混凝土；海水含大量氯離子，嚴禁用於鋼筋混凝土。',
        '務必辨明氯離子限值單位是「kg/m³」而非百分比，且於新拌狀態以試紙或電極法現場快檢。',
      ],
    },
  ],

  'stone-ceramics-glass': [
    {
      concept: '面磚 (Tiles) 分類與 CNS 3299 檢測規範',
      kind: 'diagram',
      title: '建築面磚三類（瓷質／炻質／陶質）吸水率上限與外牆拉拔防脫落規範圖',
      caption: '面磚燒成溫度越高則孔隙越少、吸水率越低；外牆須選用低吸水率的 I 類瓷質或 II 類炻質磚，並符合 CNS 12611 拉拔強度 ≥ 0.6 MPa。',
      svg: (() => {
        let s = '';
        // Top 3 tile categories
        const tiles: { x: number; name: string; limit: string; pore: string; use: string; tone: 'blue' | 'green' | 'amber'; dots: number }[] = [
          { x: 16, name: 'I 類：瓷質面磚', limit: '吸水率 ≤ 1.0%', pore: '高溫緻密・幾乎無孔', use: '外牆・地坪・耐凍融 ✓', tone: 'blue', dots: 2 },
          { x: 196, name: 'II 類：炻質面磚', limit: '吸水率 ≤ 3.0%', pore: '半玻化・微細孔隙', use: '外牆・室內地壁面 ✓', tone: 'green', dots: 6 },
          { x: 376, name: 'III 類：陶質面磚', limit: '吸水率 ≤ 50.0%', pore: '低溫燒成・多孔隙', use: '僅限室內壁面（禁外牆）', tone: 'amber', dots: 14 },
        ];
        for (const t of tiles) {
          s += rect(t.x, 14, 168, 128, { tone: t.tone, fill: 'paper', rx: 8, w: 1.5 });
          s += text(t.x + 84, 34, t.name, { tone: t.tone, size: 12, weight: 'bold', anchor: 'middle' });
          // Microscopic cross-section bar
          s += rect(t.x + 22, 44, 124, 30, { tone: t.tone, fill: t.tone, soft: true, rx: 4, w: 1.2 });
          for (let i = 0; i < t.dots; i++) {
            const dx = t.x + 30 + ((i * 29) % 108);
            const dy = 52 + ((i * 11) % 14);
            s += circle(dx, dy, 2.2, { tone: t.tone, fill: 'paper', w: 1 });
          }
          s += pill(t.x + 84, 92, t.limit, t.tone, 11);
          s += text(t.x + 84, 114, t.pore, { tone: 'muted', size: 10.5, anchor: 'middle' });
          s += text(t.x + 84, 132, t.use, { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        }

        // Bottom: CNS 12611 exterior pull-off test schematic
        s += rect(16, 156, 528, 78, { tone: 'red', fill: 'red', soft: true, rx: 8, w: 1.4 });
        s += wall(82, 166, 224, 'left');
        s += rect(82, 174, 16, 42, { tone: 'amber', fill: 'amber', soft: true, w: 1.3 });
        s += rect(98, 176, 14, 38, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 });
        s += arrow(114, 195, 168, 195, { tone: 'red', w: 2.6, label: '拉拔力', labelPos: 'mid', labelOffset: [0, -10] });
        s += text(364, 180, '外牆面磚防脫落規定（CNS 12611 現場拉拔試驗）', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(364, 200, '① 僅准使用 I 類瓷質或 II 類炻質磚，並通過耐凍融試驗', { tone: 'ink', size: 11, anchor: 'middle' });
        s += text(364, 220, '② 黏著拉拔強度應 ≥ 0.6 MPa（防止溫差膨脹剝落傷人）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(560, 248, s);
      })(),
      takeaways: [
        '面磚分類核心依據是吸水率：瓷質（≤1%）< 炻質（≤3%）< 陶質（≤50%），不可顛倒。',
        '陶質面磚孔隙多易吸水膨脹與凍融剝落，嚴禁貼附於建築物外牆。',
      ],
    },
  ],

  wood: [
    {
      concept: '木材強度的方向性：順紋強、橫紋弱',
      kind: 'chart',
      title: '木材異向性六種基本力學強度相對比率（以順紋抗壓 = 100 為基準）',
      caption: '木材呈管束狀纖維構造，受力方向決定強度：順紋抗拉與抗彎最強，橫紋抗拉僅約順紋抗壓之 8%，設計須嚴防橫紋受拉劈裂。',
      svg: barChart({
        w: 540,
        h: 266,
        horizontal: true,
        categories: ['順紋抗拉', '順紋抗彎', '順紋抗壓', '順紋剪力', '橫紋抗壓', '橫紋抗拉'],
        series: [{ name: '相對強度指標（順紋抗壓 = 100）', tone: 'blue', values: [200, 160, 100, 22, 20, 8] }],
        y: { min: 0, max: 230, ticks: [0, 50, 100, 150, 200], label: '相對強度指標（無因次，順紋抗壓 = 100）' },
        values: true,
        pad: { l: 90, r: 44, t: 22, b: 42 },
        overlay: (f) =>
          text(f.X(148), f.Y(4.7), '順紋強：管狀纖維軸向承力', { tone: 'green', size: 11, weight: 'bold' }) +
          text(f.X(72), f.Y(0.8), '橫紋弱：易沿纖維間劈裂！', { tone: 'red', size: 11, weight: 'bold' }),
      }),
      table: {
        headers: ['受力方向與種類', '相對強度比（參考）', '纖維破壞機制', '建築結構應用要點'],
        rows: [
          ['順紋抗拉（最強）', '≈ 200', '拉斷縱向纖維細胞壁', '桁架下弦拉桿（但對木節與斜紋極敏感）'],
          ['順紋抗彎', '≈ 160', '受拉側纖維拉斷／受壓側皺折', '木梁、椽木主要受彎構件'],
          ['順紋抗壓（基準）', '100', '管狀細胞軸向壓屈皺折', '木柱主要受力模式，受木節影響較小'],
          ['順紋剪力', '≈ 22', '纖維束縱向相對錯動滑移', '木梁端支承與榫接易發生順紋剪裂'],
          ['橫紋抗壓', '≈ 20', '中空細胞橫向壓扁潰縮', '柱腳或梁端支承墊木處須防局部壓陷'],
          ['橫紋抗拉（最弱）', '≈ 8', '細胞間質輕易撕開劈裂', '結構設計應完全避免橫紋受拉'],
        ],
      },
      takeaways: [
        '木材強度排序口訣：「順拉 ＞ 抗彎 ＞ 順壓 ≫ 順剪 ≈ 橫壓 ＞ 橫拉（最弱）」。',
        '木節與斜紋會截斷連續纖維，對順紋抗拉與抗彎的折減遠大於順紋抗壓。',
      ],
    },
  ],

  'polymers-asphalt': [
    {
      concept: '塗料的四種組成與塗裝層次',
      kind: 'diagram',
      title: '建築塗料四大組成成分與「底漆・中塗・面漆」三層塗裝構造剖面圖',
      caption: '塗料由展色劑、顏料、溶劑與助劑四大成分構成；標準塗裝分底漆封閉附著、中塗整平增厚、面漆耐候顯色三道層次。',
      svg: (() => {
        let s = '';
        // Left: 3-layer coating cross-section on substrate
        s += pill(146, 20, '標準三層塗裝構造剖面', 'blue', 12);
        // Substrate (concrete / steel)
        s += rect(24, 174, 244, 48, { tone: 'ink', fill: 'muted', soft: true, w: 1.6 });
        s += hatchRect(24, 174, 244, 48, { spacing: 9, tone: 'muted' });
        s += text(146, 202, '基材（混凝土須乾燥・鋼材除鏽）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        // Primer
        s += rect(24, 136, 244, 38, { tone: 'amber', fill: 'amber', soft: true, w: 1.6 });
        s += text(146, 152, '① 底漆 Primer', { tone: 'amber', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(146, 167, '水泥用「抗鹼底漆」・鋼材用「防鏽底漆」', { tone: 'ink', size: 10.5, anchor: 'middle' });
        // Intermediate
        s += rect(24, 96, 244, 40, { tone: 'green', fill: 'green', soft: true, w: 1.6 });
        s += text(146, 113, '② 中塗層 Intermediate', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(146, 128, '增加塗膜厚度・填補細孔與整平', { tone: 'ink', size: 10.5, anchor: 'middle' });
        // Topcoat
        s += rect(24, 52, 244, 44, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(146, 70, '③ 面漆 Topcoat', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(146, 86, '提供色澤光澤・抗 UV 耐候防污', { tone: 'ink', size: 10.5, anchor: 'middle' });
        // Rain/UV arrows on topcoat
        s += arrow(88, 34, 88, 50, { tone: 'red', w: 1.6, head: 5 });
        s += arrow(204, 34, 204, 50, { tone: 'red', w: 1.6, head: 5 });
        s += text(146, 44, '日曬 UV・雨水侵襲', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });

        // Right: 4 Paint Components
        s += pill(418, 20, '塗料四大基本組成', 'violet', 12);
        s += box(294, 42, 250, 40, ['1. 展色劑（樹脂／乾性油）', '成膜主體，決定附著力與耐候性'], { tone: 'violet', size: 11 });
        s += box(294, 90, 250, 40, ['2. 顏料（著色／體質／防鏽）', '提供色彩遮蓋力，防鏽顏料抑腐蝕'], { tone: 'blue', size: 11 });
        s += box(294, 138, 250, 40, ['3. 溶劑（稀釋劑，水性為水）', '調整施工黏度，乾燥成膜後揮發'], { tone: 'green', size: 11 });
        s += box(294, 186, 250, 40, ['4. 助劑（少量機能添加）', '改善乾燥、流平、防黴與消泡'], { tone: 'amber', size: 11 });
        return svg(562, 240, s);
      })(),
      takeaways: [
        '新澆置水泥砂漿面含水且呈強鹼，若未充分乾燥並施作抗鹼底漆，面漆極易起泡粉化變色。',
        '水性塗料以水取代有機溶劑，可大幅降低 VOC 逸散並符合健康綠建材趨勢。',
      ],
    },
  ],

  metals: [
    {
      concept: '鋼筋拉伸試驗步驟 (CNS 2111 / ASTM A370)',
      kind: 'diagram',
      title: 'CNS 2111 鋼筋拉伸試驗試件標距 L₀、頸縮斷裂與三項核心指標圖解',
      caption: '拉伸試驗前先於鋼筋標定原始標距 L₀（5d 或 200 mm），拉斷後拼接量得 L₁，依降伏與最大載重求得 σ_y、σ_u 與伸長率。',
      svg: (() => {
        let s = '';
        // Top: Original specimen
        s += pill(100, 22, '試驗前：標定原始標距 L₀', 'blue', 11.5);
        s += rect(36, 46, 56, 28, { tone: 'muted', fill: 'muted', soft: true, w: 1.5 });
        s += rect(468, 46, 56, 28, { tone: 'muted', fill: 'muted', soft: true, w: 1.5 });
        s += rect(92, 52, 376, 16, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(64, 64, '夾具', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(496, 64, '夾具', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Gauge marks L0
        s += line(164, 46, 164, 74, { tone: 'red', w: 2 });
        s += line(396, 46, 396, 74, { tone: 'red', w: 2 });
        s += dim(164, 86, 396, 86, '原始標距 L₀ = 5d 或 200 mm（原截面積 A₀）', { offset: 0, tone: 'blue', textOffset: 13 });

        // Middle: Fractured specimen with necking
        s += pill(106, 118, '拉斷後：頸縮拼接量測 L₁', 'red', 11.5);
        // Left fractured half with necking taper
        s += polygon([[76, 138], [244, 138], [272, 143], [272, 149], [244, 154], [76, 154]], { tone: 'red', fill: 'red', soft: true, w: 1.7 });
        // Right fractured half with necking taper
        s += polygon([[284, 143], [312, 138], [486, 138], [486, 154], [312, 154], [284, 149]], { tone: 'red', fill: 'red', soft: true, w: 1.7 });
        s += arrow(74, 146, 34, 146, { tone: 'red', w: 2.3, label: 'P', labelPos: 'end', labelOffset: [4, -10] });
        s += arrow(488, 146, 528, 146, { tone: 'red', w: 2.3, label: 'P', labelPos: 'end', labelOffset: [-4, -10] });
        s += line(138, 132, 138, 160, { tone: 'red', w: 2 });
        s += line(424, 132, 424, 160, { tone: 'red', w: 2 });
        s += text(278, 132, '頸縮斷口', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += dim(138, 170, 424, 170, '斷後標距 L₁（含均勻伸長＋局部頸縮）', { offset: 0, tone: 'red', textOffset: 13 });

        // Bottom 3 metric formulas
        s += box(20, 194, 166, 48, ['① 降伏強度 σ_y', 'σ_y = P_y / A₀ (MPa)'], { tone: 'blue', size: 11 });
        s += box(198, 194, 166, 48, ['② 抗拉強度 σ_u', 'σ_u = P_u / A₀ (MPa)'], { tone: 'violet', size: 11 });
        s += box(376, 194, 168, 48, ['③ 伸長率 E.L. (%)', '(L₁ − L₀) / L₀ × 100%'], { tone: 'green', size: 11 });
        return svg(564, 254, s);
      })(),
      takeaways: [
        '工程應力 σ_y 與 σ_u 分母一律採用試件「原始截面積 A₀」，而非頸縮後的斷裂截面積。',
        '伸長率反映鋼材塑性延展能力；耐震鋼筋（如 SD420W）須同時管制降伏上限與強屈比 σ_u/σ_y。',
      ],
    },
  ],

  'green-materials': [
    {
      concept: '透水鋪面與基地保水：高性能綠建材的實例',
      kind: 'diagram',
      title: '透水鋪面多層儲水入滲構造剖面圖（對比不透水路面逕流）',
      caption: '透水鋪面藉由開放連通孔隙引導雨水經砂墊層、碎石儲水基層滲回原土，兼顧 EEWH 基地保水與都市降溫減洪效益。',
      svg: (() => {
        let s = '';
        // Left: Permeable pavement multi-layer cutaway
        s += pill(194, 20, '透水鋪面四層儲水入滲剖面', 'blue', 12);
        // Rain arrows
        for (const rx of [64, 130, 196, 262, 328]) {
          s += arrow(rx, 34, rx, 56, { tone: 'blue', w: 1.7, head: 5 });
        }
        // Layer 1: Permeable surface
        s += rect(28, 58, 336, 30, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += text(196, 77, '① 透水面層（透水磚／透水混凝土・連通孔隙）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        // Layer 2: Bedding sand
        s += rect(28, 88, 336, 24, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        s += text(196, 104, '② 粗砂襯墊整平層（3–5 cm）', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Layer 3: Graded gravel storage base
        s += rect(28, 112, 336, 46, { tone: 'violet', fill: 'violet', soft: true, w: 1.5 });
        s += hatchRect(28, 112, 336, 46, { spacing: 11, tone: 'violet', deg: -35 });
        s += text(196, 139, '③ 級配碎石儲水基層（暫存暴雨・消減洪峰）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        // Layer 4: Geotextile filter line
        s += line(28, 158, 364, 158, { tone: 'red', dash: 'dash', w: 2.2 });
        s += text(196, 173, '④ 不織布濾層（透水防泥土上湧堵塞）', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Layer 5: Natural subgrade soil
        s += rect(28, 180, 336, 44, { tone: 'green', fill: 'green', soft: true, w: 1.4 });
        s += text(196, 206, '⑤ 原土層自然入滲 → 補注地下水・降熱島', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        // Vertical infiltration path arrows
        s += arrow(46, 70, 46, 212, { tone: 'blue', dash: 'dot', w: 1.8, head: 6 });
        s += arrow(346, 70, 346, 212, { tone: 'blue', dash: 'dot', w: 1.8, head: 6 });

        // Right comparison & maintenance cards
        s += box(382, 42, 166, 60, ['對比：不透水柏油', '雨水全變地表逕流', '易積水＋熱島升溫'], { tone: 'red', size: 11 });
        s += box(382, 112, 166, 54, ['適用場域限制', '孔隙高→強度較低', '限人行道・廣場・停車'], { tone: 'amber', size: 11 });
        s += box(382, 174, 166, 50, ['維護關鍵', '定期高壓水洗／吸塵', '防泥砂堵塞孔隙'], { tone: 'green', size: 11 });
        return svg(564, 240, s);
      })(),
      takeaways: [
        '透水鋪面屬於「高性能綠建材」，直接貢獻台灣綠建築九大指標中的「基地保水指標」。',
        '透水混凝土刻意減少細骨材以留設連通孔隙，抗壓強度低於常規混凝土，故不適合重車幹道且需定期清淤。',
      ],
    },
  ],

  'green-building-materials': [
    {
      concept: '綠建材標章不等於綠建築標章：對象與指標比較',
      kind: 'diagram',
      title: '綠建材標章（單項產品）vs 綠建築標章 EEWH（整棟建築）制度對照與法規連結圖',
      caption: '綠建材標章審查「單一產品」，綠建築標章 EEWH 評量「整棟建築」；建築技術規則以室內 60%、戶外 20% 使用率將兩者緊密串聯。',
      svg: (() => {
        let s = '';
        // Left: Green Building Material Label
        s += rect(16, 16, 206, 212, { tone: 'green', fill: 'green', soft: true, rx: 10, w: 1.7 });
        s += pill(119, 38, '綠建材標章（產品級）', 'green', 12);
        s += text(119, 64, '評量對象：單一建材產品', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += box(32, 78, 174, 30, '① 生態（永續無匱乏）', { tone: 'green', size: 11 });
        s += box(32, 114, 174, 30, '② 健康（低甲醛・低 TVOC）', { tone: 'blue', size: 11 });
        s += box(32, 150, 174, 30, '③ 高性能（透水・防音節能）', { tone: 'violet', size: 11 });
        s += box(32, 186, 174, 30, '④ 再生（廢棄物循環再製）', { tone: 'amber', size: 11 });

        // Center bridge: Building Technical Regulations
        s += arrow(226, 118, 336, 118, { tone: 'red', w: 2.8, head: 9 });
        s += box(230, 56, 102, 50, ['建築技術規則', '強制法規串聯'], { tone: 'red', size: 11 });
        s += box(230, 132, 102, 74, ['室內裝修', '≥ 60%', '戶外地面', '≥ 20%'], { tone: 'amber', size: 11 });

        // Right: EEWH Green Building Label
        s += rect(340, 16, 208, 212, { tone: 'blue', fill: 'blue', soft: true, rx: 10, w: 1.7 });
        s += pill(444, 38, '綠建築標章 EEWH（建築級）', 'blue', 12);
        s += text(444, 64, '評量對象：整棟建築與基地', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += box(356, 78, 176, 62, ['四大範疇・九大指標', 'E 生態・E 節能', 'W 減廢・H 健康'], { tone: 'blue', size: 11 });
        s += box(356, 150, 176, 66, ['五級認證等級（由低至高）', '合格 → 銅 → 銀', '→ 黃金 → 鑽石級'], { tone: 'violet', size: 11 });
        return svg(564, 244, s);
      })(),
      takeaways: [
        '綠建材標章只認證單一材料（分 4 類）；綠建築標章 EEWH 評估整棟建築效能（9 項指標、5 個等級）。',
        '現行《建築技術規則》規定供公眾使用建築物室內綠建材使用率須達 60% 以上、戶外地面達 20% 以上。',
      ],
    },
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
// 3. 測量實習（surveyingVisualsV103：涵蓋全 8 主題，共 10 幅）
// ══════════════════════════════════════════════════════════════════════════════

export const surveyingVisualsV103: TopicVisualMap = {
  'surveying-fundamentals': [
    {
      concept: '臺灣的測量基準：TWD97、二度分帶與 TWVD2001',
      kind: 'diagram',
      title: '臺灣現行 TWD97 二度分帶（TM2）投影參數與 TWVD2001 高程基準示意圖',
      caption: '臺灣平面坐標採用 TWD97（GRS80 橢球）配合 121°E 二度分帶投影；高程則以基隆平均海水面為零點之 TWVD2001 系統為準。',
      svg: (() => {
        let s = '';
        // Left panel: TM2 projection strip
        s += rect(16, 14, 266, 224, { tone: 'blue', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(149, 34, '平面基準：TWD97 / TM2 二度分帶', 'blue', 11.5);
        // Strip meridians 120E, 121E, 122E
        s += rect(74, 56, 150, 124, { tone: 'blue', fill: 'blue', soft: true, w: 1.4 });
        s += line(149, 50, 149, 186, { tone: 'red', dash: 'center', w: 2 });
        s += text(74, 50, '120°E', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += text(149, 48, '中央經線 121°E', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(224, 50, '122°E', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // Stylized Taiwan island outline along 121E
        s += polygon([[154, 72], [166, 92], [160, 134], [148, 166], [136, 146], [138, 102]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += text(151, 118, '臺灣', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        // False easting arrow
        s += arrow(36, 164, 147, 164, { tone: 'violet', w: 1.8, head: 6, label: '西移 250 km', labelPos: 'mid', labelOffset: [0, -8], labelSize: 10.5 });
        s += text(149, 198, '尺度比 k₀ = 0.9999・E₀ = 250,000 m', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(149, 218, 'GRS80 橢球・縱坐標 N 由赤道起算（E 恆正）', { tone: 'muted', size: 10.5, anchor: 'middle' });

        // Right panel: TWVD2001 vertical datum
        s += rect(296, 14, 252, 224, { tone: 'green', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(422, 34, '高程基準：TWVD2001 正高系統', 'green', 11.5);
        // Sea level & mountain profile
        s += path('M 312,148 Q 370,136 426,144 T 532,138', { tone: 'blue', w: 2 });
        s += path('M 312,158 Q 422,148 532,156', { tone: 'amber', dash: 'dash', w: 1.6 });
        s += path('M 382,142 Q 444,68 518,128', { tone: 'ink', fill: 'green', soft: true, w: 1.8 });
        s += dot(346, 145, 4.5, 'blue');
        s += text(346, 134, '基隆驗潮站', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(346, 174, 'H = 0.000 m', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Height arrow on mountain
        s += arrow(452, 142, 452, 92, { tone: 'red', both: true, w: 1.8, head: 6, label: '正高 H', labelPos: 'mid', labelOffset: [8, 4] });
        s += text(518, 174, '實線：大地水準面', { tone: 'blue', size: 10, anchor: 'end' });
        s += text(518, 190, '虛線：GRS80 橢球面', { tone: 'amber', size: 10, anchor: 'end' });
        s += text(422, 218, '以基隆平均海水面起算・一等水準網引測', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        return svg(564, 250, s);
      })(),
      takeaways: [
        'TWD97 本島 TM2 三大必背參數：中央經線 121°E、尺度比 0.9999、橫坐標西移加常數 250,000 m。',
        'TWVD2001 高程起算零點為基隆平均海水面（對應大地水準面），與計算平面位置用的橢球面並不重合。',
      ],
    },
  ],

  'distance-and-angle': [
    {
      concept: '正鏡與倒鏡觀測消差原理 (儀器誤差消除機制)',
      kind: 'diagram',
      title: '經緯儀正鏡（盤左）與倒鏡（盤右）對稱抵銷視準軸誤差 c 幾何圖解',
      caption: '正鏡與倒鏡觀測時，望遠鏡縱轉 180° 再水平轉 180°，原本偏右的視準軸誤差 +c 自動翻轉成偏左 −c，兩讀數取平均即完全抵銷。',
      svg: (() => {
        let s = '';
        // Left panel: Face Left (+c)
        s += rect(16, 14, 254, 152, { tone: 'blue', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(143, 32, '正鏡（盤左 Face Left）', 'blue', 11.5);
        s += circle(86, 118, 12, { tone: 'ink', fill: 'blue', soft: true, w: 1.6 });
        s += rect(74, 96, 24, 10, { tone: 'blue', fill: 'blue', soft: true, w: 1.3 });
        s += text(86, 146, '垂直盤在左', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // True line vs collimated ray
        s += line(86, 118, 246, 86, { tone: 'green', dash: 'dash', w: 1.5 });
        s += arrow(86, 118, 246, 114, { tone: 'red', w: 2 });
        s += dot(246, 86, 4, 'green');
        s += text(248, 76, '目標 P', { tone: 'green', size: 11, weight: 'bold', anchor: 'end' });
        s += angle(86, 118, 72, 1, 12, '+c', { tone: 'red', labelR: 92 });
        s += text(174, 146, '讀數 R_L = θ_真 + c', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });

        // Right panel: Face Right (-c)
        s += rect(290, 14, 256, 152, { tone: 'violet', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(418, 32, '倒鏡（盤右：縱轉 180°＋水平 180°）', 'violet', 11);
        s += circle(360, 118, 12, { tone: 'ink', fill: 'violet', soft: true, w: 1.6 });
        s += rect(348, 130, 24, 10, { tone: 'violet', fill: 'violet', soft: true, w: 1.3 });
        s += text(360, 154, '垂直盤在右', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // True line vs inverted collimated ray
        s += line(360, 118, 520, 114, { tone: 'green', dash: 'dash', w: 1.5 });
        s += arrow(360, 118, 520, 86, { tone: 'red', w: 2 });
        s += dot(520, 114, 4, 'green');
        s += text(524, 130, '目標 P', { tone: 'green', size: 11, weight: 'bold', anchor: 'end' });
        s += angle(360, 118, 72, 1, 12, '−c', { tone: 'red', labelR: 92 });
        s += text(452, 150, 'R_R − 180° = θ_真 − c', { tone: 'violet', size: 11.5, weight: 'bold', anchor: 'middle' });

        // Bottom cancellation formula & exception alert
        s += box(16, 178, 316, 56, [
          '正倒鏡平均自動消差：',
          'θ = [R_L + (R_R ± 180°)] / 2 = θ_真（+c 與 −c 抵銷）',
        ], { tone: 'green', size: 11 });
        s += box(344, 178, 202, 56, [
          '唯一考場大陷阱！',
          '豎軸傾斜誤差正倒鏡消不掉',
        ], { tone: 'red', size: 11 });
        return svg(562, 248, s);
      })(),
      takeaways: [
        '正倒鏡觀測取平均可自動消除視準軸誤差、橫軸不垂直豎軸誤差與垂直度盤指標差。',
        '若儀器整平不良導致「豎軸傾斜」，正倒鏡翻轉仍朝同側歪斜無法抵銷，必須重新精平氣泡。',
      ],
    },
  ],

  'elevation-and-leveling': [
    {
      concept: '水準測量誤差與對策：為什麼要前後視距相等',
      kind: 'diagram',
      title: '前後視距相等（d₁ = d₂）同時消去 i 角、地球曲率與折光誤差幾何圖',
      caption: '將水準儀架設於後視與前視標尺正中央（d₁ = d₂），無論視準軸偏角 i 或球差氣差造成之讀數偏移 e₁、e₂ 皆相等，高差相減即完全歸零。',
      svg: (() => {
        let s = '';
        // Ground & staves
        s += ground(26, 536, 186);
        // Rear staff A
        s += rect(74, 58, 12, 128, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += text(80, 48, '後視尺 A', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Front staff B
        s += rect(476, 74, 12, 112, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += text(482, 64, '前視尺 B', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Level instrument in exact middle x = 281
        s += line(281, 118, 262, 186, { tone: 'ink', w: 1.8 });
        s += line(281, 118, 300, 186, { tone: 'ink', w: 1.8 });
        s += rect(265, 108, 32, 12, { tone: 'ink', fill: 'amber', soft: true, w: 1.6 });
        s += text(281, 100, '水準儀置中', { tone: 'amber', size: 11.5, weight: 'bold', anchor: 'middle' });
        // True horizontal line (green dashed)
        s += line(86, 114, 476, 114, { tone: 'green', dash: 'dash', w: 1.5 });
        // Tilted line of sight with i-angle (red rising both sides like symmetric tilt + curvature)
        s += line(265, 114, 86, 86, { tone: 'red', w: 1.9 });
        s += line(297, 114, 476, 86, { tone: 'red', w: 1.9 });
        // Error markers e1 and e2
        s += arrow(96, 114, 96, 86, { tone: 'red', both: true, w: 1.4, head: 5, label: 'e₁', labelPos: 'mid', labelOffset: [8, 3] });
        s += arrow(466, 114, 466, 86, { tone: 'red', both: true, w: 1.4, head: 5, label: 'e₂', labelPos: 'mid', labelOffset: [-10, 3] });
        s += text(182, 86, 'i 角＋曲率折光偏移', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(382, 128, '真正水準參考線', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Equal distances d1 = d2
        s += dim(80, 204, 281, 204, '後視距 d₁', { offset: 0, tone: 'blue', textOffset: 13 });
        s += dim(281, 204, 482, 204, '前視距 d₂（= d₁）', { offset: 0, tone: 'green', textOffset: 13 });
        // Bottom cancellation pill
        s += pill(281, 240, 'd₁ = d₂ ⇒ e₁ = e₂ ⇒ 高差 h = (BS+e₁) − (FS+e₂) = BS − FS（三誤差全消！）', 'green', 11);
        return svg(562, 258, s);
      })(),
      takeaways: [
        '前後視距相等一次消去三大系統誤差：視準軸誤差（i 角）、地球曲率與大氣折光差。',
        '實務另配合「搖尺取最小讀數」防標尺傾斜、「偶數測站」消兩支標尺之零點磨損差。',
      ],
    },
    {
      concept: '水準測量記錄表：高差法 (Rise & Fall Method) 雙重算術檢核',
      kind: 'diagram',
      title: '高差法（升降法）上下坡判別口訣與「三重算術檢核」邏輯流程圖',
      caption: '高差法直接以「後視 BS − 前視 FS」判斷前進地勢升降（正為升、負為降），並透過三組差值恆等式檢核每一筆中視與高程計算。',
      svg: (() => {
        let s = '';
        // Top Left: Uphill (Rise)
        s += rect(16, 14, 256, 124, { tone: 'green', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(144, 32, '上坡：BS ＞ FS ⇒ 升 (+Rise)', 'green', 11.5);
        s += polyline([[32, 114], [128, 114], [174, 88], [254, 88]], { tone: 'ink', w: 2 });
        s += line(52, 56, 236, 56, { tone: 'blue', dash: 'dash', w: 1.5 });
        s += rect(62, 56, 8, 58, { tone: 'blue', fill: 'blue', soft: true, w: 1.3 });
        s += rect(216, 56, 8, 32, { tone: 'green', fill: 'green', soft: true, w: 1.3 });
        s += text(96, 88, 'BS 大', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(174, 74, 'FS 小', { tone: 'green', size: 11, weight: 'bold' });
        s += text(144, 128, '前尺露短＝前面地面變高！', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });

        // Top Right: Downhill (Fall)
        s += rect(290, 14, 256, 124, { tone: 'red', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(418, 32, '下坡：BS ＜ FS ⇒ 降 (−Fall)', 'red', 11.5);
        s += polyline([[306, 86], [392, 86], [438, 114], [528, 114]], { tone: 'ink', w: 2 });
        s += line(326, 56, 512, 56, { tone: 'blue', dash: 'dash', w: 1.5 });
        s += rect(336, 56, 8, 30, { tone: 'blue', fill: 'blue', soft: true, w: 1.3 });
        s += rect(490, 56, 8, 58, { tone: 'red', fill: 'red', soft: true, w: 1.3 });
        s += text(364, 74, 'BS 小', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(448, 90, 'FS 大', { tone: 'red', size: 11, weight: 'bold' });
        s += text(418, 128, '前尺露長＝前面地面變低！', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });

        // Bottom: 3-way arithmetic verification
        s += rect(16, 152, 530, 88, { tone: 'violet', fill: 'violet', soft: true, rx: 8, w: 1.5 });
        s += text(281, 172, '高差法「三重算術檢核」黃金恆等式（連中視點一併檢核！）', { tone: 'violet', size: 12, weight: 'bold', anchor: 'middle' });
        s += box(32, 184, 138, 42, ['ΣBS − ΣFS'], { tone: 'blue', size: 12.5 });
        s += text(188, 210, '＝', { tone: 'ink', size: 18, weight: 'bold', anchor: 'middle' });
        s += box(206, 184, 150, 42, ['ΣRise − ΣFall'], { tone: 'green', size: 12.5 });
        s += text(374, 210, '＝', { tone: 'ink', size: 18, weight: 'bold', anchor: 'middle' });
        s += box(392, 184, 138, 42, ['H_終 − H_起'], { tone: 'red', size: 12.5 });
        return svg(562, 252, s);
      })(),
      takeaways: [
        '永遠牢記「尺讀數越小、地面越高」：後視減前視得正為升（＋Rise），得負為降（－Fall）。',
        '視線高法無法檢核中間點（IS）算錯，高差法則透過三式恆等可揪出每一列高程加減筆誤。',
      ],
    },
  ],

  'instrument-setup': [
    {
      concept: '儀器整置三大核心步驟 (對中、粗平、精平) SOP',
      kind: 'diagram',
      title: '經緯儀／全站儀「對中・粗平・精平」閉環迭代整置標準流程圖',
      caption: '儀器整置須依「架腳粗對中 → 伸縮腳架圓盒粗平 → 腳螺旋管氣泡精平 → 平移基座精對中」循環微調，直至兩者同時達標。',
      svg: (() => {
        let s = '';
        s += flow(16, 26, [
          ['① 腳架粗對中', '張開三腳架踩穩', '對點器概對測釘'],
          ['② 腳架圓盒粗平', '伸縮三支腳架腿', '使圓盒氣泡居中'],
          ['③ 腳螺旋精平', '平行 AB 兩螺旋', '轉 90° 調 C 居中'],
          ['④ 基座精對中', '微鬆中心固定螺', '只平移對準釘心'],
        ], { w: 118, h: 94, gap: 20, tones: ['blue', 'amber', 'green', 'violet'], size: 11 });

        // Iterative verification loop from Step 4 back to Step 3
        s += path('M 490,122 L 490,154 L 352,154 L 352,126', { tone: 'red', w: 2 });
        s += arrow(352, 134, 352, 122, { tone: 'red', w: 2, head: 7 });
        s += pill(421, 154, '覆核氣泡偏移即回步驟③微調', 'red', 10.5);

        // Bottom core purpose summary
        s += box(16, 178, 256, 56, [
          '定心（對中）唯一目標',
          '使儀器豎軸精確通過地面測站中心點',
        ], { tone: 'blue', size: 11 });
        s += box(288, 178, 260, 56, [
          '定平（整平）唯一目標',
          '使豎軸完全鉛垂（正倒鏡消不掉豎軸斜！）',
        ], { tone: 'green', size: 11 });
        return svg(564, 248, s);
      })(),
      takeaways: [
        '圓盒水準氣泡靠「伸縮腳架」粗平、管狀水準氣泡靠「腳螺旋」精平，步驟切忌顛倒。',
        '最後一步平移基座精對中時不可旋轉儀器，鎖緊後必再複查氣泡與對點器是否同步居中。',
      ],
    },
  ],

  'indirect-distance-elevation': [
    {
      concept: '不可達距離策略',
      kind: 'diagram',
      title: '跨河不可達點前方交會測量幾何配置與正弦定理求解圖',
      caption: '遇河川阻隔無法直接量距時，於近岸量測已知基線 AB = b 與兩底角 ∠A、∠B，即可藉正弦定理間接解出對岸點 C 之精確距離。',
      svg: (() => {
        let s = '';
        // River band in middle
        s += rect(16, 84, 336, 56, { tone: 'blue', fill: 'blue', soft: true, w: 1.2 });
        s += path('M 24,104 Q 70,96 116,104 T 208,104 T 300,104 T 346,104', { tone: 'blue', dash: 'dash', w: 1.1 });
        s += path('M 24,124 Q 70,116 116,124 T 208,124 T 300,124 T 346,124', { tone: 'blue', dash: 'dash', w: 1.1 });
        s += text(54, 117, '河川阻隔', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        // Triangle ABC: A(78, 198), B(304, 198), C(214, 42)
        const A: [number, number] = [78, 198];
        const B: [number, number] = [304, 198];
        const C: [number, number] = [214, 42];
        s += line(A[0], A[1], B[0], B[1], { tone: 'green', w: 3.2 });
        s += line(A[0], A[1], C[0], C[1], { tone: 'red', dash: 'dash', w: 2 });
        s += line(B[0], B[1], C[0], C[1], { tone: 'red', dash: 'dash', w: 2 });
        s += dot(A[0], A[1], 4.5, 'ink');
        s += dot(B[0], B[1], 4.5, 'ink');
        s += dot(C[0], C[1], 5, 'red');
        s += text(68, 212, 'A（架站）', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(312, 212, 'B（架站）', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(214, 28, '不可達目標點 C（對岸）', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Angles
        s += angle(A[0], A[1], 30, 0, 49, '∠A', { tone: 'amber', labelR: 44 });
        s += angle(B[0], B[1], 30, 120, 180, '∠B', { tone: 'amber', labelR: 44 });
        s += angle(C[0], C[1], 24, 229, 300, '∠C', { tone: 'violet', labelR: 38 });
        s += dim(A[0], 226, B[0], 226, '實測已知基線 AB = b', { offset: 0, tone: 'green', textOffset: 13 });

        // Right formula & geometry rules
        s += box(366, 22, 182, 62, [
          '① 先求對岸頂角',
          '∠C = 180° − ∠A − ∠B',
        ], { tone: 'violet', size: 11.5 });
        s += box(366, 94, 182, 72, [
          '② 正弦定理求對岸距',
          'AC = b · sinB / sinC',
          'BC = b · sinA / sinC',
        ], { tone: 'red', size: 11.5 });
        s += box(366, 176, 182, 58, [
          '圖形強度原則',
          '交會角 60° ≤ ∠C ≤ 120°',
          '（避免過銳角放大誤差）',
        ], { tone: 'amber', size: 11 });
        return svg(562, 250, s);
      })(),
      takeaways: [
        '前方交會法只需在安全岸側實量一條基線 b 與兩端水平角，即可用正弦定理算出跨河距離。',
        '佈設基線時應避免目標交會角 ∠C 過小（< 30°）或過大（> 150°），否則微小測角誤差會劇烈放大距離誤差。',
      ],
    },
  ],

  'traverse-surveying': [
    {
      concept: '角度閉合差平均分配與改正方位角計算步驟',
      kind: 'diagram',
      title: '四邊形閉合導線角度閉合差反號均分與方位角連續推算示範圖',
      caption: '確認角度閉合差 w_θ 未逾容許限差後，採反符號均分至每一測角，再以改正角連續推算各邊方位角並回推起始邊驗算。',
      svg: (() => {
        let s = '';
        // Left: 4-sided closed polygon example
        s += pill(134, 22, '四邊形閉合導線示範（n = 4）', 'blue', 11.5);
        const A: [number, number] = [66, 184];
        const B: [number, number] = [212, 184];
        const C: [number, number] = [226, 78];
        const D: [number, number] = [56, 88];
        s += polygon([A, B, C, D], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        for (const [p, lb, dx, dy] of [[A, 'A', -14, 14], [B, 'B', 14, 14], [C, 'C', 14, -8], [D, 'D', -14, -8]] as [[number, number], string, number, number][]) {
          s += dot(p[0], p[1], 4.5, 'ink');
          s += text(p[0] + dx, p[1] + dy, lb, { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        }
        // Correction tags inside each vertex
        s += text(88, 174, '−10″', { tone: 'red', size: 10.5, weight: 'bold' });
        s += text(174, 174, '−10″', { tone: 'red', size: 10.5, weight: 'bold' });
        s += text(186, 98, '−10″', { tone: 'red', size: 10.5, weight: 'bold' });
        s += text(74, 106, '−10″', { tone: 'red', size: 10.5, weight: 'bold' });
        s += text(140, 136, '理論內角和 360°', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(140, 224, '實測和 360°00′40″ ⇒ w_θ = +40″', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });

        // Right: 3-step SOP
        s += box(276, 18, 272, 60, [
          '① 檢核限差（未超限才准平差）',
          'w_θ = Σβ_測 − (n−2)×180° = +40″',
          '確認 |w_θ| ≤ ±c√n（超限必重測！）',
        ], { tone: 'amber', size: 11 });
        s += arrow(412, 80, 412, 92, { tone: 'muted', w: 1.6, head: 6 });

        s += box(276, 94, 272, 58, [
          '② 反符號平均分配各內角改正數',
          'v = −w_θ / n = −40″ / 4 = −10″',
          '改正後總和必精確等於 360°00′00″',
        ], { tone: 'red', size: 11 });
        s += arrow(412, 154, 412, 166, { tone: 'muted', w: 1.6, head: 6 });

        s += box(276, 168, 272, 66, [
          '③ 推算改正方位角並回算驗核',
          '由已知邊 φ_AB 逐站加減改正內角',
          '繞一圈推回起始邊 φ_AB 必分秒不差 ✓',
        ], { tone: 'green', size: 11 });
        return svg(564, 248, s);
      })(),
      takeaways: [
        '角度改正數永遠與閉合差 w_θ 相反符號：實測偏大（+）就每角扣減（−），實測偏小（−）就每角加上（+）。',
        '最後一步務必多推算一回起始邊方位角，若與原已知方位角完全一致即代表全程角度加減零錯誤。',
      ],
    },
  ],

  'coordinate-computation': [
    {
      concept: '閉合導線位置閉合差 (Closure Error) 與相對閉合差',
      kind: 'diagram',
      title: '閉合導線終點偏移向量（f_N・f_E・f_d）與相對閉合差 1/K 幾何圖解',
      caption: '繞行閉合導線一圈後，計算終點 A′ 未能精確重合起點 A 所產生的向量差即為位置閉合差 f_d，除以總邊長即得相對閉合差 1/K。',
      svg: (() => {
        let s = '';
        // Left: Traverse loop with gap at A -> A'
        s += pill(128, 22, '閉合導線未平差幾何缺口', 'blue', 11.5);
        s += polyline([[56, 178], [186, 194], [224, 96], [96, 62], [74, 156]], { tone: 'blue', w: 2 });
        s += dot(56, 178, 4.5, 'green');
        s += dot(74, 156, 4.5, 'red');
        s += arrow(56, 178, 74, 156, { tone: 'red', w: 2.2, head: 6 });
        s += text(44, 192, '起點 A', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(90, 152, 'A′', { tone: 'red', size: 11, weight: 'bold' });
        s += text(198, 206, 'B', { tone: 'ink', size: 11.5, weight: 'bold' });
        s += text(234, 96, 'C', { tone: 'ink', size: 11.5, weight: 'bold' });
        s += text(96, 52, 'D', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += circle(65, 167, 22, { tone: 'amber', dash: 'dash', w: 1.5 });
        s += arrow(88, 167, 246, 118, { tone: 'amber', dash: 'dash', w: 1.4, head: 6 });

        // Right: Zoomed error triangle & formulas
        s += rect(252, 16, 296, 218, { tone: 'amber', fill: 'paper', rx: 8, w: 1.5 });
        s += pill(400, 34, '放大檢視：位置閉合差直角三角形', 'amber', 11.5);
        const ax = 294;
        const ay = 136;
        const apx = 406;
        const apy = 66;
        s += arrow(ax, ay, apx, ay, { tone: 'blue', w: 2.2, label: '經距差 f_E = ΣΔE', labelPos: 'mid', labelOffset: [0, 16], labelSize: 11 });
        s += arrow(apx, ay, apx, apy, { tone: 'green', w: 2.2, label: '緯距差 f_N', labelPos: 'mid', labelOffset: [10, 4], labelSize: 11 });
        s += arrow(ax, ay, apx, apy, { tone: 'red', w: 2.6, label: 'f_d = √(f_N² + f_E²)', labelPos: 'mid', labelOffset: [-6, -10], labelSize: 11 });
        s += rightAngle(apx, ay, 180, 90, 9, 'muted');
        s += dot(ax, ay, 4.5, 'green');
        s += dot(apx, apy, 4.5, 'red');
        s += text(ax - 12, ay + 4, 'A', { tone: 'green', size: 12, weight: 'bold', anchor: 'end' });
        s += text(apx + 12, apy + 4, 'A′', { tone: 'red', size: 12, weight: 'bold' });

        s += box(268, 164, 264, 58, [
          '相對閉合差（導線精度指標）：',
          '1 / K = f_d / ΣS（分母 K 越大精度越高）',
          '例：f_d = 0.05 m、ΣS = 400 m ⇒ 1 / 8,000',
        ], { tone: 'violet', size: 11 });
        return svg(562, 248, s);
      })(),
      takeaways: [
        '閉合導線理論上 ΣΔN = 0、ΣΔE = 0，實際總和即分別為緯距與經距閉合差。',
        '相對閉合差一律化為「分子為 1 的分數 1/K」表示，K 值須大於規範限差（如 1/5,000）才可進入平差。',
      ],
    },
    {
      concept: '導線計算表 (Traverse Table) 7 步驟 SOP 實務',
      kind: 'diagram',
      title: '閉合導線坐標平差 7 步驟標準計算流程與四大檢核點圖解',
      caption: '導線計算表採七步驟串聯，並在角度和、閉合差精度、改正後緯經距和及終點回算坐標設下四道檢核關卡防杜算錯。',
      svg: (() => {
        let s = '';
        // Row 1: Steps 1 -> 2 -> 3 -> 4
        s += flow(16, 20, [
          ['① 角度平差', '算 w_θ 均分改正', '★檢核1：Σ=理論'],
          ['② 推算方位角', '逐邊加減改正角', '回推起算邊驗核'],
          ['③ 算未改 ΔN,ΔE', 'ΔN = S·cosφ', 'ΔE = S·sinφ'],
          ['④ 閉合差檢核', 'f_d = √(f_N²+f_E²)', '★檢核2：1/K 合格'],
        ], { w: 118, h: 78, gap: 20, tones: ['blue', 'blue', 'violet', 'amber'], size: 10.5 });

        // Turnaround connector Step 4 -> Step 5
        s += path('M 489,100 L 489,122 L 75,122 L 75,140', { tone: 'muted', w: 1.8 });
        s += arrow(75, 132, 75, 144, { tone: 'muted', w: 1.8, head: 7 });

        // Row 2: Steps 5 -> 6 -> 7
        s += flow(16, 146, [
          ['⑤ 羅盤儀法平差', '按邊長比 S_i/ΣS', '反號配賦 v_N, v_E'],
          ['⑥ 改正後緯經距', 'ΔN′=ΔN+v_N', '★檢核3：ΣΔ=0'],
          ['⑦ 累加推算坐標', 'N_B = N_A + ΔN′', '★檢核4：回起點 A'],
        ], { w: 162, h: 80, gap: 23, tones: ['green', 'green', 'red'], size: 11 });
        return svg(564, 244, s);
      })(),
      takeaways: [
        '步步有檢核是導線計算鐵則：第 1 步驗角度和、第 4 步驗 1/K、第 6 步驗 ΣΔN′ = ΣΔE′ = 0、第 7 步必回算起點坐標。',
        '羅盤儀法則假設測角與量距等權，直接依各邊長占總長比例反號配賦緯距與經距改正數。',
      ],
    },
  ],

  'area-and-error': [
    {
      concept: '倍經距法 (Double Meridian Distance, DMD Method) 面積計算',
      kind: 'diagram',
      title: '倍經距法（DMD）投影梯形有號面積加減與遞推公式幾何圖',
      caption: '過導線最西頂點建立參考子午線，將每邊兩端橫距之和定為倍經距 DMD，各邊乘上對應緯距 ΔN 後加總即得閉合面積之兩倍。',
      svg: (() => {
        let s = '';
        // Reference meridian through westernmost point A
        const xm = 68;
        s += line(xm, 24, xm, 224, { tone: 'ink', w: 2 });
        s += arrow(xm, 44, xm, 20, { tone: 'ink', w: 1.8, head: 7, label: '參考子午線 N', labelOffset: [8, 8], labelSize: 11 });

        // Vertices A(68,166), B(146,66), C(254,108), D(184,196)
        const A: [number, number] = [68, 166];
        const B: [number, number] = [146, 66];
        const C: [number, number] = [254, 108];
        const D: [number, number] = [184, 196];
        // Shaded positive (+ΔN) trapezoid for AB, negative (-ΔN) trapezoids for BC & CD
        s += area([[xm, B[1]], B, A], 'blue', true);
        s += area([[xm, B[1]], B, C, [xm, C[1]]], 'red', true, 0.35);
        // Polygon outline
        s += polygon([A, B, C, D], { tone: 'ink', fill: 'green', soft: true, w: 2.2 });
        // Horizontal projection dashed lines
        s += line(xm, B[1], B[0], B[1], { tone: 'muted', dash: 'dash', w: 1.2 });
        s += line(xm, C[1], C[0], C[1], { tone: 'muted', dash: 'dash', w: 1.2 });
        s += line(xm, D[1], D[0], D[1], { tone: 'muted', dash: 'dash', w: 1.2 });
        // Midpoint meridian distance M_BC
        const mbx = (B[0] + C[0]) / 2;
        const mby = (B[1] + C[1]) / 2;
        s += arrow(xm, mby, mbx, mby, { tone: 'amber', both: true, w: 1.6, head: 6, label: 'M₂ = ½ DMD₂', labelPos: 'mid', labelOffset: [0, -8], labelSize: 10.5 });

        for (const [p, lb, dx, dy] of [[A, 'A(最西)', -28, 4], [B, 'B', 0, -10], [C, 'C', 12, 4], [D, 'D', 10, 12]] as [[number, number], string, number, number][]) {
          s += dot(p[0], p[1], 4.2, 'ink');
          s += text(p[0] + dx, p[1] + dy, lb, { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        }
        s += text(164, 140, '實面積 A', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });

        // Right DMD recurrence & area formula cards
        s += box(286, 20, 260, 62, [
          '① 首邊與末邊規則（快速自檢）',
          '首邊：DMD₁ = ΔE₁',
          '末邊：DMD_n = −ΔE_n（必互為相反數 ✓）',
        ], { tone: 'blue', size: 11 });
        s += box(286, 92, 260, 62, [
          '② 任意邊遞推公式（三項相加）',
          'DMD_k = DMD_{k−1} + ΔE_{k−1} + ΔE_k',
          '（前邊倍經距 ＋ 前邊經距 ＋ 本邊經距）',
        ], { tone: 'amber', size: 11 });
        s += box(286, 164, 260, 62, [
          '③ 倍面積加總與最終面積',
          '2A = |Σ (DMD_i × ΔN_i)|',
          '切記最後要「除以 2」才得實面積 A！',
        ], { tone: 'green', size: 11 });
        return svg(562, 242, s);
      })(),
      takeaways: [
        'DMD 計算內建防呆檢核：推算到最後一條邊時，DMD_n 必等於 −ΔE_n，不符即代表中途加減筆誤。',
        '每邊的 DMD_i × ΔN_i 代表兩倍梯形有號面積，總和取絕對值後務必記得除以 2 才得真實面積。',
      ],
    },
  ],
};
