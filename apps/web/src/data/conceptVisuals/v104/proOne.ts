import type { TopicVisualMap } from '../types';
import {
  arrow, barChart, box, circle, dim, donut, dot, flow, ground,
  line, lineChart, path, pill, polygon, rect, svg, text,
} from '../kit';

/**
 * V10.4 專業科目一與測量補齊包（工程力學 +4、測量實習 +9、材料與試驗 +24，共 37 幅）
 * 達成工程力學 97/97 (100%)、測量實習 70/70 (100%)、材料與試驗 98/98 (100%) 觀念全視覺覆蓋。
 */

export const mechanicsVisualsV104: TopicVisualMap = {
  'units-vectors': [
    {
      concept: 'SI 單位制與工程單位換算',
      kind: 'diagram',
      title: 'SI 基本量與重力制（kgf）對工程力學單位轉換路徑圖',
      caption: '統測力學常見「質量 kg 誤當力 kgf」與「MPa／kPa／GPa 數量級錯置」：先以 g = 9.81 m/s² 轉 N，再對齊 N–mm–MPa。',
      svg: (() => {
        let s = '';
        s += pill(280, 22, 'SI 國際單位制與工程重力制雙向轉換圖', 'blue', 12);
        s += box(24, 48, 152, 68, ['質量 Mass (m)', 'SI 基本單位：kg', '純量，與重力無關'], { tone: 'ink', size: 11.5 });
        s += arrow(178, 82, 224, 82, { tone: 'red', w: 2, label: '× g (9.81)', labelPos: 'mid', labelOffset: [0, -12], labelSize: 10.5 });
        s += box(226, 48, 156, 68, ['力／重量 Force (W)', 'SI 導出：N = kg·m/s²', '1 kgf = 9.81 N'], { tone: 'red', size: 11.5 });
        s += arrow(384, 82, 424, 82, { tone: 'blue', w: 2, label: '÷ A', labelPos: 'mid', labelOffset: [0, -12], labelSize: 10.5 });
        s += box(426, 48, 128, 68, ['應力 Stress (σ)', '1 Pa = 1 N/m²', '1 MPa = 1 N/mm²'], { tone: 'blue', size: 11.5 });
        s += box(24, 138, 252, 86, [
          '常用工程單位換算對照',
          '1 tf = 1000 kgf ≈ 9.81 kN',
          '1 kgf/cm² ≈ 0.0981 MPa ≈ 0.1 MPa',
          '210 kgf/cm² 混凝土 ≈ 21 MPa',
        ], { tone: 'green', size: 11 });
        s += box(292, 138, 262, 86, [
          '彎矩與慣性矩防錯換算',
          '1 kN·m = 10³ N × 10³ mm = 10⁶ N·mm',
          '1 cm⁴ = 10⁴ mm⁴ ｜ 1 m⁴ = 10¹² mm⁴',
          '1 GPa = 10³ MPa = 10⁹ Pa',
        ], { tone: 'amber', size: 11 });
        return svg(578, 240, s);
      })(),
      takeaways: [
        '1 kgf/cm² ≈ 0.0981 MPa（速算除 10），因此台灣工地常見 3000 psi ≈ 210 kgf/cm² ≈ 21 MPa。',
        '彎矩 1 kN·m 換算為 N·mm 時須乘 10⁶（力乘 10³、力臂也乘 10³），不可只乘 10³。',
      ],
    },
    {
      concept: '工程實例：九二一地震教育園區車籠埔斷層館之斜拉鋼索力學分析',
      kind: 'diagram',
      title: '車籠埔斷層館 60° 斜拉鋼索張力分解與地錨抗拔自由體圖',
      caption: '斜拉薄膜屋頂鋼索以 θ = 60° 傳遞張力 T：水平分力 T cos60° 由屋頂鋼桁架平衡，鉛直分力 T sin60° 須由地錨提供抗拔力。',
      svg: (() => {
        let s = '';
        s += ground(24, 520, 210);
        // Roof pylon & membrane
        s += rect(316, 54, 18, 156, { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += text(325, 44, '主鋼柱', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += path('M 334,64 Q 420,92 496,74', { tone: 'blue', w: 2.6 });
        s += text(428, 66, '張力薄膜屋頂', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Inclined stay cable from (316, 66) to anchor (180, 210)
        s += line(316, 66, 180, 210, { tone: 'red', w: 2.6 });
        s += dot(180, 210, 5, 'red');
        s += rect(154, 210, 52, 22, { tone: 'amber', fill: 'amber', soft: true, w: 1.5 });
        s += text(180, 225, '地錨基座', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Force decomposition at anchor
        s += arrow(180, 210, 250, 136, { tone: 'red', w: 2.4, label: 'T（鋼索拉力）', labelOffset: [-6, -12], labelSize: 11.5 });
        s += arrow(180, 210, 250, 210, { tone: 'blue', w: 2, dash: 'dash', label: 'Tx = T cos60° = 0.50T', labelPos: 'end', labelOffset: [4, -8], labelSize: 10.5 });
        s += arrow(180, 210, 180, 136, { tone: 'green', w: 2, dash: 'dash', label: 'Ty = T sin60° = 0.866T', labelPos: 'end', labelOffset: [-8, 4], labelSize: 10.5 });
        s += path('M 212,210 A 32,32 0 0 0 202,186', { tone: 'violet', w: 1.5 });
        s += text(220, 194, '60°', { tone: 'violet', size: 11, weight: 'bold' });
        s += box(356, 118, 178, 76, [
          '地錨設計檢核',
          '抗拔需求 ≥ T·sin60°',
          '滑移阻抗 ≥ T·cos60°',
          '仰角越大 → 抗拔比越高',
        ], { tone: 'violet', size: 10.8 });
        return svg(556, 246, s);
      })(),
      takeaways: [
        '鋼索為典型受拉二力構件，只傳軸向拉力不承壓彎；60° 時鉛直拉拔分力佔 86.6%、水平分力佔 50%。',
        '若拉索傾角變平緩（如 30°），同鉛直撐力下所需鋼索總張力將大幅倍增。',
      ],
    },
  ],

  friction: [
    {
      concept: '工程實例：衛武營國家藝術文化中心',
      kind: 'diagram',
      title: '衛武營摩擦擺滑動支承（FPB）隔震消能與球面自動復位原理圖',
      caption: '強震時滑塊克服極低靜摩擦（μ ≈ 0.03–0.05）沿曲率半徑 R 之球面滑動，一方面靠摩擦生熱消能，一方面藉重力切向分力自動回中。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '摩擦擺隔震支承（Friction Pendulum Bearing）受力分解', 'blue', 12);
        // Concave spherical dish
        s += path('M 84,138 Q 210,192 336,138 L 336,196 L 84,196 Z', { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += ground(64, 356, 196);
        // Slider displaced to right
        s += polygon([[246, 146], [286, 134], [292, 152], [252, 164]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += rect(220, 100, 96, 26, { tone: 'ink', fill: 'amber', soft: true, w: 1.6, rx: 4 });
        s += text(268, 117, '波浪鋼構屋頂', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += line(268, 126, 268, 142, { tone: 'ink', w: 2 });
        // Center of curvature dashed radius R
        s += dot(210, 62, 3.5, 'violet');
        s += text(210, 50, '球心 O（曲率半徑 R）', { tone: 'violet', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += line(210, 62, 268, 148, { tone: 'violet', dash: 'dash', w: 1.3 });
        s += line(210, 62, 210, 166, { tone: 'muted', dash: 'center', w: 1.1 });
        // Restoring and friction arrows
        s += arrow(268, 152, 268, 212, { tone: 'red', w: 2, label: 'W（屋頂自重）', labelOffset: [6, 0], labelSize: 10.5 });
        s += arrow(256, 152, 218, 164, { tone: 'green', w: 2.2, label: '復位力 + 摩擦力', labelOffset: [-6, -12], labelSize: 10.5 });
        s += box(366, 62, 186, 132, [
          '三大隔震機制',
          '1. μ ≈ 0.03～0.05 低摩擦滑動',
          '2. 摩擦生熱消耗地震動能',
          '3. 球面重力分力自動復位',
          '擺動週期 T = 2π√(R/g)',
          '週期只取決 R，與質量無關',
        ], { tone: 'green', size: 10.8 });
        return svg(572, 228, s);
      })(),
      takeaways: [
        '平時微風推力小於靜摩擦上限 μs·W，屋頂保持不動；強震超過門檻才啟動滑動消能。',
        '單擺隔震週期 T = 2π√(R/g) 僅由球面曲率半徑 R 決定，設計上可精準錯開地震主頻。',
      ],
    },
  ],

  beam: [
    {
      concept: '常見載重與樑型之最大剪力及彎矩公式',
      kind: 'diagram',
      title: '四大經典靜定梁（簡支／懸臂 × 集中／均布）剪力彎矩極值速查圖',
      caption: '考場不用重積分：比較同跨長 L 下簡支與懸臂之 V_max、M_max，懸臂均布最大彎矩 wL²/2 為簡支 wL²/8 的 4 倍。',
      svg: (() => {
        let s = '';
        const cards: { x: number; y: number; title: string; v: string; m: string; loc: string; tone: 'blue' | 'violet' | 'green' | 'red'; shape: 'sc' | 'su' | 'cc' | 'cu' }[] = [
          { x: 18, y: 18, title: '1. 簡支梁＋跨中集中 P', v: 'V_max = P / 2', m: 'M_max = PL / 4', loc: '跨中（三角形彎矩）', tone: 'blue', shape: 'sc' },
          { x: 294, y: 18, title: '2. 簡支梁＋全跨均布 w', v: 'V_max = wL / 2', m: 'M_max = wL² / 8', loc: '跨中（拋物線彎矩）', tone: 'green', shape: 'su' },
          { x: 18, y: 152, title: '3. 懸臂梁＋自由端集中 P', v: 'V_max = P', m: 'M_max = −PL', loc: '固定端（上側受拉）', tone: 'violet', shape: 'cc' },
          { x: 294, y: 152, title: '4. 懸臂梁＋全跨均布 w', v: 'V_max = wL', m: 'M_max = −wL² / 2', loc: '固定端（二次拋物線）', tone: 'red', shape: 'cu' },
        ];
        for (const c of cards) {
          s += rect(c.x, c.y, 260, 120, { tone: c.tone, fill: c.tone, soft: true, rx: 8, w: 1.5 });
          s += text(c.x + 12, c.y + 22, c.title, { tone: c.tone, size: 12, weight: 'bold' });
          // Mini beam + BMD schematic on left side of card
          const bx = c.x + 16;
          const by = c.y + 62;
          s += line(bx, by, bx + 92, by, { tone: 'ink', w: 2.4 });
          if (c.shape === 'sc') {
            s += arrow(bx + 46, by - 22, bx + 46, by - 2, { tone: 'red', w: 1.8, head: 6 });
            s += polygon([[bx, by + 16], [bx + 46, by + 44], [bx + 92, by + 16]], { tone: c.tone, fill: c.tone, soft: true, w: 1.5 });
          } else if (c.shape === 'su') {
            for (let k = 0; k <= 4; k++) s += arrow(bx + k * 23, by - 18, bx + k * 23, by - 2, { tone: 'red', w: 1.3, head: 5 });
            s += path(`M ${bx},${by + 16} Q ${bx + 46},${by + 52} ${bx + 92},${by + 16} Z`, { tone: c.tone, fill: c.tone, soft: true, w: 1.5 });
          } else if (c.shape === 'cc') {
            s += rect(bx - 6, by - 14, 6, 28, { tone: 'ink', fill: 'muted', w: 1.4 });
            s += arrow(bx + 92, by - 22, bx + 92, by - 2, { tone: 'red', w: 1.8, head: 6 });
            s += polygon([[bx, by + 16], [bx, by + 44], [bx + 92, by + 16]], { tone: c.tone, fill: c.tone, soft: true, w: 1.5 });
          } else {
            s += rect(bx - 6, by - 14, 6, 28, { tone: 'ink', fill: 'muted', w: 1.4 });
            for (let k = 0; k <= 4; k++) s += arrow(bx + k * 23, by - 18, bx + k * 23, by - 2, { tone: 'red', w: 1.3, head: 5 });
            s += path(`M ${bx},${by + 46} Q ${bx + 46},${by + 24} ${bx + 92},${by + 16} L ${bx},${by + 16} Z`, { tone: c.tone, fill: c.tone, soft: true, w: 1.5 });
          }
          s += text(c.x + 124, c.y + 52, c.v, { tone: 'ink', size: 11.5, weight: 'bold' });
          s += text(c.x + 124, c.y + 74, c.m, { tone: c.tone, size: 12, weight: 'bold' });
          s += text(c.x + 124, c.y + 98, c.loc, { tone: 'muted', size: 10.5 });
        }
        return svg(572, 286, s);
      })(),
      takeaways: [
        '簡支梁跨度加倍（2L）時，集中載重最大彎矩變 2 倍，但均布載重最大彎矩變 4 倍（L² 關係）。',
        '懸臂梁受向下載重全域為負彎矩（上側受拉），故鋼筋混凝土懸臂陽台主筋必配在上方。',
      ],
    },
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
// 2. 測量實習（surveyingVisualsV104：9 幅 → 全科 70/70 = 100% 視覺覆蓋）
// ══════════════════════════════════════════════════════════════════════════════

export const surveyingVisualsV104: TopicVisualMap = {
  'distance-and-angle': [
    {
      concept: '角度與距離測量之系統誤差與偶然誤差綜合分析',
      kind: 'diagram',
      title: '測角與測距「系統誤差 vs 偶然誤差」傳播特性與抵銷策略圖',
      caption: '系統誤差具固定方向且與測段數 n 成正比累積（須靠計算改正或正倒鏡抵銷）；偶然誤差正負隨機且隨 √n 增長。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '系統誤差（定號累積）vs 偶然誤差（隨機抵銷）比較', 'blue', 12);
        s += box(20, 44, 256, 178, [
          '系統誤差（Systematic）',
          '• 具規律性與固定正負號',
          '• n 段累積誤差：E_sys = n · e',
          '• 鋼卷尺尺長／溫度／懸垂改正',
          '• 經緯儀視準軸 c 與水平軸 i',
          '• 對策：公式改正＋正倒鏡觀測',
        ], { tone: 'red', size: 11.2 });
        s += box(296, 44, 256, 178, [
          '偶然誤差（Random / Accidental）',
          '• 正負機率相等、小誤差多於大誤差',
          '• n 段累積誤差：E_ran = ±√n · m',
          '• 估讀誤差、微小定心與瞄準抖動',
          '• 無法完全消除，服從常態分配',
          '• 對策：增加重複觀測取平均值',
        ], { tone: 'blue', size: 11.2 });
        return svg(572, 238, s);
      })(),
      takeaways: [
        '量距 100 尺段時，每尺段系統尺長誤差 1 mm 會累積成 100 mm；但每尺段偶然誤差 ±1 mm 僅累積成 ±√100 = ±10 mm。',
        '經緯儀「正倒鏡觀測取平均」能消除視準軸誤差、橫軸誤差與度盤偏心差，但無法消除豎軸傾斜誤差。',
      ],
    },
  ],

  'elevation-and-leveling': [
    {
      concept: '水準測量基本幾何原理與水準尺讀數',
      kind: 'diagram',
      title: '水準測量視線高（HI）與後視（BS）／前視（FS）高程傳遞幾何圖',
      caption: '水準儀建立水平視線 HI = H_A + BS；前視讀數越大代表該點地勢越低，高差 Δh_AB = BS − FS。',
      svg: (() => {
        let s = '';
        // Terrain slope going down from A to B
        s += path('M 24,160 L 120,160 L 390,196 L 548,196', { tone: 'ink', w: 2 });
        // Rods at A and B
        s += rect(84, 62, 14, 98, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 });
        s += text(91, 176, '已知點 BM (A)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += rect(452, 62, 14, 134, { tone: 'red', fill: 'red', soft: true, w: 1.5 });
        s += text(459, 212, '待測點 B', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        // Level instrument at center
        s += line(254, 176, 274, 98, { tone: 'ink', w: 1.8 });
        s += line(294, 176, 274, 98, { tone: 'ink', w: 1.8 });
        s += rect(256, 86, 36, 14, { tone: 'green', fill: 'green', soft: true, w: 1.6, rx: 3 });
        s += text(274, 76, '水準儀', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        // Horizontal line of sight (HI)
        s += line(84, 93, 466, 93, { tone: 'violet', dash: 'center', w: 1.8 });
        s += pill(274, 42, '水平視線高 HI = H_A + BS = H_B + FS', 'violet', 11.5);
        // BS and FS dimensions
        s += dim(70, 93, 70, 160, 'BS (後視)', { tone: 'blue', offset: -28 });
        s += dim(482, 93, 482, 196, 'FS (前視)', { tone: 'red', offset: 34 });
        // Datum line
        s += line(24, 232, 548, 232, { tone: 'muted', dash: 'dash', w: 1.2 });
        s += text(286, 226, '高程基準面（平均海水面 MSL = 0.000 m）', { tone: 'muted', size: 10.5, anchor: 'middle' });
        return svg(572, 248, s);
      })(),
      takeaways: [
        '後視（BS）永遠讀在已知或已承接高程點，用來求 HI；前視（FS）讀在待測點，用來推算新高程。',
        '若 BS < FS，代表前視尺腳較低（下坡，Δh 為負）；若 BS > FS，代表待測點較高（上坡，Δh 為正）。',
      ],
    },
    {
      concept: '地球曲率 (Curvature) 與大氣折光 (Refraction) 聯合修正量',
      kind: 'chart',
      title: '視距 K 與地球曲率差、折光差及兩氣差聯合修正量曲線圖',
      caption: '兩氣差 h_cr = 0.0675 K²（m）隨距離平方成長：視距 100 m 時僅 0.675 mm，但 1 km 時高達 67.5 mm，必須前後視等距消除。',
      svg: lineChart({
        w: 540,
        h: 268,
        x: { min: 0, max: 1.0, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1.0], label: '視距 K (km)' },
        y: { min: 0, max: 90, ticks: [0, 20, 40, 60, 80], label: '誤差量 (mm)' },
        series: [
          { name: '曲率差 hc = 78.5 K²', tone: 'red', smooth: true, markers: true, points: [[0, 0], [0.2, 3.1], [0.4, 12.6], [0.6, 28.3], [0.8, 50.2], [1.0, 78.5]] },
          { name: '聯合兩氣差 hcr = 67.5 K²', tone: 'blue', smooth: true, markers: true, points: [[0, 0], [0.2, 2.7], [0.4, 10.8], [0.6, 24.3], [0.8, 43.2], [1.0, 67.5]] },
          { name: '折光差 hr = 11.0 K²（反向約 1/7）', tone: 'green', smooth: true, dash: 'dash', points: [[0, 0], [0.2, 0.4], [0.4, 1.8], [0.6, 4.0], [0.8, 7.0], [1.0, 11.0]] },
        ],
      }),
      takeaways: [
        '地球曲率使水準尺讀數偏大（須減），大氣折光向下彎曲使讀數偏小（約抵銷曲率差的 1/7），淨效果仍使遠尺讀數偏大 0.0675 K² m。',
        '每站維持「前後視距離相等」可讓後視與前視的兩氣差完全相減抵銷，是水準外業最高準則。',
      ],
    },
  ],

  'instrument-setup': [
    {
      concept: '全測站儀 (Total Station) 雙軸自動補償器',
      kind: 'diagram',
      title: '全測站儀雙軸傾斜補償器（X 軸縱傾／Y 軸橫傾）誤差修正架構圖',
      caption: 'X 軸補償器直接修正天頂距 Z；Y 軸補償器依垂直角仰角 α 透過 Y·tan(α) 修正水平角讀數，高仰角觀測尤為關鍵。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '雙軸自動補償器（Dual-Axis Compensator）即時修正流程', 'blue', 12);
        s += flow(22, 48, [
          ['豎軸微傾', '整平殘餘傾角', '±3′ 範圍內'],
          ['光電液面感測', '同步偵測', 'X（視準方向）與 Y'],
          ['微處理器修正', 'Z 與水平角', '即時動態補償'],
          ['高精度輸出', '自動抑制', '傾角引致測角誤差'],
        ], { w: 118, h: 68, gap: 22, tones: ['amber', 'blue', 'violet', 'green'], size: 11 });
        s += box(22, 138, 256, 86, [
          'X 軸（縱向視準面方向）補償',
          '主要影響：天頂距 Z（垂直角）',
          '修正方式：Z_corr = Z_raw + X_tilt',
          '單軸補償器僅具備此項功能',
        ], { tone: 'blue', size: 11 });
        s += box(294, 138, 260, 86, [
          'Y 軸（橫向水平軸方向）補償',
          '主要影響：高仰角／大俯角之水平角',
          '修正量與 tan(仰角) 成正比',
          '仰角越大，水平軸傾角危害越劇烈',
        ], { tone: 'red', size: 11 });
        return svg(576, 240, s);
      })(),
      takeaways: [
        '雙軸補償器無法取代精密整平：若儀器傾斜超過補償器工作範圍（常見 ±3′～±6′），螢幕將顯示超限警告。',
        '觀測高樓塔頂（大仰角）時，Y 軸水平軸傾角產生的水平角誤差會隨 tan(仰角) 急遽放大，必開雙軸補償並做正倒鏡。',
      ],
    },
  ],

  'traverse-surveying': [
    {
      concept: '方位角連續推算法則 SOP',
      kind: 'diagram',
      title: '導線邊方位角連續推算（右角法／左角法）反方位角幾何示意圖',
      caption: '口訣「前邊加 180° 得反方位角，向右轉加右角（或向左轉減左角）」；超過 360° 減 360°，小於 0° 加 360°。',
      svg: (() => {
        let s = '';
        // Station A -> B -> C
        s += line(90, 178, 240, 108, { tone: 'blue', w: 2.2 });
        s += line(240, 108, 410, 148, { tone: 'green', w: 2.2 });
        s += dot(90, 178, 4.5, 'ink');
        s += dot(240, 108, 4.5, 'red');
        s += dot(410, 148, 4.5, 'ink');
        s += text(82, 196, 'A 站', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(240, 92, 'B 站（轉折點）', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(418, 166, 'C 站', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        // North arrows at A and B
        s += arrow(90, 178, 90, 108, { tone: 'muted', w: 1.5, head: 7, label: 'N', labelOffset: [-6, -2], labelSize: 11 });
        s += arrow(240, 108, 240, 38, { tone: 'muted', w: 1.5, head: 7, label: 'N', labelOffset: [-6, -2], labelSize: 11 });
        // Back azimuth arc & forward azimuth
        s += path('M 240,76 A 32,32 0 1 1 214,122', { tone: 'amber', w: 1.6 });
        s += text(280, 68, 'φ_BA = φ_AB ± 180°', { tone: 'amber', size: 10.5, weight: 'bold' });
        s += path('M 240,62 A 46,46 0 0 1 284,118', { tone: 'green', w: 1.8 });
        s += text(336, 98, 'φ_BC（新邊方位角）', { tone: 'green', size: 10.8, weight: 'bold' });
        s += box(22, 206, 526, 46, [
          '防錯兩步法：Step 1 先算反方位角 φ_BA = φ_AB ± 180°　｜　Step 2 順時針角相加、逆時針角相減，再歸化至 [0°, 360°)',
        ], { tone: 'violet', size: 10.8 });
        return svg(572, 266, s);
      })(),
      takeaways: [
        '切忌死背正負號！現場一律畫「北方向箭頭 → 標出已知邊與後視邊 → 依順時針為正角度累加」最穩。',
        '閉合導線推算繞回起始邊時，檢核算出的終邊方位角必須與原始方位角完全一致（差值即角度閉合差）。',
      ],
    },
    {
      concept: '方位角與方向角互換：四個象限一張表',
      kind: 'diagram',
      title: '方位角（0°–360°）與四象限方向角（N/S θ E/W）互換圓盤圖',
      caption: '方位角從正北順時針量至 360°；方向角永遠自正北或正南起量 0°–90° 並標明東西象限。',
      svg: (() => {
        let s = '';
        const cx = 148;
        const cy = 132;
        const r = 82;
        s += circle(cx, cy, r, { tone: 'muted', dash: 'dash', w: 1.4 });
        s += arrow(cx, cy + r + 14, cx, cy - r - 18, { tone: 'ink', w: 1.6, head: 7, label: 'N (0°)', labelOffset: [-18, -4], labelSize: 11 });
        s += line(cx - r - 14, cy, cx + r + 16, cy, { tone: 'ink', w: 1.4 });
        s += text(cx + r + 22, cy + 4, 'E (90°)', { tone: 'ink', size: 10.5, weight: 'bold' });
        s += text(cx, cy + r + 28, 'S (180°)', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(cx - r - 18, cy + 4, 'W (270°)', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'end' });
        // Quadrant labels
        s += text(cx + 38, cy - 34, 'I (NE)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(cx + 38, cy + 42, 'II (SE)', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(cx - 38, cy + 42, 'III (SW)', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(cx - 38, cy - 34, 'IV (NW)', { tone: 'violet', size: 11, weight: 'bold', anchor: 'middle' });
        // Right conversion cards
        s += box(282, 22, 272, 46, ['I 象限 (0°～90°)：N α E', 'ΔN > 0, ΔE > 0'], { tone: 'blue', size: 11 });
        s += box(282, 78, 272, 46, ['II 象限 (90°～180°)：S (180°−α) E', 'ΔN < 0, ΔE > 0'], { tone: 'green', size: 11 });
        s += box(282, 134, 272, 46, ['III 象限 (180°～270°)：S (α−180°) W', 'ΔN < 0, ΔE < 0'], { tone: 'amber', size: 11 });
        s += box(282, 190, 272, 46, ['IV 象限 (270°～360°)：N (360°−α) W', 'ΔN > 0, ΔE < 0'], { tone: 'violet', size: 11 });
        return svg(572, 256, s);
      })(),
      takeaways: [
        '方向角寫法永遠以 N 或 S 開頭、E 或 W 結尾，絕無「E30°N」的寫法。',
        '由方向角轉方位角，只要畫十字坐標軸標出該象限即可心算，零背誦失誤。',
      ],
    },
    {
      concept: '閉合、附合與展開導線的檢核力差異與工程選擇',
      kind: 'table',
      title: '三大平面導線型態幾何檢核能力與適用工程對照表',
      caption: '附合導線能檢核起終點系統尺長誤差，精度控制最高；展開導線無任何幾何閉合檢核，嚴禁用於主要控制測量。',
      table: {
        headers: ['導線型態', '已知條件需求', '角度／坐標閉合檢核', '系統尺度誤差檢出與用途'],
        rows: [
          ['附合導線 (Connecting)', '起點與終點皆為已知坐標與方位角', '角度＋ΔE＋ΔN 全項檢核', '可檢出尺長系統誤差；道路、鐵路與都市控制網首選'],
          ['閉合導線 (Closed Loop)', '1 個已知點＋1 條已知方位角，繞回起點', '多邊形內角和＋ΣΔE=0, ΣΔN=0', '無法偵測整體尺長比例縮放或起始方位角錯誤；建築基地面積測繪常用'],
          ['展開導線 (Open Traverse)', '僅起點已知，終點懸空不閉合', '完全無閉合檢核條件', '誤差無從發覺，僅能靠正倒鏡與往復重測；只用於臨時踏勘放樣'],
        ],
      },
      takeaways: [
        '統測經典陷阱：「閉合導線閉合差為零，是否代表絕無誤差？」否！若鋼尺整體偏長或起始方位角錯誤，圖形等比例放大旋轉後依然閉合。',
        '重要建築工地與線形工程（公路、捷運）一律優先採用「附合導線」。',
      ],
    },
  ],

  'area-and-error': [
    {
      concept: '座標法 (Shoelace Formula / 鞋帶公式) 幾何原理與推導',
      kind: 'diagram',
      title: '多邊形界址坐標鞋帶公式（交叉相乘求 2A）計算矩陣圖',
      caption: '將各頂點依順時針或逆時針依序列表並於末列重複起點，右下斜線乘積和減去左下斜線乘積和再取絕對值除以 2 即得面積。',
      svg: (() => {
        let s = '';
        // Left: polygon on E-N plane
        s += arrow(28, 210, 224, 210, { tone: 'muted', w: 1.4, head: 7, label: 'E', labelOffset: [4, 4], labelSize: 11 });
        s += arrow(28, 210, 28, 34, { tone: 'muted', w: 1.4, head: 7, label: 'N', labelOffset: [-6, -6], labelSize: 11 });
        s += polygon([[64, 168], [186, 178], [198, 76], [96, 62]], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += dot(64, 168, 3.8, 'blue'); s += text(54, 182, 'P₁(E₁,N₁)', { tone: 'ink', size: 10, anchor: 'middle' });
        s += dot(186, 178, 3.8, 'blue'); s += text(196, 194, 'P₂(E₂,N₂)', { tone: 'ink', size: 10, anchor: 'middle' });
        s += dot(198, 76, 3.8, 'blue'); s += text(204, 66, 'P₃(E₃,N₃)', { tone: 'ink', size: 10, anchor: 'middle' });
        s += dot(96, 62, 3.8, 'blue'); s += text(96, 50, 'P₄(E₄,N₄)', { tone: 'ink', size: 10, anchor: 'middle' });
        s += text(138, 126, '面積 A', { tone: 'blue', size: 13, weight: 'bold', anchor: 'middle' });
        // Right: Shoelace matrix
        s += box(256, 20, 294, 30, '鞋帶交叉列式（必在末列重複 P₁！）', { tone: 'violet', size: 11.5 });
        const rows = [['E₁', 'N₁'], ['E₂', 'N₂'], ['E₃', 'N₃'], ['E₄', 'N₄'], ['E₁', 'N₁']];
        rows.forEach((r, i) => {
          const y = 74 + i * 28;
          s += text(336, y, r[0], { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
          s += text(432, y, r[1], { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
          if (i < rows.length - 1) {
            s += line(352, y - 3, 414, y + 23, { tone: 'green', w: 1.5 });
            s += line(414, y - 3, 352, y + 23, { tone: 'amber', dash: 'dash', w: 1.4 });
          }
        });
        s += text(486, 110, '綠線(↘)：＋', { tone: 'green', size: 11, weight: 'bold' });
        s += text(486, 134, '橘虛(↙)：－', { tone: 'amber', size: 11, weight: 'bold' });
        s += box(256, 206, 294, 34, 'A = ½ | Σ(Eᵢ·Nᵢ₊₁) − Σ(Nᵢ·Eᵢ₊₁) |', { tone: 'green', size: 11.5 });
        return svg(572, 254, s);
      })(),
      takeaways: [
        '頂點必須依邊界順序（全順時針或全逆時針）排列，跳號交叉會算出錯誤面積。',
        '計算完成別忘記最後要除以 2；若數值過大，可先把全部座標同減一個常數平移（如減去最小 E、N）再算，面積不變。',
      ],
    },
    {
      concept: '測量誤差之三大來源與三大分類',
      kind: 'diagram',
      title: '測量誤差三大來源（人／儀器／自然）與誤差傳播平方和法則圖',
      caption: '先剔除人為過失（錯誤），再用公式或正倒鏡消除系統誤差，最後以誤差傳播定律合成獨立觀測量的偶然中誤差。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '測量誤差過濾三道關卡與誤差傳播公式', 'blue', 12);
        s += box(20, 44, 168, 96, ['1. 過失（錯誤 Blunder）', '讀錯尺、抄錯數、算錯號', '絕不可平差！', '必重測或核對檢核剔除'], { tone: 'red', size: 10.8 });
        s += box(202, 44, 168, 96, ['2. 系統誤差（定號）', '尺長、溫度、i 角、兩氣差', '隨測段數 n 線性累積', '用改正公式／等距消除'], { tone: 'amber', size: 10.8 });
        s += box(384, 44, 168, 96, ['3. 偶然誤差（隨機）', '估讀與環境微擾', '服從常態分配 ±√n', '取平均值與最小二乘平差'], { tone: 'blue', size: 10.8 });
        s += box(20, 158, 532, 74, [
          '獨立觀測誤差傳播定律（非直接相加，必採平方和開根號）',
          '線性組合 Z = aX ± bY  ⇒  m_Z = ±√[ (a·m_X)² + (b·m_Y)² ]',
          '乘積面積 A = X · Y    ⇒  m_A = ±√[ (Y·m_X)² + (X·m_Y)² ]',
        ], { tone: 'green', size: 11.2 });
        return svg(572, 246, s);
      })(),
      takeaways: [
        '不論加法 Z = X + Y 或減法 Z = X − Y，兩獨立觀測量合成後的中誤差皆為平方和開根號（誤差永遠會放大，不會相減變小）。',
        'n 次等精度獨立觀測之算術平均值中誤差為 m_avg = m / √n，精密度提高為 √n 倍。',
      ],
    },
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
// 3. 材料與試驗（materialsVisualsV104：24 幅 → 全科 98/98 = 100% 視覺覆蓋）
// ══════════════════════════════════════════════════════════════════════════════

export const materialsVisualsV104: TopicVisualMap = {
  'basic-properties': [
    {
      concept: '材料與試驗總論與品質管理體系',
      kind: 'diagram',
      title: '台灣營建工程三級品管制度（自主／監造／查核）與 CNS 標準架構圖',
      caption: '公共工程嚴格執行「廠商自主檢查 → 監造抽驗審核 → 主管機關施工查核」三級品管，並以 CNS／ASTM／ACI 作為試驗依據。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '公共工程三級品質管理與材料試驗標準架構', 'blue', 12);
        s += flow(20, 48, [
          ['第一級品管', '承包商自主品管', '進場檢驗與施工檢查'],
          ['第二級品管', '監造單位品保', '材料抽驗與檢驗停留點'],
          ['第三級品管', '主辦／主管機關', '工程施工查核與稽核'],
        ], { w: 164, h: 72, gap: 20, tones: ['blue', 'green', 'violet'], size: 11.2 });
        s += box(20, 142, 168, 82, ['CNS 中華民國國家標準', '如 CNS 61（水泥）', 'CNS 1176（坍度）', 'CNS 1232（抗壓）'], { tone: 'ink', size: 10.8 });
        s += box(202, 142, 168, 82, ['ASTM 美國材料試驗', 'ASTM C150 水泥', 'ASTM C39 圓柱抗壓', '國際試驗通用基準'], { tone: 'amber', size: 10.8 });
        s += box(384, 142, 168, 82, ['ACI / TAFT 認證', 'ACI 211.1 配比設計', 'TAF 認證實驗室報告', '具法定公信力簽證'], { tone: 'green', size: 10.8 });
        return svg(572, 238, s);
      })(),
      takeaways: [
        '材料進場前須先送審出廠證明與檢驗報告，關鍵節點設「檢驗停留點（Hold Point）」未過不得繼續施工。',
        '台灣建築結構設計多參照 ACI 規範與 CNS 試驗標準，試驗報告須由 TAF 認證實驗室出具。',
      ],
    },
  ],

  'cement-composition': [
    {
      concept: '水化熱與體積變化控制',
      kind: 'chart',
      title: '巨積混凝土內外溫差裂縫機制與四種水泥水化放熱對比圖',
      caption: 'C₃A 與 C₃S 水化放熱最劇烈；巨積混凝土（如大壩、厚筏基）應選用第 IV 型低熱或第 II 型中熱水泥並輔以冷卻控溫。',
      svg: barChart({
        w: 540,
        h: 256,
        categories: ['C₃A（鋁酸三鈣）', 'C₃S（矽酸三鈣）', 'C₄AF（鐵鋁酸四鈣）', 'C₂S（矽酸二鈣）'],
        series: [{ name: '完全水化放熱量（相對指標 cal/g）', tone: 'red', values: [207, 120, 100, 62] }],
        y: { max: 240, ticks: [0, 60, 120, 180, 240], label: '水化放熱量 (cal/g)' },
        values: true,
        catSize: 10.8,
      }),
      takeaways: [
        '單位質量水化熱排序：C₃A（最高，放熱猛烈）> C₃S > C₄AF > C₂S（最低，溫和持久）。',
        '巨積混凝土中心散熱慢而表面先冷卻收縮，內外溫差超過約 20°C 時易在表層產生溫度拉裂縫。',
      ],
    },
    {
      concept: '成分、齡期與強度的判讀順序',
      kind: 'chart',
      title: '卜特蘭水泥四大熟料礦物隨齡期（1～360 天）強度發展曲線圖',
      caption: 'C₃S 決定 28 天內早期強度；C₂S 前期極緩慢但 28 天後持續上升，最終於 1 年齡期追上 C₃S；C₃A 與 C₄AF 強度貢獻低。',
      svg: lineChart({
        w: 540,
        h: 266,
        x: { min: 0, max: 360, ticks: [0, 28, 90, 180, 360], label: '水化齡期（天）' },
        y: { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: '相對抗壓強度指標' },
        series: [
          { name: 'C₃S（早強主力）', tone: 'blue', smooth: true, markers: true, points: [[0, 0], [7, 52], [28, 72], [90, 82], [180, 88], [360, 92]] },
          { name: 'C₂S（後期發力）', tone: 'green', smooth: true, markers: true, points: [[0, 0], [7, 6], [28, 22], [90, 56], [180, 78], [360, 90]] },
          { name: 'C₃A（快凝低強）', tone: 'red', smooth: true, dash: 'dash', points: [[0, 0], [7, 14], [28, 16], [90, 17], [180, 17], [360, 18]] },
          { name: 'C₄AF（呈灰色）', tone: 'muted', smooth: true, dash: 'dot', points: [[0, 0], [7, 8], [28, 11], [90, 13], [180, 14], [360, 15]] },
        ],
      }),
      takeaways: [
        '早強水泥（第 III 型）提高 C₃S 並磨得更細；低熱水泥（第 IV 型）提高 C₂S 並大幅壓低 C₃S 與 C₃A。',
        '抗硫酸鹽水泥（第 V 型）關鍵是將 C₃A 壓低至 5% 以下，防止與硫酸鹽反應生成鈣礬石膨脹開裂。',
      ],
    },
  ],

  'cement-types': [
    {
      concept: '混合水泥：高爐、飛灰與卜作嵐材料的共同性格',
      kind: 'diagram',
      title: '卜作嵐二次水化反應（Ca(OH)₂ → C-S-H 膠體）減熱增密機制圖',
      caption: '爐石粉與飛灰消耗水泥水化副產物氫氧化鈣 Ca(OH)₂ 生成額外緻密 C-S-H 膠體，顯著降低水化熱並提升後期強度與抗蝕性。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '卜作嵐（高爐爐石／飛灰／矽灰）二次水化反應路徑', 'green', 12);
        s += box(22, 50, 158, 66, ['一次水化', '水泥 + 水 →', 'C-S-H + Ca(OH)₂'], { tone: 'blue', size: 11.2 });
        s += arrow(182, 83, 214, 83, { tone: 'ink', w: 1.8 });
        s += box(216, 50, 158, 66, ['卜作嵐二次反應', 'Ca(OH)₂ + SiO₂ →', '額外緻密 C-S-H'], { tone: 'green', size: 11.2 });
        s += arrow(376, 83, 408, 83, { tone: 'ink', w: 1.8 });
        s += box(410, 50, 144, 66, ['工程效益', '填塞毛細孔隙', '後期強、耐海蝕'], { tone: 'violet', size: 11.2 });
        s += box(22, 138, 256, 82, [
          '三大優點（考場必考）',
          '• 降低初期水化熱（防溫度裂縫）',
          '• 提高後期強度與抗硫酸鹽／氯離子侵蝕',
          '• 減少熟料用量、顯著降低碳排放',
        ], { tone: 'green', size: 10.8 });
        s += box(294, 138, 260, 82, [
          '兩大施工注意（不可忽略）',
          '• 早期強度發展較慢（拆模不可過早）',
          '• 須延長濕治養護時間以確保二次水化',
          '• 不可直接替代需極早強的緊急搶修工程',
        ], { tone: 'amber', size: 10.8 });
        return svg(576, 236, s);
      })(),
      takeaways: [
        '高爐爐石具潛在水硬性，飛灰與矽灰為典型卜作嵐材料，共同特徵是「初期慢熱、後期更強更緻密」。',
        '海港碼頭與巨積基礎常優先採用高爐或飛灰混合水泥以抑制鹼-粒料反應與水化熱。',
      ],
    },
    {
      concept: '特殊水泥：白水泥、高鋁水泥與膨脹水泥',
      kind: 'table',
      title: '三大特殊水泥（白水泥／高鋁水泥／膨脹水泥）成分特徵與用途表',
      caption: '依特殊工程機能選用：白水泥控低氧化鐵（C₄AF），高鋁水泥具極早強與耐高溫，膨脹水泥補償乾縮裂縫。',
      table: {
        headers: ['特殊水泥種類', '關鍵化學組成特徵', '核心物理特性', '建築工程代表用途'],
        rows: [
          ['白水泥 (White Cement)', '嚴格限制 Fe₂O₃ 與 MnO 含量（幾乎無 C₄AF）', '潔白美觀，可加無機色料調成彩色水泥', '裝飾粉刷、磨石子地坪、磁磚填縫、藝術預鑄板'],
          ['高鋁水泥 (Aluminous)', '主要成分為鋁酸鈣（CA），非矽酸鈣', '24 小時即達極高早強、耐高溫與耐硫酸鹽；但高溫潮濕會晶相轉化致強度倒縮', '緊急搶修工程、耐火爐襯；嚴禁與普通水泥隨意混用或用於高溫潮濕主結構'],
          ['膨脹水泥 (Expansive)', '摻入硫鋁酸鈣系等膨脹劑生成受控鈣礬石', '硬化過程產生微膨脹，抵銷乾縮拉應力', '地下室防水牆、蓄水池、無收縮灌漿與二次施工接縫'],
        ],
      },
      takeaways: [
        '普通水泥之所以呈灰黑色，是因為含有鐵鋁酸四鈣（C₄AF）；白水泥即是去除氧化鐵原料製得。',
        '高鋁水泥雖 1 天強度極高，但長期處於高溫多濕環境可能發生晶體轉化（強度折減），一般建築主結構少用。',
      ],
    },
  ],

  'cement-vicat': [
    {
      concept: '試驗誤差控制',
      kind: 'diagram',
      title: '維卡儀（CNS 786）凝結時間試驗五大誤差來源與標準控管圖',
      caption: '凝結時間對溫濕度極度敏感：室溫 23±2°C、養護箱濕度 ≥ 95%、插針不可靠模壁且貫入間距 ≥ 5 mm。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '維卡儀凝結時間試驗標準操作與誤差防線', 'blue', 12);
        s += box(20, 44, 168, 84, ['溫濕度控管', '拌合室 23 ± 2°C', '養護箱 RH ≥ 95%', '偏高溫會提前假凝'], { tone: 'red', size: 10.8 });
        s += box(202, 44, 168, 84, ['標準稠度用水量', '先以 10 mm 圓桿', '30 秒貫入 10 ± 1 mm', '水多凝慢、水少凝快'], { tone: 'blue', size: 10.8 });
        s += box(384, 44, 168, 84, ['貫入操作手勢', '針端輕觸漿面自由落', '不得施加外力下壓', '兩孔距 ≥ 5 mm、離壁 ≥ 10 mm'], { tone: 'green', size: 10.8 });
        s += box(20, 146, 532, 74, [
          '初凝 vs 終凝判定門檻（CNS 61 第 I 型卜特蘭水泥）',
          '• 初凝（開始失去塑性）：1 mm 維卡針貫入深度達 25 mm 之時刻 → 規範 ≥ 45 分鐘',
          '• 終凝（開始產生硬度）：維卡針於漿面不留明顯壓痕（僅針尖痕、環不留痕） → 規範 ≤ 375 分鐘（6.25 hr）',
        ], { tone: 'violet', size: 11 });
        return svg(572, 236, s);
      })(),
      takeaways: [
        '水灰比偏高會使水泥粒子間距變大、水化搭橋變慢，導致初凝與終凝時間明顯延長。',
        '起算時刻一律從「水泥與拌合水接觸瞬間」開始計時，絕非從填模完成後起算。',
      ],
    },
  ],

  'cement-strength': [
    {
      concept: '為何使用標準砂？',
      kind: 'diagram',
      title: 'CNS 1010 水泥砂漿抗壓試體（50 mm 立方）與渥太華標準砂角色圖',
      caption: '使用純度高、顆粒均勻圓潤的渥太華標準砂（水泥：砂 = 1 : 2.75），才能控制變因、精準反映水泥本身膠結強度。',
      svg: (() => {
        let s = '';
        // Left: 50mm cube schematic
        s += polygon([[58, 82], [138, 82], [164, 62], [84, 62]], { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += rect(58, 82, 80, 80, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += polygon([[138, 82], [164, 62], [164, 142], [138, 162]], { tone: 'blue', fill: 'muted', soft: true, w: 1.6 });
        s += dim(58, 174, 138, 174, '50 mm', { tone: 'ink', offset: 14 });
        s += dim(46, 82, 46, 162, '50 mm', { tone: 'ink', offset: -22 });
        s += arrow(104, 24, 104, 64, { tone: 'red', w: 2.4, label: '壓力荷重 P', labelOffset: [8, 2], labelSize: 11.5 });
        s += text(108, 206, '受壓面積 A = 2,500 mm²', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        // Right: Why Ottawa sand?
        s += box(214, 26, 336, 94, [
          '為何必用渥太華標準砂（Ottawa Sand）？',
          '1. SiO₂ 純度極高，不與水泥產生異常化學干擾',
          '2. 粒徑級配統一、圓潤無尖角，拌合需水量穩定',
          '3. 排除砂材品質變異，使不同批次水泥強度可公平比較',
        ], { tone: 'green', size: 11 });
        s += box(214, 134, 336, 80, [
          'CNS 1010 必考配比與強度計算',
          '重量比：水泥 1 ： 標準砂 2.75（水灰比 0.485）',
          '抗壓強度 fc = P (N) ÷ 2,500 (mm²) [MPa]',
          '例：P = 75 kN → fc = 75,000 / 2,500 = 30 MPa',
        ], { tone: 'amber', size: 11 });
        return svg(572, 230, s);
      })(),
      takeaways: [
        '水泥砂漿試體是 50×50×50 mm 立方體（面積 2500 mm²），切勿與混凝土 φ150×300 mm 圓柱體混淆。',
        '若改用純水泥漿不加砂，乾縮裂縫過大且反應熱劇烈，無法代表實際砂漿與混凝土膠結行為。',
      ],
    },
    {
      concept: '水泥比重、細度與健度：三個品管試驗',
      kind: 'table',
      title: '水泥進場三大物理品管試驗（比重／細度／健度）儀器與目的總表',
      caption: '李氏比重瓶必裝煤油防反應；氣透儀測比表面積評估水化速度；熱壓膨脹檢查游離石灰與氧化鎂導致的遲發爆裂。',
      table: {
        headers: ['試驗項目', '標準試驗儀器', '關鍵操作細節', '數值意義與規範門檻'],
        rows: [
          ['比重 (Specific Gravity)', '李氏比重瓶 (Le Chatelier Flask)', '瓶內裝無水煤油（絕不可用水，避免水化反應）', '普通水泥約 3.15；若大幅下降代表受潮風化或混入輕質摻料'],
          ['細度 (Fineness)', '布萊恩氣透儀 (Blaine) 或 45 μm 篩', '測空氣通過水泥粉層阻力換算比表面積 (cm²/g)', '越細水化越快、早強高，但水化熱與乾縮也增大（CNS 61 ≥ 2800 cm²/g）'],
          ['健度 (Soundness)', '熱壓膨脹試驗釜 (Autoclave)', '高溫高壓蒸汽加速游離 CaO 與 MgO 膨脹反應', '檢驗硬化後是否產生體積安定性不良開裂（CNS 61 膨脹率 ≤ 0.8%）'],
        ],
      },
      takeaways: [
        '李氏比重瓶用煤油的理由是「煤油不與水泥發生水化反應」——統測最高頻選擇題之一。',
        '水泥健度不良的主因是過量「游離石灰（Free CaO）」或「游離氧化鎂（MgO）」在硬化後緩慢水化膨脹。',
      ],
    },
  ],

  'cement-storage': [
    {
      concept: '進場驗收與批次管理',
      kind: 'diagram',
      title: '工地袋裝水泥倉儲防潮（離地／離牆／限高／FIFO）標準配置剖面圖',
      caption: '水泥極易吸濕風化結塊：倉庫須設棧板離地 ≥ 30 cm、離牆 ≥ 30 cm、堆疊 ≤ 10 包，並嚴格遵守先進先出（FIFO）。',
      svg: (() => {
        let s = '';
        // Warehouse walls & floor
        s += rect(28, 30, 14, 178, { tone: 'ink', fill: 'muted', soft: true, w: 1.6 });
        s += ground(28, 360, 208);
        // Pallet raised 30cm
        s += rect(92, 180, 196, 12, { tone: 'amber', fill: 'amber', soft: true, w: 1.6 });
        s += rect(102, 192, 16, 16, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        s += rect(182, 192, 16, 16, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        s += rect(262, 192, 16, 16, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        // Stacked cement bags (10 layers schematic)
        for (let i = 0; i < 6; i++) {
          s += rect(102, 160 - i * 19, 176, 17, { tone: 'blue', fill: 'blue', soft: true, w: 1.3, rx: 4 });
        }
        s += text(190, 118, '每袋 50 kg（堆疊 ≤ 10 包）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        // Dimensions
        s += dim(42, 148, 102, 148, '離牆 ≥30cm', { tone: 'red', offset: -16 });
        s += dim(298, 180, 298, 208, '離地 ≥30cm', { tone: 'red', offset: 38 });
        s += dim(96, 65, 96, 180, '≤10 包', { tone: 'blue', offset: -22 });
        // Right box: acceptance & FIFO
        s += box(374, 34, 180, 174, [
          '進場驗收與批次控管',
          '• 核對出廠證明與批號',
          '• 先進先出（FIFO）領料',
          '• 儲期逾 3 個月須複驗',
          '• 手捏可碎＝受壓結塊',
          '• 堅硬難碎＝風化報廢',
        ], { tone: 'green', size: 10.8 });
        return svg(574, 228, s);
      })(),
      takeaways: [
        '堆疊過高超過 10 包會使底層水泥受重壓發生「倉庫壓結」；若已吸濕結硬成塊則活性喪失，不得用於結構物。',
        '每包 50 kg 水泥以比重 3.15 換算，其「實質絕對體積」為 50 ÷ 3.15 ≈ 15.87 公升（配比設計絕對體積法必用）。',
      ],
    },
  ],

  concrete: [
    {
      concept: '混凝土組成與水化反應',
      kind: 'diagram',
      title: '普通混凝土四大組成體積占比（粒料 70%＋水泥漿 28%＋空氣 2%）環圖',
      caption: '粒料占混凝土總體積約 70%–75% 提供骨架剛性並抑制乾縮；水泥漿包覆粒料提供流動工作性與硬化後的膠結強度。',
      svg: (() => {
        let s = '';
        s += donut(148, 126, 76, [
          { label: '粗粒料', value: 42, tone: 'blue' },
          { label: '細粒料', value: 28, tone: 'green' },
          { label: '拌合水', value: 17, tone: 'violet' },
          { label: '水泥', value: 11, tone: 'amber' },
          { label: '空氣', value: 2, tone: 'red' },
        ], { inner: 38 });
        s += text(148, 126, '1 m³', { tone: 'ink', size: 14, weight: 'bold', anchor: 'middle', baseline: 'middle' });
        s += box(282, 26, 272, 194, [
          '混凝土微觀構造分工',
          '• 粗細粒料（70%～75%）：承壓骨架、',
          '  減少水泥用量、大幅抑制乾縮與水化熱',
          '• 水泥漿（水＋水泥 ≈ 25%～28%）：',
          '  水化生成 C-S-H 膠體黏結粒料與填隙',
          '• 空氣（1%～2%，輸氣劑可達 4%～6%）：',
          '  微小氣泡改善工作性與抗凍融循環',
        ], { tone: 'blue', size: 10.8 });
        return svg(574, 246, s);
      })(),
      takeaways: [
        '粒料雖為惰性填充材，卻占總體積七成以上；級配良好能減少空隙率、降低水泥漿需求並提升經濟性與體積穩定性。',
        '水灰比決定水泥漿體本身的毛細孔隙率，是影響硬固強度與水密性最關鍵的單一參數。',
      ],
    },
    {
      concept: '坍度試驗與抗壓強度試驗',
      kind: 'diagram',
      title: 'CNS 1176 坍度錐（10–20–30 cm）與 CNS 1232 圓柱試體抗壓圖解',
      caption: '新拌混凝土量坍度（分 3 層各搗 25 次，垂直緩提量頂面下沉量）；硬固 28 天壓標準 φ15×30 cm 圓柱體求 fc′。',
      svg: (() => {
        let s = '';
        // Left: Slump cone
        s += box(20, 14, 252, 26, '新拌工作性：CNS 1176 坍度試驗', { tone: 'blue', size: 11.5 });
        s += ground(30, 264, 206);
        s += polygon([[72, 86], [108, 86], [126, 206], [54, 206]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(90, 76, '頂徑 10 cm', { tone: 'blue', size: 10, anchor: 'middle' });
        s += text(90, 222, '底徑 20 cm', { tone: 'blue', size: 10, anchor: 'middle' });
        s += dim(42, 86, 42, 206, '高 30cm', { tone: 'ink', offset: -20 });
        // Slumped concrete beside it
        s += path('M 156,206 Q 168,124 192,124 Q 216,124 228,206 Z', { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += line(108, 86, 232, 86, { tone: 'red', dash: 'dash', w: 1.4 });
        s += dim(238, 86, 238, 124, '坍度 S', { tone: 'red', offset: 26 });
        s += text(144, 240, '分 3 層填裝，每層搗實 25 次', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // Right: Cylinder compressive test
        s += box(294, 14, 258, 26, '硬固強度：CNS 1232 圓柱試體抗壓', { tone: 'green', size: 11.5 });
        s += rect(348, 86, 62, 120, { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += arrow(379, 48, 379, 84, { tone: 'red', w: 2.4, label: 'P_max', labelOffset: [8, 2], labelSize: 11 });
        s += text(379, 148, 'φ15×30\ncm', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(424, 72, 128, 134, [
          'CNS 1232 要點',
          '高徑比 H/D = 2',
          'A = πD²/4',
          'fc′ = P_max / A',
          '標準濕治 28 天',
          '端面須蓋平受壓',
        ], { tone: 'violet', size: 10.4 });
        return svg(572, 252, s);
      })(),
      takeaways: [
        '坍度錐尺寸口訣「10–20–30 cm」，分 3 層各搗 25 次；拔模時間約 5 ± 2 秒，量「原高度 30 cm 至試體最高點」差值。',
        '圓柱試體高徑比（H/D）固定為 2（φ15×30 cm 或 φ10×20 cm）；若高徑比小於 2，須乘折減係數修正表觀偏高強度。',
      ],
    },
  ],

  'stone-ceramics-glass': [
    {
      concept: '建築石材地質三大分類與物理特性',
      kind: 'table',
      title: '建築天然石材三大岩類（火成／沉積／變質）代表石種與工程適用表',
      caption: '戶外抗酸雨耐磨首選花崗岩（火成岩）；大理石（變質岩，主成分 CaCO₃）易受酸雨溶蝕，較適合室內牆地坪裝飾。',
      table: {
        headers: ['地質岩類', '代表建築石材', '主要礦物與物性特徵', '建築工程適用部位與禁忌'],
        rows: [
          ['火成岩 (Igneous)', '花崗岩、安山岩、玄武岩', '結晶緻密、硬度高、吸水率低、耐酸雨與耐磨極佳；但耐火性略遜（石英 573°C 膨脹）', '外牆乾掛石材、戶外廣場地坪、紀念碑與大廳高人流地板'],
          ['沉積岩 (Sedimentary)', '砂岩、石灰岩、凝灰岩', '具層理與較多孔隙、質軟易加工雕刻、吸水率較高', '景觀矮牆、室內文化石面材；戶外須加強防水防污處理'],
          ['變質岩 (Metamorphic)', '大理石、蛇紋石、板岩', '大理石紋理華麗易拋光，但主成分為 CaCO₃，遇酸雨易失光粉化；板岩具劈理', '大理石宜用於室內大廳牆面與檯面；板岩常用於防滑地坪與原住民石板屋頂'],
        ],
      },
      takeaways: [
        '統測常考對比：花崗岩（酸性火成岩，含石英、長石，耐酸耐磨）vs 大理石（石灰岩變質，含方解石 CaCO₃，怕酸雨）。',
        '花崗岩雖硬，但遇火災高溫（約 573°C 以上）石英發生 α→β 晶相轉變體積驟增而容易爆裂，耐火性反不如部分安山岩或凝灰岩。',
      ],
    },
    {
      concept: '石材規格與材積計算',
      kind: 'diagram',
      title: '營建石材／木材「才積」定義（面積才 vs 體積才）換算速算圖',
      caption: '台灣裝修與建材估價必區分「面積才（1 尺 × 1 尺）」與「體積才（1 寸 × 1 寸 × 10 尺）」：1 m³ ≈ 360 體積才、1 坪 = 36 面積才。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '台灣建築裝修與石木材估價「才數」換算對照', 'blue', 12);
        s += box(22, 48, 256, 168, [
          '面積才（石材板材／玻璃計價）',
          '1 台尺 ≈ 30.3 cm（≈ 0.303 m）',
          '1 才 = 1 尺 × 1 尺 ≈ 0.0918 m²',
          '1 m² ≈ 10.89 才（速算 ≈ 11 才）',
          '1 坪 = 6 尺 × 6 尺 = 36 才',
          '≈ 3.3058 m²',
        ], { tone: 'blue', size: 11 });
        s += box(294, 48, 258, 168, [
          '體積才（原木／塊石材積）',
          '1 才 = 1 寸 × 1 寸 × 10 尺',
          '= 100 立方寸 ≈ 0.00278 m³',
          '1 m³ ≈ 359.4 才（工程速算 360 才）',
          '例：0.5 m³ 檜木塊 ≈ 180 才',
          '例：厚 1 寸板材之面積才＝體積才',
        ], { tone: 'green', size: 11 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        '記住三個黃金數字：1 坪 = 36 面積才 ≈ 3.306 m²；1 m² ≈ 10.89 面積才；1 m³ ≈ 360 體積才。',
        '石材板材若標示「2 cm 厚花崗岩每才多少元」，實務多按「面積才」計價；厚塊石或角材則按「體積才」計價。',
      ],
    },
  ],

  wood: [
    {
      concept: '木材之異向性與濕脹乾縮',
      kind: 'chart',
      title: '木材三主方向（弦向／徑向／縱向）全乾縮率對比與開裂方向圖',
      caption: '含水率降至纖維飽和點（FSP ≈ 30%）以下才發生乾縮：弦向乾縮率約為徑向 2 倍，因此圓木乾燥時常沿徑向出現 V 型裂口。',
      svg: barChart({
        w: 540,
        h: 252,
        categories: ['弦向（沿年輪切線）', '徑向（由髓心向外）', '縱向（順木紋軸向）'],
        series: [
          { name: '典型乾縮率下限 (%)', tone: 'blue', values: [6.0, 3.0, 0.1] },
          { name: '典型乾縮率上限 (%)', tone: 'red', values: [12.0, 6.0, 0.3] },
        ],
        y: { max: 14, ticks: [0, 3, 6, 9, 12], label: '全乾縮率 (%)' },
        values: true,
        valueFmt: (v) => `${v}%`,
      }),
      takeaways: [
        '木材乾縮排序「弦向（最大）> 徑向 > 縱向（幾乎為零）」：弦向與徑向比約 2 : 1，正是實木板翹曲與圓木放射裂的主因。',
        '含水率高於纖維飽和點（約 28%–30%）時僅進出細胞腔自由水，木材體積幾乎不脹縮。',
      ],
    },
    {
      concept: '木材防腐防蟻處理與試驗步驟',
      kind: 'diagram',
      title: 'ACQ 防腐木加壓釜滲透工法（前真空 → 加壓注入 → 後真空）流程圖',
      caption: '環保銅氨季胺鹽（ACQ，無砷無鉻）透過三段壓力循環深入木材邊材細胞壁，提供戶外木構件長效防腐防白蟻保護。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, 'CNS 3000 木材滿細胞法加壓防腐處理四步驟', 'green', 12);
        s += flow(20, 48, [
          ['1. 窯乾備料', '含水率降至', '≤ 25%～30%'],
          ['2. 前真空抽氣', '抽出細胞腔空氣', '利藥液滲入'],
          ['3. 加壓注入', 'ACQ 藥液加壓', '1.0～1.5 MPa'],
          ['4. 後真空排液', '吸除表面殘液', '防滴漏並固著'],
        ], { w: 118, h: 72, gap: 22, tones: ['amber', 'blue', 'green', 'violet'], size: 11 });
        s += box(20, 142, 534, 72, [
          '防腐藥劑演進與 CNS 453 力學試驗對照',
          '• 舊型 CCA（含鉻、銅、砷）因重金屬毒性已限用；住宅景觀改採環保型 ACQ（銅氨季胺鹽）',
          '• CNS 453 無瑕疵小試體試驗：順紋抗拉 > 靜曲抗彎 > 順紋抗壓 ≫ 橫紋抗壓／順紋剪力',
        ], { tone: 'ink', size: 10.8 });
        return svg(574, 228, s);
      })(),
      takeaways: [
        '「前真空」排空木細胞空氣才能讓藥液深入；「後真空」則是清除表面多餘藥水減少環境汙染。',
        '防腐處理完成後若在工地現場鋸切或鑽孔，新暴露切面必須補刷專用防腐塗料，否則白蟻會從切口入侵。',
      ],
    },
    {
      concept: '木材的定義、比重與強度試驗、品質辨識',
      kind: 'table',
      title: '針葉樹材（軟材）vs 闊葉樹材（硬材）與邊材／心材性質對照表',
      caption: '心材含樹脂與單寧較耐久防腐；實質比重（細胞壁木質）各樹種幾乎相同（約 1.54），視比重越大代表孔隙越少、強度越高。',
      table: {
        headers: ['分類對比', '代表樹種／部位', '細胞構造與比重特徵', '建築工程用途與選材重點'],
        rows: [
          ['針葉樹材（軟材）', '台灣檜木、杉木、松木', '通直輕軟、比重較低、加工容易、變形小', '結構梁柱、桁架、模板支撐與傳統木構大木作'],
          ['闊葉樹材（硬材）', '柚木、橡木、櫸木、胡桃木', '質地緻密堅硬、耐磨性佳、紋理華麗豐富', '實木地板、樓梯踏板、門窗框架與高檔裝修家具'],
          ['心材 vs 邊材', '心材（樹幹內部深色）vs 邊材（外圍淺色）', '心材含膠質防腐耐蝕佳；邊材水分多但藥劑易滲透', '結構承重優先取心材；加壓防腐木反較易滲透入邊材'],
        ],
      },
      takeaways: [
        '木材「真比重（木質實質比重）」不分樹種皆約 1.54；會浮在水面上是因為內部充滿空氣孔隙（氣乾視比重多在 0.4–0.8）。',
        '活節（與周圍組織密合）強度折減小；死節（易脫落形成孔洞）嚴重削弱梁拉區抗彎強度。',
      ],
    },
  ],

  'polymers-asphalt': [
    {
      concept: '塑膠資源回收標籤號碼',
      kind: 'table',
      title: '塑膠 1–7 號分類碼與建築管線／板材工程對應總表',
      caption: '建築水電與裝修最常考 3 號 PVC（給排水硬管、電線導管）、2 號 HDPE（地下管／防水膜）與 5 號 PP（耐熱管件）。',
      table: {
        headers: ['回收碼與縮寫', '化學名稱', '關鍵物性（耐熱／耐衝擊）', '建築與土木常見應用'],
        rows: [
          ['1 號 PET', '聚對苯二甲酸乙二酯', '透明氣密佳，耐熱約 60–70°C', '再生纖維地毯、吸音棉板材（由寶特瓶回收）'],
          ['2 號 HDPE', '高密度聚乙烯', '耐酸鹼腐蝕、耐衝擊、柔韌不漏水', '地下埋設給水／排水管、垃圾掩埋場防滲地工膜'],
          ['3 號 PVC', '聚氯乙烯（含氯，難燃自熄）', '硬質耐蝕價廉，燃燒易產生氯化氫毒氣', '建築給排水管、電線導管、塑膠地板與氣密窗框'],
          ['5 號 PP / 6 號 PS', '聚丙烯 / 聚苯乙烯', 'PP 耐熱達 100°C+；PS 發泡（保麗龍）隔熱佳但易燃', 'PP 化學實驗室排水管；發泡 PS／XPS 用於屋頂隔熱層'],
        ],
      },
      takeaways: [
        'PVC（3 號）因分子含氯原子而具「離火自熄」特性，成為建築硬質水管與電線導管主力，但遇大火會釋放有毒戴奧辛／HCl。',
        '壓克力板（PMMA）透光率高達 92%（高於普通玻璃），常歸入 7 號其他類，用於採光罩與建築模型製作。',
      ],
    },
    {
      concept: '建築三大防水樹脂與塗料比較：Epoxy vs PU vs Silicone',
      kind: 'table',
      title: '建築三大合成樹脂（PU／Epoxy／Silicone）耐候彈性與適用部位比較表',
      caption: 'PU 彈性佳適合屋頂防水但怕紫外線須塗面漆；Epoxy 耐磨耐化適合室內地下室地坪但極怕日曬粉化；Silicone 耐候密封填縫首選。',
      table: {
        headers: ['樹脂種類', '延伸率與硬度', '耐候／抗 UV 與耐化性', '正確施工部位與禁忌'],
        rows: [
          ['PU 聚氨酯', '高彈性延伸率（300%–500%），抗結構微裂', '耐水解與耐紫外線較弱，必須加塗抗 UV 保護面漆', '屋頂露台、中庭防水層、運動場跑道（基面須乾燥防起泡）'],
          ['Epoxy 環氧樹脂', '高硬度、耐磨耗、對混凝土附著力極強（屬熱固性）', '抗酸鹼油脂極佳，但長期日曬會黃變粉化', '地下室停車場耐磨地坪、無塵室、結構裂縫灌注補強（忌戶外曝曬）'],
          ['Silicone 矽利康', '優異伸縮位移追隨性（中性／酸性）', '極佳耐紫外線、耐高低溫與防水氣密性', '玻璃帷幕接縫、門窗框周圍塞水路（石材周邊必選中性防垂流型防汙染）'],
        ],
      },
      takeaways: [
        '考場秒殺區分：戶外屋頂抗裂選 PU（加面漆）或改質瀝青；室內停車場耐磨抗油選 Epoxy；帷幕門窗接縫選中性 Silicone。',
        '酸性矽利康固化釋放醋酸，會腐蝕金屬鋁框並滲透石材造成變色，建築外牆門窗與大理石接縫一律使用「中性矽利康」。',
      ],
    },
    {
      concept: '建築防水工法：瀝青油毛氈',
      kind: 'diagram',
      title: '屋頂多層防水構造（熱瀝青油毛氈 vs 高分子單層膜）剖面層次圖',
      caption: '無論採瀝青油毛氈或 TPO／PVC 單層膜，皆須落實「素地整平 → 洩水坡度 → 轉角補強 → 防水主層 → 隔熱保護層」完整斷面。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '建築屋頂防水標準構造層次（由下而上）', 'blue', 12);
        const layers: { y: number; h: number; label: string; note: string; tone: 'muted' | 'amber' | 'blue' | 'green' | 'violet' }[] = [
          { y: 176, h: 34, label: '1. RC 結構樓板＋洩水坡度（1/50～1/100）', note: '導水至落水頭', tone: 'muted' },
          { y: 146, h: 28, label: '2. 素地整平＋底油（Primer）＋女兒牆轉角圓弧補強', note: '防銳角刺破', tone: 'amber' },
          { y: 112, h: 32, label: '3. 防水主層（瀝青油毛氈熱工法 或 TPO／PU 彈性膜）', note: '連續無縫阻水', tone: 'blue' },
          { y: 80, h: 30, label: '4. 隔熱層（PS 隔熱板）＋分離滑動層', note: '減緩熱脹冷縮', tone: 'green' },
          { y: 46, h: 32, label: '5. 壓層保護（泡沫混凝土／隔熱磚）＋伸縮縫', note: '抗 UV 與人行保護', tone: 'violet' },
        ];
        for (const l of layers) {
          s += rect(24, l.y, 372, l.h, { tone: l.tone, fill: l.tone, soft: true, w: 1.5, rx: 3 });
          s += text(210, l.y + l.h / 2 + 4, l.label, { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
          s += text(408, l.y + l.h / 2 + 4, l.note, { tone: l.tone, size: 10.5, weight: 'bold' });
        }
        return svg(574, 224, s);
      })(),
      takeaways: [
        '屋頂漏水逾七成發生在「女兒牆轉角、落水頭周邊與貫穿管線接縫」，因此必須先做泛水圓弧與加層補強網。',
        '屋頂防水必選「氧化瀝青」（高軟化點，夏季曝曬不流淌）；道路鋪面才選「直吹瀝青」（高延展性）。',
      ],
    },
  ],

  metals: [
    {
      concept: '金屬防蝕與陰極保護技術',
      kind: 'diagram',
      title: '犧牲陽極陰極保護（熱浸鍍鋅 Zn／地下管線 Mg 塊）電化學防蝕圖',
      caption: '利用金屬活性序（Mg > Zn > Fe > Sn > Cu）：比鐵更活潑的鋅／鎂優先氧化提供電子，使被保護的鋼構保持陰極而不生鏽。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '金屬活性序與兩種鍍層破損後之電化學對比', 'blue', 12);
        // Left: Galvanized steel (Zn > Fe)
        s += box(20, 44, 256, 178, [
          '熱浸鍍鋅鋼板（Zn 保護 Fe）',
          '活性：Zn（陽極） > Fe（陰極）',
          '即使表面刮傷露鐵：',
          '鋅層優先氧化釋放電子 →',
          '強制鐵基體維持陰極「不生鏽」',
          '（犧牲陽極陰極保護）',
        ], { tone: 'green', size: 11 });
        // Right: Tin plate (Fe > Sn)
        s += box(296, 44, 256, 178, [
          '鍍錫馬口鐵（Sn 包覆 Fe）',
          '活性：Fe（陽極） > Sn（陰極）',
          '完整時靠隔絕防鏽；一旦刮傷：',
          '鐵比錫活潑 → 鐵變陽極加速腐蝕',
          '局部穿孔鏽蝕比裸鋼更快！',
          '（建築戶外鋼構改採鍍鋅或塗裝）',
        ], { tone: 'red', size: 11 });
        return svg(572, 238, s);
      })(),
      takeaways: [
        '活性序記憶：鎂（Mg）> 鋁（Al）> 鋅（Zn）> 鐵（Fe）> 錫（Sn）> 銅（Cu）；欲保護鋼鐵，犧牲陽極必選活性大於鐵的 Mg、Al 或 Zn。',
        '海事鋼樁與地下輸油管線除犧牲陽極法外，也可採「外加電流陰極保護法（ICCP）」，把被保護鋼體接直流電源負極。',
      ],
    },
    {
      concept: '建築常用的非鐵金屬與不鏽鋼',
      kind: 'table',
      title: '建築非鐵金屬（鋁／銅）與不鏽鋼（304 vs 316）性能選材表',
      caption: '鋁合金輕量且可陽極處理，但怕強鹼（新拌水泥砂漿）腐蝕；不鏽鋼含鉻 ≥ 10.5% 生成鈍化膜，濱海區必選含鉬的 316。',
      table: {
        headers: ['金屬材料', '關鍵成分與比重', '防蝕機制與弱點', '建築工程代表用途'],
        rows: [
          ['鋁及鋁合金', '比重 2.7（約鋼之 1/3）', '表面自然生成 Al₂O₃ 膜（陽極處理加厚）；但遇強鹼性新拌砂漿易腐蝕', '鋁門窗框、帷幕牆擠型料、屋頂輕質覆面（崁縫須先防鹼隔離）'],
          ['銅及銅合金', '比重 8.9，導電導熱極佳', '表面生成緻密鹼式碳酸銅「銅綠」保護層，百年耐候', '建築電線、古蹟與教堂銅屋頂、給水銅管與五金鎖件'],
          ['304 不鏽鋼', '18% Cr – 8% Ni（沃斯田鐵系，無磁性）', '表面極薄 Cr₂O₃ 鈍化膜抗鏽；但高鹽分濱海環境易生點蝕', '一般建築扶手欄杆、門窗五金、水槽與室內裝修收邊'],
          ['316 不鏽鋼', '304 基礎再添加 2%–3% 鉬（Mo）', '鉬元素顯著強化抗氯離子點蝕能力', '濱海地區戶外欄杆、港灣帷幕固定件、泳池與化工場構件'],
        ],
      },
      takeaways: [
        '鋁窗安裝於 RC 牆開口時，鋁料接觸鹼性水泥砂漿極易氧化起白斑，因此表面陽極塗膜與防鹼隔離膠帶不可或缺。',
        '不鏽鋼抗鏽的靈魂元素是「鉻（Cr）」；濱海防鹽害升級為 316 的關鍵元素是「鉬（Mo）」。',
      ],
    },
  ],

  'green-materials': [
    {
      concept: '綠建材標章四大分類體系',
      kind: 'diagram',
      title: '台灣綠建材標章（GBM）四大分類核心指標與應用空間矩陣圖',
      caption: '口訣「健、生、再、高」：健康管室內低甲醛／TVOC、生態管天然無匱乏、再生管廢料循環、高性能管透水隔音節能玻璃。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '台灣綠建材標章四大分類（內政部建研所）', 'green', 12);
        s += box(20, 46, 258, 86, [
          '1. 健康綠建材（市占最高）',
          '低甲醛 HCHO ≤ 0.05 mg/(m²·h)',
          '低 TVOC ≤ 0.19 mg/(m²·h)',
          '例：低逸散塗料、系統板、合板',
        ], { tone: 'green', size: 10.8 });
        s += box(294, 46, 258, 86, [
          '2. 生態綠建材',
          '無匱乏危機天然材、低人工處理',
          '製程低耗能、符合永續林業驗證',
          '例：FSC 認證實木、竹建材、珪藻土',
        ], { tone: 'blue', size: 10.8 });
        s += box(20, 146, 258, 86, [
          '3. 再生綠建材',
          '回收營建／工業廢料再製成建材',
          '減廢降碳且無重金屬溶出風險',
          '例：再生粒料磚、廢玻璃微晶石',
        ], { tone: 'amber', size: 10.8 });
        s += box(294, 146, 258, 86, [
          '4. 高性能綠建材',
          '具防音、透水、節能或防眩等機能',
          '大幅降低建築營運能耗與噪音',
          '例：Low-E 複層玻璃、高透水磚、隔音墊',
        ], { tone: 'violet', size: 10.8 });
        return svg(572, 246, s);
      })(),
      takeaways: [
        '《建築技術規則》規定室內裝修綠建材使用率至少須達總面積 60%、戶外地面材料須達 20%（隨法規修訂持續提高）。',
        '隔熱節能 Low-E 玻璃與樓板防音緩衝墊屬於「高性能綠建材」，切勿誤歸為健康或生態類。',
      ],
    },
    {
      concept: '再生骨材與再生粒料應用分級',
      kind: 'diagram',
      title: '營建廢混凝土再生粒料（RCA）製程與工程分級應用流程圖',
      caption: '廢棄混凝土經破碎、磁選除鐵與水洗除雜篩分後，依吸水率與強度等級分級應用於低強度路基、非結構次要件或受控結構件。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '廢混凝土循環再生粒料製程與分級管控', 'amber', 12);
        s += flow(20, 48, [
          ['拆除分類', '剔除木塑磚瓦', '減少雜質'],
          ['破碎磁選', '鄂式破碎機', '吸除廢鋼筋'],
          ['篩分清洗', '去除附著舊粉', '分級粒徑'],
          ['物性檢測', '測吸水率比重', 'SSD 配比修正'],
        ], { w: 118, h: 68, gap: 22, tones: ['muted', 'amber', 'blue', 'green'], size: 10.8 });
        s += box(20, 138, 256, 82, [
          '再生粒料物性特徵（舊砂漿附著）',
          '• 吸水率顯著高於天然河砂石',
          '• 比重略低、磨損率較高',
          '• 拌合前必測含水率並修正用水',
        ], { tone: 'red', size: 10.8 });
        s += box(294, 138, 260, 82, [
          '依品質分級適用範圍',
          '• 高品質（低吸水）：受控比例結構體',
          '• 中品質：步道透水磚、水溝蓋、緣石',
          '• 一般級：道路級配底層、管溝 CLSM 回填',
        ], { tone: 'green', size: 10.8 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        '再生粒料因表面黏附舊多孔砂漿，若未先預濕或依 SSD 補水，將吸乾拌合水導致新拌混凝土坍度驟降。',
        '控制性低強度材料（CLSM）大量使用再生粒料與飛灰，兼具免夯實、易再開挖與去化廢料三重效益。',
      ],
    },
    {
      concept: '綠建築生命週期評估',
      kind: 'diagram',
      title: '建築全生命週期（LCA）蘊含碳 vs 營運碳五階段碳足跡圖',
      caption: '全生命週期碳排涵蓋「原料開採與製造 → 運輸施工 → 數十年使用營運 → 拆除廢棄循環」：建材減碳（蘊含碳）與空調省電（營運碳）缺一不可。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '建築生命週期評估（LCA：從搖籃到搖籃）五階段', 'blue', 12);
        s += flow(18, 48, [
          ['A1–A3', '建材製造', '水泥鋼筋排碳'],
          ['A4–A5', '運輸施工', '工地機具能耗'],
          ['B1–B7', '營運使用', '空調照明修繕'],
          ['C1–C4', '拆除處置', '廢棄物清運'],
          ['D 階段', '循環再生', '回收抵減碳排'],
        ], { w: 94, h: 68, gap: 18, tones: ['red', 'amber', 'blue', 'muted', 'green'], size: 10.5 });
        s += box(18, 138, 260, 80, [
          '蘊含碳（Embodied Carbon）',
          '集中在 A1–A5 建材生產與建造期',
          '減碳戰術：低碳混合水泥、木構造、',
          '電爐再生鋼筋、減量設計與循環拆解',
        ], { tone: 'red', size: 10.8 });
        s += box(294, 138, 262, 80, [
          '營運碳（Operational Carbon）',
          '集中在 B 階段 50 年日常空調照明',
          '減碳戰術：外殼遮陽隔熱、自然通風、',
          '高效率空調、屋頂太陽光電創能',
        ], { tone: 'green', size: 10.8 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '隨著近零能耗建築普及，營運耗電大幅下降後，建材生產階段的「蘊含碳（尤其是水泥與鋼鐵）」占比將躍升為減碳主戰場。',
        '比較不同建材方案碳排時，必須確認兩者使用相同的「系統邊界（例如搖籃到大門 vs 全生命週期）」與「功能單位」。',
      ],
    },
  ],
};
