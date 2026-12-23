import type { TopicVisualMap } from '../types';
import {
  arrow, barChart, box, circle, dim, donut, dot, flow, ground, hatchRect, line,
  lineChart, path, pill, polygon, rect, svg, text, wall,
} from '../kit';

/** V10.2 材料與試驗新增 26 幅專業教學向量圖解與數據圖表 */
export const materialsVisualsV102: TopicVisualMap = {
  'basic-properties': [
    {
      concept: '孔隙率、空隙比與密實度',
      kind: 'diagram',
      title: '多孔建築材料體積組成三相圖（密實度 D、孔隙率 P 與空隙比 e）',
      caption: '將外觀總體積 V₀ 拆成純固體 V_s 與孔隙 V_v：孔隙率以 V₀ 為分母（D+P=1），空隙比則以 V_s 為分母（可大於 1）。',
      svg: (() => {
        let s = '';
        s += rect(52, 42, 130, 56, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(117, 74, '孔隙體積 V_v (30%)', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += rect(52, 98, 130, 114, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += hatchRect(52, 98, 130, 114, { spacing: 10, tone: 'amber' });
        s += text(117, 158, '固體實質 V_s (70%)', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += dim(46, 42, 46, 212, '總體積 V₀', { offset: 14, tone: 'ink' });
        s += box(234, 34, 290, 44, ['密實度 D = V_s / V₀ = 70%', 'D 越高 → 強度與抗滲越佳'], { tone: 'amber', size: 11.5 });
        s += box(234, 90, 290, 44, ['孔隙率 P = V_v / V₀ = 30%', 'D + P = 100%（必小於 1）'], { tone: 'blue', size: 11.5 });
        s += box(234, 146, 290, 48, ['空隙比 e = V_v / V_s = 30/70 = 0.43', '分母為固體 V_s，鬆散土石可 > 1'], { tone: 'violet', size: 11.5 });
        return svg(542, 226, s);
      })(),
      takeaways: [
        '密實度 D 與孔隙率 P 互補相加恆為 100%。',
        '連通開口孔隙決定吸水率與抗凍融劣化；閉口孔隙則有助隔熱保溫。',
      ],
    },
    {
      concept: '粒料四種含水狀態與配比用水修正',
      kind: 'diagram',
      title: '粒料四種含水狀態（OD / AD / SSD / Wet）與拌合用水加減判定圖',
      caption: '混凝土配比一律以面乾內飽和（SSD）為零點基準：較乾者拌合須補水，較濕者拌合須扣水並增秤濕粒料。',
      svg: (() => {
        let s = '';
        const items: { x: number; name: string; sub: string; act: string; tone: 'amber' | 'blue' | 'green' | 'red'; fillIn: number; wetRing: boolean }[] = [
          { x: 68, name: '烘乾 OD', sub: '內外全乾', act: '拌合 ＋補水', tone: 'amber', fillIn: 0, wetRing: false },
          { x: 202, name: '氣乾 AD', sub: '孔隙半滿', act: '拌合 ＋補有效水', tone: 'blue', fillIn: 0.5, wetRing: false },
          { x: 336, name: 'SSD 基準', sub: '面乾內飽和', act: '水量不增不減', tone: 'green', fillIn: 1, wetRing: false },
          { x: 470, name: '濕潤 Wet', sub: '表面帶游離水', act: '拌合 −扣表面水', tone: 'red', fillIn: 1, wetRing: true },
        ];
        for (const it of items) {
          if (it.wetRing) s += circle(it.x, 82, 37, { tone: 'blue', fill: 'blue', soft: true, w: 2, dash: 'dash' });
          s += circle(it.x, 82, 30, { tone: it.tone, fill: it.fillIn === 1 ? 'blue' : it.fillIn === 0.5 ? 'amber' : 'paper', soft: it.fillIn > 0, w: 2 });
          s += text(it.x, 85, it.name, { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
          s += text(it.x, 134, it.sub, { tone: 'muted', size: 11, anchor: 'middle' });
          s += pill(it.x, 160, it.act, it.tone, 11);
        }
        return svg(544, 186, s);
      })(),
      takeaways: [
        '表面含水率分母常以 SSD 重為基準，計算時須先扣除進入孔隙之內部吸水。',
        '潮濕粒料若未扣水會偷偷拉高水灰比，導致混凝土強度嚴重下滑。',
      ],
    },
  ],
  'cement-composition': [
    {
      concept: '水泥四大主要化合物性能對照',
      kind: 'chart',
      title: '卜特蘭水泥四大熟料礦物典型比例與水化放熱量對照圖',
      caption: 'C₃S 占比最高主導早期強度，C₃A 占比雖僅約 10% 卻擁有最高單位水化放熱量且最易遭硫酸鹽侵蝕。',
      svg: barChart({
        w: 520, h: 260,
        categories: ['C₃S (早強)', 'C₂S (晚強低熱)', 'C₃A (高熱怕硫)', 'C₄AF (灰調助熔)'],
        series: [
          { name: '典型熟料重量比 (%)', tone: 'blue', values: [50, 25, 10, 9] },
          { name: '相對放熱速率指數', tone: 'red', values: [50, 12, 86, 42] },
        ],
        y: { min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], label: '數值 (% / 指數)' },
        values: true,
      }),
      table: {
        headers: ['熟料化合物', '典型重量比', '水化速率', '關鍵工程性質'],
        rows: [
          ['C₃S 矽酸三鈣', '約 45–55%', '快', '主導 1–28 天早期強度'],
          ['C₂S 矽酸二鈣', '約 20–30%', '最慢', '最低水化熱，主導 28 天後晚期強度'],
          ['C₃A 鋁酸三鈣', '約 8–12%', '最快（易閃凝）', '最高水化熱，最怕硫酸鹽侵蝕'],
          ['C₄AF 鋁鐵酸四鈣', '約 8–10%', '中等', '降低燒成溫度並賦予水泥灰色'],
        ],
      },
      takeaways: [
        '水化熱排序：C₃A > C₃S > C₄AF > C₂S。',
        '第 IV 型低熱提高 C₂S；第 V 型抗硫嚴控 C₃A ≤ 5%。',
      ],
    },
    {
      concept: '水化產物 C-S-H 膠體與氫氧化鈣',
      kind: 'diagram',
      title: '一次水化與卜作嵐（飛灰／爐石）二次水化反應鏈圖解',
      caption: '卜作嵐礦物摻料中的活性 SiO₂ 消耗脆弱可溶的 Ca(OH)₂，轉化生成額外緻密 C-S-H 膠體，顯著增強抗滲與耐久。',
      svg: (() => {
        let s = '';
        s += box(18, 22, 138, 52, ['一次水化原料', 'C₃S / C₂S + H₂O'], { tone: 'blue', size: 12 });
        s += arrow(158, 48, 198, 48, { tone: 'ink', w: 2 });
        s += box(202, 14, 156, 36, ['C-S-H 膠體 (~70%)', '主導抗壓強度'], { tone: 'green', size: 11.5 });
        s += box(202, 60, 156, 36, ['Ca(OH)₂ (~22%)', 'pH≈13 護筋但怕酸硫'], { tone: 'amber', size: 11.5 });
        s += box(18, 118, 138, 46, ['飛灰／爐石／矽灰', '非晶質活性 SiO₂'], { tone: 'violet', size: 11.5 });
        s += arrow(158, 141, 386, 118, { tone: 'violet', w: 2 });
        s += arrow(360, 78, 388, 108, { tone: 'amber', w: 2 });
        s += box(392, 86, 152, 62, ['二次卜作嵐反應', '生成額外 C-S-H 膠體', '孔隙細化・晚強大升'], { tone: 'green', size: 11.5 });
        return svg(560, 182, s);
      })(),
      takeaways: [
        'C-S-H 膠體是抗壓強度來源；Ca(OH)₂ 維持高鹼保護鋼筋鈍化膜。',
        '卜作嵐反應在較晚期展開，因此飛灰與爐石混凝土更需確實濕養護。',
      ],
    },
  ],
  'cement-types': [
    {
      concept: 'CNS 61 五型卜特蘭水泥進階對照',
      kind: 'chart',
      title: 'CNS 61 第 I～V 型卜特蘭水泥早期與晚期相對強度發展趨勢圖',
      caption: '第 III 型早強水泥 3–7 天強度領先最多；第 IV 型低熱早期最慢，但 90 天後晚期強度能逐步趕上普通水泥。',
      svg: lineChart({
        w: 520, h: 265,
        x: { min: 0, max: 90, ticks: [3, 7, 28, 60, 90], label: '養護齡期 (天)' },
        y: { min: 0, max: 130, ticks: [0, 30, 60, 90, 120], label: '相對 28 日第 I 型強度 (%)' },
        series: [
          { name: '第 III 型 (早強)', tone: 'red', smooth: true, markers: true, points: [[3, 75], [7, 98], [28, 115], [60, 118], [90, 120]] },
          { name: '第 I 型 (普通)', tone: 'blue', smooth: true, markers: true, points: [[3, 45], [7, 70], [28, 100], [60, 108], [90, 112]] },
          { name: '第 II / V 型', tone: 'green', smooth: true, markers: true, points: [[3, 38], [7, 60], [28, 92], [60, 104], [90, 110]] },
          { name: '第 IV 型 (低熱)', tone: 'amber', smooth: true, markers: true, points: [[3, 22], [7, 40], [28, 75], [60, 96], [90, 106]] },
        ],
      }),
      table: {
        headers: ['CNS 61 型別', '3 天相對強度', '28 天相對強度', '核心用途'],
        rows: [
          ['第 III 型（早強）', '最高（約 75%）', '約 115%', '寒天搶修、預鑄提早拆模'],
          ['第 I 型（普通）', '中（約 45%）', '100% 基準', '一般建築梁柱樓板'],
          ['第 II / V 型', '中低（約 38%）', '約 92%', '橋墩、地下室與海港抗硫酸鹽'],
          ['第 IV 型（低熱）', '最低（約 22%）', '約 75%（90 天追上）', '水庫重力壩、巨積筏基'],
        ],
      },
      takeaways: [
        '口訣「1普、2中、3早、4低、5抗硫」，加上字尾 A 代表輸氣抗凍融。',
        '低熱水泥早期強度慢，工地不可過早拆模。',
      ],
    },
    {
      concept: '卜作嵐混合水泥（飛灰、爐石、矽灰）',
      kind: 'diagram',
      title: '水泥與三大礦物摻料（飛灰、爐石粉、矽灰）粒徑與微填充機制圖',
      caption: '矽灰粒徑僅為水泥的 1/100 可填入微細毛細孔隙；球形飛灰提供滾珠減水效應，高爐石粉則適合大比例低熱抗海事。',
      svg: (() => {
        let s = '';
        s += circle(112, 106, 52, { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += text(112, 108, '水泥顆粒', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(112, 125, '≈ 15–30 μm', { tone: 'muted', size: 11, anchor: 'middle' });
        s += circle(248, 106, 36, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(248, 108, '飛灰 (球狀)', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(248, 124, '10–20 μm', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += polygon([[348, 72], [406, 86], [398, 138], [342, 130]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += text(374, 108, '爐石粉', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(374, 124, '稜角玻璃質', { tone: 'muted', size: 10.5, anchor: 'middle' });
        for (const [dx, dy] of [[472, 92], [488, 104], [478, 118], [496, 94], [504, 112]]) s += dot(dx, dy, 4.5, 'red');
        s += text(488, 146, '矽灰 (0.1 μm 極細)', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(488, 162, '微填充造超高強', { tone: 'muted', size: 10.5, anchor: 'middle' });
        return svg(554, 180, s);
      })(),
      takeaways: [
        '飛灰呈球狀可提升流動性；矽灰極細需搭配強塑劑用於高強混凝土。',
        '高爐石粉取代率最高（30%–50%），兼具低水化熱與優異抗氯滲透。',
      ],
    },
  ],
  'cement-vicat': [
    {
      concept: '標準稠度試驗數字鎖定',
      kind: 'diagram',
      title: '維卡儀兩階段核心數值對照圖（10 mm 稠度桿 vs 1 mm 初終凝細針）',
      caption: '先用 10 mm 圓柱桿 30 秒貫入 10±1 mm 定出標準水量，再換 1 mm 細針量測貫入 25 mm 之初凝時間與不留痕之終凝時間。',
      svg: (() => {
        let s = '';
        // Stage 1: Plunger 10mm
        s += box(16, 12, 238, 24, '階段 1：標準稠度', { tone: 'blue', size: 11.5 });
        s += polygon([[74, 114], [194, 114], [208, 184], [60, 184]], { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += rect(126, 48, 16, 84, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += dim(150, 114, 150, 132, '10±1 mm', { offset: 22, tone: 'red' });
        s += text(134, 206, '直徑 10 mm 桿・自由下落 30 秒', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Stage 2: Needle 1mm
        s += box(288, 12, 250, 24, '階段 2：凝結時間 CNS 786', { tone: 'green', size: 11.5 });
        s += polygon([[348, 114], [468, 114], [482, 184], [334, 184]], { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += line(408, 48, 408, 158, { tone: 'red', w: 2.2 });
        s += dim(422, 114, 422, 158, '初凝 25 mm', { offset: 24, tone: 'red' });
        s += text(412, 206, '直徑 1 mm 細針・初凝≥45分 終凝≤375分', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(554, 224, s);
      })(),
      takeaways: [
        '標準稠度用 10 mm 桿貫入 10 ± 1 mm；初凝用 1 mm 針貫入 25 mm。',
        '初凝留給拌合澆置時間（不可太早）；終凝關係後續工序（不可太晚）。',
      ],
    },
    {
      concept: '影響水泥凝結時間的五大環境與配比因子',
      kind: 'diagram',
      title: '五大因子對水泥凝結快慢的影響方向圖譜',
      caption: '環境高溫、研磨過細與速凝劑大幅縮短凝結時間；增加水量雖減慢凝結但嚴重損強度，工地應改用緩凝摻料。',
      svg: (() => {
        let s = '';
        s += box(18, 22, 232, 134, ['⏩ 加速凝結（縮短時間）', '• 氣溫與拌合水溫升高', '• 水泥研磨細度提高', '• 缺石膏（易爆閃凝）', '• 加氯化鈣（RC 禁用！）'], { tone: 'red', size: 11.5 });
        s += arrow(256, 89, 294, 89, { tone: 'muted', both: true, w: 2 });
        s += box(300, 22, 238, 134, ['⏪ 延緩凝結（延長時間）', '• 添加適量石膏 (3%–5%)', '• 添加緩凝劑（木質磺酸鹽）', '• 氣溫偏低（寒帶冬季）', '• 水灰比提高（降強度忌用）'], { tone: 'blue', size: 11.5 });
        return svg(554, 174, s);
      })(),
      takeaways: [
        '夏季高溫長途運送預拌混凝土應加緩凝劑或冰水，嚴禁私自加水。',
        '氯化鈣含氯離子會腐蝕鋼筋，鋼筋混凝土絕對禁用。',
      ],
    },
  ],
  'cement-strength': [
    {
      concept: '水泥砂漿抗壓試驗（CNS 1010）細節',
      kind: 'diagram',
      title: 'CNS 1010 水泥砂漿 50 mm 立方體試體養護與正確受壓面圖解',
      caption: '以 1:2.75 水泥標準砂（W/C=0.485）製 50 mm 立方體，於飽和石灰水養護，並以模具平整側面作為加載受壓面。',
      svg: (() => {
        let s = '';
        // Cube oblique
        s += rect(56, 74, 84, 84, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += polygon([[56, 74], [90, 46], [174, 46], [140, 74]], { tone: 'muted', fill: 'paper', w: 1.5 });
        s += polygon([[140, 74], [174, 46], [174, 130], [140, 158]], { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += arrow(198, 102, 162, 102, { tone: 'green', w: 2.6, label: '壓平整側面 ✓', labelPos: 'start', labelOffset: [4, -12] });
        s += arrow(115, 22, 115, 56, { tone: 'red', w: 2, dash: 'dash', label: '抹平頂面 ✕', labelPos: 'start', labelOffset: [8, 2] });
        s += dim(56, 166, 140, 166, '50 mm (A=2500 mm²)', { offset: 12, tone: 'ink' });
        s += box(282, 34, 252, 130, ['CNS 1010 必背四數字', '1. 尺寸：50 × 50 × 50 mm', '2. 水泥 : 標準砂 = 1 : 2.75', '3. 水灰比 W/C = 0.485', '4. 浸「飽和石灰水」防 Ca²⁺ 溶出'], { tone: 'violet', size: 11.5 });
        return svg(550, 196, s);
      })(),
      takeaways: [
        '受壓面積固定 2500 mm²，載重 N 除以 2500 即直接為 MPa。',
        '飽和石灰水防止試體中氫氧化鈣溶出流失，維持真實強度。',
      ],
    },
    {
      concept: '水泥健度（熱壓膨脹）、細度（布氏透氣）與比重（李氏瓶）',
      kind: 'diagram',
      title: 'CNS 61 水泥三大品管物理試驗（比重、細度、健度）速查圖解',
      caption: '將三項容易混淆的品管試驗對應其儀器、介質、門檻數值與防範缺陷一次對齊。',
      svg: (() => {
        let s = '';
        s += flow(16, 22, [
          ['比重試驗 CNS 11272', '李氏瓶 + 無水煤油', '標準 ≈ 3.15', '風化受潮則降低'],
          ['細度試驗 CNS 2924', '布萊恩空氣透氣儀', '≥ 280 m²/kg', '太粗慢硬、太細易裂'],
          ['健度試驗 CNS 1258', '高壓蒸氣釜熱壓膨脹', '膨脹率 ≤ 0.80%', '檢游離 CaO / MgO'],
        ], { w: 162, h: 102, gap: 18, tones: ['blue', 'green', 'red'], size: 11.5 });
        return svg(540, 144, s);
      })(),
      takeaways: [
        '測水泥比重必須用煤油或輕油，絕不可用水以免水化失真。',
        '健度不良主因為過量游離石灰與游離氧化鎂造成硬化後爆裂膨脹。',
      ],
    },
  ],
  'cement-storage': [
    {
      concept: '假凝 vs 閃凝 vs 風化',
      kind: 'diagram',
      title: '水泥異常硬化診斷決策樹：假凝 vs 閃凝 vs 受潮風化',
      caption: '面對早期迅速變硬的水泥漿，先測是否劇烈放熱、再測不加水重拌能否恢復，即可秒判是可救假凝或報廢閃凝。',
      svg: (() => {
        let s = '';
        s += box(180, 14, 180, 36, '拌水後數分鐘迅速變硬', { tone: 'amber', size: 12 });
        s += arrow(225, 50, 130, 82, { tone: 'green', w: 2, label: '幾乎不放熱', labelPos: 'mid', labelOffset: [-62, -2] });
        s += arrow(315, 50, 410, 82, { tone: 'red', w: 2, label: '劇烈放熱', labelPos: 'mid', labelOffset: [8, -2] });
        s += box(24, 86, 212, 74, ['假凝 (False Set)', '成因：磨溫高致石膏脫水', '處置：不加水強力重拌即救回', '不影響最終 28 天強度 ✓'], { tone: 'green', size: 11.5 });
        s += box(304, 86, 226, 74, ['閃凝 (Flash Set)', '成因：缺石膏致 C₃A 驟反應', '處置：不可逆，重拌無效', '該批水泥已報廢 ✕'], { tone: 'red', size: 11.5 });
        return svg(550, 178, s);
      })(),
      takeaways: [
        '假凝絕不可加水稀釋，只需持續強力攪拌即恢復塑性。',
        '水泥受潮風化後比重下降、凝結變慢、抗壓強度永久折損。',
      ],
    },
    {
      concept: '水泥包裝重量與預拌廠散裝筒倉進場品管',
      kind: 'diagram',
      title: '袋裝水泥倉庫防潮儲存剖面規範圖（離地 30 cm、離牆 30 cm、限高 10 袋）',
      caption: '每袋標準淨重 50 kg，架設木棧板隔絕地面毛細返潮，堆疊限 10 袋內並嚴守先進先出（逾 3 個月須複驗）。',
      svg: (() => {
        let s = '';
        s += wall(44, 24, 192, 'left');
        s += ground(44, 340, 192);
        // Wood pallet
        s += rect(108, 162, 160, 10, { tone: 'amber', fill: 'amber', soft: true });
        s += rect(120, 172, 18, 20, { tone: 'amber', fill: 'amber', soft: true });
        s += rect(238, 172, 18, 20, { tone: 'amber', fill: 'amber', soft: true });
        // Stacked cement bags (10 layers drawn cleanly as 5 paired rows)
        for (let i = 0; i < 6; i++) {
          s += rect(116, 146 - i * 16, 144, 14, { tone: 'blue', fill: 'blue', soft: true, rx: 4, w: 1.4 });
        }
        s += text(188, 112, '50 kg / 袋', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += dim(44, 120, 108, 120, '≥ 30 cm', { offset: -20, tone: 'red' });
        s += dim(286, 162, 286, 192, '≥ 30 cm', { offset: 22, tone: 'red' });
        s += dim(286, 66, 286, 162, '≤ 10 袋', { offset: 22, tone: 'green' });
        s += box(352, 42, 182, 118, ['倉庫管理三口訣', '1. 防潮：離地離牆 30 cm', '2. 限高：≤ 10 袋防壓塊', '3. 先出：先進先出', '4. 逾 3 個月須重驗強度'], { tone: 'violet', size: 11.5 });
        return svg(550, 212, s);
      })(),
      takeaways: [
        '台灣 CNS 袋裝水泥單袋淨重固定為 50 kg。',
        '堆疊過高會造成底層水泥受壓結塊（Warehouse Set）。',
      ],
    },
  ],
  'concrete': [
    {
      concept: '細度模數 FM 計算規則',
      kind: 'diagram',
      title: '細度模數 FM 十大倍比標準篩 vs 統測三大排除陷阱篩（1"、1/2"、底盤）',
      caption: 'FM 只加總每級孔徑差 2 倍的 10 支標準篩累積停留率後除以 100；切忌把 1"、1/2" 或底盤加進去！',
      svg: (() => {
        let s = '';
        s += box(16, 16, 520, 62, ['✓ 計入 FM 之 10 支倍比標準篩（每級孔徑 × 1/2）', '3" → 1.5" → 3/4" → 3/8" → No.4 → 8 → 16 → 30 → 50 → 100'], { tone: 'green', size: 12 });
        s += box(16, 94, 250, 56, ['✕ 絕對不可計入 FM', '1"、1/2"、No.200、底盤 (Pan)'], { tone: 'red', size: 11.5 });
        s += box(282, 94, 254, 56, ['典型合格 FM 範圍', '細骨材(砂) 2.3–3.1｜粗骨材 6.0–8.0'], { tone: 'blue', size: 11.5 });
        return svg(552, 166, s);
      })(),
      takeaways: [
        '粗粒料若在 No.4 已達 100% 累積停留，No.8 至 No.100 五個細篩仍各須計入 100%。',
        'FM 數值越大代表整體粒料顆粒平均越粗。',
      ],
    },
    {
      concept: '新拌混凝土四大劣化現象',
      kind: 'diagram',
      title: 'CNS 1176 混凝土坍度試驗圓錐尺寸（30 / 20 / 10 cm）與 3 層 25 下圖解',
      caption: '坍度錐頂徑 10 cm、底徑 20 cm、高 30 cm，分三層裝填各均勻插搗 25 下，垂直提起後量測頂面下沉量。',
      svg: (() => {
        let s = '';
        // Slump cone
        s += polygon([[92, 52], [152, 52], [182, 178], [62, 178]], { tone: 'ink', fill: 'blue', soft: true, w: 2 });
        s += line(82, 94, 162, 94, { tone: 'blue', dash: 'dash', w: 1.2 });
        s += line(72, 136, 172, 136, { tone: 'blue', dash: 'dash', w: 1.2 });
        s += text(122, 76, '第 3 層 (25 下)', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(122, 118, '第 2 層 (25 下)', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(122, 160, '第 1 層 (25 下)', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += dim(92, 44, 152, 44, '頂 Ø10 cm', { offset: -12, tone: 'muted' });
        s += dim(62, 186, 182, 186, '底 Ø20 cm', { offset: 14, tone: 'muted' });
        s += dim(54, 52, 54, 178, '高 30 cm', { offset: 18, tone: 'ink' });
        // Slumped concrete
        s += path('M258,178 Q268,94 318,94 Q368,94 378,178 Z', { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += line(250, 52, 360, 52, { tone: 'red', dash: 'dash', w: 1.4 });
        s += dim(318, 52, 318, 94, '坍度 S', { offset: 50, tone: 'red' });
        s += box(400, 52, 146, 118, ['施工防治紅線', '傾落高 ≤ 1.5 m', '(防粗骨材析離)', 'Cl⁻ 不得超過', 'CNS 3090 限值'], { tone: 'amber', size: 11 });
        return svg(560, 212, s);
      })(),
      takeaways: [
        '坍度錐尺寸口訣「10、20、30 cm」，分 3 層每層搗 25 下。',
        '自由傾落高差過大會引發析離；水灰比過高則引發泌水與塑性裂縫。',
      ],
    },
  ],
  'stone-ceramics-glass': [
    {
      concept: 'CNS 382 普通紅磚一二三種規格',
      kind: 'chart',
      title: 'CNS 382 普通紅磚一、二、三種抗壓強度下限與吸水率上限雙指標對照',
      caption: '等級越高（一種磚最優）要求抗壓強度越高（≥ 30 MPa），同時限制吸水率越嚴格（≤ 10%）。',
      svg: barChart({
        w: 520, h: 260,
        categories: ['一種磚 (承重最優)', '二種磚 (一般外牆)', '三種磚 (室內隔間)'],
        series: [
          { name: '最低抗壓強度 (MPa)', tone: 'red', values: [30, 20, 15] },
          { name: '最高吸水率上限 (%)', tone: 'blue', values: [10, 13, 15] },
        ],
        y: { min: 0, max: 35, ticks: [0, 10, 20, 30], label: '抗壓 (MPa) / 吸水率 (%)' },
        values: true,
      }),
      table: {
        headers: ['CNS 382 等級', '抗壓強度下限', '吸水率上限', '標準磚尺寸'],
        rows: [
          ['一種磚', '≥ 30 MPa', '≤ 10%', '200 × 95 × 53 mm'],
          ['二種磚', '≥ 20 MPa', '≤ 13%', '200 × 95 × 53 mm'],
          ['三種磚', '≥ 15 MPa', '≤ 15%', '200 × 95 × 53 mm'],
        ],
      },
      takeaways: [
        '強度記「30 / 20 / 15 MPa」、吸水率上限記「10% / 13% / 15%」。',
        '半磚抗壓面積為 (L/2)×B，絕不可把磚厚 H 乘入面積。',
      ],
    },
    {
      concept: '火成、沉積、變質建築石材與節能玻璃',
      kind: 'diagram',
      title: 'Low-E 複層節能玻璃（IGU）光熱過濾剖面構造圖',
      caption: '鍍於中空層內側之低輻射金屬膜將大部分紅外線熱能反射至室外，同時讓可見自然光穿透，兼顧採光與節能。',
      svg: (() => {
        let s = '';
        s += rect(170, 32, 22, 146, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += line(192, 32, 192, 178, { tone: 'amber', w: 3.5 });
        s += rect(194, 32, 54, 146, { tone: 'muted', fill: 'paper', dash: 'dash', w: 1.2 });
        s += rect(248, 32, 22, 146, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(221, 108, '乾燥空氣', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += text(221, 124, '或氬氣層', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += text(192, 22, 'Low-E 鍍膜 (置內側)', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
        // Visible light passes through
        s += arrow(42, 74, 360, 74, { tone: 'green', w: 2.4, label: '可見光穿透 (採光佳)', labelOffset: [8, 4] });
        // Infrared heat reflected
        s += arrow(42, 134, 186, 134, { tone: 'red', w: 2.4, label: '紅外熱輻射', labelPos: 'start', labelOffset: [0, -10] });
        s += arrow(186, 134, 72, 166, { tone: 'red', w: 2.2, dash: 'dash', label: '反射阻熱', labelOffset: [-4, 14] });
        s += text(78, 36, '室外側', { tone: 'ink', size: 12, weight: 'bold' });
        s += text(330, 36, '室內側', { tone: 'ink', size: 12, weight: 'bold' });
        return svg(530, 196, s);
      })(),
      takeaways: [
        'Low-E 鍍膜須面向密閉中空層內側，避免接觸空氣氧化刮損。',
        '戶外石材選耐酸花崗岩；室內裝飾才選碳酸鈣大理石。',
      ],
    },
  ],
  'wood': [
    {
      concept: '木材纖維飽和點 FSP 與三方向乾縮率',
      kind: 'chart',
      title: '木材含水率下降過程之「收縮率與強度」轉折曲線（FSP ≈ 30%）',
      caption: '高於纖維飽和點（30%）脫水僅去除細胞腔自由水，體積與強度均無變化；低於 30% 後收縮急增且強度快速上升。',
      svg: lineChart({
        w: 520, h: 265,
        x: { min: 0, max: 50, ticks: [0, 12, 20, 30, 40, 50], label: '木材含水率 MC (%)' },
        y: { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: '相對指標 (%)' },
        series: [
          { name: '抗壓相對強度 (越乾越強)', tone: 'green', markers: true, points: [[0, 100], [12, 76], [20, 62], [30, 45], [40, 45], [50, 45]] },
          { name: '弦向累計乾縮 (×10 顯示)', tone: 'red', markers: true, points: [[0, 80], [12, 48], [20, 27], [30, 0], [40, 0], [50, 0]] },
          { name: '徑向累計乾縮 (×10 顯示)', tone: 'blue', markers: true, points: [[0, 40], [12, 24], [20, 13], [30, 0], [40, 0], [50, 0]] },
        ],
        overlay: (f) =>
          line(f.X(30), f.Y(0), f.X(30), f.Y(100), { tone: 'amber', dash: 'dash', w: 1.6 }) +
          text(f.X(30.8), f.Y(92), 'FSP ≈ 30% 轉折點', { tone: 'amber', size: 11.5, weight: 'bold' }),
      }),
      table: {
        headers: ['含水率區間', '蒸發水分類型', '體積乾縮', '力學強度變化'],
        rows: [
          ['MC > 30%（高於 FSP）', '細胞腔自由水', '幾乎為 0', '維持最低定值不變'],
          ['30% → 12%（氣乾區）', '細胞壁結合水', '線性收縮（弦 > 徑 > 縱）', '顯著上升'],
          ['0%（絕乾狀態）', '水分全除', '達最大收縮量', '達理論最高強度'],
        ],
      },
      takeaways: [
        '30% 纖維飽和點（FSP）是木材物理性質變化的黃金分水嶺。',
        '弦向乾縮約為徑向 2 倍，故板材乾燥常往樹皮側彎翹成杯狀。',
      ],
    },
    {
      concept: '木材容積密度 vs 絕乾密度與材積「才」換算實務',
      kind: 'chart',
      title: '同一木材試體三種密度與順紋四向力學強度相對關係圖',
      caption: '容積密度分母為最大膨脹體積故數值最小；順紋力學強度由高至低恆為「抗拉 > 抗彎 > 抗壓 > 抗剪」。',
      svg: barChart({
        w: 520, h: 255,
        categories: ['順紋抗拉', '順紋抗彎', '順紋抗壓', '順紋抗剪', '橫紋抗拉'],
        series: [{ name: '相對強度指標（以順紋抗壓=100）', tone: 'amber', values: [220, 165, 100, 22, 10] }],
        y: { min: 0, max: 250, ticks: [0, 50, 100, 150, 200, 250], label: '相對強度指數' },
        values: true,
      }),
      table: {
        headers: ['受力方向', '相對強度指數', '木構造接頭設計意涵'],
        rows: [
          ['順紋抗拉', '約 220（最強）', '纖維縱向受拉極強，適合下弦拉桿'],
          ['順紋抗彎', '約 165', '木梁與 CLT 樓板主要受力模式'],
          ['順紋抗壓', '100（基準）', '木柱主要承壓方向'],
          ['順紋抗剪 / 橫紋抗拉', '僅 10–22（最弱）', '木榫接頭最易沿紋劈裂，須防剪裂'],
        ],
      },
      takeaways: [
        '順紋抗拉最強、橫紋抗拉與順紋抗剪最弱，接合處最怕順紋劈剪。',
        '容積密度（絕乾重 ÷ 飽水體積）恆小於絕乾密度（絕乾重 ÷ 絕乾體積）。',
      ],
    },
  ],
  'polymers-asphalt': [
    {
      concept: '石油瀝青三大試驗（針入度、軟化點、延展性）',
      kind: 'diagram',
      title: 'CNS 10090 瀝青針入度試驗裝置（25°C、100 g、5 秒）與軟硬判別圖',
      caption: '標準針於 25°C 下負載 100 g 自由貫入瀝青 5 秒，每 0.1 mm 計 1 度；針入度越大越軟、軟化點越低。',
      svg: (() => {
        let s = '';
        s += rect(74, 114, 130, 62, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        s += text(139, 154, '瀝青試樣 (25°C 水浴)', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += rect(126, 42, 26, 36, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += text(139, 64, '100g', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += line(139, 78, 139, 136, { tone: 'red', w: 2.2 });
        s += dim(204, 114, 204, 136, '', { offset: -14, tone: 'red' }); s += text(226, 129, '0.1 mm = 1 度', { tone: 'red', size: 11, weight: 'bold' });
        s += box(322, 34, 248, 136, ['針入度與選型鐵律', '• 條件：25°C / 100 g / 5 秒', '• 60–70 號：較硬、軟化點高', '  → 台灣炎熱重交通防車轍', '• 85–100 號：較軟、延展佳', '  → 寒冷地區防低溫脆裂'], { tone: 'blue', size: 11.5 });
        return svg(586, 192, s);
      })(),
      takeaways: [
        '針入度與軟化點呈反比：針入度越小越硬、軟化點越高。',
        '屋頂斜坡防水選用軟化點較高、不易受熱流淌的吹製瀝青。',
      ],
    },
    {
      concept: '熱塑性 vs 熱固性塑膠與 PU／Epoxy／Silicone 防水塗膜選用',
      kind: 'diagram',
      title: '建築三大防水樹脂（PU、Epoxy、Silicone）特性與場景選用矩陣圖',
      caption: '屋頂伸縮防水選高彈性 PU 配抗 UV 面漆、室內耐磨與裂縫灌注選高強度 Epoxy、外牆帷幕接縫選耐候中性 Silicone。',
      svg: (() => {
        let s = '';
        s += flow(16, 22, [
          ['PU 聚氨酯防水', '高延伸彈性無接縫', '屋頂露台／浴室', '怕 UV 必加保護面漆'],
          ['Epoxy 環氧樹脂', '最高黏結力與耐磨', '停車場／結構裂縫灌注', '戶外直曬易黃變粉化'],
          ['Silicone 矽利康', '抗 UV 耐候性第一', '玻璃帷幕／鋁窗填縫', '不可上漆・選中性'],
        ], { w: 162, h: 104, gap: 18, tones: ['blue', 'green', 'amber'], size: 11.5 });
        return svg(542, 144, s);
      })(),
      takeaways: [
        '熱塑性（PVC/PE/PP）可加熱重塑；熱固性（Epoxy/酚醛）固化後不可再熔。',
        '沒有萬能防水材，須依「彈性、耐磨、抗紫外線」三大需求選材。',
      ],
    },
  ],
  'metals': [
    {
      concept: 'CNS 560 鋼筋標示解碼',
      kind: 'chart',
      title: 'CNS 560 常用竹節鋼筋號數（#3～#10）標稱直徑與單支截面積對照圖',
      caption: '#3 至 #8 標稱直徑約為「號數 × 3.175 mm」，截面積則隨直徑平方暴增（#8 單支面積高達 #4 的 4 倍）。',
      svg: barChart({
        w: 520, h: 260,
        categories: ['#3 (D10)', '#4 (D13)', '#5 (D16)', '#6 (D19)', '#8 (D25)', '#10 (D32)'],
        series: [{ name: '標稱截面積 A (mm²)', tone: 'blue', values: [71, 127, 199, 287, 507, 814] }],
        y: { min: 0, max: 900, ticks: [0, 200, 400, 600, 800], label: '標稱截面積 (mm²)' },
        values: true,
      }),
      table: {
        headers: ['鋼筋號數', '標稱直徑 (mm)', '標稱截面積 (mm²)', '常見配置部位'],
        rows: [
          ['#3 (D10)', '9.53 mm', '71.3 mm²', '梁柱箍筋、樓板溫度筋'],
          ['#4 (D13)', '12.7 mm', '126.7 mm²', '樓板主筋、牆筋、大梁箍筋'],
          ['#6 (D19)', '19.1 mm', '286.5 mm²', '中小型梁柱主筋'],
          ['#8 (D25)', '25.4 mm (1吋)', '506.7 mm²', '大樓主梁與柱耐震主筋'],
          ['#10 (D32)', '32.2 mm', '814.3 mm²', '高層建築巨柱主筋'],
        ],
      },
      takeaways: [
        'SD420W 表示最小降伏強度 420 MPa 且可銲接、嚴控降伏比保延性。',
        '直徑加倍（#4 → #8），鋼筋截面積與每公尺重量皆變為 4 倍。',
      ],
    },
    {
      concept: '金屬腐蝕型態與防蝕四策',
      kind: 'diagram',
      title: '電偶活性序列與熱浸鍍鋅「犧牲陽極」防蝕保護機制圖解',
      caption: '鋅的電化學活性高於鐵，即使鍍鋅層被刮傷露鐵，雨水形成微電池時鋅自動擔任陽極優先氧化，保護鐵鋼構不鏽穿。',
      svg: (() => {
        let s = '';
        s += box(16, 14, 520, 34, '活性高（易失電子・作陽極犧牲）  Mg > Zn > Al > Fe > Sn > Cu  （惰性・作陰極受保護）', { tone: 'violet', size: 11.5 });
        // Galvanized steel scratch schematic
        s += rect(46, 114, 210, 56, { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += text(151, 158, '鋼鐵基材 Fe（陰極受保護）', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += rect(46, 98, 86, 16, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += rect(170, 98, 86, 16, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += text(89, 110, '鋅層 Zn', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(213, 110, '鋅層 Zn', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += path('M124,98 Q151,64 178,98', { tone: 'blue', fill: 'blue', soft: true, dash: 'dash', w: 1.4 });
        s += text(151, 86, '水滴刮傷', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += arrow(118, 108, 148, 120, { tone: 'green', w: 2, label: 'e⁻ 護鐵', labelOffset: [6, 14] });
        s += box(286, 68, 248, 104, ['工地防蝕三對策', '• 鍍鋅 (Zn 護 Fe)：刮傷仍護鋼', '• 鍍錫 (Sn 配 Fe)：刮傷反加速鏽！', '• 不鏽鋼 Cr ≥ 10.5% 鈍化膜', '• 鋁框鎖鋼件必加絕緣墊片'], { tone: 'green', size: 11.5 });
        return svg(550, 190, s);
      })(),
      takeaways: [
        '犧牲陽極必須挑選電位比鋼鐵更活潑之金屬（如鋅、鎂、鋁）。',
        '沿海建築選用含鉬 SUS 316 不鏽鋼較 304 更抗氯離子孔蝕。',
      ],
    },
  ],
  'green-materials': [
    {
      concept: '健康綠建材逸散門檻',
      kind: 'chart',
      title: '木質板材甲醛釋出分級（F1 / F2 / F3）與建築綠建材使用率門檻圖',
      caption: 'CNS 裝修板材 F1 等級甲醛釋出平均值上限僅 0.3 mg/L，比 F3（1.5 mg/L）嚴格 5 倍，確保室內空氣健康。',
      svg: barChart({
        w: 520, h: 255,
        categories: ['F1 (最優健康)', 'F2 (中級)', 'F3 (一般合格)'],
        series: [{ name: '甲醛釋出量平均值上限 (mg/L)', tone: 'green', values: [0.3, 0.5, 1.5] }],
        y: { min: 0, max: 1.8, ticks: [0, 0.3, 0.5, 1.0, 1.5], label: '甲醛釋出上限 (mg/L)' },
        values: true,
      }),
      table: {
        headers: ['CNS 甲醛分級', '平均值上限 (mg/L)', '最大值上限 (mg/L)', '室內面積使用限制'],
        rows: [
          ['F1（最高健康級）', '≤ 0.3', '≤ 0.4', '不限使用面積'],
          ['F2', '≤ 0.5', '≤ 0.7', '依空間通風量適度管制'],
          ['F3', '≤ 1.5', '≤ 2.1', '須受室內總面積上限限制'],
        ],
      },
      takeaways: [
        'F 數字越小越健康（F1 最嚴格），E 級亦同（E1 優於 E2）。',
        '綠建材四大類：生態、健康、高性能、再生。',
      ],
    },
    {
      concept: 'EEWH 台灣綠建築九大指標',
      kind: 'diagram',
      title: '台灣 EEWH 綠建築四大範疇九大指標與兩大必要門檻架構圖',
      caption: 'EEWH 針對亞熱帶濕熱氣候設計，「日常節能」與「水資源」為強制必過門檻，總得分分合格、銅、銀、黃金、鑽石五級。',
      svg: (() => {
        let s = '';
        s += box(16, 16, 122, 118, ['E 生態', '1. 生物多樣性', '2. 綠化量', '3. 基地保水'], { tone: 'green', size: 11.5 });
        s += box(150, 16, 122, 118, ['E 節能', '4. 日常節能 ★', '(必要門檻指標)', 'ENVLOAD 外殼'], { tone: 'red', size: 11.5 });
        s += box(284, 16, 122, 118, ['W 減廢', '5. CO₂ 減量', '6. 廢棄物減量', '低碳／循環材'], { tone: 'amber', size: 11.5 });
        s += box(418, 16, 126, 118, ['H 健康', '7. 室內環境', '8. 水資源 ★', '9. 汙水垃圾'], { tone: 'blue', size: 11.5 });
        s += pill(278, 158, '評定等級：合格級 → 銅級 → 銀級 → 黃金級 → 鑽石級（★ 兩項必過）', 'violet', 11.5);
        return svg(560, 184, s);
      })(),
      takeaways: [
        '日常節能與水資源是取得任何等級 EEWH 標章的兩大必要門檻。',
        '綠建材評定「單一產品」，EEWH 綠建築評定「整棟建築物」。',
      ],
    },
  ],
  'green-building-materials': [
    {
      concept: '建築蘊含碳（Embodied Carbon）與卜特蘭石灰石水泥 PLC',
      kind: 'diagram',
      title: '建築全生命週期碳排結構：蘊含碳（建材施工）vs 營運碳（空調照明）',
      caption: '淨零建築須雙軌並進：施工前藉 PLC 低碳水泥與爐石飛灰壓低蘊含碳，營運期藉隔熱外殼與綠電削減營運碳。圖中比例為示意，實際依建築用途與壽命而異。',
      svg: (() => {
        let s = '';
        s += donut(136, 108, 72, [
          { label: '營運碳', value: 70, tone: 'blue' },
          { label: '建材蘊含碳', value: 22, tone: 'red' },
          { label: '施工運輸拆除', value: 8, tone: 'amber' },
        ]);
        s += box(338, 34, 250, 64, ['削減蘊含碳（設計與選材）', '• PLC 細石灰石粉取代 5–15% 熟料', '• 高爐石／飛灰取代 30–50% 水泥'], { tone: 'red', size: 11.5 });
        s += box(338, 112, 250, 64, ['削減營運碳（外殼與環控）', '• 低 U 值隔熱＋Low-E 複層玻璃', '• 高效變頻空調＋屋頂太陽能 PV'], { tone: 'blue', size: 11.5 });
        return svg(604, 200, s);
      })(),
      takeaways: [
        '隨著建物越來越節能，結構鋼筋與水泥的蘊含碳占比正快速攀升。',
        'PLC 卜特蘭石灰石水泥可減少熟料煅燒碳排同時維持良好早強。',
      ],
    },
    {
      concept: '再生混凝土粒料（RCA）的性質特徵與結構分級規範',
      kind: 'chart',
      title: '天然碎石骨材 vs 拆除再生粗粒料（RCA）典型吸水率與乾縮比較',
      caption: 'RCA 表面附著多孔舊水泥砂漿，吸水率高出天然碎石 3–5 倍，拌合前須預濕近 SSD 並依結構等級控制取代率。',
      svg: barChart({
        w: 520, h: 255,
        categories: ['天然碎石 (基準)', '高品質再生料 RCA-1', '一般再生料 RCA-2'],
        series: [
          { name: '典型吸水率 (%)', tone: 'blue', values: [1.2, 3.8, 6.5] },
        ],
        y: { min: 0, max: 8, ticks: [0, 2, 4, 6, 8], label: '粒料吸水率 (%)' },
        values: true,
        valueFmt: (v) => `${v}%`,
      }),
      table: {
        headers: ['粒料等級', '典型吸水率', '密度表現', '建議工程應用'],
        rows: [
          ['天然碎石骨材', '0.5%–2.0%', '高（比重 ≈ 2.65）', '高強度主結構梁柱'],
          ['高品質再生料 (I 級)', '≤ 3%–5%', '中（比重 ≈ 2.45）', '控管取代率 ≤ 20–30% 之次結構'],
          ['一般再生料 (II/III 級)', '5%–8%', '較低（舊砂漿多）', '道路級配底層、打底 PC、透水磚'],
        ],
      },
      takeaways: [
        'RCA 三特徵：比重偏低、吸水率偏高、乾縮與磨損率偏高。',
        '預先澆濕至近 SSD 可防止拌合時搶走自由水導致坍度驟失。',
      ],
    },
  ],
};
