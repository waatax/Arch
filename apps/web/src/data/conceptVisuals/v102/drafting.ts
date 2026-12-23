import type { TopicVisualMap } from '../types';
import {
  angle, arrow, barChart, box, circle, dim, dot, flow, ground, hatchRect, line,
  path, pill, polar, polygon, polyline, rect, svg, text,
} from '../kit';

/** V10.2 製圖實習新增 28 幅專業教學向量圖解與數據圖表 */
export const draftingVisualsV102: TopicVisualMap = {
  'drafting-fundamentals': [
    {
      concept: '工程圖紙折疊成 A4 實作規則',
      kind: 'diagram',
      title: 'CNS A 系列圖紙對折面積階層（A0–A4）與裝訂圖框留白規範圖',
      caption: 'A0 (1.0 m²) 沿長邊連續對折依序得 A1–A4（長寬比恆為 √2 : 1）；裝訂式左側必留 25 mm 裝訂邊且標題欄折後朝外。',
      svg: (() => {
        let s = '';
        // A0 halving nested rectangle
        s += rect(26, 28, 240, 170, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += line(146, 28, 146, 198, { tone: 'ink', w: 1.6 });
        s += line(146, 113, 266, 113, { tone: 'ink', w: 1.4 });
        s += line(206, 113, 206, 198, { tone: 'ink', w: 1.2 });
        s += line(206, 155, 266, 155, { tone: 'ink', w: 1.2 });
        s += text(86, 118, 'A1 (594×841)', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(206, 74, 'A2 (420×594)', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(176, 160, 'A3', { tone: 'amber', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(236, 138, 'A4', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += rect(214, 164, 46, 26, { tone: 'red', fill: 'red', soft: true, w: 1.4 });
        s += text(237, 180, '標題欄', { tone: 'red', size: 9.5, weight: 'bold', anchor: 'middle' });
        // Title block margin spec
        s += rect(308, 28, 224, 152, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += rect(338, 42, 180, 124, { tone: 'blue', w: 1.6 });
        s += rect(446, 136, 72, 30, { tone: 'red', fill: 'red', soft: true, w: 1.5 });
        s += text(482, 154, '右下標題欄', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(323, 108, '25mm', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle', rotate: -90 });
        s += text(428, 38, '其餘三邊：A0–A2 留 15・A3/A4 留 10', { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(420, 196, '裝訂式折疊須留左側 25 mm 裝訂邊', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(552, 214, s);
      })(),
      takeaways: [
        'A0 面積恰等於 1.0 m²，相當於 16 張 A4。',
        '不論裝訂或不裝訂，折疊成品一律為 A4 且標題欄顯露於封面右下角。',
      ],
    },
    {
      concept: '建築工程圖號編碼體系',
      kind: 'diagram',
      title: 'CNS 11567 建築施工全套圖號專業前綴分類圖（A / S / E / P / F / M）',
      caption: '跨專業團隊以單一英文字母前綴統一管理數百張施工圖，加速建築、結構與機電管線互核套繪。',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['A 建築圖', '配置・平立剖', '門窗詳圖'],
          ['S 結構圖', '柱梁版配筋', '基礎大樣'],
          ['E / P 水電', '配電單線圖', '給排水昇位'],
          ['F / M 消空', '消防灑水', '空調風管'],
        ], { w: 118, h: 74, gap: 16, tones: ['blue', 'red', 'green', 'amber'], size: 11.5 });
        return svg(548, 114, s);
      })(),
      takeaways: [
        '看到圖號 A2-01 即為建築圖平面系列；S2-01 即為結構梁版配筋系列。',
        '標題欄內之圖號必須與目錄及詳圖索引圓圈編號一致。',
      ],
    },
  ],
  'drafting-instruments': [
    {
      concept: '鉛筆硬度等級（9H–6B）與製圖線層搭配',
      kind: 'diagram',
      title: '工程鉛筆硬度光譜（4H→2H→H/F→HB→B→2B）與建築製圖線層配對圖',
      caption: 'H 越硬越淡適合打底輔助線；HB–B 黑度適中專畫可見輪廓與工程字；2B 以上多用於徒手草圖陰影表現。',
      svg: (() => {
        let s = '';
        const grades: [string, string, 'blue' | 'green' | 'amber' | 'red', number][] = [
          ['4H–2H', '打底輔助線', 'blue', 24],
          ['H–F', '尺寸・虛線', 'green', 156],
          ['HB–B', '粗實線・寫字', 'amber', 288],
          ['2B–6B', '徒手草圖陰影', 'red', 420],
        ];
        s += arrow(24, 34, 536, 34, { tone: 'ink', both: true, w: 2 });
        s += text(24, 22, '← 越硬越淡 (Hard)', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(536, 22, '越軟越黑 (Black) →', { tone: 'red', size: 11, weight: 'bold', anchor: 'end' });
        for (const [g, u, tone, x] of grades) {
          s += box(x, 54, 118, 62, [g, u], { tone, size: 12 });
        }
        s += text(280, 140, '運筆原則：筆桿微傾 60° 邊畫邊勻速旋轉，維持等線寬與整潔', { tone: 'muted', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(556, 158, s);
      })(),
      takeaways: [
        '打底輔助線用 2H–4H 輕畫可省去繁雜擦拭；最後定稿才用 HB/B 加深輪廓。',
        '水平線由左向右拉、垂直線靠三角板由下往上拉。',
      ],
    },
    {
      concept: '丁字尺、平行尺、分規與針筆保養禁忌',
      kind: 'diagram',
      title: '一對標準三角板（45° 與 30°/60°）組合繪製 15° 倍數斜角幾何圖',
      caption: '將 45° 三角板與 30°–60° 三角板緊靠丁字尺上緣貼合，可直接精準畫出 15°、30°、45°、60°、75°、105° 等所有 15° 倍數角。',
      svg: (() => {
        let s = '';
        const cx = 190, cy = 176;
        s += line(24, cy, 376, cy, { tone: 'ink', w: 2.4 });
        s += text(36, cy + 16, '丁字尺上緣 (0° / 180° 基準)', { tone: 'muted', size: 10.5 });
        for (const deg of [15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165]) {
          const [x2, y2] = polar(cx, cy, 136, deg);
          const hi = deg === 15 || deg === 75 || deg === 105;
          s += line(cx, cy, x2, y2, { tone: hi ? 'red' : 'blue', w: hi ? 2.2 : 1.3, dash: hi ? undefined : 'dash' });
          const [lx, ly] = polar(cx, cy, 150, deg);
          s += text(lx, ly, `${deg}°`, { tone: hi ? 'red' : 'muted', size: hi ? 11 : 10, weight: hi ? 'bold' : 'normal', anchor: 'middle', baseline: 'middle' });
        }
        s += box(374, 34, 170, 128, ['組合公式範例', '• 45° − 30° = 15°', '• 45° + 30° = 75°', '• 60° + 45° = 105°', '✕ 無法直接畫出', '  20°、50°、110°！'], { tone: 'amber', size: 11.5 });
        return svg(558, 202, s);
      })(),
      takeaways: [
        '凡為 15° 整數倍皆可用一對三角板組合；非 15° 倍數（如 25°、110°）須用量角器。',
        '比例尺嚴禁靠邊畫線或當切割尺，以免磨毀精密刻度邊。',
      ],
    },
  ],
  'lines-and-lettering': [
    {
      concept: '線條重疊優先順序與虛線交接六大畫法',
      kind: 'diagram',
      title: 'CNS 虛線交接正確畫法對照（T/L 型實接 vs 同軸延長留 1 mm 空隙）',
      caption: '虛線遇實線垂直 T 字或轉角須實質接觸；唯有當虛線作為實線之「同軸延長」時，交界處必留微小空隙區隔可見與隱藏。',
      svg: (() => {
        let s = '';
        // 1. T junction contact
        s += box(16, 12, 166, 24, '✓ T 型相交：須相接', { tone: 'green', size: 11.5 });
        s += line(52, 54, 52, 138, { tone: 'ink', w: 2.6 });
        s += line(52, 96, 152, 96, { tone: 'blue', dash: 'hidden', w: 2 });
        s += dot(52, 96, 3.5, 'green');
        // 2. Corner contact
        s += box(198, 12, 166, 24, '✓ 轉角相交：劃段相接', { tone: 'green', size: 11.5 });
        s += line(236, 132, 324, 132, { tone: 'blue', dash: 'hidden', w: 2 });
        s += line(236, 132, 236, 60, { tone: 'blue', dash: 'hidden', w: 2 });
        s += dot(236, 132, 3.5, 'green');
        // 3. Collinear extension gap!
        s += box(380, 12, 174, 24, '✓ 同線延長：交界留縫', { tone: 'red', size: 11.5 });
        s += line(396, 96, 464, 96, { tone: 'ink', w: 2.8 });
        s += line(476, 96, 542, 96, { tone: 'blue', dash: 'hidden', w: 2 });
        s += circle(470, 96, 9, { tone: 'red', dash: 'dot', w: 1.4 });
        s += text(470, 122, '必留 ~1 mm 空隙', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += pill(286, 162, '重疊優先順序：粗實線 > 虛線 > 割面線 > 中心線 > 折斷線 > 尺寸界線', 'violet', 11.5);
        return svg(568, 186, s);
      })(),
      takeaways: [
        '實線與虛線重疊在同一直線時只畫粗實線。',
        '兩條中心線相交於圓心處應以長劃十字相交，不可讓空隙落在圓心。',
      ],
    },
    {
      concept: 'CNS 工程字法比例與建築圖字高階層',
      kind: 'diagram',
      title: 'CNS 建築圖字高階層與中文方形／長形（3:4）及英文 75° 斜體規範',
      caption: '全圖字體建立視覺階層：圖名最大（7–10 mm）、空間名次之（5 mm）、尺寸數字最小（2.5–3.5 mm），筆寬約為字高 1/10。',
      svg: (() => {
        let s = '';
        s += box(18, 22, 162, 120, ['中文等線體字寬比', '方形：寬 = 高 (1:1)', '長形：寬 = 3/4 高', '寬形：寬 = 4/3 高'], { tone: 'blue', size: 11.5 });
        // 75 deg italic visual
        s += line(226, 128, 354, 128, { tone: 'muted', w: 1.4 });
        s += line(260, 128, 286, 36, { tone: 'red', w: 2.4 });
        s += line(260, 128, 260, 36, { tone: 'muted', dash: 'dash', w: 1.2 });
        s += angle(260, 128, 38, 0, 75, '75°', { tone: 'red', labelR: 52 });
        s += text(312, 76, 'A B 1 2', { tone: 'red', size: 16, weight: 'bold', italic: true });
        s += text(290, 148, '英文數字斜體右傾 75°', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(374, 22, 170, 120, ['建議建築圖字高', '圖名標題：7–10 mm', '空間房名：5.0 mm', '尺寸數字：2.5–3.5 mm', '筆畫粗細 ≈ 字高 1/10'], { tone: 'green', size: 11.5 });
        return svg(560, 164, s);
      })(),
      takeaways: [
        '同張圖面英文數字不可混用直體與 75° 斜體。',
        '尺寸數字絕不可壓在中心線、剖面線或輪廓線上。',
      ],
    },
  ],
  'scale': [
    {
      concept: '比例尺平方律',
      kind: 'chart',
      title: '常用建築比例尺「圖上 1 cm² 對應實地面積（m²）」平方倍率柱狀圖',
      caption: '比例尺分母 M 放大為 2 倍，圖上 1 cm² 對應實地面積放大 4 倍（1:100 → 1 m²；1:200 → 4 m²；1:500 → 25 m²）。',
      svg: barChart({
        w: 520, h: 255,
        categories: ['1 : 50', '1 : 100', '1 : 200', '1 : 300', '1 : 500'],
        series: [{ name: '圖上 1 cm² 代表實地面積 (m²)', tone: 'blue', values: [0.25, 1, 4, 9, 25] }],
        y: { min: 0, max: 28, ticks: [0, 5, 10, 15, 20, 25], label: '實地面積 (m² / 圖上 cm²)' },
        values: true,
      }),
      table: {
        headers: ['圖紙比例尺 1:M', '圖上 1 cm = 實地長', '圖上 1 cm² = 實地面積', '常見對應圖說'],
        rows: [
          ['1 : 50', '0.5 m', '0.25 m²', '詳細平面、樓梯大樣'],
          ['1 : 100', '1.0 m', '1.00 m²', '標準建築平立剖面圖'],
          ['1 : 200', '2.0 m', '4.00 m²', '大型公建平面、全區配置'],
          ['1 : 300', '3.0 m', '9.00 m²', '大型廠房與社區配置'],
          ['1 : 500', '5.0 m', '25.00 m²', '都市地籍圖與基地配置'],
        ],
      },
      takeaways: [
        '面積換算速記：圖上 1 cm² = (M / 100)² 平方公尺。',
        '圖上標註之尺寸數字永遠標寫「實物實際尺寸」，不隨縮小比例更動。',
      ],
    },
  ],
  'geometric-constructions': [
    {
      concept: '圓弧相切作圖鐵則',
      kind: 'diagram',
      title: '連接圓弧外切（R₁+R）與內切（|R₂−R|）圓心軌跡與連心線切點定位圖',
      caption: '以已知半徑 R 的圓弧同時外切圓 O₁、內切圓 O₂：兩同心軌跡圓交點即所求圓心 O，切點 T₁、T₂ 必落在連心線上！',
      svg: (() => {
        let s = '';
        const o1x = 126, o1y = 136, r1 = 44;
        const o2x = 344, o2y = 136, r2 = 58;
        const ox = 216, oy = 68;
        s += circle(o1x, o1y, r1, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += circle(o2x, o2y, r2, { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += dot(o1x, o1y, 3.5, 'blue'); s += text(o1x, o1y + 16, 'O₁ (R₁)', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += dot(o2x, o2y, 3.5, 'green'); s += text(o2x, o2y + 16, 'O₂ (R₂)', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Center O & lines of centers
        s += dot(ox, oy, 4.5, 'red'); s += text(ox, oy - 12, '所求圓心 O', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += line(o1x, o1y, ox, oy, { tone: 'red', dash: 'dash', w: 1.5 });
        s += line(ox, oy, o2x + 36, o2y + 20, { tone: 'red', dash: 'dash', w: 1.5 });
        s += text(152, 88, 'R₁ + R', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(286, 86, '|R₂ − R|', { tone: 'green', size: 11, weight: 'bold' });
        s += box(422, 34, 130, 138, ['切點定位兩則', '1. 線圓相切：', '   圓心作垂足', '2. 圓圓相切：', '   必在連心線', '   或其延長線上'], { tone: 'amber', size: 11 });
        return svg(566, 210, s);
      })(),
      takeaways: [
        '外切圓心距相加（R₁ + R）；內切圓心距相減（|R₂ − R|）。',
        '必先定出切點 T₁、T₂ 再以圓規描粗連接弧，接縫才會平滑無階差。',
      ],
    },
    {
      concept: '建築常用幾何曲線',
      kind: 'diagram',
      title: '四大建築幾何曲線（橢圓、拋物線、雙曲線、漸開線）定義速查圖',
      caption: '將四種常考工程曲線的幾何軌跡定義與建築結構實例一次串聯。',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['橢圓 Ellipse', 'PF₁ + PF₂ = 2a', '四心近似法畫等角圓'],
          ['拋物線 Parabola', 'PF = 點到準線距', '均布荷載受壓拱橋'],
          ['雙曲線 Hyperbola', '|PF₁ − PF₂| = 2a', '路思義教堂薄殼曲面'],
          ['漸開線 / 擺線', '張緊弦展開 / 圓滾動', '齒輪廓 / 優雅橋拱'],
        ], { w: 122, h: 86, gap: 14, tones: ['blue', 'green', 'violet', 'amber'], size: 11 });
        return svg(554, 124, s);
      })(),
      takeaways: [
        '等角立體圖中的圓形必以「四心近似橢圓法」繪製。',
        '正六邊形每邊長恰等於其外接圓半徑 R。',
      ],
    },
  ],
  'orthographic-projection': [
    {
      concept: '第一角法 vs 第三角法位置與符號',
      kind: 'diagram',
      title: '第三角法 vs 第一角法視圖配置與標準投影符號對照',
      caption: '第三角法「俯在上、右在右」，截頭圓錐符號的同心圓位於小頭側；第一角法視圖位置上下左右全數對調。',
      svg: (() => {
        let s = '';
        // 3rd Angle (Left)
        s += box(16, 12, 248, 24, '第三角法（教學與考題常用）', { tone: 'green', size: 11.5 });
        s += box(54, 48, 72, 40, '俯視 (上)', { tone: 'blue', size: 11 });
        s += box(54, 98, 72, 40, '正視 (主)', { tone: 'green', size: 11 });
        s += box(136, 98, 72, 40, '右視 (右)', { tone: 'amber', size: 11 });
        // 3rd angle symbol: circle left, cone small-end facing left
        s += circle(84, 174, 18, { tone: 'ink', w: 1.8 }); s += circle(84, 174, 9, { tone: 'ink', w: 1.5 });
        s += polygon([[124, 165], [168, 156], [168, 192], [124, 183]], { tone: 'ink', w: 1.8 });
        s += line(58, 174, 178, 174, { tone: 'muted', dash: 'center', w: 1.1 });
        s += text(214, 178, '小頭朝圓', { tone: 'green', size: 11, weight: 'bold' });
        // 1st Angle (Right)
        s += box(292, 12, 248, 24, '第一角法（歐規 ISO 常見）', { tone: 'violet', size: 11.5 });
        s += box(332, 48, 72, 40, '右視 (左)', { tone: 'amber', size: 11 });
        s += box(414, 48, 72, 40, '正視 (主)', { tone: 'violet', size: 11 });
        s += box(414, 98, 72, 40, '俯視 (下)', { tone: 'blue', size: 11 });
        // 1st angle symbol: cone big-end facing circle
        s += polygon([[346, 165], [390, 156], [390, 192], [346, 183]], { tone: 'ink', w: 1.8 });
        s += circle(428, 174, 18, { tone: 'ink', w: 1.8 }); s += circle(428, 174, 9, { tone: 'ink', w: 1.5 });
        s += line(336, 174, 454, 174, { tone: 'muted', dash: 'center', w: 1.1 });
        s += text(496, 178, '大頭朝圓', { tone: 'violet', size: 11, weight: 'bold' });
        return svg(556, 206, s);
      })(),
      takeaways: [
        '第三角法順序：觀察者 → 投影面 → 物體；看哪一面就畫在哪一側。',
        '三視圖對齊鐵則：長對正、高平齊、寬相等（45° 折線傳遞深度）。',
      ],
    },
    {
      concept: '方塊堆疊三視圖還原法',
      kind: 'diagram',
      title: '方塊堆疊「俯視高度矩陣法」：一步求出最少與最多立方體塊數',
      caption: '在俯視格填寫各柱高：空位必為 0，前視每欄取欄最大值、右視每列由前向後取列最大值，交集高點優先合用得最少塊數。',
      svg: (() => {
        let s = '';
        // Min matrix 3x3
        s += text(124, 24, '最少配置矩陣（總計 12 塊）', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        const minM = [[2, 1, 3], [1, 1, 0], [1, 2, 1]];
        minM.forEach((row, r) => row.forEach((v, c) => {
          s += rect(52 + c * 48, 38 + r * 44, 48, 44, { tone: v ? 'blue' : 'muted', fill: v ? 'blue' : 'paper', soft: true, w: 1.6 });
          s += text(76 + c * 48, 65 + r * 44, v ? String(v) : '空', { tone: v ? 'ink' : 'muted', size: 15, weight: 'bold', anchor: 'middle' });
        }));
        s += text(76, 186, '2', { tone: 'red', size: 13, weight: 'bold', anchor: 'middle' });
        s += text(124, 186, '2', { tone: 'red', size: 13, weight: 'bold', anchor: 'middle' });
        s += text(172, 186, '3', { tone: 'red', size: 13, weight: 'bold', anchor: 'middle' });
        s += text(124, 206, '前視欄高最大值 (2, 2, 3)', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(214, 64, '後列 max=3', { tone: 'green', size: 11, weight: 'bold' });
        s += text(214, 108, '中列 max=1', { tone: 'green', size: 11, weight: 'bold' });
        s += text(214, 152, '前列 max=2', { tone: 'green', size: 11, weight: 'bold' });
        s += box(316, 40, 224, 138, ['解題兩套口訣', '• 最多塊：每佔有格填', '  min(欄高, 列高)', '• 最少塊：佔有格先全填 1，', '  共用最高值優先置交點！', '• 必核對右視「前→後」順序'], { tone: 'violet', size: 11.5 });
        return svg(554, 218, s);
      })(),
      takeaways: [
        '俯視無方格處為絕對空位（0），任何時候都不可偷補方塊。',
        '務必看清題目問的是「最少殘留數」還是「最多掉落數（如 27 − 12 = 15）」。',
      ],
    },
  ],
  'auxiliary-views': [
    {
      concept: '正垂面、單斜面與複斜面的三視圖外觀特徵',
      kind: 'diagram',
      title: '正垂面、單斜面與複斜面三視圖顯像與求真形次數對照圖',
      caption: '只要能在某一視圖找到該平面的「邊視直線」，平行該直線投 1 次輔助視圖即可得真形；複斜面無邊視則需 2 次輔助。',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['正垂面 (平行 1 主面)', '1 面真形 + 2 面邊視', '需要 0 次輔助視圖'],
          ['單斜面 (垂直 1 主面)', '1 面斜線邊視 + 2 面縮小', '需要 1 次輔助視圖'],
          ['複斜面 (斜交 3 主面)', '3 主視圖全是縮小類似形', '需要 2 次輔助視圖'],
        ], { w: 164, h: 86, gap: 16, tones: ['green', 'blue', 'red'], size: 11.5 });
        return svg(544, 124, s);
      })(),
      takeaways: [
        '求任意平面真形的前提是視線必須「垂直」於該平面（即投影面平行於其邊視線）。',
        '複斜面第一次輔助先讓面上一直線縮成點得邊視，第二次輔助再求真形。',
      ],
    },
    {
      concept: '輔助視圖距離轉移鐵律',
      kind: 'diagram',
      title: '輔助視圖「隔一視圖同距離（d₁ = d₁′）」基準折線轉移圖解',
      caption: '由前視圖 F 垂直單斜面邊視投出一次輔助視圖 1 時，各點距折線 F/1 的距離必直接從「隔一張」的俯視圖 T 量取！',
      svg: (() => {
        let s = '';
        // Fold line T/F
        s += line(36, 98, 260, 98, { tone: 'ink', dash: 'center', w: 1.6 });
        s += text(42, 90, 'T (俯視)', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(42, 114, 'F (前視)', { tone: 'ink', size: 11, weight: 'bold' });
        // Point in Top view at dist d from T/F
        s += rect(116, 44, 72, 34, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += dim(110, 44, 110, 98, '深度 d', { offset: -12, tone: 'red' });
        // Edge view in Front view
        s += line(116, 178, 188, 126, { tone: 'ink', w: 3.2 });
        s += line(116, 78, 116, 178, { tone: 'muted', dash: 'dot', w: 1.2 });
        s += line(188, 78, 188, 126, { tone: 'muted', dash: 'dot', w: 1.2 });
        // Fold line F/1 parallel to edge view
        s += line(206, 198, 314, 120, { tone: 'green', dash: 'center', w: 1.8 });
        s += text(318, 122, '折線 F/1', { tone: 'green', size: 11, weight: 'bold' });
        // Auxiliary view 1
        s += polygon([[284, 198], [356, 146], [386, 188], [314, 240]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += text(336, 196, '真形 (視圖 1)', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(374, 32, 168, 92, ['隔一視圖鐵律', '視圖 1 與 T 都相鄰於 F', '→ 距離 d 必相等！', '近折線者仍近折線'], { tone: 'red', size: 11 });
        return svg(556, 250, s);
      })(),
      takeaways: [
        '投影線永遠垂直於新折線；量取距離永遠跳過相鄰圖去再上一張量。',
        '邊的個數與頂點連接順序在輔助視圖中維持不變。',
      ],
    },
  ],
  'sectional-views': [
    {
      concept: '建築剖面圖「割到畫粗、背後畫細」與常見不剖物件規定',
      kind: 'diagram',
      title: '建築剖面景深層次圖：割面切過 RC 結構（粗線＋剖面）vs 後方大梁門窗（細線不剖）',
      caption: '割線切到之小梁與樓板繪粗實線並填 RC 剖面符號；位於割線後方可見之大梁與門窗只畫中細輪廓投影，絕不填剖面線！',
      svg: (() => {
        let s = '';
        // Cut slab + small beam (thick + hatched)
        s += rect(46, 46, 310, 20, { tone: 'ink', fill: 'blue', soft: true, w: 2.8 });
        s += rect(176, 66, 36, 32, { tone: 'ink', fill: 'blue', soft: true, w: 2.8 });
        s += hatchRect(46, 46, 310, 20, { spacing: 8, tone: 'blue' });
        s += hatchRect(176, 66, 36, 32, { spacing: 7, tone: 'blue' });
        // Background deeper girder (thin, no hatch)
        s += rect(46, 66, 310, 56, { tone: 'muted', w: 1.3 });
        // Background window
        s += rect(238, 134, 92, 54, { tone: 'muted', fill: 'paper', w: 1.3 });
        s += line(284, 134, 284, 188, { tone: 'muted', w: 1.2 });
        s += arrow(226, 86, 214, 86, { tone: 'red', w: 2, label: '切到小梁：粗線', labelPos: 'start', labelOffset: [8, -2] });
        s += arrow(366, 108, 356, 108, { tone: 'blue', w: 2, label: '背後深梁 (細線投影不剖)', labelPos: 'start', labelOffset: [8, 2] });
        s += text(284, 165, '背後開窗投影', { tone: 'muted', size: 10.5, anchor: 'middle' });
        return svg(554, 204, s);
      })(),
      takeaways: [
        '割面箭頭指向眼睛觀看方向，前後物件遮擋關係必依平面圖確認。',
        '實心軸、螺栓、鍵與肋遭縱向剖切時慣用「不畫剖面線」。',
      ],
    },
    {
      concept: '五大剖視圖型式選用',
      kind: 'diagram',
      title: '半剖視圖（中心線分界）與階梯轉折剖面（視圖內不畫轉折線）規範圖',
      caption: '半剖視圖限用於對稱物件，左右以細中心線分界；階梯剖割面可 90° 轉折切過多個開口，剖面圖上不畫割面轉折界線。',
      svg: (() => {
        let s = '';
        // Half section
        s += box(16, 12, 244, 24, '半剖視圖：中心線分隔內外', { tone: 'blue', size: 11.5 });
        s += rect(52, 56, 86, 106, { tone: 'ink', fill: 'paper', w: 2 });
        s += rect(138, 56, 86, 106, { tone: 'ink', fill: 'blue', soft: true, w: 2 });
        s += hatchRect(138, 56, 86, 106, { spacing: 9, tone: 'blue' });
        s += rect(158, 84, 46, 52, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += line(138, 42, 138, 176, { tone: 'red', dash: 'center', w: 1.8 });
        s += text(95, 114, '外觀半側', { tone: 'muted', size: 11, anchor: 'middle' });
        s += text(138, 190, '以細鏈線分界（禁粗實線）', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        // Stepped section
        s += box(288, 12, 250, 24, '階梯剖面：割面可轉 90°', { tone: 'green', size: 11.5 });
        s += rect(316, 56, 194, 106, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += circle(362, 86, 14, { tone: 'blue', fill: 'blue', soft: true });
        s += circle(464, 130, 16, { tone: 'green', fill: 'green', soft: true });
        s += polyline([[296, 86], [412, 86], [412, 130], [526, 130]], { tone: 'red', dash: 'center', w: 2.2 });
        s += text(413, 190, '剖面視圖上「不畫」中間轉折線', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(554, 204, s);
      })(),
      takeaways: [
        '半剖視圖之外形半側通常省略隱藏虛線以保持畫面清晰。',
        '旋轉剖面原地旋轉 90° 並以「細實線」繪出外框。',
      ],
    },
  ],
  'dimensioning-and-symbols': [
    {
      concept: '建築平面「三道尺寸線」標註規範',
      kind: 'diagram',
      title: '建築平面圖外圍「三道尺寸線」由內向外標準排列藍圖示意',
      caption: '由牆邊向外依序標註：第一道細部開口 → 第二道柱心軸距 → 第三道建築全總長，小在內、大在外絕不交叉。',
      svg: (() => {
        let s = '';
        // Building wall elevation top edge
        s += rect(80, 128, 380, 24, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        s += rect(154, 128, 72, 24, { tone: 'blue', fill: 'paper', w: 1.8 });
        s += text(190, 144, 'W1 窗', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += rect(308, 128, 84, 24, { tone: 'blue', fill: 'paper', w: 1.8 });
        s += text(350, 144, 'W2 窗', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        // 3 tiers of dimensions
        s += dim(80, 102, 154, 102, '150', { tone: 'blue' });
        s += dim(154, 102, 226, 102, '150', { tone: 'blue' });
        s += dim(226, 102, 308, 102, '180', { tone: 'blue' });
        s += dim(308, 102, 392, 102, '180', { tone: 'blue' });
        s += dim(392, 102, 460, 102, '140', { tone: 'blue' });
        s += text(470, 106, '① 細部', { tone: 'blue', size: 11, weight: 'bold' });
        s += dim(80, 68, 270, 68, '400 (柱心跨距)', { tone: 'green' });
        s += dim(270, 68, 460, 68, '400 (柱心跨距)', { tone: 'green' });
        s += text(470, 72, '② 柱心', { tone: 'green', size: 11, weight: 'bold' });
        s += dim(80, 34, 460, 34, '800 (建築總長)', { tone: 'red' });
        s += text(470, 38, '③ 總長', { tone: 'red', size: 11, weight: 'bold' });
        return svg(542, 174, s);
      })(),
      takeaways: [
        '三道尺寸由內至外固定為「細部 → 柱心 → 總長」，各道間隔約 7–10 mm。',
        '水平尺寸數字置線上、垂直尺寸數字置線左且字頭朝左。',
      ],
    },
    {
      concept: 'CNS 11567 建築製圖常考符號前綴與防火門窗標示解讀',
      kind: 'diagram',
      title: '現行防火門窗性能標示（f(60A) vs f(60/30A) vs f(60B)）分欄辨識圖',
      caption: '前數為防火時效、後數為阻熱時效；A 類具備阻熱性能、B 類僅具防火時效不保證阻熱性。',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['f(60A)', '防火 60 分鐘', '阻熱 60 分鐘 ✓', '安全梯間常用'],
          ['f(60/30A)', '防火 60 分鐘', '阻熱 30 分鐘 ✓', '雙時效分標'],
          ['f(60B)', '防火 60 分鐘', '不具阻熱性 ✕', '僅阻火焰穿透'],
        ], { w: 162, h: 100, gap: 18, tones: ['green', 'blue', 'amber'], size: 11.5 });
        return svg(544, 140, s);
      })(),
      takeaways: [
        '現行法規已刪除舊「甲／乙種防火門」稱呼，改採時效＋A/B 阻熱性能標示。',
        '符號前綴 Ø(直徑)、R(半徑)、□(正方形)、@(等間距)、t(厚度) 一律寫於數字前。',
      ],
    },
  ],
  'architectural-plan': [
    {
      concept: '樓梯平面圖表現法',
      kind: 'diagram',
      title: '樓梯平面 150 cm 水平切斷折線與踢面 R / 踏面 T 級數關係（n_T = n_R − 1）',
      caption: '平面圖於距樓板 120–150 cm 處以斜折斷線切斷樓梯；單跑直梯最後一階踏上樓板面，故踏面格數恆比踢面數少 1。',
      svg: (() => {
        let s = '';
        // Stair side profile showing R and T count
        s += polyline([[40, 156], [40, 128], [82, 128], [82, 100], [124, 100], [124, 72], [166, 72], [166, 44], [228, 44]], { tone: 'blue', w: 2.6 });
        s += text(61, 143, 'T₁', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(103, 115, 'T₂', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(145, 87, 'T₃', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(198, 36, '2FL 樓板', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        for (const [i, [x, y]] of ([[32, 144], [74, 116], [116, 88], [158, 60]] as [number, number][]).entries()) {
          s += text(x, y, `R${i + 1}`, { tone: 'red', size: 10.5, weight: 'bold', anchor: 'end' });
        }
        s += text(130, 180, '4 個踢面 (R) → 只有 3 個踏面 (T)', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Stair plan with 45 deg break line + UP arrow
        s += rect(296, 44, 210, 96, { tone: 'ink', fill: 'paper', w: 1.8 });
        for (let i = 1; i <= 5; i++) s += line(296 + i * 24, 44, 296 + i * 24, 140, { tone: 'blue', w: 1.3 });
        s += line(406, 146, 456, 38, { tone: 'red', w: 2.2 });
        s += arrow(308, 92, 412, 92, { tone: 'green', w: 2.2, label: 'UP', labelOffset: [6, 4] });
        s += dot(308, 92, 4, 'green');
        s += text(402, 180, '斜折斷線切於 120–150 cm 處', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(540, 200, s);
      })(),
      takeaways: [
        '單跑直梯踏面數 = 踢面數 − 1；雙跑折返梯每跑各減 1 並加設中間休息平台。',
        '舒適步距公式 2R + T ≈ 60–65 cm。',
      ],
    },
    {
      concept: '平面門窗符號大檢閱',
      kind: 'diagram',
      title: '常見門窗「平面圖例 ↔ 立面開啟符號」雙向對應圖表',
      caption: '統測專二常考由平面門窗符號判斷立／剖面開窗型式，熟記單開、橫拉、固定與中軸窗的雙視圖對應。',
      svg: (() => {
        let s = '';
        // 1. Single swing door
        s += box(14, 12, 122, 22, '單開平開門', { tone: 'blue', size: 11 });
        s += line(36, 98, 36, 48, { tone: 'ink', w: 2.4 });
        s += path('M36,48 A50,50 0 0 1 86,98', { tone: 'blue', dash: 'dash', w: 1.6 });
        s += line(36, 98, 108, 98, { tone: 'muted', w: 1.2 });
        // 2. Sliding window
        s += box(150, 12, 122, 22, '橫拉窗 (平面)', { tone: 'green', size: 11 });
        s += rect(166, 66, 90, 18, { tone: 'ink', w: 1.5 });
        s += line(170, 72, 218, 72, { tone: 'green', w: 2.2 });
        s += line(206, 78, 252, 78, { tone: 'green', w: 2.2 });
        s += arrow(188, 106, 232, 106, { tone: 'green', both: true, w: 1.6, label: '立面 ↔', labelPos: 'mid', labelOffset: [0, 18] });
        // 3. Casement/Awning
        s += box(286, 12, 122, 22, '推開窗 (立面)', { tone: 'amber', size: 11 });
        s += rect(316, 46, 62, 74, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += polyline([[378, 46], [316, 83], [378, 120]], { tone: 'amber', dash: 'dash', w: 1.6 });
        // 4. Pivot window
        s += box(422, 12, 122, 22, '中軸旋轉窗', { tone: 'violet', size: 11 });
        s += rect(452, 46, 62, 74, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += line(483, 42, 483, 124, { tone: 'violet', dash: 'center', w: 1.6 });
        s += polyline([[452, 62], [514, 104]], { tone: 'violet', dash: 'dash', w: 1.4 });
        return svg(558, 144, s);
      })(),
      takeaways: [
        '平面 90° 弧線明確交代開門方向（內開／外開、左開／右開）。',
        '固定窗無任何開啟箭頭或斜虛線，橫拉窗立面標雙向水平箭頭。',
      ],
    },
  ],
  'architectural-elevation': [
    {
      concept: '立面命名雙制度（方位法 vs 道路入口法）與外牆高程符號',
      kind: 'diagram',
      title: '建築立面標高層級系統（GL → 1FL → 2FL → RFL → PAR）與坡度表示圖',
      caption: '立面底部 GL 以特粗實線強調建築落地感，右側依序標出各層裝修完成面 FL 與女兒牆高度，斜屋頂加註坡度直角符號。',
      svg: (() => {
        let s = '';
        s += line(36, 182, 420, 182, { tone: 'ink', w: 3.6 });
        // Building elevation silhouette
        s += rect(88, 86, 200, 96, { tone: 'ink', fill: 'blue', soft: true, w: 2 });
        s += polygon([[76, 86], [188, 34], [300, 86]], { tone: 'amber', fill: 'amber', soft: true, w: 2 });
        // Slope symbol
        s += polyline([[218, 44], [254, 44], [254, 60]], { tone: 'red', w: 1.6 });
        s += text(236, 38, '10', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(262, 55, '4', { tone: 'red', size: 10.5, weight: 'bold' });
        // Level markers on right
        const lvls: [number, string, 'ink' | 'blue' | 'green' | 'amber'][] = [
          [182, 'GL ±0（地盤基準）', 'ink'],
          [166, '1FL +45（防積水抬高）', 'green'],
          [126, '2FL +365', 'blue'],
          [86, 'RFL +685（屋頂簷口）', 'amber'],
        ];
        for (const [y, lbl, tone] of lvls) {
          s += line(294, y, 366, y, { tone, dash: 'dash', w: 1.2 });
          s += dot(366, y, 3.8, tone);
          s += text(376, y + 4, lbl, { tone, size: 11, weight: 'bold' });
        }
        return svg(540, 202, s);
      })(),
      takeaways: [
        '「南向立面」指面向南方（由南往北看）的建築立面。',
        '斜坡三標示法可互換：1:50 = 2% = tan⁻¹(0.02) ≈ 1.15°。',
      ],
    },
  ],
  'civil-architectural-drawings': [
    {
      concept: '建築平面圖與結構圖「層別定義差異」',
      kind: 'diagram',
      title: '建築平面圖 vs 結構平面圖「差一層」套繪對照剖面圖',
      caption: '二樓結構平面圖（2G / 2B / 2S）繪製的是支撐二樓地板的梁版——也就是「一樓教室」正上方的天花板大梁！',
      svg: (() => {
        let s = '';
        // 2-story section
        s += rect(52, 46, 210, 14, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += rect(52, 114, 210, 18, { tone: 'red', fill: 'red', soft: true, w: 2.2 });
        s += rect(52, 186, 210, 14, { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += rect(62, 60, 16, 126, { tone: 'ink', fill: 'muted', soft: true });
        s += rect(236, 60, 16, 126, { tone: 'ink', fill: 'muted', soft: true });
        s += text(157, 90, '2F 室內空間 (建築 2F 平面)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(157, 158, '1F 室內空間 (建築 1F 平面)', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += arrow(284, 123, 264, 123, { tone: 'red', w: 2.4, label: '結構 2F 平面 (2G, 2B, 2S)', labelPos: 'start', labelOffset: [8, 4] });
        s += arrow(284, 53, 264, 53, { tone: 'amber', w: 2, label: '結構 RF 平面 (RG, RS)', labelPos: 'start', labelOffset: [8, 4] });
        s += box(284, 146, 246, 54, ['套繪黃金提醒', '查 1F 天花板梁深 → 翻結構 2F 圖', '查 2F 天花板梁深 → 翻結構 3F 圖'], { tone: 'violet', size: 11 });
        return svg(546, 214, s);
      })(),
      takeaways: [
        '傳力路徑由上往下：S(版) → B(小梁) → G(大梁) → C(柱) → F(基礎)。',
        '裝修完成面 FL 通常高於結構版面 SL 約 3–5 cm（粉刷與地磚層）。',
      ],
    },
  ],
  'perspective-projection': [
    {
      concept: '一點、兩點與三點透視選擇與「畫面 PP／視平線 HL」移動效應',
      kind: 'diagram',
      title: '兩點透視水平線（HL）高低移動對建築量體視覺張力的影響對照圖',
      caption: '所有水平平行線均收斂至視平線 HL 上的左右滅點（VPL / VPR）；HL 壓低呈雄偉仰視、HL 抬高呈俯視鳥瞰。',
      svg: (() => {
        let s = '';
        // Low HL (Heroic worm's eye)
        s += box(16, 12, 246, 24, '低視平線 HL（人視／仰視更雄偉）', { tone: 'blue', size: 11.5 });
        s += line(24, 154, 256, 154, { tone: 'red', dash: 'center', w: 1.5 });
        s += dot(32, 154, 3.5, 'red'); s += dot(248, 154, 3.5, 'red');
        s += polygon([[140, 62], [188, 92], [188, 170], [140, 178]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += polygon([[140, 62], [92, 92], [92, 170], [140, 178]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += line(32, 154, 140, 62, { tone: 'muted', dash: 'dot', w: 1 });
        s += line(248, 154, 140, 62, { tone: 'muted', dash: 'dot', w: 1 });
        // High HL (Bird's eye)
        s += box(288, 12, 250, 24, '高視平線 HL（鳥瞰：清晰見屋頂）', { tone: 'violet', size: 11.5 });
        s += line(296, 62, 530, 62, { tone: 'red', dash: 'center', w: 1.5 });
        s += dot(304, 62, 3.5, 'red'); s += dot(522, 62, 3.5, 'red');
        s += polygon([[412, 86], [462, 108], [412, 130], [362, 108]], { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += polygon([[412, 130], [462, 108], [462, 166], [412, 184]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += polygon([[412, 130], [362, 108], [362, 166], [412, 184]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        return svg(554, 200, s);
      })(),
      takeaways: [
        '建築表現透視之視錐角建議控制在 30°–60°（視距約物高 1.5–2 倍）以防畸變。',
        '緊貼畫面 PP 之垂直線是唯一可直接量取真實比例高度的真高線（THL）。',
      ],
    },
    {
      concept: '透視陰影求法',
      kind: 'diagram',
      title: '透視陰影平行太陽光「順光 vs 逆光」日光滅點（SLVP）與投影滅點（SPVP）定位圖',
      caption: '日光滅點與地面投影滅點必位於同一鉛垂線上：順光時 SLVP 落在 HL 下方，逆光時 SLVP 落在 HL 上方。',
      svg: (() => {
        let s = '';
        s += line(24, 102, 526, 102, { tone: 'ink', dash: 'center', w: 1.6 });
        s += text(518, 119, '視平線 HL', { tone: 'ink', size: 11, weight: 'bold', anchor: 'end' });
        // Backlit (sun in front -> SLVP above HL)
        s += line(128, 36, 128, 102, { tone: 'amber', dash: 'dash', w: 1.5 });
        s += dot(128, 36, 5, 'amber'); s += text(138, 40, 'SLVP (逆光：太陽在建築前方)', { tone: 'amber', size: 11, weight: 'bold' });
        s += dot(128, 102, 4.5, 'blue'); s += text(138, 118, 'SPVP (正下方 HL 上)', { tone: 'blue', size: 11, weight: 'bold' });
        // Frontlit (sun behind observer -> SLVP below HL)
        s += line(386, 102, 386, 168, { tone: 'red', dash: 'dash', w: 1.5 });
        s += dot(386, 102, 4.5, 'blue'); s += text(396, 94, 'SPVP (正上方 HL 上)', { tone: 'blue', size: 11, weight: 'bold' });
        s += dot(386, 168, 5, 'red'); s += text(396, 172, 'SLVP (順光：太陽在背後)', { tone: 'red', size: 11, weight: 'bold' });
        return svg(556, 192, s);
      })(),
      takeaways: [
        '求直立柱頂端落影交點：柱頂連 SLVP 與柱腳連 SPVP 之交點即為影尖。',
        '若陽光剛好平行畫面 PP，則光線與投影線無滅點而維持平行斜線。',
      ],
    },
  ],
  'building-codes-far': [
    {
      concept: '建築面積「外牆中心線」扣減規則',
      kind: 'diagram',
      title: '外牆外緣轉中心線扣減「1 個牆厚 t」幾何原理圖（建蔽率防錯核心）',
      caption: '建築面積以「外牆中心線」以內水平投影計算：左右兩側各內縮半個牆厚（t/2 + t/2 = t），故中心線長 = 外緣長 − t。',
      svg: (() => {
        let s = '';
        s += rect(70, 44, 240, 128, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        s += rect(92, 66, 196, 84, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += rect(81, 55, 218, 106, { tone: 'red', dash: 'center', w: 2 });
        s += dim(70, 34, 310, 34, '外緣總長 L_外', { offset: -12, tone: 'ink' });
        s += dim(81, 178, 299, 178, '中心線長 = L_外 − t', { offset: 16, tone: 'red' });
        s += text(190, 112, '法定建築面積計算區', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += box(344, 46, 200, 124, ['建蔽與容積三防雷', '1. 外緣→中心：每向減 1t', '   （切忌誤減成 2t！）', '2. 建蔽分子：建築面積', '   容積分子：總樓地板面積', '3. 最大完整樓層必向下取整'], { tone: 'blue', size: 11 });
        return svg(556, 208, s);
      })(),
      takeaways: [
        '外緣 19.2 m、牆厚 0.2 m ⇒ 中心線長 19.0 m（兩邊各減 0.1 m）。',
        '容積檢討算出 10.8 層時，最大合法完整樓層數為 10 層，不可進位。',
      ],
    },
    {
      concept: '建築線、私設通路、截角與 1.5 倍臨路斜率高度限制',
      kind: 'diagram',
      title: '建築高度臨路 1.5W + 6 m 削線斜率與高樓退縮露台剖面圖',
      caption: '為確保街道天空開闊與對側日照，住宅建築高度受面前道路寬度 W 削線管制，超過斜線之樓層須向基地內退縮。',
      svg: (() => {
        let s = '';
        s += ground(24, 520, 184);
        s += rect(60, 184, 140, 10, { tone: 'amber', fill: 'amber', soft: true });
        s += text(130, 208, '計畫道路寬度 W', { tone: 'amber', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += line(200, 24, 200, 194, { tone: 'red', dash: 'center', w: 1.8 });
        s += text(206, 36, '建築線', { tone: 'red', size: 11, weight: 'bold' });
        // 1.5 slope setback line from opposite road edge (60, 184)
        s += line(60, 152, 360, 22, { tone: 'red', dash: 'dash', w: 2 });
        s += text(138, 104, '高度削線 (1.5:1)', { tone: 'red', size: 11.5, weight: 'bold', rotate: -23 });
        // Stepped building massing fitting under line
        s += polygon([[220, 184], [220, 96], [274, 96], [274, 62], [398, 62], [398, 184]], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += text(318, 134, '退縮合規建築量體', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(248, 86, '退縮露台', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        return svg(540, 218, s);
      })(),
      takeaways: [
        '道路寬度越寬、或建築主體越往基地內退縮，合法容許建築高度越高。',
        '道路交叉轉角須設三角形截角保留行車視距，不可興建建物。',
      ],
    },
  ],
  'cad-basics': [
    {
      concept: 'AutoCAD 相對直角與相對極坐標語法',
      kind: 'diagram',
      title: 'AutoCAD 兩大框選模式（由左向右藍框全包 vs 由右向左綠框碰即選）與相對坐標',
      caption: '相對輸入必加 @ 符號（@dx,dy 或 @L<θ）；滑鼠選取方向決定「全包選取 (Window)」或「框交選取 (Crossing)」。',
      svg: (() => {
        let s = '';
        // Window selection (L->R)
        s += box(16, 12, 246, 24, '左 → 右：藍色實線框（全包才選）', { tone: 'blue', size: 11.5 });
        s += rect(66, 56, 126, 76, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += line(88, 94, 170, 94, { tone: 'green', w: 3 });
        s += line(146, 114, 232, 114, { tone: 'muted', w: 2.5 });
        s += text(129, 84, '完全在框內 ✓ 選中', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(214, 146, '突出框外 ✕ 不選', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // Crossing selection (R->L)
        s += box(288, 12, 250, 24, '右 → 左：綠色虛線框（碰邊即選）', { tone: 'green', size: 11.5 });
        s += rect(338, 56, 126, 76, { tone: 'green', fill: 'green', soft: true, dash: 'dash', w: 1.8 });
        s += line(360, 94, 442, 94, { tone: 'green', w: 3 });
        s += line(418, 114, 504, 114, { tone: 'green', w: 3 });
        s += text(446, 148, '兩線皆被框中或碰觸 ✓ 全選！', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += pill(278, 174, '相對輸入：@400,250（向右400上250）｜ @300<60（長300逆時針60°）', 'violet', 11.5);
        return svg(554, 198, s);
      })(),
      takeaways: [
        '模型空間永遠 1:1 實物尺寸繪製，出圖比例交給圖紙空間視埠控制。',
        'F3 開關物件鎖點（OSNAP）、F8 開關正交（ORTHO）。',
      ],
    },
  ],
  'bim-concepts': [
    {
      concept: 'BIM 3D 到 7D 生命週期維度',
      kind: 'diagram',
      title: 'BIM 3D→4D→5D→6D→7D 全生命週期資訊擴展與 ISO 19650 CDE 流程圖',
      caption: 'BIM 在 3D 幾何上依序掛載時間排程（4D）、工程造價（5D）、永續節能（6D）與竣工維運（7D），並透過 CDE 控管版本。',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['3D 幾何協調', '碰撞檢測'],
          ['4D 時間', '施工工序模擬'],
          ['5D 成本', '即時數量估價'],
          ['6D / 7D', '節能與竣工FM'],
        ], { w: 118, h: 58, gap: 16, tones: ['blue', 'green', 'amber', 'violet'], size: 11.5 });
        s += text(278, 102, 'ISO 19650 共通資料環境 (CDE) 四階段版本控管', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += flow(14, 114, [
          ['WIP 進行中', '各專業內部草擬'],
          ['Shared 共用區', '跨專業套繪協調'],
          ['Published 發行', '核准正式施工圖'],
          ['Archive 歸檔', '竣工稽核溯源'],
        ], { w: 118, h: 52, gap: 16, tones: ['muted', 'blue', 'green', 'amber'], size: 11 });
        return svg(548, 184, s);
      })(),
      takeaways: [
        'IFC 負責跨軟體開放模型交換；BCF 負責輕量傳遞碰撞截圖與責任分工。',
        '唯有 CDE「發行區 (Published)」圖說可作為現場正式施工依據。',
      ],
    },
  ],
};
