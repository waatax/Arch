import type { TopicVisualMap } from '../types';
import {
  angle, area, arrow, barChart, box, circle, dim, dot, ellipse, flow, frame,
  line, path, pill, polygon, polyline, rect, rightAngle, svg, text,
} from '../kit';

/**
 * V10.4 專業科目二與數學 C 全覆蓋包（製圖實習 +15、數學 C +26，共 41 幅）
 * 達成製圖實習 112/112 (100%)、數學 C 106/106 (100%) 觀念全視覺覆蓋。
 */

export const draftingVisualsV104: TopicVisualMap = {
  'lines-and-lettering': [
    {
      concept: '圖紙規格與圖號圖頭規範',
      kind: 'diagram',
      title: 'CNS 建築圖框留白、右下角標題欄（圖頭）與 A4 摺疊識別配置圖',
      caption: '裝訂側（左邊）留白 25 mm、其餘三邊 10–15 mm；右下角配置標題欄（含圖名、比例、圖號與簽章），使圖紙摺成 A4 後標題欄恰露於封面。',
      svg: (() => {
        let s = '';
        // Outer sheet
        s += rect(36, 22, 344, 214, { tone: 'muted', fill: 'paper', w: 1.4 });
        // Inner border (left margin wider for binding)
        s += rect(66, 36, 300, 186, { tone: 'ink', w: 2.2 });
        // Binding holes
        s += circle(50, 96, 4, { tone: 'muted', w: 1.3 });
        s += circle(50, 162, 4, { tone: 'muted', w: 1.3 });
        s += text(51, 56, '裝訂邊\n25 mm', { tone: 'red', size: 9.5, weight: 'bold', anchor: 'middle' });
        // Title block at bottom right
        s += rect(236, 170, 130, 52, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += line(236, 188, 366, 188, { tone: 'blue', w: 1.2 });
        s += line(236, 206, 366, 206, { tone: 'blue', w: 1.2 });
        s += line(316, 188, 316, 222, { tone: 'blue', w: 1.2 });
        s += text(301, 182, '工程名稱／圖名', { tone: 'ink', size: 9.5, weight: 'bold', anchor: 'middle' });
        s += text(276, 200, '比例 1/100', { tone: 'ink', size: 9, anchor: 'middle' });
        s += text(341, 200, '圖號 A1-01', { tone: 'blue', size: 9, weight: 'bold', anchor: 'middle' });
        s += text(276, 217, '建築師簽章', { tone: 'muted', size: 8.8, anchor: 'middle' });
        s += text(341, 217, '日期版次', { tone: 'muted', size: 8.8, anchor: 'middle' });
        // Centering marks
        s += line(216, 22, 216, 42, { tone: 'red', w: 1.4 });
        s += line(216, 216, 216, 236, { tone: 'red', w: 1.4 });
        // Right guide box
        s += box(398, 28, 160, 202, [
          'CNS 圖號英文代碼',
          'A：建築圖 (Arch)',
          'S：結構圖 (Struct)',
          'E：電氣圖 (Elec)',
          'P：給排水 (Plumb)',
          'F：消防設備 (Fire)',
          'M：空調機械 (HVAC)',
          '摺疊後一律露右下圖頭',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 252, s);
      })(),
      takeaways: [
        '不論 A1、A2 或 A3 圖紙，標題欄固定位於圖框「右下角」，摺疊為 A4 裝訂歸檔時圖號與圖名可直接閱讀。',
        '圖框線採用「粗實線」，裝訂邊（左側）留 25 mm 供打孔，其餘三邊留 10 mm（A0/A1 可留 15–20 mm）。',
      ],
    },
  ],

  scale: [
    {
      concept: '建築常用比例尺選用表',
      kind: 'chart',
      title: '建築全套圖說常用比例尺（從配置 1/500 到大樣 1/5）資訊密度對照圖',
      caption: '比例分母越小代表圖面放大越多、交代的細部越精密：配置圖看基地關係（1/200–1/500），平立剖看空間（1/100），詳圖看構造（1/20–1/5）。',
      svg: barChart({
        w: 548,
        h: 254,
        horizontal: true,
        categories: ['大樣詳圖 (1/5)', '樓梯浴廁詳圖 (1/20)', '室內裝修平面 (1/50)', '標準平立剖 (1/100)', '基地配置圖 (1/200)', '位置套繪圖 (1/500)'],
        series: [{ name: '圖上 1 m 實物所繪長度 (mm)', tone: 'blue', values: [200, 50, 20, 10, 5, 2] }],
        y: { max: 230, ticks: [0, 50, 100, 150, 200], label: '1 m 實物在圖上繪製長度 (mm)' },
        values: true,
        valueFmt: (v) => `${v} mm`,
        pad: { l: 150 },
        catSize: 10.8,
      }),
      takeaways: [
        '比例 1/100 代表實物 1 m 畫成 1 cm（10 mm）；比例 1/50 代表實物 1 m 畫成 2 cm（20 mm），面積放大為 4 倍。',
        '圖面上標註的「尺寸數字」永遠代表「實物真實尺寸」，絕不會因比例縮小而改寫數字。',
      ],
    },
  ],

  'geometric-constructions': [
    {
      concept: '橢圓與常用曲線：定義、畫法與建築應用',
      kind: 'diagram',
      title: '橢圓同心圓作圖法（長軸 2a／短軸 2b）與焦點定和性質示意圖',
      caption: '以 O 為圓心作直徑 2a 與 2b 兩同心圓，由任一放射線交大圓處作鉛直線、交小圓處作水平線，交點 P 即落於精確橢圓上。',
      svg: (() => {
        let s = '';
        const cx = 196;
        const cy = 128;
        const a = 116;
        const b = 68;
        // Concentric circles
        s += circle(cx, cy, a, { tone: 'muted', dash: 'dash', w: 1.3 });
        s += circle(cx, cy, b, { tone: 'muted', dash: 'dot', w: 1.3 });
        // Axes
        s += line(cx - a - 16, cy, cx + a + 16, cy, { tone: 'muted', dash: 'center', w: 1.2 });
        s += line(cx, cy - a - 8, cx, cy + a + 8, { tone: 'muted', dash: 'center', w: 1.2 });
        // True ellipse
        s += ellipse(cx, cy, a, b, { tone: 'blue', w: 2.2 });
        // Radial construction ray at 42 deg
        const rad = (42 * Math.PI) / 180;
        const ox = cx + a * Math.cos(rad);
        const oy = cy - a * Math.sin(rad);
        const ix = cx + b * Math.cos(rad);
        const iy = cy - b * Math.sin(rad);
        s += line(cx, cy, ox, oy, { tone: 'amber', w: 1.6 });
        s += line(ox, oy, ox, iy, { tone: 'red', dash: 'dash', w: 1.4 });
        s += line(ix, iy, ox, iy, { tone: 'green', dash: 'dash', w: 1.4 });
        s += dot(ox, oy, 3.5, 'amber');
        s += dot(ix, iy, 3.5, 'amber');
        s += dot(ox, iy, 4.5, 'red');
        s += text(ox + 10, iy - 4, 'P (a cosθ, b sinθ)', { tone: 'red', size: 10.5, weight: 'bold' });
        // Foci
        const c = Math.sqrt(a * a - b * b);
        s += dot(cx - c, cy, 3.5, 'violet');
        s += dot(cx + c, cy, 3.5, 'violet');
        s += text(cx - c, cy + 16, 'F₁', { tone: 'violet', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(cx + c, cy + 16, 'F₂', { tone: 'violet', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Right legend box
        s += box(352, 34, 206, 186, [
          '三大橢圓作圖法',
          '1. 同心圓法（最精確）',
          '   大圓垂線 ∩ 小圓水平線',
          '2. 四心近似法（圓規速繪）',
          '   常用於等角投影畫圓',
          '3. 焦點拉線法（現場放樣）',
          '   PF₁ + PF₂ = 長軸 2a',
          '   焦距 c = √(a² − b²)',
        ], { tone: 'blue', size: 10.6 });
        return svg(574, 254, s);
      })(),
      takeaways: [
        '同心圓法在幾何上嚴格對應參數式 x = a cosθ、y = b sinθ，適合精確建築拱與造型曲線放樣。',
        '畫等角圖中的圓形孔洞時，建築製圖最常使用「四心近似橢圓法」以四段圓弧相切完成。',
      ],
    },
  ],

  'orthographic-projection': [
    {
      concept: '斜面與輔助視圖 (Auxiliary Views) 繪製',
      kind: 'diagram',
      title: '單斜面正投影縮小畸變與建立平行輔助面求真形（True Shape）圖解',
      caption: '單斜面在主三視圖中必有一面為「邊視線（Edge View）」、另兩面縮小變形；平行於該邊視線設輔助投影面，即可轉出實形。',
      svg: (() => {
        let s = '';
        // Front view showing sloped edge
        s += polygon([[44, 198], [164, 198], [164, 152], [96, 100], [44, 100]], { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += line(96, 100, 164, 152, { tone: 'red', w: 2.8 });
        s += text(104, 218, '前視圖（紅線為斜面邊視圖）', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Auxiliary folding line parallel to red slope
        s += line(122, 66, 232, 150, { tone: 'blue', dash: 'center', w: 1.8 });
        s += text(236, 146, '輔助摺線 F/1', { tone: 'blue', size: 10, weight: 'bold' });
        // Projection rays perpendicular to slope
        s += line(96, 100, 158, 22, { tone: 'muted', dash: 'dash', w: 1.2 });
        s += line(164, 152, 226, 74, { tone: 'muted', dash: 'dash', w: 1.2 });
        // True shape on auxiliary plane
        s += polygon([[150, 32], [218, 84], [244, 51], [176, -1 + 10]], { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += text(204, 46, '輔助視圖\n斜面實形', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Right box
        s += box(308, 30, 248, 184, [
          '繪製輔助視圖三步驟',
          '1. 在顯示斜面「邊視線」之視圖起手',
          '2. 平行於該邊視線繪輔助摺線',
          '3. 自端點作垂直投影線，並由相鄰',
          '   視圖（如俯視圖）量取深度 d',
          '   等距搬移至輔助視圖即得真形！',
          '※ 複斜面需作兩次輔助投影',
        ], { tone: 'violet', size: 10.8 });
        return svg(574, 236, s);
      })(),
      takeaways: [
        '繪製單斜面輔助視圖一定要從「呈現一條直線（邊視圖）」的那個主要視圖出發，切忌從縮小面出發。',
        '量取深度距離的口訣：「跳過相鄰視圖，往前一個參考視圖取同方向深度 d」。',
      ],
    },
  ],

  'auxiliary-views': [
    {
      concept: '三種平面在視圖中的樣子：真形、邊視與縮小',
      kind: 'table',
      title: '正垂面／單斜面／複斜面於主要三視圖之投影形態與輔助次數總表',
      caption: '快速辨識空間平面類型：正垂面 1 真形 2 邊視、單斜面 1 邊視 2 縮小、複斜面 3 視圖皆縮小（須二次輔助視圖）。',
      table: {
        headers: ['空間平面類型', '與主投影面夾角關係', '三視圖（前／俯／側）呈現', '求實形所需輔助視圖次數'],
        rows: [
          ['正垂面 (Normal Plane)', '平行 1 個投影面、垂直另 2 個投影面', '1 個真形（實形）＋ 2 條邊視直線', '0 次（主視圖已直接呈現實形）'],
          ['單斜面 (Inclined Plane)', '垂直 1 個投影面、傾斜另 2 個投影面', '1 條邊視直線 ＋ 2 個縮小類似形', '1 次（一次輔助視圖即得實形）'],
          ['複斜面 (Oblique Plane)', '與 3 個主要投影面皆不平行亦不垂直', '3 個視圖全為縮小類似形（無邊視）', '2 次（先轉邊視圖，再轉實形）'],
        ],
      },
      takeaways: [
        '「1 條斜線＋2 個縮小面」＝單斜面；「3 個視圖都是多邊形面、沒有縮成線」＝複斜面。',
        '線段也有相同分類：正垂線（1 點 2 實長）、單斜線（1 實長 2 縮短）、複斜線（3 縮短）。',
      ],
    },
  ],

  'sectional-views': [
    {
      concept: 'AutoCAD 剖面填充 (HATCH) 指令管理表',
      kind: 'diagram',
      title: 'AutoCAD 剖面填充（HATCH）四大常用建築圖樣與失敗排除流程圖',
      caption: '建築剖面常用 ANSI31（45° 磚／一般切面）、AR-CONC（混凝土）、EARTH（地盤）與 SOLID（黑填柱）；無法填充九成源於邊界有微縫。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, 'AutoCAD HATCH（H）常用建築圖樣與關鍵參數', 'blue', 12);
        s += box(20, 46, 126, 78, ['ANSI31', '45° 等距斜線', '磚牆／一般剖切'], { tone: 'blue', size: 10.8 });
        s += box(158, 46, 126, 78, ['AR-CONC', '三角石＋砂點', 'RC 鋼筋混凝土'], { tone: 'green', size: 10.8 });
        s += box(296, 46, 126, 78, ['EARTH', '交錯三線群', '建築剖面地盤'], { tone: 'amber', size: 10.8 });
        s += box(434, 46, 120, 78, ['SOLID', '實心填滿', '小比例承重柱牆'], { tone: 'ink', size: 10.8 });
        s += box(20, 142, 534, 84, [
          '考場 HATCH 常見兩大狀況排錯 SOP',
          '1. 出現「找不到封閉邊界」：放大檢查線段微縫、將間隙公差 HPGAPTOL 略調大，或改用「選取封閉聚合線」',
          '2. 填充後看起來一整片實心黑或完全空白：圖樣比例（Scale）設太小或太大，應配合出圖比例（如 1/100 調大 Scale）',
        ], { tone: 'red', size: 10.6 });
        return svg(574, 240, s);
      })(),
      takeaways: [
        '勾選「關聯式填充（Associative）」後，若修改牆厚或門窗位置，填充線會自動跟著縮放免重填。',
        '出圖前務必把填充線歸類於專用圖層（如 A-WALL-PATT）並配細線寬（0.13–0.18 mm），避免黑成一團壓過粗實切線。',
      ],
    },
    {
      concept: '建築剖面圖要表達什麼：高度資訊清單',
      kind: 'diagram',
      title: '建築全剖面圖五大高度標註（GL／FL／樓高／淨高／總高）對照剖面圖',
      caption: '平面圖交代水平位置，剖面圖專責交代垂直高度：須明確區分「樓層高度（板面至板面）」與「室內淨高（地坪至梁底或天花底）」。',
      svg: (() => {
        let s = '';
        // Ground & 2-story section
        s += line(24, 206, 332, 206, { tone: 'ink', w: 2.2 });
        s += text(42, 222, 'GL ±0.00', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Building shell
        s += rect(84, 196, 196, 10, { tone: 'ink', fill: 'muted', w: 1.5 });
        s += rect(84, 126, 196, 12, { tone: 'ink', fill: 'muted', w: 1.5 });
        s += rect(84, 56, 196, 12, { tone: 'ink', fill: 'muted', w: 1.5 });
        s += rect(84, 38, 12, 168, { tone: 'ink', fill: 'muted', w: 1.5 });
        s += rect(268, 38, 12, 168, { tone: 'ink', fill: 'muted', w: 1.5 });
        // Beam drop inside 1F
        s += rect(150, 138, 64, 14, { tone: 'amber', fill: 'amber', soft: true, w: 1.3 });
        s += text(182, 149, '梁底', { tone: 'amber', size: 9, weight: 'bold', anchor: 'middle' });
        // Height dimensions
        s += dim(304, 126, 304, 196, '樓層高 3.2m', { tone: 'blue', offset: 36 });
        s += dim(134, 152, 134, 196, '淨高', { tone: 'green', offset: -20 });
        s += dim(64, 56, 64, 206, '建築總高', { tone: 'red', offset: -32 });
        s += text(286, 54, 'RF +6.60', { tone: 'violet', size: 9.8, weight: 'bold' });
        s += text(286, 124, '2FL +3.40', { tone: 'violet', size: 9.8, weight: 'bold' });
        s += text(286, 194, '1FL +0.20', { tone: 'violet', size: 9.8, weight: 'bold' });
        // Right checklist
        s += box(374, 28, 184, 192, [
          '剖面圖必檢五大高度',
          '1. 基礎深與地盤 GL 關係',
          '2. 1FL 抬高防積水高度',
          '3. 各層樓層高（FL→FL）',
          '4. 室內淨高與樓梯淨高',
          '   （法規樓梯淨高 ≥190cm）',
          '5. 屋頂女兒牆與水箱總高',
        ], { tone: 'blue', size: 10.6 });
        return svg(574, 236, s);
      })(),
      takeaways: [
        '「樓層高度」由本層樓板結構面量至上層樓板面；「室內淨高」則要扣除上層樓板厚、梁深與天花板裝修厚度。',
        '剖面切線應優先經過樓梯間、挑空與門窗開口，才能一次交代最多的垂直動線與開口高度資訊。',
      ],
    },
  ],

  'dimensioning-and-symbols': [
    {
      concept: '標準圖頭 (Title Block) 規格與圖紙留白 margins',
      kind: 'table',
      title: 'CNS A0–A4 標準圖紙裁切尺寸（√2 長寬比）與裝訂留白規範表',
      caption: 'A 系列圖紙面積每次對折減半（A0 = 1 m²），長寬比恆為 √2 : 1 ≈ 1.414；裝訂邊一律留 25 mm。',
      table: {
        headers: ['圖紙規格', '裁切外框尺寸 (mm)', '面積比（對 A0）', '裝訂邊 / 其餘三邊留白 (mm)'],
        rows: [
          ['A0', '841 × 1189', '1（約 1.00 m²）', '裝訂邊 25 / 其餘 15～20'],
          ['A1', '594 × 841', '1/2（A0 對折 1 次）', '裝訂邊 25 / 其餘 15～20'],
          ['A2', '420 × 594', '1/4（A1 對折 1 次）', '裝訂邊 25 / 其餘 10'],
          ['A3', '297 × 420', '1/8（建築檢定常用）', '裝訂邊 25 / 其餘 10'],
          ['A4', '210 × 297', '1/16（摺圖歸檔標準）', '裝訂邊 25 / 其餘 10'],
        ],
      },
      takeaways: [
        '記住 A4 = 210 × 297 mm，每次把短邊乘 2 就往上升一級：A3 (297×420) → A2 (420×594) → A1 (594×841) → A0 (841×1189)。',
        '111 統測實戰考點：A1 圖紙不裝訂對折成 A4 須對折 3 次（2³ = 8 張 A4 面積）。',
      ],
    },
    {
      concept: 'AutoCAD 尺寸標註管理指令與變數 (DIMSTYLE)',
      kind: 'diagram',
      title: 'AutoCAD 建築尺寸標註型式（DIMSTYLE）五大核心視覺要素解剖圖',
      caption: '建築圖慣用 45° 斜線標記（Architectural Tick）、字高依出圖比例縮放（DIMSCALE）且數字置於尺寸線上方居中，避免與箭頭機械標註混淆。',
      svg: (() => {
        let s = '';
        // Annotated architectural dimension sample
        s += line(86, 62, 86, 134, { tone: 'muted', w: 1.3 });
        s += line(316, 62, 316, 134, { tone: 'muted', w: 1.3 });
        s += line(70, 96, 332, 96, { tone: 'blue', w: 1.8 });
        // 45-deg architectural ticks
        s += line(78, 104, 94, 88, { tone: 'red', w: 2.6 });
        s += line(308, 104, 324, 88, { tone: 'red', w: 2.6 });
        s += text(201, 86, '600', { tone: 'ink', size: 15, weight: 'bold', anchor: 'middle' });
        // Callout labels
        s += arrow(130, 44, 92, 84, { tone: 'red', w: 1.4, head: 6, label: '建築斜線標記 (Tick)', labelPos: 'start', labelOffset: [-6, -6], labelSize: 10.5 });
        s += arrow(274, 44, 218, 76, { tone: 'green', w: 1.4, head: 6, label: '文字置於線上置中 (Above)', labelPos: 'start', labelOffset: [4, -6], labelSize: 10.5 });
        s += arrow(52, 148, 84, 128, { tone: 'amber', w: 1.4, head: 6, label: '延伸線起點偏移', labelPos: 'start', labelOffset: [-10, 12], labelSize: 10 });
        s += box(356, 32, 202, 174, [
          'DIMSTYLE 必設五參數',
          '1. 箭頭：建築斜線 Tick',
          '2. 文字位置：垂直「上方」',
          '3. 文字對齊：與尺寸線對齊',
          '4. 整體比例 DIMSCALE：',
          '   1/100 設 100；1/50 設 50',
          '5. 單位精度：cm 整數 (0)',
        ], { tone: 'violet', size: 10.6 });
        return svg(574, 224, s);
      })(),
      takeaways: [
        '模型空間 1:1 繪圖時，若紙上希望印出 2.5 mm 字高且比例為 1/100，只要將 DIMSCALE 設為 100（或採註解性 Annotative），標註全元素即可等比正確。',
        '建築尺寸鏈三層秩序由內而外：細部開口尺寸 → 柱心軸線尺寸 → 建物總長寬尺寸。',
      ],
    },
  ],

  'architectural-elevation': [
    {
      concept: '立面深度、陰影與線條層次感',
      kind: 'diagram',
      title: '建築立面圖三階線寬（粗前／中主／細遠）與 45° 陰影深度表現圖',
      caption: '2D 立面圖藉「近粗遠細」線寬階級與左上 45° 投射陰影，讓觀圖者一眼分辨出挑陽台、主體牆面與退縮屋突的前後進退。',
      svg: (() => {
        let s = '';
        // Ground line (thickest)
        s += line(24, 198, 344, 198, { tone: 'ink', w: 3.8 });
        s += text(44, 214, '極粗地盤線 (0.5mm)', { tone: 'ink', size: 9.8, weight: 'bold' });
        // Background setback penthouse (thin)
        s += rect(178, 44, 118, 46, { tone: 'muted', fill: 'paper', w: 1.0 });
        s += text(237, 68, '退縮屋突（細線）', { tone: 'muted', size: 9.8, anchor: 'middle' });
        // Main facade (medium)
        s += rect(68, 90, 244, 108, { tone: 'ink', fill: 'blue', soft: true, w: 1.8 });
        // Protruding balcony (thick) + 45 deg shadow
        s += polygon([[108, 146], [218, 146], [234, 162], [124, 162]], { tone: 'muted', fill: 'ink', soft: true, w: 0.8 });
        s += rect(108, 116, 110, 30, { tone: 'blue', fill: 'paper', w: 2.8 });
        s += text(163, 135, '出挑陽台（粗線）', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        // 45 deg sun ray
        s += arrow(52, 46, 86, 80, { tone: 'amber', w: 1.8, head: 7, label: '45° 光線', labelPos: 'start', labelOffset: [4, -4], labelSize: 10 });
        // Legend box
        s += box(366, 32, 192, 178, [
          '立面線條四層次原則',
          '• 0.5–0.7 mm：最底端地盤線',
          '• 0.35 mm：最前景出挑輪廓',
          '• 0.25 mm：主牆體與門窗框',
          '• 0.13 mm：遠景退縮面、',
          '  磁磚分割線與 45° 陰影線',
          '陰影寬度 = 挑出深度 (45°)',
        ], { tone: 'violet', size: 10.6 });
        return svg(574, 228, s);
      })(),
      takeaways: [
        '45° 平行光投射時，陰影垂直落差恰等於陽台或遮陽板的水平出挑深度，能直接從立面讀出進退尺度。',
        '所有外牆磁磚縫與玻璃反光線都必須用最細線（0.13 mm 或淺灰列印），避免搶奪主體輪廓焦點。',
      ],
    },
    {
      concept: 'AutoCAD 立面圖繪製與對齊快捷指令表',
      kind: 'diagram',
      title: '由平面圖以建構線（XLINE）垂直投影對齊繪製立面圖工作流圖',
      caption: '將各向平面圖對齊配置於立面正上方，以 XLINE (XL-V) 直接拉下柱邊、牆角與門窗垂直定位線，零換算錯誤且效率倍增。',
      svg: (() => {
        let s = '';
        // Top mini plan
        s += rect(44, 24, 246, 56, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += rect(88, 72, 46, 8, { tone: 'green', fill: 'green', soft: true, w: 1.4 });
        s += rect(190, 72, 58, 8, { tone: 'green', fill: 'green', soft: true, w: 1.4 });
        s += text(167, 52, '已完稿建築平面圖（置於正上方）', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        // Vertical XLINE projection rays
        for (const x of [44, 88, 134, 190, 248, 290]) {
          s += line(x, 80, x, 198, { tone: 'amber', dash: 'dash', w: 1.2 });
        }
        s += pill(167, 102, 'XLINE (XL → V) 垂直建構線投影對齊', 'amber', 10.5);
        // Bottom elevation aligned
        s += rect(44, 126, 246, 72, { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += rect(88, 146, 46, 32, { tone: 'green', fill: 'paper', w: 1.6 });
        s += rect(190, 146, 58, 32, { tone: 'green', fill: 'paper', w: 1.6 });
        s += line(24, 198, 312, 198, { tone: 'ink', w: 3.2 });
        s += text(167, 214, '同步產生精確寬度之立面圖', { tone: 'ink', size: 10.8, weight: 'bold', anchor: 'middle' });
        // Right CAD commands
        s += box(334, 26, 224, 186, [
          '立面繪製五大核心指令',
          '• XL (XLINE)：垂直／水平建構線',
          '• O (OFFSET)：依樓高偏移各層 FL',
          '• TR (TRIM)：快速修剪開口輪廓',
          '• MA (MATCHPROP)：統一線寬圖層',
          '• H (HATCH)：立面磚瓦材質填充',
          '檢核：寬度由平面拉，高度由剖面拉',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '繪製東、西、北向立面時，可將平面圖複製旋轉 90°／180° 後再拉 XLINE，完全不必腦中鏡像反轉。',
        '畫完立面務必將輔助建構線圖層關閉或刪除，避免出圖時整張圖佈滿貫穿線條。',
      ],
    },
  ],

  'cad-basics': [
    {
      concept: '繪圖輔助工具與狀態列開關',
      kind: 'table',
      title: 'AutoCAD 技能檢定必熟六大狀態列功能鍵（F3／F7／F8／F9／F10／F12）表',
      caption: '左手熟控 F3 物件鎖點與 F8 正交／F10 極座標，是建築電繪檢定零斷線、零斜線、高速完稿的關鍵。',
      table: {
        headers: ['功能鍵', '英文指令與功能', '檢定實戰建議狀態', '開啟／誤開常見影響'],
        rows: [
          ['F3', 'OSNAP（物件鎖點）', '全程常開（端點／中點／交點／垂點）', '關閉會導致牆線沒接上，HATCH 與面積計算全部失敗'],
          ['F8', 'ORTHO（正交模式）', '畫水平垂直柱網與牆線必開', '強制游標鎖定 0°/90°/180°/270°，畫斜屋頂時再暫關'],
          ['F10', 'POLAR（極座標追蹤）', '畫 30°/45°/60° 斜線取代 F8', '與 F8 互斥；設 45° 增量可秒畫建築陰影線與斜角'],
          ['F7 / F9', 'GRID 格線 / SNAP 鎖點', '通常雙雙關閉（避免誤鎖）', '誤開 F9 會讓游標一格一格跳動、對不準精確牆角'],
          ['F12', 'DYNMODE（動態輸入）', '依個人習慣切換（注意相對／絕對座標）', '開啟時輸入 x,y 預設為「相對座標」；關閉則預設絕對座標'],
        ],
      },
      takeaways: [
        '檢定考場最常見突發災情是「不小心按到 F9 鎖點」讓游標卡頓跳格，立刻按 F9 關閉即可恢復順暢。',
        'F3 物件鎖點切忌把「最近點（Nearest）」常開，否則極易歪斜鎖到端點旁邊造成微小縫隙。',
      ],
    },
    {
      concept: '模型空間與圖紙空間 Viewport (視埠) 出圖流程',
      kind: 'diagram',
      title: 'AutoCAD 模型空間（1:1 繪製）→ 配置空間視埠（多比例出圖）流程圖',
      caption: '同一棟建築在模型空間只畫一份 1:1 真實尺寸，在配置空間開多個視埠分別套用 1/100 平面與 1/20 詳圖比例同步出圖。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '模型空間 1:1 繪圖 → 圖紙配置視埠多比例出圖', 'blue', 12);
        s += box(20, 48, 176, 134, [
          'Model 模型空間',
          '永遠 1 : 1 實物繪圖',
          '（例如牆長 600 cm）',
          '不分比例、不縮放圖形',
          '修改一次、全圖同步',
        ], { tone: 'blue', size: 11 });
        s += arrow(200, 115, 240, 115, { tone: 'red', w: 2.2, label: 'MVIEW', labelPos: 'mid', labelOffset: [0, -14], labelSize: 10.5 });
        // Layout sheet with 2 viewports
        s += rect(244, 46, 310, 148, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += text(399, 64, 'Layout 圖紙配置空間（依 A3 實紙 420×297 mm）', { tone: 'ink', size: 10.2, weight: 'bold', anchor: 'middle' });
        s += rect(258, 76, 152, 102, { tone: 'green', fill: 'green', soft: true, dash: 'dash', w: 1.6 });
        s += text(334, 122, '視埠 A（1/100）\n全層平面圖', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += rect(422, 76, 118, 64, { tone: 'violet', fill: 'violet', soft: true, dash: 'dash', w: 1.6 });
        s += text(481, 108, '視埠 B（1/20）\n浴廁大樣', { tone: 'violet', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += rect(422, 148, 118, 30, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        s += text(481, 167, '1:1 標題欄圖頭', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle' });
        s += box(20, 206, 534, 30, '鎖定視埠（Display Locked = Yes）：調好比例後務必上鎖，避免滾輪誤改出圖比例！', { tone: 'red', size: 10.6 });
        return svg(574, 248, s);
      })(),
      takeaways: [
        '圖紙空間本身一律以 1:1 真實紙張大小（如 A3 = 420×297 mm）放圖框，列印比例選 1:1，比例交給視埠控制。',
        '視埠框線應放在「不列印（Defpoints 或關閉列印圖示）」圖層，避免印出多餘方框。',
      ],
    },
    {
      concept: '圖塊與外部參考：重複元件的管理方式',
      kind: 'table',
      title: 'AutoCAD 圖塊（BLOCK）vs 外部參考（XREF）分工與協作比較表',
      caption: '門窗家具等重複單體用 BLOCK（改一處全檔同步）；多專業（建築／結構／水電）套圖整合用 XREF（保持各自檔案獨立即時更新）。',
      table: {
        headers: ['管理機制', '資料儲存方式', '修改後更新範圍', '建築實務最佳使用場景'],
        rows: [
          ['圖塊 (BLOCK / B)', '內嵌於本 DWG 檔案內部', '以 BEDIT 修改圖塊定義，本檔所有同名實例同步更新', '門、窗、馬桶、柱號、標高符號、北向箭頭等重複元件'],
          ['寫出圖塊 (WBLOCK)', '另存為獨立外部 DWG 檔案', '建立事務所標準元件庫，供各新專案 INSERT 插入', '跨專案共用之門窗大樣、標準圖頭與家具符號庫'],
          ['外部參考 (XREF / XR)', '僅連結外部檔案路徑，不併入本檔', '原建築底圖一存檔，結構與水電端重載即同步更新', '多工種協作套圖（建築底圖 XREF 給結構、水電、空調）'],
        ],
      },
      takeaways: [
        '建立圖塊時所有物件宜先繪於「0 圖層」並設顏色線寬為 ByLayer，插入任意目標圖層才會正確繼承圖層屬性。',
        '寄送含 XREF 的圖檔給業主或輸出店前，必須使用「電子傳遞（ETRANSMIT）」打包或將 XREF 綁定（Bind），否則對方開圖會缺底圖。',
      ],
    },
    {
      concept: 'AutoCAD CTB 顏色出圖線寬與視埠比例設定',
      kind: 'table',
      title: '台灣建築製圖檢定常用 CTB 顏色對應出圖線寬（Pen Table）速查表',
      caption: '依 CNS 11567 建築線寬階級設定顏色對應筆寬：螢幕上用鮮明色區分圖層，列印時 CTB 全部轉為精確黑白粗細線。',
      table: {
        headers: ['AutoCAD 索引色', '建議對應出圖線寬', '出圖顏色設定', '建築平立剖對應圖層元件'],
        rows: [
          ['1 號紅 / 8 號灰', '0.13 – 0.18 mm（細線）', '黑色（或 8 號印 50% 灰）', '尺寸標註、填充線 HATCH、磁磚分割線、家具符號'],
          ['2 號黃 / 3 號綠', '0.25 – 0.30 mm（中線）', '黑色 (Black)', '未切到之門窗框、樓梯踏步可見線、文字與中心線'],
          ['4 號青 / 7 號白', '0.35 – 0.45 mm（粗線）', '黑色 (Black)', '剖切到之 RC 牆體、承重柱、結構梁與圖面主輪廓'],
          ['5 號藍 / 6 號洋紅', '0.50 – 0.70 mm（特粗線）', '黑色 (Black)', '外圖框線、立面／剖面最底端地盤線（GL）'],
        ],
      },
      takeaways: [
        '檢定出圖務必勾選「依出圖型式出圖（Plot with plot styles）」並確認 CTB 已將 1–7 號色指定為黑色，否則印出彩色細線直接失分。',
        '若模型空間單位採 cm、紙張單位為 mm，1/100 視埠比例應設為 10 / 100 = 0.1（切記先核對 cm 與 mm 的 10 倍換算）。',
      ],
    },
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
// 2. 數學 C（mathCVisualsV104：26 幅 → 全科 106/106 = 100% 視覺覆蓋）
// ══════════════════════════════════════════════════════════════════════════════

export const mathCVisualsV104: TopicVisualMap = {
  'functions-graphs': [
    {
      concept: '函數及其圖形：定義域、值域與一次函數的變換',
      kind: 'diagram',
      title: '函數定義域限制（分母≠0、偶次根≥0）與一次函數斜率平移圖解',
      caption: '鉛直線檢驗法確認每一個 x 最多對應一個 y；一次函數 y = mx + b 中，m 決定傾斜方向與坡度，b 決定 y 軸截距。',
      svg: (() => {
        let s = '';
        // Left: coordinate plot of y = 2x + 1 and y = -x + 3
        const f = frame([-2, 4], [-2, 5], { left: 42, top: 24, width: 224, height: 190 });
        s += line(f.X(-2), f.Y(0), f.X(4), f.Y(0), { tone: 'muted', w: 1.4 });
        s += line(f.X(0), f.Y(-2), f.X(0), f.Y(5), { tone: 'muted', w: 1.4 });
        s += line(f.X(-1.5), f.Y(-2), f.X(2), f.Y(5), { tone: 'blue', w: 2.2 });
        s += line(f.X(-1), f.Y(4), f.X(4), f.Y(-1), { tone: 'red', w: 2.2 });
        s += dot(f.X(0), f.Y(1), 4, 'blue');
        s += text(f.X(0.2), f.Y(1.1), 'b=1', { tone: 'blue', size: 10.5, weight: 'bold' });
        s += text(f.X(1.6), f.Y(4.4), 'm > 0 遞增', { tone: 'blue', size: 10.5, weight: 'bold' });
        s += text(f.X(2.6), f.Y(0.8), 'm < 0 遞減', { tone: 'red', size: 10.5, weight: 'bold' });
        // Right boxes
        s += box(292, 24, 264, 92, [
          '求定義域三大鐵律',
          '1. 分式分母 ≠ 0',
          '2. 偶次根號內部 ≥ 0',
          '3. 對數真數 > 0（底數 > 0 且 ≠ 1）',
        ], { tone: 'red', size: 11 });
        s += box(292, 128, 264, 88, [
          '函數圖形平移口訣',
          '向右移 h：x 改 (x − h)',
          '向上移 k：整式加 k',
          '例：y = f(x−2) + 3 → 右 2 上 3',
        ], { tone: 'green', size: 11 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '畫任一條鉛直線與圖形至多只交一點才是函數（圓 x² + y² = 1 不是 y 對 x 的函數）。',
        '圖形左右平移方向與括號內加減號相反：「x − 2」是向右平移 2 單位。',
      ],
    },
  ],

  trigonometry: [
    {
      concept: '有向角、同界角與弧度量',
      kind: 'diagram',
      title: '標準位置有向角（逆時針＋／順時針−）與度弧換算（π rad = 180°）圓圖',
      caption: '始邊置於正 x 軸，逆時針轉為正角；相差 360°（2π）整數倍者為同界角，擁有完全相同的三角函數值。',
      svg: (() => {
        let s = '';
        const cx = 148;
        const cy = 128;
        const r = 78;
        s += circle(cx, cy, r, { tone: 'muted', dash: 'dash', w: 1.4 });
        s += arrow(cx - r - 18, cy, cx + r + 22, cy, { tone: 'ink', w: 1.4, head: 7, label: '0° / 2π', labelOffset: [2, 14], labelSize: 10 });
        s += arrow(cx, cy + r + 18, cx, cy - r - 20, { tone: 'ink', w: 1.4, head: 7, label: '90° (π/2)', labelOffset: [6, 0], labelSize: 10 });
        // Terminal ray at 135 deg
        const tx = cx - r * 0.707;
        const ty = cy - r * 0.707;
        s += arrow(cx, cy, tx, ty, { tone: 'blue', w: 2.4 });
        s += angle(cx, cy, 34, 0, 135, '+135° (3π/4)', { tone: 'blue' });
        s += angle(cx, cy, 52, 135, 360, '−225°', { tone: 'red' });
        s += box(282, 26, 272, 198, [
          '同界角與弧度速記',
          '• 同界角：θ ± 360°k（k ∈ Z）',
          '  例：−225° 與 +135°、+495° 同界',
          '• 180° = π rad',
          '• 1 rad ≈ 57.3°（弧長 = 半徑）',
          '• 30° = π/6 ｜ 45° = π/4',
          '• 60° = π/3 ｜ 90° = π/2',
          '• 度 → 弧：× π/180；弧 → 度：× 180/π',
        ], { tone: 'violet', size: 10.8 });
        return svg(574, 244, s);
      })(),
      takeaways: [
        '求最小正同界角與最大負同界角時，對原角度連續加減 360° 直到落入 (0°, 360°) 與 (−360°, 0°) 區間。',
        '1 弧度（1 rad）約等於 57.3°，因此 sin(1) > sin(1°)（前者約 sin 57.3° ≈ 0.84，後者僅 0.017）。',
      ],
    },
    {
      concept: '銳角三角函數與特殊角：從直角三角形到坡度',
      kind: 'diagram',
      title: '兩副工程三角板（30°-60°-90° 與 45°-45°-90°）邊長比與坡度 tanθ 圖',
      caption: '統測計算不用背龐大數值表：牢記「1 : √3 : 2」與「1 : 1 : √2」兩塊三角板，屋頂與無障礙坡道坡度即是 tanθ = 升程／水平距。',
      svg: (() => {
        let s = '';
        // 30-60-90 triangle
        s += polygon([[34, 174], [204, 174], [204, 76]], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += rightAngle(204, 174, 180, 90, 14, 'ink');
        s += text(119, 192, '√3（鄰邊）', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(216, 128, '1（對邊）', { tone: 'red', size: 11, weight: 'bold' });
        s += text(104, 114, '2（斜邊）', { tone: 'ink', size: 11, weight: 'bold' });
        s += text(68, 166, '30°', { tone: 'violet', size: 11, weight: 'bold' });
        s += text(186, 102, '60°', { tone: 'violet', size: 11, weight: 'bold' });
        // 45-45-90 triangle
        s += polygon([[308, 174], [418, 174], [418, 64]], { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += rightAngle(418, 174, 180, 90, 14, 'ink');
        s += text(363, 192, '1', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(430, 120, '1', { tone: 'green', size: 11.5, weight: 'bold' });
        s += text(346, 108, '√2', { tone: 'ink', size: 11.5, weight: 'bold' });
        s += text(332, 166, '45°', { tone: 'violet', size: 11, weight: 'bold' });
        s += box(34, 206, 512, 34, '建築坡度檢核：坡度 = tanθ = 垂直高差 ÷ 水平距離（如無障礙坡道 1/12 ≈ 8.33%，tanθ = 1/12）', { tone: 'amber', size: 10.8 });
        return svg(574, 254, s);
      })(),
      takeaways: [
        '坡度 1/12 指的是「垂直升 1、水平跑 12」（正切 tanθ），切勿誤把 12 當斜坡斜長（正弦 sinθ）。',
        '互餘兩角正餘弦互換：sin 30° = cos 60° = 1/2，tan 30° · tan 60° = 1。',
      ],
    },
    {
      concept: '弧度的用途：弧長與扇形面積',
      kind: 'diagram',
      title: '扇形弧長 s = rθ 與面積 A = ½ r²θ = ½ rs（θ 必用弧度）幾何圖',
      caption: '將角度改以弧度 θ 表示，弧長與扇形面積瞬間簡化為無 360° 分數的精煉公式，且 A = ½ rs 形同「底為弧長、高為半徑之三角形」。',
      svg: (() => {
        let s = '';
        const cx = 82;
        const cy = 178;
        const r = 132;
        const [x1, y1] = [cx + r, cy];
        const [x2, y2] = [cx + r * Math.cos(1.05), cy - r * Math.sin(1.05)];
        s += path(`M ${cx},${cy} L ${x1},${y1} A ${r},${r} 0 0 0 ${x2},${y2} Z`, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += angle(cx, cy, 40, 0, 60, 'θ (rad)', { tone: 'red' });
        s += text(cx + 68, cy + 16, '半徑 r', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(cx + 128, cy - 66, '弧長 s = rθ', { tone: 'blue', size: 12, weight: 'bold' });
        s += box(286, 26, 270, 184, [
          '弧度公式雙核心（θ 限用弧度！）',
          '• 弧長：s = r · θ',
          '• 面積：A = ½ r² θ = ½ r · s',
          '• 周長：P = 2r + s（別忘兩條半徑！）',
          '例：r = 6 m、θ = 60° = π/3 rad',
          '  s = 6 × π/3 = 2π ≈ 6.28 m',
          '  A = ½ × 6 × 2π = 6π ≈ 18.85 m²',
        ], { tone: 'green', size: 10.8 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '統測最大陷阱：把「60°」直接代入 rθ 算出 6×60 = 360！必須先轉為 π/3 弧度才能代入。',
        '若給定扇形周長 2r + s = C 求最大面積，由算幾不等式可得「s = 2r（即 θ = 2 rad ≈ 114.6°）」時面積最大。',
      ],
    },
  ],

  vectors: [
    {
      concept: '向量的表示、加減與係數積',
      kind: 'diagram',
      title: '向量平行四邊形加法、首尾相接減法與純量係數積幾何圖',
      caption: '向量同時具備大小與方向：a + b 取平行四邊形主對角線；a − b 則由 b 終點指向 a 終點（「終點減起點」）。',
      svg: (() => {
        let s = '';
        // Addition parallelogram on left
        const ox = 48;
        const oy = 186;
        s += arrow(ox, oy, ox + 128, oy - 16, { tone: 'blue', w: 2.2, label: 'a', labelPos: 'mid', labelOffset: [0, 16], labelSize: 12 });
        s += arrow(ox, oy, ox + 64, oy - 102, { tone: 'green', w: 2.2, label: 'b', labelPos: 'mid', labelOffset: [-16, -4], labelSize: 12 });
        s += line(ox + 128, oy - 16, ox + 192, oy - 118, { tone: 'green', dash: 'dash', w: 1.4 });
        s += line(ox + 64, oy - 102, ox + 192, oy - 118, { tone: 'blue', dash: 'dash', w: 1.4 });
        s += arrow(ox, oy, ox + 192, oy - 118, { tone: 'red', w: 2.6, label: 'a + b', labelOffset: [6, -4], labelSize: 12 });
        s += arrow(ox + 64, oy - 102, ox + 128, oy - 16, { tone: 'violet', w: 2, dash: 'dash', label: 'a − b', labelPos: 'mid', labelOffset: [8, -4], labelSize: 11.5 });
        // Right summary
        s += box(286, 26, 268, 192, [
          '座標運算三鐵律',
          '• 兩點成向量：AB = B − A（終減起）',
          '• 加減：a ± b = (a₁±b₁, a₂±b₂)',
          '• 係數積：k·a = (ka₁, ka₂)',
          '  k > 0 同向伸縮；k < 0 反向伸縮',
          '• 長度：|a| = √(a₁² + a₂²)',
          '• 單位向量：u = a / |a|（長度 = 1）',
        ], { tone: 'blue', size: 10.8 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        '向量減法記憶口訣：「指向被減數」——a − b 的箭頭由 b 尾端指向 a 尾端。',
        '求分點公式與重心時，永遠先將有向線段轉成同一原點出發的位置向量再運算。',
      ],
    },
    {
      concept: '平行與垂直的判定：一張表解決含未知數的題目',
      kind: 'table',
      title: '平面向量平行（a // b）與垂直（a ⊥ b）代數條件速判表',
      caption: '口訣「平行交叉乘相減為零、垂直同位乘相加為零」：遇到含未知數 x 的平行或垂直題，直接列一次方程式秒解。',
      table: {
        headers: ['幾何關係', '向量定義式', '分量座標判別式（設 a=(a₁,a₂), b=(b₁,b₂)）', '常見解題實例'],
        rows: [
          ['平行 (a // b)', 'a = t·b（存在非零實數 t）', 'a₁b₂ − a₂b₁ = 0（交叉相乘相等）', '(2, x) // (6, 9) → 2×9 = 6x → x = 3'],
          ['垂直 (a ⊥ b)', '內積 a · b = 0（夾角 90°）', 'a₁b₁ + a₂b₂ = 0（同位乘積和為零）', '(2, x) ⊥ (6, 9) → 12 + 9x = 0 → x = −4/3'],
          ['同向平行', 'a = t·b 且 t > 0', 'a₁b₂ = a₂b₁ 且 a · b > 0', '求同向單位向量時取正號 +a/|a|'],
          ['反向平行', 'a = t·b 且 t < 0', 'a₁b₂ = a₂b₁ 且 a · b < 0', '夾角 180°，cosθ = −1'],
        ],
      },
      takeaways: [
        '斜率不存在（鉛直向量如 (0, 5)）時不能寫 a₁/b₁ = a₂/b₂，但「交叉相乘 a₁b₂ − a₂b₁ = 0」永遠無分母零的風險。',
        '零向量規定與任意向量既平行又垂直；解題時若限制非零向量，須檢查解是否使向量歸零。',
      ],
    },
  ],

  algebra: [
    {
      concept: '多項式的四則運算與綜合除法',
      kind: 'diagram',
      title: '多項式除式 (x − c) 綜合除法步進演算與餘式定理連結圖',
      caption: '綜合除法首項落下後反覆「乘 c → 上下相加」：末格即為餘式 f(c)，前方各格為商式係數；切記缺項必補 0！',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '例：(2x³ + 0x² − 5x + 3) ÷ (x − 2) 綜合除法（缺 x² 補 0！）', 'blue', 11.5);
        // Synthetic division grid
        const xs = [92, 162, 232, 302];
        const top = ['2', '0', '−5', '3'];
        const mid = ['', '4', '8', '6'];
        const bot = ['2', '4', '3', '9'];
        s += text(36, 70, 'c = 2', { tone: 'red', size: 12.5, weight: 'bold' });
        s += line(68, 52, 68, 128, { tone: 'ink', w: 1.8 });
        s += line(68, 128, 344, 128, { tone: 'ink', w: 1.8 });
        xs.forEach((x, i) => {
          s += text(x, 70, top[i], { tone: i === 1 ? 'red' : 'ink', size: 13, weight: 'bold', anchor: 'middle' });
          if (mid[i]) s += text(x, 108, mid[i], { tone: 'blue', size: 12.5, anchor: 'middle' });
          s += text(x, 152, bot[i], { tone: i === 3 ? 'red' : 'green', size: 13.5, weight: 'bold', anchor: 'middle' });
          if (i < 3) s += arrow(x + 12, 140, xs[i + 1] - 12, 114, { tone: 'amber', w: 1.3, head: 5 });
        });
        s += rect(280, 134, 44, 28, { tone: 'red', dash: 'dash', w: 1.6, rx: 4 });
        s += text(162, 184, '商式 Q(x) = 2x² + 4x + 3', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(302, 184, '餘式 R = f(2) = 9', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += box(366, 48, 192, 148, [
          '三大考場防錯守則',
          '1. 缺項務必補 0',
          '2. 除式為 (ax−b) 時：',
          '   先除 (x−b/a)，最後',
          '   商式再除以 a，餘式不變',
          '3. 連做綜合除法可展開',
          '   泰勒式 Σ cₖ(x−2)ᵏ',
        ], { tone: 'violet', size: 10.6 });
        return svg(574, 212, s);
      })(),
      takeaways: [
        '除式為 (2x − 1) 時，用 c = 1/2 做完綜合除法後，「商式要再除以 2，但餘式完全不用除以 2」——統測最高頻陷阱！',
        '忘記為缺項補 0 會導致全列錯位，下筆前先默數「次數 n 應有 n + 1 個係數」。',
      ],
    },
    {
      concept: '根式運算：共軛有理化與含根式的化簡',
      kind: 'diagram',
      title: '雙重根號化簡 √[(a+b) ± 2√(ab)] 與分母共軛有理化雙路徑圖',
      caption: '化簡雙重根號先湊出內層係數「2」，再找和為 a+b、積為 ab 之兩正數；分母含 √a ± √b 一律上下同乘共軛式消根號。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '根式化簡兩大武器：共軛有理化與雙重根號拆解', 'blue', 12);
        s += box(20, 48, 260, 168, [
          '1. 分母共軛有理化',
          '利用平方差 (√a+√b)(√a−√b) = a − b',
          '例：1 / (√5 − √3)',
          '= (√5 + √3) / (5 − 3)',
          '= (√5 + √3) / 2',
          '※ 可串成裂項相消連加級數！',
        ], { tone: 'blue', size: 11 });
        s += box(296, 48, 258, 168, [
          '2. 雙重根號化簡（必留係數 2）',
          '√[ (a+b) ± 2√(ab) ] = √a ± √b (a>b)',
          '例：√(7 − 2√10)',
          '找兩數：和 = 7、積 = 10 → 5 與 2',
          '= √5 − √2（大減小確保為正！）',
          '若無係數 2：先提 2 出根號或上下×2',
        ], { tone: 'green', size: 11 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '雙重根號開出來的值一定 ≥ 0，相減時務必把「較大數放在前面」（如 √5 − √2，絕非 √2 − √5）。',
        '連加題 ∑ 1/(√(k+1)+√k) 先有理化為 √(k+1) − √k，中間項全部相消只留首尾兩項。',
      ],
    },
  ],

  'lines-circles': [
    {
      concept: '兩直線的平行、垂直與設線技巧',
      kind: 'diagram',
      title: '直線斜率判定（平行 m₁=m₂、垂直 m₁m₂=−1）與一般式速設法圖解',
      caption: '給定直線 ax + by + c = 0，平行線直接設 ax + by + k = 0；垂直線直接「係數互換、中間變號」設 bx − ay + k = 0，一秒免算斜率。',
      svg: (() => {
        let s = '';
        const f = frame([-1, 5], [-1, 4], { left: 36, top: 24, width: 224, height: 184 });
        s += line(f.X(-1), f.Y(0), f.X(5), f.Y(0), { tone: 'muted', w: 1.3 });
        s += line(f.X(0), f.Y(-1), f.X(0), f.Y(4), { tone: 'muted', w: 1.3 });
        // L1: 2x - 3y + 3 = 0 -> y = (2x+3)/3
        s += line(f.X(-0.5), f.Y(0.67), f.X(4.5), f.Y(4), { tone: 'blue', w: 2.2 });
        // Parallel L2: 2x - 3y - 3 = 0 -> y = (2x-3)/3
        s += line(f.X(0), f.Y(-1), f.X(5), f.Y(2.33), { tone: 'green', w: 2 });
        // Perp L3: 3x + 2y - 9 = 0 -> y = (9-3x)/2
        s += line(f.X(0.33), f.Y(4), f.X(3.67), f.Y(-1), { tone: 'red', w: 2 });
        s += text(f.X(2.4), f.Y(3.4), 'L₁', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(f.X(3.9), f.Y(1.3), '平行 L₂', { tone: 'green', size: 10.5, weight: 'bold' });
        s += text(f.X(0.9), f.Y(3.5), '垂直 L₃', { tone: 'red', size: 10.5, weight: 'bold' });
        s += box(282, 24, 274, 188, [
          '已知 L：ax + by + c = 0',
          '• 平行線速設：ax + by + k = 0',
          '  （保留相同法向量 (a, b)）',
          '• 垂直線速設：bx − ay + k = 0',
          '  （係數對調、一號變反，內積=0）',
          '• 再把通過點 (x₀, y₀) 代入即求 k',
          '※ 此法同時涵蓋鉛直線與水平線！',
        ], { tone: 'violet', size: 10.8 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '斜率法遇到鉛直線（m 無定義）會卡關，改用一般式法向量速設法（bx − ay + k = 0）可全天候通殺無例外。',
        '若題目給截距 a、b（非零），直接套截距式 x/a + y/b = 1 最快。',
      ],
    },
    {
      concept: '點到直線距離、平行線距離與角平分線',
      kind: 'diagram',
      title: '點到直線距離 d(P, L) 與兩平行線間距（必先對齊 a, b 係數！）圖解',
      caption: '套用平行線距離公式 |c₁ − c₂| / √(a² + b²) 前，務必先把兩條直線的 x、y 係數通分對齊成完全相同的 a 與 b。',
      svg: (() => {
        let s = '';
        // Left schematic
        s += line(36, 178, 244, 62, { tone: 'blue', w: 2.2 });
        s += line(76, 204, 284, 88, { tone: 'green', w: 2.2 });
        s += dot(96, 84, 4.5, 'red');
        s += text(82, 74, 'P(x₀, y₀)', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += line(96, 84, 128, 127, { tone: 'red', dash: 'dash', w: 1.8 });
        s += text(124, 102, 'd', { tone: 'red', size: 11.5, weight: 'bold' });
        s += arrow(178, 99, 204, 134, { tone: 'violet', both: true, w: 1.8, head: 6, label: 'd∥', labelPos: 'mid', labelOffset: [10, -2], labelSize: 11.5 });
        s += text(236, 52, 'L₁: ax+by+c₁=0', { tone: 'blue', size: 10.2, weight: 'bold' });
        s += text(228, 148, 'L₂: ax+by+c₂=0', { tone: 'green', size: 10.2, weight: 'bold' });
        // Right formula cards
        s += box(302, 22, 254, 92, [
          '點 P(x₀, y₀) 至 ax+by+c=0',
          'd = |a x₀ + b y₀ + c| / √(a²+b²)',
          '圓心至切線距 = 半徑 r（切線判定）',
        ], { tone: 'red', size: 10.8 });
        s += box(302, 126, 254, 94, [
          '兩平行線距離與角平分線',
          'd∥ = |c₁ − c₂| / √(a² + b²)',
          '⚠ 例：3x+4y=5 與 6x+8y=20',
          '必先化為 3x+4y=10 再相減！',
        ], { tone: 'amber', size: 10.8 });
        return svg(574, 236, s);
      })(),
      takeaways: [
        '統測高頻失分地雷：兩平行線給 3x + 4y = 5 與 6x + 8y = 20，未先同除以 2 就直接算 |20−5|/5 = 3（錯，正解 |10−5|/5 = 1）。',
        '兩相交直線的兩條角平分線必互相垂直，且線上任一點到兩直線距離相等（d₁ = d₂）。',
      ],
    },
  ],

  'sequences-series': [
    {
      concept: '等差級數：梯形公式、中間項與圖形規律',
      kind: 'diagram',
      title: '等差級數倒排配對梯形面積模型（Sₙ = n(a₁ + aₙ)/2）圖解',
      caption: '把階梯狀等差數列複製一份倒扣拼成矩形，寬為項數 n、高為 (a₁ + aₙ)，再除以 2 即得總和，且奇數項時總和 = 項數 × 等差中項。',
      svg: (() => {
        let s = '';
        // Step bars (original blue + inverted amber)
        const vals = [1, 2, 3, 4, 5];
        const bx = 36;
        const by = 196;
        const bw = 38;
        const u = 24;
        vals.forEach((v, i) => {
          s += rect(bx + i * bw, by - v * u, bw - 2, v * u, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 });
          s += rect(bx + i * bw, by - 6 * u, bw - 2, (6 - v) * u, { tone: 'amber', fill: 'amber', soft: true, dash: 'dash', w: 1.2 });
          s += text(bx + i * bw + 18, by + 16, `a${i + 1}`, { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        });
        s += dim(bx, by - 6 * u - 10, bx + 5 * bw, by - 6 * u - 10, '項數 n', { tone: 'ink', offset: -12 });
        s += dim(bx + 5 * bw + 8, by - 6 * u, bx + 5 * bw + 8, by, 'a₁ + aₙ', { tone: 'red', offset: 26 });
        s += box(288, 34, 268, 174, [
          '等差級數三大速算公式',
          '1. 梯形法：Sₙ = n(a₁ + aₙ) / 2',
          '2. 展開法：Sₙ = n[2a₁ + (n−1)d] / 2',
          '3. 中項法（奇數項最神速）：',
          '   S₂ₖ₋₁ = (2k − 1) × aₖ',
          '例：等差前 9 項和 S₉ = 9 × a₅',
          '若已知 a₅ = 12 → S₉ = 108 秒答！',
        ], { tone: 'green', size: 10.8 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '只要看到「求前奇數項等差級數和（如 S₇、S₉、S₁₁）」，第一反應先找正中間項（a₄、a₅、a₆），直接乘項數秒殺。',
        '等差數列分段等長和 Sₙ、S₂ₙ−Sₙ、S₃ₙ−S₂ₙ 仍成等差數列，公差為 n²d。',
      ],
    },
    {
      concept: 'Σ 符號與數列規律建模',
      kind: 'table',
      title: 'Σ 連加符號線性性質與三大自然數冪次和公式速查表',
      caption: '將複雜多項式通項拆成常數、k、k² 與 k³ 的線性組合，即可直接代入三大基本公式（常數項 ∑ c 必等於 n·c，非 c！）。',
      table: {
        headers: ['Σ 級數形式', '閉合公式', 'n = 10 檢核值', '考場易錯提醒'],
        rows: [
          ['∑(k=1..n) c', 'c · n', 'c = 3 → 30', '最大失誤：漏乘項數 n 誤寫成 c！'],
          ['∑(k=1..n) k', 'n(n + 1) / 2', '55', '首項非 1 時可改算 S_終 − S_(始−1)'],
          ['∑(k=1..n) k²', 'n(n + 1)(2n + 1) / 6', '385', '分母是 6，分子含 (2n+1)'],
          ['∑(k=1..n) k³', '[ n(n + 1) / 2 ]²', '3,025 (= 55²)', '恰等於一次和的平方'],
        ],
      },
      takeaways: [
        '若下標從 k = m 開始而非 k = 1（例如 k = 5 到 10），可先用「1 到 10 減去 1 到 4」，且項數是 (10 − 5 + 1) = 6 項。',
        '遇到分式通項 1/[k(k+1)] 時，切勿亂拆 Σ，應先拆成部分分式 1/k − 1/(k+1) 進行裂項相消。',
      ],
    },
    {
      concept: '由前 n 項和 Sₙ 求一般項 aₙ',
      kind: 'diagram',
      title: '由前 n 項和 Sₙ 反推一般項 aₙ（必驗 n = 1 與 n ≥ 2 分段檢查）流程圖',
      caption: 'n ≥ 2 時 aₙ = Sₙ − Sₙ₋₁；首項必由 a₁ = S₁ 單獨求得，唯有當 S₀ = 0（無常數項）時兩段式才能合併成同一通項。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '由 Sₙ 求 aₙ 雙軌防錯檢查（常數項陷阱破解）', 'red', 12);
        s += flow(20, 48, [
          ['Step 1 求首項', '直接代入 n = 1', 'a₁ = S₁'],
          ['Step 2 求後項', 'n ≥ 2 時計算', 'aₙ = Sₙ − Sₙ₋₁'],
          ['Step 3 驗證合併', '把 n=1 代入 Step 2', '是否等於 S₁？'],
        ], { w: 164, h: 72, gap: 20, tones: ['blue', 'green', 'amber'], size: 11 });
        s += box(20, 142, 258, 86, [
          '範例 A：Sₙ = n² + 2n（無常數項）',
          'a₁ = S₁ = 3',
          'n ≥ 2：aₙ = 2n + 1（代 n=1 得 3 ✓）',
          '→ 全項合併為等差數列 aₙ = 2n + 1',
        ], { tone: 'green', size: 10.6 });
        s += box(294, 142, 260, 86, [
          '範例 B：Sₙ = n² + 2n + 5（含常數 +5！）',
          'a₁ = S₁ = 8（≠ 3 ✗）',
          'n ≥ 2：aₙ = 2n + 1（第 2 項起才等差）',
          '→ 必須分段作答，絕非整體等差數列！',
        ], { tone: 'red', size: 10.6 });
        return svg(574, 242, s);
      })(),
      takeaways: [
        '只要 Sₙ = An² + Bn + C 含有非零常數項 C，該數列「從第 2 項開始才成等差」，第 1 項必多出 C。',
        '若題目問「求 a₅」，最快解法直接算 S₅ − S₄，連展開一般項都不用！',
      ],
    },
  ],

  'permutations-combinations': [
    {
      concept: '直線排列 P(n, r)：階乘、相鄰與不相鄰',
      kind: 'diagram',
      title: '相鄰「捆綁法」vs 不相鄰「插空法」直線排列經典視覺策略圖',
      caption: '相鄰問題把指定元素綁成一大塊（乘內部排列）；不相鄰問題先排其餘元素，再將受限元素插入兩側與中間空隙。',
      svg: (() => {
        let s = '';
        // Top: Bundling
        s += box(20, 18, 534, 94, '', { tone: 'blue' });
        s += text(36, 40, '策略 1：甲乙必相鄰 →「捆綁法」（例：5 人排一列，甲乙相鄰）', { tone: 'blue', size: 11.5, weight: 'bold' });
        s += rect(38, 54, 94, 34, { tone: 'red', fill: 'red', soft: true, dash: 'dash', rx: 6, w: 1.8 });
        s += box(44, 60, 38, 22, '甲', { tone: 'red', size: 11 });
        s += box(88, 60, 38, 22, '乙', { tone: 'red', size: 11 });
        s += box(148, 60, 38, 22, '丙', { tone: 'blue', size: 11 });
        s += box(196, 60, 38, 22, '丁', { tone: 'blue', size: 11 });
        s += box(244, 60, 38, 22, '戊', { tone: 'blue', size: 11 });
        s += text(420, 76, '視為 4 塊排 × 塊內排 = 4! × 2! = 48', { tone: 'ink', size: 11.2, weight: 'bold', anchor: 'middle' });
        // Bottom: Gap insertion
        s += box(20, 128, 534, 102, '', { tone: 'green' });
        s += text(36, 150, '策略 2：甲乙不相鄰 →「插空法」（先排丙丁戊 3 人，產生 4 個空隙）', { tone: 'green', size: 11.5, weight: 'bold' });
        const gx = [46, 106, 166, 226];
        gx.forEach((x) => s += text(x, 184, '▲', { tone: 'red', size: 12, anchor: 'middle' }));
        s += box(60, 166, 32, 24, '丙', { tone: 'green', size: 11 });
        s += box(120, 166, 32, 24, '丁', { tone: 'green', size: 11 });
        s += box(180, 166, 32, 24, '戊', { tone: 'green', size: 11 });
        s += text(404, 184, '先排 3! × 4 空插 2 人 P(4,2) = 6 × 12 = 72', { tone: 'ink', size: 11.2, weight: 'bold', anchor: 'middle' });
        s += text(286, 214, '※ 3 人以上「完全不相鄰」不可用全部減捆綁，必用插空法！', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        return svg(574, 244, s);
      })(),
      takeaways: [
        '兩人不相鄰可用「全部 − 相鄰」；但三人（甲乙丙）完全不相鄰時，因為還存在「恰兩人相鄰」情形，必須用插空法才不會算錯。',
        '不盡相異物排列（如 AABBCCC）記得除以相同物各自階乘：7! / (2! 2! 3!)。',
      ],
    },
  ],

  'trig-applications': [
    {
      concept: '正弦與餘弦的疊合',
      kind: 'diagram',
      title: '同角正餘弦疊合 a sinθ + b cosθ = √(a²+b²) sin(θ+φ) 振幅幾何圖',
      caption: '將係數 (a, b) 視為直角三角形兩股，斜邊 R = √(a² + b²) 即為疊合後最大振幅；任意實數 θ 範圍恆為 [−R, +R]。',
      svg: (() => {
        let s = '';
        // Left: Right triangle for (a, b, R)
        s += polygon([[44, 178], [198, 178], [198, 76]], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += rightAngle(198, 178, 180, 90, 14, 'ink');
        s += text(121, 196, 'a（sinθ 係數）', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(208, 130, 'b（cosθ 係數）', { tone: 'green', size: 11, weight: 'bold' });
        s += text(108, 114, 'R = √(a²+b²)', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(78, 170, 'φ', { tone: 'violet', size: 12, weight: 'bold' });
        // Right formula & bounded angle warning
        s += box(296, 24, 260, 186, [
          '正餘弦疊合核心結論',
          'a sinθ + b cosθ = R sin(θ + φ)',
          '其中 cosφ = a/R、sinφ = b/R',
          '• 無角度限制時：',
          '  最大值 = +√(a² + b²)',
          '  最小值 = −√(a² + b²)',
          '• ⚠ 若限定 0° ≤ θ ≤ 90°：',
          '  必畫單位圓檢核 (θ+φ) 端點！',
        ], { tone: 'violet', size: 10.6 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '疊合前兩項的角度必須完全相同（如 sin2x 與 cos2x）；若為 sin2x 與 cosx 則不可直接疊合。',
        '3 sinθ + 4 cosθ + 2 之最大值為 √(3²+4²) + 2 = 7、最小值為 −5 + 2 = −3。',
      ],
    },
  ],

  'exponents-logarithms': [
    {
      concept: '常用對數：科學記號、位數估算與生活應用',
      kind: 'diagram',
      title: '常用對數首數（整數部分決定位數）與尾數（決定首位數字）拆解圖',
      caption: '將 log x 寫成「整數首數 n ＋ 非負小數尾數 α（0 ≤ α < 1）」：n ≥ 0 時為 (n+1) 位數；n < 0 時小數點後第 |n| 位始不為 0。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '常用對數（log₁₀ x = n + α）位數與首位數字判斷法則', 'blue', 12);
        s += box(20, 48, 258, 168, [
          '例 1：估計 2¹⁰⁰ 是幾位數？首位數字？',
          'log(2¹⁰⁰) = 100 × 0.3010 = 30.10',
          '• 首數 n = 30 → 共 30 + 1 = 31 位數',
          '• 尾數 α = 0.10',
          '  因 log1 (0) < 0.10 < log2 (0.301)',
          '  → 最高位數字必為 1！',
        ], { tone: 'blue', size: 10.8 });
        s += box(294, 48, 260, 168, [
          '例 2：負對數（尾數必保持非負！）',
          '設 log x = −2.6990',
          '⚠ 切忌寫首數 −2、尾數 −0.6990！',
          '正確拆法：−3 + 0.3010',
          '• 首數 n = −3 → 小數點後第 3 位',
          '  開始不為 0；0.3010 = log2 → 首位 2',
        ], { tone: 'red', size: 10.8 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '必背兩數值：log 2 ≈ 0.3010、log 3 ≈ 0.4771；其餘 log 4 = 2 log2、log 5 = 1 − log2、log 6 = log2 + log3 皆可秒推。',
        '地震規模（芮氏每差 1 級能量約差 32 倍）與噪音分貝 dB = 10 log(I/I₀) 是統測對數素養題常客。',
      ],
    },
    {
      concept: '指數與對數不等式：底數決定方向',
      kind: 'diagram',
      title: '指數／對數不等式底數分界（a > 1 保向 vs 0 < a < 1 反向）決策圖',
      caption: '脫去同底數時「底大於 1 不等號不變、底介於 0 與 1 不等號必反轉」，解對數不等式更不可漏掉「真數 > 0」定義域交集。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '解指數與對數不等式兩大鐵律', 'blue', 12);
        s += box(20, 48, 258, 120, [
          '底數 a > 1（嚴格遞增函數）',
          'a^u > a^v  ⇔  u > v（方向不變）',
          'log_a(u) > log_a(v)  ⇔  u > v > 0',
          '例：log₂(x−1) < 3 → 0 < x−1 < 8',
          '解得 1 < x < 9',
        ], { tone: 'green', size: 10.8 });
        s += box(294, 48, 260, 120, [
          '底數 0 < a < 1（嚴格遞減函數）',
          'a^u > a^v  ⇔  u < v（方向反轉！）',
          'log_a(u) > log_a(v)  ⇔  0 < u < v',
          '例：log_{1/2}(x) > −2 → 0 < x < 4',
          '忘記反號或漏 x > 0 必錯！',
        ], { tone: 'red', size: 10.8 });
        s += box(20, 182, 534, 42, '壓軸檢查：解完對數不等式，最後一步一定要與「每個對數真數 > 0」取交集！', { tone: 'amber', size: 11 });
        return svg(574, 238, s);
      })(),
      takeaways: [
        '指數函數 aˣ 永遠大於 0，但對數函數的「真數」必須嚴格大於 0；統測多選題最常藉漏寫真數 > 0 設陷。',
        '若底數是 1/2，也可先改寫成 2⁻¹ 把負號移到外面，全部統一成底數大於 1 避免忘記反號。',
      ],
    },
  ],

  'space-vectors': [
    {
      concept: '點到平面的距離與兩平行平面的距離',
      kind: 'diagram',
      title: '空間點 P(x₀, y₀, z₀) 至平面 E 距離與法向量 n = (a, b, c) 幾何圖',
      caption: '空間距離公式是平面點到直線距離的自然推廣：分母變為法向量長度 √(a² + b² + c²)，兩平行平面同樣必先對齊 a, b, c 係數。',
      svg: (() => {
        let s = '';
        // Tilted plane parallelogram
        s += polygon([[34, 184], [224, 184], [272, 118], [82, 118]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(214, 174, '平面 E: ax+by+cz+d=0', { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        // Point P above plane & foot H
        s += dot(152, 46, 4.5, 'red');
        s += text(164, 48, 'P(x₀, y₀, z₀)', { tone: 'red', size: 11, weight: 'bold' });
        s += dot(152, 150, 3.8, 'green');
        s += text(164, 156, '垂足 H', { tone: 'green', size: 10.5, weight: 'bold' });
        s += line(152, 46, 152, 150, { tone: 'red', dash: 'dash', w: 2 });
        s += rightAngle(152, 150, 0, 90, 12, 'green');
        // Normal vector arrow
        s += arrow(96, 146, 96, 78, { tone: 'violet', w: 2.2, label: 'n=(a,b,c)', labelOffset: [-60, 6], labelSize: 10.5 });
        // Right formulas
        s += box(296, 26, 260, 186, [
          '空間距離公式總結',
          '1. 點到平面距離：',
          '   d = |ax₀+by₀+cz₀+d| / √(a²+b²+c²)',
          '2. 兩平行平面距離（對齊 a,b,c）：',
          '   d∥ = |d₁ − d₂| / √(a²+b²+c²)',
          '3. 投影垂足 H 與對稱點 P′：',
          '   沿法向量參數式 P + t·n 代入 E',
          '   得垂足 t_H，對稱點取 2 t_H！',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '平面方程式 ax + by + cz + d = 0 的係數 (a, b, c) 直接就是垂直於平面的法向量 n。',
        '球面與平面相交圓半徑 r 與球半徑 R、球心到平面距 d 滿足畢氏定理 R² = d² + r²。',
      ],
    },
  ],

  matrices: [
    {
      concept: '二階反方陣與用矩陣解方程組',
      kind: 'diagram',
      title: '二階反方陣口訣「主對調、副變號、除行列式」與解方程組流程圖',
      caption: '唯有當 det(A) = ad − bc ≠ 0 時反方陣 A⁻¹ 才存在；解 AX = B 時必須「左乘 A⁻¹」得 X = A⁻¹B（矩陣乘法不具交換律！）。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '二階反方陣 A⁻¹ 構造與左乘求解流程', 'blue', 12);
        s += box(20, 50, 134, 82, ['原方陣 A', '[ a   b ]', '[ c   d ]', 'Δ = ad − bc ≠ 0'], { tone: 'blue', size: 11.5 });
        s += arrow(158, 91, 202, 91, { tone: 'red', w: 2, label: '求逆', labelPos: 'mid', labelOffset: [0, -14], labelSize: 10.5 });
        s += box(206, 50, 174, 82, ['反方陣 A⁻¹', '1 / (ad − bc) ×', '[  d   −b ]', '[ −c    a ]'], { tone: 'green', size: 11.5 });
        s += arrow(384, 91, 414, 91, { tone: 'violet', w: 2 });
        s += box(418, 50, 138, 82, ['解 AX = B', '兩邊「左乘」A⁻¹', 'X = A⁻¹ B', '切忌寫成 B A⁻¹'], { tone: 'violet', size: 11 });
        s += box(20, 150, 536, 66, [
          '驗算與特例提醒',
          '• 驗算：A · A⁻¹ 必等於單位方陣 I = [1 0 / 0 1]',
          '• 若 det(A) = ad − bc = 0：無反方陣（稱奇異矩陣），對應聯立方程組為「無解」或「無限多組解」',
        ], { tone: 'amber', size: 10.8 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '記住七字口訣：「主對角對調、副對角變號、外面除以行列式 Δ」。',
        '反方陣乘積規則：(AB)⁻¹ = B⁻¹ A⁻¹（順序必須反過來，就像穿襪穿鞋與脫鞋脫襪）。',
      ],
    },
    {
      concept: '二階行列式與克拉瑪公式：判斷解的情形',
      kind: 'table',
      title: '二元一次聯立方程組克拉瑪公式（Δ／Δx／Δy）與幾何三態判別表',
      caption: 'Δ ≠ 0 必恰有一組唯一解；Δ = 0 時再看 Δx、Δy：全為 0 對應兩線重合（無限多解），任一非零對應兩線平行（無解）。',
      table: {
        headers: ['行列式條件', 'x, y 解的公式', '聯立方程組解的個數', '平面上兩直線幾何關係'],
        rows: [
          ['Δ ≠ 0', 'x = Δx / Δ，y = Δy / Δ', '恰有一組唯一解', '兩直線相交於唯一一點'],
          ['Δ = 0 且 Δx = 0 且 Δy = 0', '0/0 不定型（係數與常數全成比例）', '無限多組解（相依）', '兩直線完全重合（同一條線）'],
          ['Δ = 0 且（Δx ≠ 0 或 Δy ≠ 0）', '非零數 / 0（矛盾）', '無解（矛盾方程組）', '兩直線平行且不相交'],
        ],
      },
      takeaways: [
        '若為齊次方程組（常數項全為 0），則必有原點解 (0, 0)；欲有「非零解」的充要條件就是 Δ = 0。',
        '二階行列式幾何意義：|det| 恰等於兩列（或兩行）向量所張成的平行四邊形面積。',
      ],
    },
  ],

  'linear-programming': [
    {
      concept: '聯立不等式的區域：從式子畫圖、從圖寫式子',
      kind: 'diagram',
      title: '線性規劃可行解多邊形區域（頂點法求目標函數極值）座標圖',
      caption: '先化為「x 係數為正」判斷左右半平面（或代入原點 (0,0) 檢驗），目標函數最大值與最小值必發生在凸多邊形可行解的頂點上。',
      svg: (() => {
        let s = '';
        const f = frame([0, 6], [0, 6], { left: 42, top: 22, width: 230, height: 196 });
        s += arrow(f.X(0), f.Y(0), f.X(6), f.Y(0), { tone: 'ink', w: 1.4, head: 7, label: 'x', labelOffset: [4, 4], labelSize: 11 });
        s += arrow(f.X(0), f.Y(0), f.X(0), f.Y(6), { tone: 'ink', w: 1.4, head: 7, label: 'y', labelOffset: [-6, -4], labelSize: 11 });
        // Constraints: x+y<=5, 2x+y<=6 -> vertices (0,0), (3,0), (1,4), (0,5)
        s += area([f.P(0, 0), f.P(3, 0), f.P(1, 4), f.P(0, 5)], 'blue', true);
        s += polygon([f.P(0, 0), f.P(3, 0), f.P(1, 4), f.P(0, 5)], { tone: 'blue', w: 2 });
        s += line(f.X(0), f.Y(5), f.X(5), f.Y(0), { tone: 'green', w: 1.4 });
        s += line(f.X(0), f.Y(6), f.X(3), f.Y(0), { tone: 'red', w: 1.4 });
        for (const [vx, vy, lbl] of [[0, 0, '(0,0)'], [3, 0, '(3,0)'], [1, 4, '(1,4)'], [0, 5, '(0,5)']] as const) {
          s += dot(f.X(vx), f.Y(vy), 4.2, 'red');
          s += text(f.X(vx) + 8, f.Y(vy) - 4, lbl, { tone: 'ink', size: 10, weight: 'bold' });
        }
        s += text(f.X(1.2), f.Y(1.8), '可行解\n凸區域', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(296, 24, 260, 194, [
          '線性規劃四步破題法',
          '1. 設決策變數 x ≥ 0, y ≥ 0',
          '2. 畫各限制線並代入 (0,0) 定半平面',
          '3. 聯立求出所有角落頂點座標',
          '4. 逐點代入目標函數 P = cx + dy',
          '   比較大小得極大／極小值！',
          '※ 若相鄰兩頂點同極值，整條邊皆最佳解',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        '將直線整理成 ax + by + c = 0 且「a > 0」時，> 0 在直線右側、< 0 在左側；若直線不經原點，代 (0,0) 檢驗最直觀。',
        '若目標要求整數解（如工廠生產幾台機器）而最佳頂點為分數時，須檢驗該頂點鄰近的可行格子點。',
      ],
    },
  ],

  calculus: [
    {
      concept: '微分的應用：切線、遞增遞減、極值與最佳化',
      kind: 'diagram',
      title: '一階導數 f′(x) 升降判定與二階導數 f″(x) 凹凸反曲點全景圖',
      caption: 'f′(x) > 0 曲線上升、f′(x) = 0 找水平切線候選極值；再用 f″(x) < 0（上凸）判極大值、f″(x) > 0（下凹）判極小值。',
      svg: (() => {
        let s = '';
        const f = frame([-2.2, 2.2], [-2.5, 2.5], { left: 38, top: 24, width: 256, height: 196 });
        s += line(f.X(-2.2), f.Y(0), f.X(2.2), f.Y(0), { tone: 'muted', w: 1.3 });
        s += line(f.X(0), f.Y(-2.5), f.X(0), f.Y(2.5), { tone: 'muted', w: 1.3 });
        // Cubic y = x^3 - 3x -> scaled y/2
        const pts: [number, number][] = [];
        for (let x = -2.0; x <= 2.01; x += 0.1) pts.push(f.P(x, (x ** 3 - 3 * x) * 0.9));
        s += polyline(pts, { tone: 'blue', w: 2.4 });
        // Max at (-1, 1.8), Inflection at (0,0), Min at (1, -1.8)
        s += dot(f.X(-1), f.Y(1.8), 4.5, 'red');
        s += line(f.X(-1.5), f.Y(1.8), f.X(-0.5), f.Y(1.8), { tone: 'red', dash: 'dash', w: 1.5 });
        s += text(f.X(-1), f.Y(2.15), '極大 f′=0, f″<0', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        s += dot(f.X(0), f.Y(0), 4.2, 'violet');
        s += text(f.X(0.18), f.Y(0.3), '反曲點 f″=0', { tone: 'violet', size: 9.8, weight: 'bold' });
        s += dot(f.X(1), f.Y(-1.8), 4.5, 'green');
        s += line(f.X(0.5), f.Y(-1.8), f.X(1.5), f.Y(-1.8), { tone: 'green', dash: 'dash', w: 1.5 });
        s += text(f.X(1), f.Y(-2.25), '極小 f′=0, f″>0', { tone: 'green', size: 10, weight: 'bold', anchor: 'middle' });
        s += box(314, 24, 244, 196, [
          '微分幾何意義速查',
          '• f′(x) > 0：嚴格遞增（斜率正）',
          '• f′(x) < 0：嚴格遞減（斜率負）',
          '• f′(c) = 0 且由＋變− → 極大',
          '• f′(c) = 0 且由−變＋ → 極小',
          '• f″(x) > 0：凹向上（盛水碗）',
          '• f″(x) < 0：凹向下（覆碗）',
          '※ 閉區間極值必加驗兩端點！',
        ], { tone: 'blue', size: 10.6 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        'f′(c) = 0 只是極值的必要非充分條件（如 y = x³ 在 x = 0 處導數為 0，但只是反曲點而非極值）。',
        '工程最佳化題（如最大容積水箱、最低材料成本）別忘檢核邊界定義域端點。',
      ],
    },
    {
      concept: '極限計算的三個手法：代入、約分、有理化',
      kind: 'diagram',
      title: '函數極限（含 0/0 與 ∞/∞ 不定型）三大破題手法決策樹',
      caption: '求極限第一步永遠是「直接代入」；若出現 0/0，多項式必因式分解約去 (x − a)，含根式則上下同乘共軛式消去零因子。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '求 lim f(x) 三大標準手法決策樹', 'blue', 12);
        s += box(196, 44, 168, 40, 'Step 1：直接代入 x = a', { tone: 'blue', size: 11.5 });
        s += arrow(230, 86, 102, 118, { tone: 'green', w: 1.8 });
        s += arrow(280, 86, 280, 118, { tone: 'amber', w: 1.8 });
        s += arrow(330, 86, 464, 118, { tone: 'red', w: 1.8 });
        s += box(20, 122, 164, 102, [
          '分母 ≠ 0',
          '直接得出極限值！',
          '例：lim(x→2) (x²+1)',
          '= 5（立刻結束）',
        ], { tone: 'green', size: 10.6 });
        s += box(198, 122, 164, 102, [
          '0 / 0 多項式型',
          '因式分解約去 (x−a)',
          '例：(x²−4)/(x−2)',
          '= x + 2 → 4',
        ], { tone: 'amber', size: 10.6 });
        s += box(376, 122, 180, 102, [
          '0 / 0 根式型 / ∞÷∞',
          '根式：乘共軛式約 (x−a)',
          '∞/∞：分子分母同除最高次',
          '看最高次係數比秒殺！',
        ], { tone: 'red', size: 10.6 });
        return svg(574, 240, s);
      })(),
      takeaways: [
        'x → ∞ 的有理函數極限：分子分母次數相同時答案即為「領導係數比」；分母次數較高時極限為 0。',
        '左右極限必須同時存在且相等，該點極限才存在（分段函數與絕對值函數必檢左右極限）。',
      ],
    },
    {
      concept: '微分四則、連鎖律與切線法線方程式',
      kind: 'table',
      title: '導數四則法則、連鎖律（Chain Rule）與過點切線／法線公式表',
      caption: '複合函數微分由外層往內層剝洋蔥再乘內層導數；切線斜率 m = f′(x₀)，法線與切線垂直故斜率為 −1/f′(x₀)。',
      table: {
        headers: ['微分法則／幾何線', '核心公式', '代表例題演算', '常見考場陷阱'],
        rows: [
          ['乘法法則 (Product)', '(fg)′ = f′g + fg′', '(x²·(x+1))′ = 2x(x+1) + x²(1)', '切忌誤寫成 f′ · g′！'],
          ['除法法則 (Quotient)', '(f/g)′ = (f′g − fg′) / g²', '分子先微上乘下「減」上乘微下', '減號順序顛倒會全題反號'],
          ['連鎖律 (Chain Rule)', '[f(g(x))]′ = f′(g(x)) · g′(x)', '[(2x+1)³]′ = 3(2x+1)² · 2', '忘記補乘內層導數 g′(x) = 2'],
          ['切線與法線方程式', '切：y−y₀ = m(x−x₀)；法：斜率 −1/m', 'm = f′(x₀)（於切點 (x₀, y₀)）', '先判所給點是否在曲線上！點在曲線外需設切點'],
        ],
      },
      takeaways: [
        '求「過點 P 的切線」前，先將 P 代入曲線方程式驗證：在曲線上直接求 f′(x₀)；在曲線外則須另設切點 (t, f(t)) 列斜率等式。',
        '若切線為水平線（f′(x₀) = 0），則其法線為鉛直線 x = x₀。',
      ],
    },
  ],

  integration: [
    {
      concept: '數列的極限與無窮等比級數',
      kind: 'diagram',
      title: '無窮等比級數收斂區間（−1 < r < 1）與總和公式 S = a₁ / (1 − r) 圖解',
      caption: '公比 |r| < 1 時高次項 rⁿ 趨近於 0，無窮多項竟然相加收斂為有限值 a₁ / (1 − r)；循環小數與碎形幾何皆以此速算。',
      svg: (() => {
        let s = '';
        // Number line for convergence of r
        s += line(44, 72, 526, 72, { tone: 'muted', w: 2 });
        s += line(188, 72, 382, 72, { tone: 'green', w: 5 });
        s += circle(188, 72, 5.5, { tone: 'red', fill: 'paper', w: 2 });
        s += circle(382, 72, 5.5, { tone: 'red', fill: 'paper', w: 2 });
        s += text(188, 96, 'r = −1（發散）', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(382, 96, 'r = +1（級數發散）', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += pill(285, 42, '收斂區間：−1 < r < 1（端點不含 ±1！）', 'green', 11.5);
        s += text(108, 56, '發散 (r ≤ −1)', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += text(464, 56, '發散 (r ≥ 1)', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += box(24, 122, 256, 98, [
          '注意「數列」vs「級數」r = 1 差異',
          '• 數列 {rⁿ} 收斂：−1 < r ≤ 1（含 1！）',
          '• 級數 Σ a₁rⁿ⁻¹ 收斂：−1 < r < 1（不含 1）',
          '  ※ 若首項 a₁ = 0，則無論 r 為何皆收斂於 0',
        ], { tone: 'amber', size: 10.6 });
        s += box(296, 122, 258, 98, [
          '收斂總和與應用',
          'S = a₁ / (1 − r)',
          '例：1 + 1/2 + 1/4 + ⋯ = 1/(1−½) = 2',
          '例：0.3636… = 0.36 / (1 − 0.01) = 4/11',
        ], { tone: 'blue', size: 10.8 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        '統測經典文字陷阱：問「數列 {rⁿ} 收斂」要含 r = 1（−1 < r ≤ 1）；問「無窮等比級數收斂」則不含 r = 1（−1 < r < 1）。',
        '反彈皮球總路徑問題：第一次落下只走 1 趟 h，之後每次彈起與落下走 2 趟，總距 = h + 2(hr)/(1−r)。',
      ],
    },
    {
      concept: '積分的應用：面積、位移與距離',
      kind: 'diagram',
      title: '定積分「有號位移 ∫ v dt」vs「總幾何面積／路徑長 ∫ |v| dt」對照圖',
      caption: '定積分會把 x 軸上方的正面積與下方的負面積相互抵銷（得淨位移）；求兩曲線間實際面積或總路徑長時必在零點分段取絕對值。',
      svg: (() => {
        let s = '';
        const f = frame([0, 4], [-2.2, 2.2], { left: 40, top: 24, width: 240, height: 186 });
        s += line(f.X(0), f.Y(0), f.X(4), f.Y(0), { tone: 'ink', w: 1.5 });
        s += line(f.X(0), f.Y(-2.2), f.X(0), f.Y(2.2), { tone: 'ink', w: 1.4 });
        // Curve v(t) = 2 - t on [0, 4] -> positive [0,2], negative [2,4]
        s += area([f.P(0, 0), f.P(0, 2), f.P(2, 0)], 'green', true);
        s += area([f.P(2, 0), f.P(4, 0), f.P(4, -2)], 'red', true);
        s += line(f.X(0), f.Y(2), f.X(4), f.Y(-2), { tone: 'blue', w: 2.4 });
        s += dot(f.X(2), f.Y(0), 4, 'violet');
        s += text(f.X(0.65), f.Y(0.65), '+2', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(f.X(3.35), f.Y(-0.7), '−2', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(f.X(2), f.Y(0.32), '零點 t=2', { tone: 'violet', size: 10, weight: 'bold', anchor: 'middle' });
        s += box(302, 24, 254, 186, [
          '同函數 v(t) = 2 − t 在 [0, 4] 對比',
          '• 淨位移 = ∫₀⁴ (2−t) dt = (+2) + (−2) = 0',
          '• 總路徑長（幾何面積）= ∫₀⁴ |2−t| dt',
          '  = |+2| + |−2| = 4',
          '• 兩曲線夾面積：∫ (上曲線 − 下曲線) dx',
          '  必先求交點分段，避免上下互換抵銷！',
        ], { tone: 'violet', size: 10.6 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '只要函數在區間內有穿過 x 軸變號，直接算 ∫ₐᵇ f(x)dx 得到的是「淨位移（代數和）」，不是「總面積」。',
        '由面積公式推廣：繞 x 軸旋轉體體積 V = π ∫ₐᵇ [f(x)]² dx，與帕普斯定理可交互驗算。',
      ],
    },
  ],
};
