import type { TopicVisualMap } from '../types';
import {
  angle, area, arrow, axes, barChart, box, circle, curve, dim, dot, ellipse,
  flow, frame, ground, hatchRect, line, lineChart, node, oblique,
  paramCurve, path, pill, point, polar, polygon, polyline, rect, rightAngle,
  svg, text,
} from '../kit';

/**
 * V10.3 專業二（製圖實習 +18）與數學 C（+16）新增 34 幅教學向量圖解與數據圖表
 * - draftingVisualsV103: 覆蓋製圖實習全部 16 主題（正投影視圖、建築平面圖各 2 幅，其餘各 1 幅，共 18 幅）
 * - mathCVisualsV103: 覆蓋數學 C 全部 15 主題（微分 2 幅，其餘各 1 幅，共 16 幅）
 */
export const draftingVisualsV103: TopicVisualMap = {
  'drafting-fundamentals': [
    {
      concept: 'A 系列圖紙尺寸：兩條規則推出全部',
      kind: 'diagram',
      title: 'A0 至 A4 兩規則秒推全系列尺寸：長邊對半取整與 √2 相似矩形推導圖',
      caption: '只要記住「A0 面積 = 1 m²」與「長寬比 = √2 : 1」兩條規則，將長邊對折取整數毫米即可一路推出 A1–A4，所有圖紙皆共用同條對角相似線。',
      svg: (() => {
        let s = '';
        // Left: Nested similar rectangles sharing bottom-left origin (24, 198)
        const ox = 24, oy = 198;
        const sheets: { name: string; w: number; h: number; tone: 'blue' | 'green' | 'amber' | 'violet' | 'red'; dimTxt: string }[] = [
          { name: 'A0', w: 224, h: 158.4, tone: 'blue', dimTxt: '1189×841' },
          { name: 'A1', w: 158.4, h: 112, tone: 'green', dimTxt: '841×594' },
          { name: 'A2', w: 112, h: 79.2, tone: 'amber', dimTxt: '594×420' },
          { name: 'A3', w: 79.2, h: 56, tone: 'violet', dimTxt: '420×297' },
          { name: 'A4', w: 56, h: 39.6, tone: 'red', dimTxt: '297×210' },
        ];
        for (const sh of sheets) {
          s += rect(ox, oy - sh.h, sh.w, sh.h, { tone: sh.tone, fill: sh.tone, soft: true, w: 1.6 });
        }
        // Common similarity diagonal
        s += line(ox, oy, ox + 224, oy - 158.4, { tone: 'red', dash: 'dash', w: 1.6 });
        s += text(ox + 220, oy - 144, 'A0 (1189×841)', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'end' });
        s += text(ox + 155, oy - 98, 'A1 (841×594)', { tone: 'green', size: 10, weight: 'bold', anchor: 'end' });
        s += text(ox + 109, oy - 65, 'A2', { tone: 'amber', size: 10, weight: 'bold', anchor: 'end' });
        s += text(ox + 76, oy - 43, 'A3', { tone: 'violet', size: 9.5, weight: 'bold', anchor: 'end' });
        s += text(ox + 28, oy - 16, 'A4', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(ox + 112, 24, '共用 √2 相似對角線（放大縮小完全不裁邊）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });

        // Right: Two-rule recursive halving ladder
        s += box(268, 18, 276, 52, [
          '兩條起始規則（推出 A0）',
          '① 長 × 寬 = 1 m²　② 長 / 寬 = √2 ≈ 1.414',
          '⇒ A0 = 841 × 1189 mm（寬=2⁻¹/⁴, 長=2¹/⁴ m）',
        ], { tone: 'blue', size: 10.5 });
        const steps: [string, string, 'blue' | 'green' | 'amber' | 'violet' | 'red'][] = [
          ['A0', '1189 × 841 mm', 'blue'],
          ['A1', '841 × 594 mm（1189÷2 去尾）', 'green'],
          ['A2', '594 × 420 mm（841÷2 去尾）', 'amber'],
          ['A3', '420 × 297 mm（594÷2）', 'violet'],
          ['A4', '297 × 210 mm（420÷2）', 'red'],
        ];
        steps.forEach(([tag, desc, tone], i) => {
          const y = 82 + i * 24;
          s += rect(270, y, 36, 19, { tone, fill: tone, soft: true, rx: 4, w: 1.3 });
          s += text(288, y + 13, tag, { tone, size: 10.5, weight: 'bold', anchor: 'middle' });
          s += text(314, y + 13, desc, { tone: 'ink', size: 10.5 });
        });
        s += text(406, 212, '口訣：原短邊當新長邊，原長邊折半取整數 mm', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        return svg(558, 224, s);
      })(),
      takeaways: [
        '只要背出 A4 = 210 × 297 mm，短邊倍增即可逆推 A3（297×420）、A2（420×594）、A1（594×841）。',
        '因為長寬比恆為 √2 : 1，影印放大 A4 → A3（141%）或縮小 A3 → A4（71%）皆能完整等比縮放。',
      ],
    },
  ],

  'drafting-instruments': [
    {
      concept: '製圖板、平行尺與張紙固定規範',
      kind: 'diagram',
      title: '製圖板張紙固定、丁字尺靠左導邊與鉛筆傾斜 60° 運筆標準姿勢圖',
      caption: '右手繪圖者須將丁字尺尺頭緊貼製圖板左側工作導邊，對齊尺緣以紙膠帶固定四角，畫線時筆桿右傾約 60° 並勻速旋轉。',
      svg: (() => {
        let s = '';
        // Left: Drafting board top view
        s += rect(34, 24, 276, 170, { tone: 'ink', fill: 'paper', w: 2, rx: 4 });
        // Left working edge highlight
        s += line(34, 24, 34, 194, { tone: 'red', w: 4 });
        s += text(22, 108, '左側導邊', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle', rotate: -90 });
        // Paper fixed inside board
        s += rect(74, 42, 214, 134, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 });
        s += text(181, 66, '圖紙（對齊丁字尺上緣貼平）', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Corner drafting tapes (4 corners)
        for (const [tx, ty] of [[74, 42], [288, 42], [74, 176], [288, 176]]) {
          s += line(tx - 6, ty - 6, tx + 6, ty + 6, { tone: 'amber', w: 3.5 });
        }
        s += text(286, 36, '四角紙膠帶固定', { tone: 'amber', size: 9.5, weight: 'bold', anchor: 'end' });
        // T-square head & blade
        s += rect(20, 96, 16, 62, { tone: 'green', fill: 'green', soft: true, w: 1.8, rx: 2 });
        s += rect(36, 118, 266, 18, { tone: 'green', fill: 'green', soft: true, w: 1.6 });
        s += arrow(92, 112, 258, 112, { tone: 'red', w: 2, label: '水平線由左→右', labelPos: 'mid', labelOffset: [0, -8], labelSize: 10.5 });
        s += text(168, 131, '丁字尺（只靠上緣畫水平線）', { tone: 'green', size: 10, weight: 'bold', anchor: 'middle' });
        // Triangle resting on T-square
        s += polygon([[196, 118], [196, 76], [238, 118]], { tone: 'violet', fill: 'violet', soft: true, w: 1.5 });
        s += arrow(190, 114, 190, 78, { tone: 'violet', w: 1.8, head: 7 });
        s += text(158, 94, '垂直下→上', { tone: 'violet', size: 9.5, weight: 'bold', anchor: 'middle' });

        // Right: Side-profile 60 deg pencil tilt
        s += box(334, 20, 212, 176, '', { tone: 'muted', rx: 6 });
        s += text(440, 38, '鉛筆運筆側面姿勢（傾角約 60°）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        // Paper & ruler profile
        s += line(352, 152, 526, 152, { tone: 'ink', w: 2 });
        s += rect(354, 144, 52, 8, { tone: 'green', fill: 'green', soft: true, w: 1.4 });
        s += text(380, 166, '尺緣', { tone: 'green', size: 10, weight: 'bold', anchor: 'middle' });
        // Pencil shaft at 60 deg to horizontal
        const px = 412, py = 152;
        const [p2x, p2y] = polar(px, py, 94, 60);
        s += line(px, py, p2x, p2y, { tone: 'blue', w: 6, cap: 'butt' });
        s += dot(px, py, 2.8, 'ink');
        s += angle(px, py, 34, 0, 60, '60°', { tone: 'red', labelR: 48 });
        s += arrow(418, 168, 502, 168, { tone: 'red', w: 1.8, label: '前進方向', labelPos: 'mid', labelOffset: [0, 14], labelSize: 10.5 });
        s += text(492, 92, '邊拉邊緩慢轉筆', { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(492, 108, '保持均勻線寬', { tone: 'muted', size: 10, anchor: 'middle' });
        return svg(558, 208, s);
      })(),
      takeaways: [
        '固定圖紙應使用製圖用紙膠帶或無痕膠帶貼於四角，不可使用圖釘刺破圖板工作面。',
        '丁字尺僅利用上緣繪製水平線，垂直線須搭配三角板緊貼丁字尺上緣由下往上拉。',
        '鉛筆往行進方向傾斜約 60° 並緩慢旋轉筆桿，可避免筆芯單側磨偏導致線寬變粗。',
      ],
    },
  ],

  'lines-and-lettering': [
    {
      concept: 'AutoCAD 線型與線寬管理指令表',
      kind: 'diagram',
      title: 'AutoCAD 線型比例（LTSCALE）效果對照與 CNS 圖層線寬管理流程圖',
      caption: '虛線與中心線在畫面中看似實線時，通常是 LTSCALE 過大或過小；透過圖層統一設定線型與線寬，並開啟 LWDISPLAY 檢視出圖層次。',
      svg: (() => {
        let s = '';
        // Top workflow
        s += flow(16, 16, [
          ['1. LAYER (LA)', '建立分層與設色'],
          ['2. LINETYPE (LT)', '載入 HIDDEN/CENTER'],
          ['3. LTSCALE (LTS)', '全域線型比例縮放'],
          ['4. LWEIGHT (LW)', 'CNS 粗中細線寬'],
        ], { w: 120, h: 48, gap: 15, tones: ['blue', 'green', 'amber', 'violet'], size: 10.5 });

        // Bottom left: LTSCALE 3-state visual comparison
        s += box(16, 80, 290, 128, '', { tone: 'muted', rx: 6 });
        s += text(161, 98, '虛線／中心線 LTSCALE（全域線型比例）判讀', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        // Too small
        s += text(28, 124, '過小 (0.05)', { tone: 'red', size: 10.5, weight: 'bold' });
        s += line(102, 120, 232, 120, { tone: 'red', w: 2 });
        s += text(240, 124, '密成實線', { tone: 'red', size: 10 });
        // Proper
        s += text(28, 154, '適中 (1.0)', { tone: 'green', size: 10.5, weight: 'bold' });
        s += line(102, 150, 232, 150, { tone: 'green', dash: 'hidden', w: 2 });
        s += text(240, 154, '✓ 劃段清楚', { tone: 'green', size: 10, weight: 'bold' });
        // Too large
        s += text(28, 184, '過大 (20)', { tone: 'amber', size: 10.5, weight: 'bold' });
        s += line(102, 180, 232, 180, { tone: 'amber', w: 2 });
        s += text(240, 184, '短線無空隙', { tone: 'amber', size: 10 });
        s += text(161, 200, '單件微調 CELTSCALE；視埠防變形設 PSLTSCALE = 1', { tone: 'muted', size: 9.5, anchor: 'middle' });

        // Bottom right: CNS lineweight visual comparison
        s += box(320, 80, 226, 128, '', { tone: 'blue', rx: 6 });
        s += text(433, 98, 'CNS 11567 建築三級線寬對應', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += line(332, 124, 404, 124, { tone: 'ink', w: 3.6 });
        s += text(412, 128, '粗線 0.50 mm（剖面牆）', { tone: 'ink', size: 10, weight: 'bold' });
        s += line(332, 152, 404, 152, { tone: 'blue', w: 2.2 });
        s += text(412, 156, '中線 0.35 mm（輪廓門）', { tone: 'blue', size: 10, weight: 'bold' });
        s += line(332, 178, 404, 178, { tone: 'muted', dash: 'center', w: 1.2 });
        s += text(412, 182, '細線 0.18 mm（標註軸）', { tone: 'muted', size: 10, weight: 'bold' });
        s += text(433, 200, '線寬比約 4 : 2 : 1（LWDISPLAY 預覽）', { tone: 'violet', size: 9.5, weight: 'bold', anchor: 'middle' });
        return svg(560, 222, s);
      })(),
      takeaways: [
        '畫出虛線卻顯示成實線，先檢查 LTSCALE 是否與圖紙出圖比例（例如 1:100 設 50–100）匹配。',
        '所有物件的線型與線寬一律設為 ByLayer，由圖層統一管控可大幅降低出圖錯誤。',
      ],
    },
  ],

  'scale': [
    {
      concept: 'AutoCAD 模型空間與圖紙空間出圖比例設定',
      kind: 'diagram',
      title: 'AutoCAD 模型空間 1:1 繪圖與配置視埠 Zoom 比例換算流程圖',
      caption: '模型空間永遠依實物 1:1 繪圖，再於配置（圖紙空間）建立視埠並輸入精確縮放倍率，切記分辨公釐（mm）與公分（cm）的 10 倍單位差。',
      svg: (() => {
        let s = '';
        // Step 1: Model Space 1:1
        s += box(16, 22, 146, 134, '', { tone: 'blue', rx: 8 });
        s += text(89, 40, '① 模型空間 (Model)', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += rect(42, 54, 94, 56, { tone: 'blue', fill: 'paper', w: 1.8 });
        s += dim(42, 118, 136, 118, '實物 1:1', { offset: 0, tone: 'blue', size: 10 });
        s += text(89, 86, '房寬 400 cm', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(89, 142, '絕不把建築物縮放！', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });

        s += arrow(166, 89, 194, 89, { tone: 'ink', w: 2 });

        // Step 2: Paper Space Layout + Viewport
        s += box(198, 22, 174, 134, '', { tone: 'green', rx: 8 });
        s += text(285, 40, '② 配置圖紙空間 (Layout)', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += rect(214, 52, 142, 86, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += rect(224, 60, 102, 56, { tone: 'violet', fill: 'violet', soft: true, dash: 'dash', w: 1.5 });
        s += text(275, 84, 'MVIEW 視埠', { tone: 'violet', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(275, 100, '設定 1:100 出圖', { tone: 'ink', size: 9.5, anchor: 'middle' });
        s += rect(316, 120, 36, 14, { tone: 'red', fill: 'red', soft: true, w: 1.2 });
        s += text(334, 130, '圖框', { tone: 'red', size: 8.5, weight: 'bold', anchor: 'middle' });
        s += text(285, 149, 'A3 圖框 420×297 mm (1:1)', { tone: 'green', size: 9.5, weight: 'bold', anchor: 'middle' });

        s += arrow(376, 89, 402, 89, { tone: 'ink', w: 2 });

        // Step 3: Zoom XP Unit Trap Card
        s += box(406, 22, 146, 134, [
          '③ 視埠 Zoom 換算',
          '目標出圖 1 : 100',
          '• 模型單位 mm：',
          '  Z → 1/100xp',
          '• 模型單位 cm：',
          '  Z → 10/100xp',
          '  (= 1/10xp！)',
        ], { tone: 'amber', size: 10.5 });

        s += pill(284, 180, '公式：模型用 cm、紙張用 mm 時，1 cm = 10 mm ⇒ 視埠倍率須多乘 10 倍！', 'red', 10.5);
        return svg(566, 204, s);
      })(),
      takeaways: [
        '模型空間一律以實物 1:1 繪製，才能直接量測正確距離與面積；出圖比例由配置視埠控制。',
        '台灣建築圖慣用公分（cm）繪製模型、公釐（mm）設定 A3 紙張，1:100 出圖視埠倍率為 10/100xp（即 0.1xp）。',
        '定好視埠比例後務必將視埠「顯示鎖定（Display Locked = Yes）」，避免誤滾滑鼠跑掉比例。',
      ],
    },
  ],

  'geometric-constructions': [
    {
      concept: '線段、角度與中垂線幾何等分法',
      kind: 'diagram',
      title: '線段任意等分（平行線截比例法）與角平分線尺規作圖步驟圖',
      caption: '任意等分線段 AB 可由端點引輔助斜線截取等長弧段再作平行線；角平分線與中垂線皆利用「等距交弧構成對稱菱形」定位。',
      svg: (() => {
        let s = '';
        // Left: Divide AB into 5 equal parts
        s += text(144, 22, '線段任意 5 等分（平行線截比例法）', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        const ax = 34, ay = 64, bx = 254, by = 64;
        s += line(ax, ay, bx, by, { tone: 'ink', w: 2.4 });
        s += dot(ax, ay, 3.5, 'ink'); s += text(ax - 8, ay - 6, 'A', { tone: 'ink', size: 12, weight: 'bold', anchor: 'end' });
        s += dot(bx, by, 3.5, 'ink'); s += text(bx + 8, by - 6, 'B', { tone: 'ink', size: 12, weight: 'bold' });
        // Auxiliary ray AC downward-right
        const cx = 214, cy = 174;
        s += line(ax, ay, cx + 16, cy + 10, { tone: 'muted', w: 1.4 });
        for (let i = 1; i <= 5; i++) {
          const t = i / 5;
          const px = ax + (cx - ax) * t;
          const py = ay + (cy - ay) * t;
          const qx = ax + (bx - ax) * t;
          s += dot(px, py, 3, 'amber');
          s += text(px - 8, py + 12, String(i), { tone: 'amber', size: 10, weight: 'bold', anchor: 'end' });
          s += line(px, py, qx, ay, { tone: i === 5 ? 'red' : 'blue', dash: i === 5 ? undefined : 'dash', w: i === 5 ? 1.8 : 1.3 });
          s += dot(qx, ay, 3, 'blue');
          if (i < 5) s += text(qx, ay - 10, `${i}′`, { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        }
        s += text(144, 200, '連 5–B 後以三角板滑移畫平行線即 5 等分', { tone: 'muted', size: 10, anchor: 'middle' });

        // Right: Angle bisector construction
        s += text(424, 22, '角平分線尺規作圖（等半徑雙交弧）', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        const ox = 330, oy = 158;
        const [m1x, m1y] = polar(ox, oy, 184, 56);
        const [m2x, m2y] = polar(ox, oy, 188, 4);
        s += line(ox, oy, m1x, m1y, { tone: 'ink', w: 2.2 });
        s += line(ox, oy, m2x, m2y, { tone: 'ink', w: 2.2 });
        s += dot(ox, oy, 3.5, 'ink'); s += text(ox - 10, oy + 4, 'O', { tone: 'ink', size: 12, weight: 'bold', anchor: 'end' });
        // Arc 1 from O
        const r1 = 84;
        const [p1x, p1y] = polar(ox, oy, r1, 56);
        const [p2x, p2y] = polar(ox, oy, r1, 4);
        s += path(`M${p2x},${p2y} A${r1},${r1} 0 0 0 ${p1x},${p1y}`, { tone: 'blue', dash: 'dash', w: 1.5 });
        s += dot(p1x, p1y, 3.5, 'blue'); s += text(p1x - 10, p1y - 6, 'P', { tone: 'blue', size: 11, weight: 'bold', anchor: 'end' });
        s += dot(p2x, p2y, 3.5, 'blue'); s += text(p2x + 4, p2y + 16, 'Q', { tone: 'blue', size: 11, weight: 'bold' });
        // Intersecting arcs at R along 30 deg
        const [rx, ry] = polar(ox, oy, 146, 30);
        s += circle(rx, ry, 5, { tone: 'red', w: 1.4 });
        s += path(`M${rx - 14},${ry - 14} Q${rx},${ry} ${rx + 12},${ry + 16}`, { tone: 'amber', dash: 'dash', w: 1.4 });
        s += path(`M${rx - 16},${ry + 12} Q${rx},${ry} ${rx + 16},${ry - 12}`, { tone: 'amber', dash: 'dash', w: 1.4 });
        s += line(ox, oy, rx + 34, ry - 19, { tone: 'green', w: 2.2 });
        s += dot(rx, ry, 3.5, 'red'); s += text(rx + 8, ry - 10, 'R（等距交點）', { tone: 'red', size: 10, weight: 'bold' });
        s += angle(ox, oy, 46, 4, 30, 'θ/2', { tone: 'green', size: 10.5, labelR: 60 });
        s += angle(ox, oy, 52, 30, 56, 'θ/2', { tone: 'green', size: 10.5, labelR: 66 });
        s += text(424, 200, '① 以 O 畫弧得 P、Q　② 以 P、Q 同半徑交於 R', { tone: 'muted', size: 10, anchor: 'middle' });
        return svg(558, 214, s);
      })(),
      takeaways: [
        '線段等分法不受奇數（如 3、5、7 等分）限制，輔助線長與夾角皆可自由選取，唯須保持兩三角板滑移平行。',
        '畫中垂線與角平分線皆採「大於一半長度的等半徑雙交弧」，兩交點連線必精準平分。',
      ],
    },
  ],

  'orthographic-projection': [
    {
      concept: '等角圖的畫法規則：哪些線可以直接量',
      kind: 'diagram',
      title: '等角圖三軸 120° 骨架、等角線實長量測與非等角線坐標定位圖',
      caption: '等角圖沿 30°、90°、150° 三等角軸方向皆可直接依實物 1:1 尺寸量取；唯斜面斜邊屬「非等角線」，必先定出軸向兩端點再連線。',
      svg: (() => {
        let s = '';
        // Isometric helper (30 deg right-up, 150 deg left-up, 90 deg up)
        const ox = 166, oy = 178, sc = 22;
        const iso = (x: number, y: number, z: number): [number, number] => [
          Math.round((ox + sc * (x * Math.cos(Math.PI / 6) - y * Math.cos(Math.PI / 6))) * 100) / 100,
          Math.round((oy - sc * (z + x * 0.5 + y * 0.5)) * 100) / 100,
        ];
        // Three isometric axes rays
        s += line(ox - 120, oy, ox + 120, oy, { tone: 'muted', dash: 'dash', w: 1.1 });
        s += angle(ox, oy, 42, 0, 30, '30°', { tone: 'amber', size: 10.5, labelR: 56 });
        s += angle(ox, oy, 42, 150, 180, '30°', { tone: 'amber', size: 10.5, labelR: 56 });

        // Sloped chamfered block: X in [0,4], Y in [0,3], Z in [0,3], chamfer cuts (4,0,3)->(4,0,1) & (2,0,3)
        const p000 = iso(0, 0, 0), p400 = iso(4, 0, 0), p430 = iso(4, 3, 0), p030 = iso(0, 3, 0);
        const p003 = iso(0, 0, 3), p203 = iso(2, 0, 3), p233 = iso(2, 3, 3), p033 = iso(0, 3, 3);
        const p401 = iso(4, 0, 1), p431 = iso(4, 3, 1);

        // Faces
        s += polygon([p003, p203, p233, p033], { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += polygon([p203, p401, p431, p233], { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += polygon([p000, p030, p033, p003], { tone: 'blue', fill: 'paper', w: 1.6 });
        s += polygon([p000, p400, p401, p203, p003], { tone: 'blue', fill: 'paper', w: 1.8 });
        s += polygon([p400, p430, p431, p401], { tone: 'blue', fill: 'paper', w: 1.6 });

        // Highlight isometric edges vs non-isometric slanted edges
        s += line(p000[0], p000[1], p400[0], p400[1], { tone: 'blue', w: 2.6 });
        s += line(p000[0], p000[1], p030[0], p030[1], { tone: 'blue', w: 2.6 });
        s += line(p000[0], p000[1], p003[0], p003[1], { tone: 'blue', w: 2.6 });
        s += line(p203[0], p203[1], p401[0], p401[1], { tone: 'red', w: 3 });
        s += line(p233[0], p233[1], p431[0], p431[1], { tone: 'red', w: 3 });
        s += dot(p203[0], p203[1], 4, 'red'); s += dot(p401[0], p401[1], 4, 'red');

        // Isometric circle ellipse on left face
        const [cx, cy] = iso(0, 1.5, 1.5);
        s += ellipse(cx, cy, 13, 19, { tone: 'violet', w: 1.6, dash: 'dash' });
        s += text(cx - 26, cy - 22, '等角圓→橢圓', { tone: 'violet', size: 9.5, weight: 'bold', anchor: 'end' });

        s += text(p401[0] + 10, p401[1] - 26, '非等角線（斜邊）', { tone: 'red', size: 10.5, weight: 'bold' });
        s += text(p401[0] + 10, p401[1] - 12, '✕ 不可直接量實長', { tone: 'red', size: 9.5 });
        s += text(p000[0], p000[1] + 16, '三軸互夾 120°', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });

        // Right rules box
        s += box(326, 20, 224, 174, [
          '等角圖量測三鐵律',
          '✓ 等角線（平行 X/Y/Z 軸）：',
          '  可直接依實物 1:1 量取長度',
          '✕ 非等角線（斜面斜邊）：',
          '  先沿軸量端點坐標，再連線！',
          '◯ 圓與圓弧：',
          '  變形為橢圓（四心近似法繪製）',
          '★ 等角投影(0.816) vs 等角圖(1.0)',
        ], { tone: 'blue', size: 10.5 });
        return svg(562, 208, s);
      })(),
      takeaways: [
        '只有平行於三條等角軸（30°、90°、150°）的線段才能直接量尺繪製；斜線必須以兩端軸向坐標定位後連接。',
        '實務繪製的「等角圖」直接採 1:1 軸向實長（較理論等角投影 0.816 倍放大約 1.225 倍），作圖免換算。',
      ],
    },
    {
      concept: 'AutoCAD 三視圖構圖與正交/物件鎖點指令',
      kind: 'diagram',
      title: 'AutoCAD 正交（F8）、物件鎖點（F3）與 XLINE 45° 三視圖投影構圖法',
      caption: '在 AutoCAD 繪製第三角法三視圖時，利用無限長建構線（XL）搭配 45° 轉折線與 F3 物件鎖點，可零誤差達成「長對正、高平齊、寬相等」。',
      svg: (() => {
        let s = '';
        // Miter 45 deg line in top-right quadrant
        const mx = 216, my = 104;
        s += line(mx - 12, my + 12, mx + 92, my - 92, { tone: 'red', dash: 'center', w: 1.8 });
        s += text(mx + 64, my - 72, 'XL → A → 45°', { tone: 'red', size: 10, weight: 'bold' });

        // Top View (top-left)
        s += rect(52, 32, 128, 56, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += line(116, 32, 116, 88, { tone: 'blue', w: 1.6 });
        s += text(116, 22, '俯視圖 (Top)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });

        // Front View (bottom-left)
        s += polygon([[52, 122], [116, 122], [116, 152], [180, 152], [180, 184], [52, 184]], { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += text(116, 200, '前視圖 (Front) — 長對正', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });

        // Right Side View (bottom-right)
        s += rect(232, 122, 56, 62, { tone: 'amber', fill: 'amber', soft: true, w: 2 });
        s += line(232, 152, 288, 152, { tone: 'amber', w: 1.6 });
        s += text(260, 200, '右側視圖 (Right)', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });

        // Vertical XL rays (Top -> Front)
        for (const x of [52, 116, 180]) {
          s += line(x, 88, x, 122, { tone: 'muted', dash: 'dash', w: 1.2 });
        }
        // Horizontal XL rays (Front -> Right)
        for (const y of [122, 152, 184]) {
          s += line(180, y, 232, y, { tone: 'muted', dash: 'dash', w: 1.2 });
        }
        // Top -> 45 deg miter -> Right rays
        // Miter line passes through (216,104) with slope -1 => x + y = 320
        // y=88 => x=232; y=32 => x=288
        s += line(180, 88, 232, 88, { tone: 'red', dash: 'dot', w: 1.4 });
        s += line(232, 88, 232, 122, { tone: 'red', dash: 'dot', w: 1.4 });
        s += dot(232, 88, 3.5, 'red');
        s += line(180, 32, 288, 32, { tone: 'red', dash: 'dot', w: 1.4 });
        s += line(288, 32, 288, 122, { tone: 'red', dash: 'dot', w: 1.4 });
        s += dot(288, 32, 3.5, 'red');

        // Right CAD helper card
        s += box(332, 22, 218, 178, [
          'CAD 三視圖四大黃金開關',
          '• F8 ORTHO：鎖定 0°/90° 正交線',
          '• F3 OSNAP：精準鎖端點/中點/交點',
          '• F11 OTRACK：物件鎖點追蹤免畫線',
          '• XL (XLINE)：建構線分三種',
          '  H 水平、V 垂直、A 45° 轉折線',
          '★ 建構線放獨立圖層，出圖設不列印',
        ], { tone: 'violet', size: 10.5 });
        return svg(562, 212, s);
      })(),
      takeaways: [
        '將 XLINE 建構線置於專屬「參考線」圖層並關閉列印圖示，可保留對齊基準又保持圖面整潔。',
        '開啟 F3 物件鎖點與 F11 鎖點追蹤後，不必每條都畫輔助線即可直接抓齊前、俯、側視圖端點。',
      ],
    },
  ],

  'auxiliary-views': [
    {
      concept: '輔助視圖之幾何需求與分類',
      kind: 'diagram',
      title: '三大第一輔助視圖分類（高輔・深輔・寬輔）與投影基準面展開關係圖',
      caption: '第一輔助視圖依所投影來源主視圖分為三大類：凡由哪個主要視圖引出垂直投影線，即從「隔一視圖」轉移對應的高度、深度或寬度。',
      svg: (() => {
        let s = '';
        // 3 columns for the 3 primary auxiliary view types
        const cols: {
          x: number; title: string; fromView: string; fold: string; dimName: string; tone: 'blue' | 'green' | 'amber';
          desc: string;
        }[] = [
          { x: 16, title: '① 高度輔助視圖', fromView: '由「俯視圖 (H)」投影', fold: '折線 H / 1', dimName: '量取「高度 H」', tone: 'blue', desc: '斜面垂直於水平面 H' },
          { x: 196, title: '② 深度輔助視圖', fromView: '由「前視圖 (F)」投影', fold: '折線 F / 1', dimName: '量取「深度 D」', tone: 'green', desc: '斜面垂直於直立面 F' },
          { x: 376, title: '③ 寬度輔助視圖', fromView: '由「側視圖 (P)」投影', fold: '折線 P / 1', dimName: '量取「寬度 W」', tone: 'amber', desc: '斜面垂直於側面 P' },
        ];
        for (const c of cols) {
          s += box(c.x, 14, 166, 28, c.title, { tone: c.tone, size: 11.5 });
          s += rect(c.x, 48, 166, 144, { tone: c.tone, fill: 'paper', w: 1.4, rx: 6 });
          // Schematic projection inside card
          const cx = c.x + 83;
          // Edge-view slanted line in base view
          s += line(c.x + 26, 126, c.x + 92, 100, { tone: 'ink', w: 2.8 });
          s += text(c.x + 48, 140, '邊視線', { tone: 'muted', size: 9.5, anchor: 'middle' });
          // Parallel fold line
          s += line(c.x + 34, 98, c.x + 104, 70, { tone: 'red', dash: 'center', w: 1.5 });
          s += text(c.x + 114, 74, c.fold, { tone: 'red', size: 9.5, weight: 'bold' });
          // Perpendicular projection rays
          s += line(c.x + 26, 126, c.x + 12, 90, { tone: c.tone, dash: 'dash', w: 1.2 });
          s += line(c.x + 92, 100, c.x + 78, 64, { tone: c.tone, dash: 'dash', w: 1.2 });
          // True shape patch above fold line
          s += polygon([[c.x + 24, 94], [c.x + 82, 71], [c.x + 72, 52], [c.x + 14, 75]], { tone: c.tone, fill: c.tone, soft: true, w: 1.6 });
          s += text(c.x + 48, 74, '真形', { tone: c.tone, size: 9.5, weight: 'bold', anchor: 'middle' });
          // Labels below schematic
          s += text(cx, 156, c.fromView, { tone: 'ink', size: 10, weight: 'bold', anchor: 'middle' });
          s += text(cx, 171, c.dimName, { tone: c.tone, size: 10, weight: 'bold', anchor: 'middle' });
          s += text(cx, 185, c.desc, { tone: 'muted', size: 9.5, anchor: 'middle' });
        }
        s += pill(279, 212, '關鍵口訣：折線必平行於斜面的「邊視圖（一直線）」，投射線必垂直於折線！', 'red', 10.5);
        return svg(558, 234, s);
      })(),
      takeaways: [
        '只要能在任一主視圖看到斜面縮成「一條直線（邊視圖）」，作一次第一輔助視圖就能求得該斜面實形。',
        '命名原則依轉移量度而定：由俯視圖投出須量高度故稱「高度輔助視圖」，餘類推。',
      ],
    },
  ],

  'sectional-views': [
    {
      concept: 'CNS 剖面線 (Hatching) 畫法規範',
      kind: 'diagram',
      title: 'CNS 建築常用材料剖面圖例（RC、磚牆、地盤、木料、隔熱）與相鄰件反向規範圖',
      caption: '建築剖面圖依 CNS 11567 以細實線繪製標準材料剖面符號；相鄰兩獨立零件剖切時須反向（45° vs 135°）或改變間距以明確區隔。',
      svg: (() => {
        let s = '';
        // 6 material swatches in 2 rows x 3 cols
        const sw = 158, sh = 56;
        // 1. RC Concrete
        s += rect(18, 24, sw, sh, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += hatchRect(18, 24, sw, sh, { spacing: 11, deg: 45, tone: 'blue' });
        for (const [tx, ty] of [[46, 46], [96, 62], [142, 42]]) {
          s += polygon([[tx, ty - 5], [tx - 5, ty + 4], [tx + 5, ty + 4]], { tone: 'ink', fill: 'ink', w: 1 });
        }
        s += text(97, 16, '① 鋼筋混凝土 (RC)', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });

        // 2. Brick wall (double 45 deg lines)
        s += rect(198, 24, sw, sh, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += hatchRect(198, 24, sw, sh, { spacing: 14, deg: 45, tone: 'red' });
        s += hatchRect(202, 24, sw - 4, sh, { spacing: 14, deg: 45, tone: 'red' });
        s += text(277, 16, '② 紅磚牆（45° 雙線組）', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });

        // 3. Earth / Ground (alternating 45/135 groups)
        s += rect(378, 24, sw, sh, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += hatchRect(378, 24, 52, sh, { spacing: 6, deg: 45, tone: 'amber' });
        s += hatchRect(430, 24, 52, sh, { spacing: 6, deg: 135, tone: 'amber' });
        s += hatchRect(482, 24, 54, sh, { spacing: 6, deg: 45, tone: 'amber' });
        s += text(457, 16, '③ 地盤土壤（交錯斜線）', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });

        // 4. Wood / Timber
        s += rect(18, 114, sw, sh, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += line(18, 114, 176, 170, { tone: 'amber', w: 1.2 });
        s += line(176, 114, 18, 170, { tone: 'amber', w: 1.2 });
        s += text(97, 106, '④ 結構木料斷面（對角交叉）', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });

        // 5. Insulation (wavy zig-zag)
        s += rect(198, 114, sw, sh, { tone: 'ink', fill: 'paper', w: 1.8 });
        let insD = 'M206,162';
        for (let x = 206; x <= 338; x += 22) {
          insD += ` C${x + 2},120 ${x + 10},120 ${x + 11},142 C${x + 12},164 ${x + 20},164 ${x + 22},142`;
        }
        s += path(insD, { tone: 'green', w: 1.6 });
        s += text(277, 106, '⑤ 隔熱／吸音棉（連續波紋）', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });

        // 6. Adjacent parts opposing 45 vs 135 deg
        s += rect(378, 114, 79, sh, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += rect(457, 114, 79, sh, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += hatchRect(378, 114, 79, sh, { spacing: 8, deg: 45, tone: 'violet' });
        s += hatchRect(457, 114, 79, sh, { spacing: 8, deg: 135, tone: 'blue' });
        s += text(457, 106, '⑥ 相鄰件必反向（45° vs 135°）', { tone: 'violet', size: 11, weight: 'bold', anchor: 'middle' });

        s += pill(277, 196, '規範重點：細實線等距繪製、角度避開主輪廓線、數字處必中斷剖面線、極薄件直接塗黑', 'ink', 10.5);
        return svg(554, 218, s);
      })(),
      takeaways: [
        '同一零件在不同剖視圖中的剖面線方向與間距應保持一致；相鄰獨立零件則須改反向（45° 與 135°）區分。',
        '若零件主輪廓線恰好呈 45° 時，剖面線應改採 30° 或 60°，以免與輪廓線平行造成誤判。',
      ],
    },
  ],

  'dimensioning-and-symbols': [
    {
      concept: '尺度安置的原則：讓人不必計算也不會看錯',
      kind: 'diagram',
      title: 'CNS 尺寸安置五大防錯原則（小內大外、避免交叉、勿標虛線、不重覆封閉）圖解',
      caption: '標註尺度須讓施作人員不必自行加減推算也不產生矛盾：小尺寸靠內、總尺寸在外，避免尺度線與延伸線交叉，且絕不可標成重覆封閉鏈。',
      svg: (() => {
        let s = '';
        // Left: Correct placement
        s += box(16, 12, 254, 24, '✓ 正確示範：小內大外・標於實線外側', { tone: 'green', size: 11 });
        // Step block
        s += polygon([[54, 152], [234, 152], [234, 104], [156, 104], [156, 76], [54, 76]], { tone: 'ink', fill: 'blue', soft: true, w: 2 });
        // Inner small dims (top)
        s += dim(54, 76, 156, 76, '60', { offset: -20, tone: 'green', size: 10.5 });
        // Overall dim outside (bottom)
        s += dim(54, 152, 234, 152, '100（總長）', { offset: 24, tone: 'blue', size: 10.5 });
        // Right side height dim
        s += dim(234, 152, 234, 104, '30', { offset: 20, tone: 'green', size: 10.5, textOffset: -10 });
        s += text(144, 198, '留一缺口（40 由 100−60 推得，不重覆封閉）', { tone: 'green', size: 10, weight: 'bold', anchor: 'middle' });

        // Right: Common mistakes
        s += box(288, 12, 256, 24, '✕ 常見地雷：封閉重覆・線交錯・標虛線', { tone: 'red', size: 11 });
        s += rect(326, 76, 176, 76, { tone: 'ink', fill: 'paper', w: 2 });
        // Hidden slot inside
        s += line(386, 76, 386, 152, { tone: 'muted', dash: 'hidden', w: 1.8 });
        // Redundant closed chain on top (40 + 60 = 100 AND 100 all marked)
        s += dim(326, 76, 386, 76, '40', { offset: -16, tone: 'red', size: 10 });
        s += dim(386, 76, 502, 76, '60', { offset: -16, tone: 'red', size: 10 });
        // Crossing overall dim placed inside!
        s += dim(326, 76, 502, 76, '100 ✕封閉', { offset: -36, tone: 'red', size: 10 });
        // Dimension pointing to hidden line
        s += circle(386, 114, 14, { tone: 'red', dash: 'dot', w: 1.5 });
        s += text(448, 118, '✕ 勿標註於虛線', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(416, 176, '若須列出參考尺寸應加括號 (60)', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(416, 198, '大尺寸包小尺寸，可完全免除尺寸線交叉', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        return svg(560, 214, s);
      })(),
      takeaways: [
        '尺度標註應盡量置於視圖之外、輪廓明顯的實線處，原則上不將尺度標註於隱藏虛線上。',
        '同一方向不可同時標齊所有分段尺與總尺形成「重覆封閉鏈」，以免公差累計矛盾；必要時須加括號表示參考尺度。',
      ],
    },
  ],

  'architectural-plan': [
    {
      concept: '門窗符號、開口與門窗表',
      kind: 'diagram',
      title: '建築平面門窗符號（D1/W1 索引標記）與門窗明細表連動構造圖',
      caption: '平面圖透過圓形／六角形門窗編號（D1、W1）精簡呈現開口位置與開啟方向，所有寬高、檯度與材質規格則統一彙整於門窗表。',
      svg: (() => {
        let s = '';
        // Left: Corner floor plan fragment
        s += text(144, 20, '建築平面圖開口與編號索引', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Top exterior RC wall with window W1 gap [108..198]
        s += rect(30, 38, 78, 16, { tone: 'ink', fill: 'ink', soft: true, w: 1.8 });
        s += rect(198, 38, 70, 16, { tone: 'ink', fill: 'ink', soft: true, w: 1.8 });
        // Window W1 3-line sill + frame
        s += rect(108, 41, 90, 10, { tone: 'blue', fill: 'paper', w: 1.4 });
        s += line(108, 46, 198, 46, { tone: 'blue', w: 1.8 });
        // W1 hex/circle tag
        s += circle(153, 74, 13, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += text(153, 78, 'W1', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += line(153, 52, 153, 61, { tone: 'blue', dash: 'dot', w: 1.3 });

        // Left wall + bottom wall with Door D1 gap [116..182]
        s += rect(30, 54, 16, 132, { tone: 'ink', fill: 'ink', soft: true, w: 1.8 });
        s += rect(46, 170, 70, 16, { tone: 'ink', fill: 'ink', soft: true, w: 1.8 });
        s += rect(182, 170, 86, 16, { tone: 'ink', fill: 'ink', soft: true, w: 1.8 });
        // Door D1 leaf (vertical upward from hinge at 116,170) & 90 deg swing arc
        s += line(116, 170, 116, 106, { tone: 'red', w: 2.8 });
        s += path('M116,106 A64,64 0 0 1 180,170', { tone: 'red', dash: 'dash', w: 1.6 });
        s += circle(146, 146, 13, { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += text(146, 150, 'D1', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(78, 126, '室內空間', { tone: 'muted', size: 10.5, anchor: 'middle' });

        // Connecting arrows to Door & Window Schedule
        s += arrow(170, 74, 294, 74, { tone: 'blue', dash: 'dash', w: 1.4, head: 7 });
        s += arrow(162, 146, 294, 146, { tone: 'red', dash: 'dash', w: 1.4, head: 7 });

        // Right: Schedule card
        s += rect(298, 28, 252, 164, { tone: 'ink', fill: 'paper', w: 1.6, rx: 6 });
        s += rect(298, 28, 252, 26, { tone: 'ink', fill: 'blue', soft: true, w: 1.4 });
        s += text(424, 45, '門窗明細表 (Door & Window Schedule)', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Column headers
        const cols = [318, 368, 422, 476, 526];
        ['編號', '寬×高(cm)', '檯度 H', '材質形式', '備註'].forEach((h, i) => {
          s += text(cols[i], 68, h, { tone: 'muted', size: 9.5, weight: 'bold', anchor: 'middle' });
        });
        s += line(302, 74, 546, 74, { tone: 'grid', w: 1.2 });
        // Row W1
        s += rect(302, 78, 244, 34, { tone: 'blue', fill: 'blue', soft: true, w: 0.8 });
        ['W1', '180×140', '90 cm', '氣密鋁橫拉', '清玻璃'].forEach((v, i) => {
          s += text(cols[i], 99, v, { tone: i === 0 ? 'blue' : 'ink', size: 9.5, weight: i === 0 ? 'bold' : 'normal', anchor: 'middle' });
        });
        // Row D1
        s += rect(302, 120, 244, 34, { tone: 'red', fill: 'red', soft: true, w: 0.8 });
        ['D1', '90×210', '0 cm', '實木單開門', '防火60A'].forEach((v, i) => {
          s += text(cols[i], 141, v, { tone: i === 0 ? 'red' : 'ink', size: 9.5, weight: i === 0 ? 'bold' : 'normal', anchor: 'middle' });
        });
        s += text(424, 178, '門窗編號必與立面圖、詳圖 100% 一致', { tone: 'green', size: 10, weight: 'bold', anchor: 'middle' });
        return svg(562, 206, s);
      })(),
      takeaways: [
        '平面圖門窗編號常用 D（Door 門）、W（Window 窗）、DW（連窗門）搭配序號索引至門窗表。',
        '窗戶在平面圖上的三條平行線代表窗框與窗檯線；檯度（窗台離地高）需由門窗表或立面圖查核。',
      ],
    },
    {
      concept: 'AutoCAD 建築平面圖高效繪製快捷指令表',
      kind: 'diagram',
      title: 'AutoCAD 建築平面圖六步標準工作流（軸線→偏移牆厚→修剪開口→門窗→標註）',
      caption: '遵循「先骨幹軸線、再牆體開洞、最後門窗圖塊與三道標註」六步工作流，可最大化運用 Offset、Fillet、Trim 與 Block 提升繪圖速度。',
      svg: (() => {
        let s = '';
        // Row 1: Steps 1 -> 2 -> 3
        s += flow(16, 18, [
          ['① 定柱心軸網', 'XL / L + O 偏移', '柱位與跨距骨架'],
          ['② 偏移出牆厚', 'O (Offset) 雙側', '外牆15・隔間12 cm'],
          ['③ 牆角修剪開洞', 'F (R=0) & TR', '整理十字丁字牆角'],
        ], { w: 162, h: 72, gap: 20, tones: ['blue', 'green', 'amber'], size: 11 });

        // Connecting curved down arrow from step 3 to step 4 (or clean step transition arrow)
        s += arrow(461, 94, 461, 114, { tone: 'muted', w: 1.6, head: 7 });

        // Row 2: Steps 6 <- 5 <- 4 (snake flow, or clean left-to-right 4 -> 5 -> 6!)
        // Left-to-right 4 -> 5 -> 6 is much easier to read: draw connector from 3 to 4 cleanly
        s += flow(16, 120, [
          ['④ 插入門窗設備', 'I (Insert) 圖塊', '門弧・衛浴・樓梯'],
          ['⑤ 材質剖面填充', 'H (Hatch)', '結構牆體・地坪紋'],
          ['⑥ 三道標註出圖', 'DLI / DCO / MT', '細部・軸線・總尺'],
        ], { w: 162, h: 72, gap: 20, tones: ['violet', 'red', 'blue'], size: 11 });

        s += pill(279, 212, '高效率秘訣：Fillet 半徑設 0 (F→R→0) 可一次俐落收合牆體轉角，比逐條 Trim 快 3 倍！', 'green', 10.5);
        return svg(558, 232, s);
      })(),
      takeaways: [
        '繪製建築平面應先完成全部軸線（Grid）與柱位，再以 Offset（O）偏移牆厚，最後才開門窗洞。',
        '門扇、衛浴與家具一律製成圖塊（Block）以 Insert（I）重複呼叫，修改單一圖塊即可全圖同步更新。',
      ],
    },
  ],

  'architectural-elevation': [
    {
      concept: '屋頂形式與坡度的表示法',
      kind: 'diagram',
      title: '建築四大屋頂形式（平頂、單斜、雙坡、四坡）與三種坡度等價標示圖',
      caption: '立面圖中屋頂形式決定建築天際線與排水方向；同一屋頂斜率可用分數比（3/10）、百分比（30%）或角度（16.7°）三種方式標示。',
      svg: (() => {
        let s = '';
        // Top row: 4 roof forms
        const roofs: { x: number; name: string; sub: string; tone: 'blue' | 'green' | 'amber' | 'violet'; draw: (x: number) => string }[] = [
          {
            x: 18, name: '平屋頂', sub: '洩水 1/50–1/100', tone: 'blue',
            draw: (x) => rect(x + 12, 46, 98, 48, { tone: 'ink', fill: 'paper', w: 1.8 }) +
              rect(x + 12, 38, 98, 8, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 }) +
              text(x + 61, 33, '女兒牆 PAR', { tone: 'blue', size: 9, weight: 'bold', anchor: 'middle' }),
          },
          {
            x: 154, name: '單斜屋頂', sub: '單向排水採光', tone: 'green',
            draw: (x) => polygon([[x + 12, 94], [x + 110, 94], [x + 110, 56], [x + 12, 36]], { tone: 'ink', fill: 'paper', w: 1.8 }) +
              line(x + 6, 35, x + 116, 57, { tone: 'green', w: 3 }),
          },
          {
            x: 290, name: '雙坡（人字）', sub: '懸山／硬山屋頂', tone: 'amber',
            draw: (x) => rect(x + 16, 56, 90, 38, { tone: 'ink', fill: 'paper', w: 1.8 }) +
              polygon([[x + 8, 56], [x + 61, 28], [x + 114, 56]], { tone: 'amber', fill: 'amber', soft: true, w: 2 }),
          },
          {
            x: 426, name: '四坡（寄棟）', sub: '四面斜坡抗風佳', tone: 'violet',
            draw: (x) => rect(x + 16, 56, 90, 38, { tone: 'ink', fill: 'paper', w: 1.8 }) +
              polygon([[x + 8, 56], [x + 38, 30], [x + 84, 30], [x + 114, 56]], { tone: 'violet', fill: 'violet', soft: true, w: 2 }) +
              line(x + 38, 30, x + 38, 56, { tone: 'violet', dash: 'dash', w: 1.2 }) +
              line(x + 84, 30, x + 84, 56, { tone: 'violet', dash: 'dash', w: 1.2 }),
          },
        ];
        for (const rf of roofs) {
          s += rf.draw(rf.x);
          s += ground(rf.x + 6, rf.x + 116, 94, { depth: 5 });
          s += text(rf.x + 61, 114, rf.name, { tone: rf.tone, size: 11, weight: 'bold', anchor: 'middle' });
          s += text(rf.x + 61, 128, rf.sub, { tone: 'muted', size: 9.5, anchor: 'middle' });
        }

        // Bottom: Slope notation triangle
        s += box(18, 142, 530, 86, '', { tone: 'red', rx: 6 });
        s += text(32, 160, '屋頂坡度直角三角形（tan θ = 高 H / 水平距 L）', { tone: 'red', size: 10.5, weight: 'bold' });
        // Right triangle: (36, 212) -> (216, 212) -> (216, 172)
        s += polygon([[36, 212], [216, 212], [216, 172]], { tone: 'red', fill: 'red', soft: true, w: 2 });
        s += rightAngle(216, 212, 180, 90, 9, 'red');
        s += text(126, 224, '水平距 L = 10', { tone: 'ink', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(224, 196, '高 H = 3', { tone: 'red', size: 10, weight: 'bold' });
        s += angle(36, 212, 42, 0, 12.5, 'θ', { tone: 'amber', size: 10.5, labelR: 54 });

        // 3 equivalent notations on right
        s += box(284, 152, 82, 66, ['① 分數比', '3 / 10', '(最常用)'], { tone: 'blue', size: 10.5 });
        s += box(374, 152, 82, 66, ['② 百分比', '30%', '(洩水坡)'], { tone: 'green', size: 10.5 });
        s += box(464, 152, 76, 66, ['③ 角度', '16.7°', '(斜瓦頂)'], { tone: 'amber', size: 10.5 });
        return svg(564, 238, s);
      })(),
      takeaways: [
        '坡度定義一律為「垂直升高度 ÷ 水平投影長度」（非斜邊長），故 3/10 坡度等價於 30%（約 16.7°）。',
        '平屋頂並非完全水平，實務上仍須設 1/50–1/100（1%–2%）洩水坡度將雨水導向落水頭。',
      ],
    },
  ],

  'civil-architectural-drawings': [
    {
      concept: '結構平面配筋代號解碼：柱 C、大梁 G、小梁 B、樓板 S 與牆 W',
      kind: 'diagram',
      title: 'RC 結構平面圖五大構件代號配置（C 柱・G 大梁・B 小梁・S 樓板・W 剪力牆）圖解',
      caption: '結構平面圖依力學傳遞路徑區分構件：樓板 S 傳至小梁 B、小梁傳至柱間大梁 G、大梁集中至柱 C 與剪力牆 W 向下傳入基礎 F。',
      svg: (() => {
        let s = '';
        // Structural grid: cols at x=56, 200, 344; rows at y=42, 166
        const xs = [56, 200, 344], ys = [42, 166];
        for (let i = 0; i < xs.length; i++) {
          s += line(xs[i], 22, xs[i], 192, { tone: 'grid', dash: 'center', w: 1.1 });
          s += circle(xs[i], 15, 9, { tone: 'muted', fill: 'paper', w: 1.2 });
          s += text(xs[i], 19, String(i + 1), { tone: 'muted', size: 10, weight: 'bold', anchor: 'middle' });
        }
        for (let j = 0; j < ys.length; j++) {
          s += line(30, ys[j], 368, ys[j], { tone: 'grid', dash: 'center', w: 1.1 });
          s += circle(20, ys[j], 9, { tone: 'muted', fill: 'paper', w: 1.2 });
          s += text(20, ys[j] + 4, j === 0 ? 'A' : 'B', { tone: 'muted', size: 10, weight: 'bold', anchor: 'middle' });
        }

        // Slabs (shaded subtle areas)
        s += rect(62, 48, 132, 112, { tone: 'amber', fill: 'amber', soft: true, w: 0.6 });
        s += rect(206, 48, 132, 112, { tone: 'amber', fill: 'amber', soft: true, w: 0.6 });

        // Primary Girders (G) connecting column to column (thick blue bands)
        s += line(56, 42, 344, 42, { tone: 'blue', w: 6 });
        s += line(56, 166, 344, 166, { tone: 'blue', w: 6 });
        s += line(56, 42, 56, 166, { tone: 'blue', w: 6 });
        s += line(200, 42, 200, 166, { tone: 'blue', w: 6 });
        s += line(344, 42, 344, 166, { tone: 'blue', w: 6 });

        // Secondary Beams (B) spanning girder-to-girder (green)
        s += line(128, 42, 128, 166, { tone: 'green', w: 3.4 });
        s += line(200, 104, 344, 104, { tone: 'green', w: 3.4 });

        // RC Shear Wall (W1) along right bay top-right or col 3
        s += rect(338, 48, 12, 112, { tone: 'red', fill: 'red', w: 1.6 });

        // RC Columns (C1/C2) solid squares at intersections
        for (const x of xs) {
          for (const y of ys) {
            s += rect(x - 8, y - 8, 16, 16, { tone: 'ink', fill: 'ink', w: 1.4 });
          }
        }

        // Labels on framing plan
        s += text(40, 32, 'C1', { tone: 'ink', size: 10.5, weight: 'bold' });
        s += text(128, 36, '3G1 (大梁)', { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(272, 36, '3G2', { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(128, 182, '3G3', { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(144, 108, '3B1', { tone: 'green', size: 10, weight: 'bold' });
        s += text(272, 98, '3B2 (小梁)', { tone: 'green', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(92, 108, 'S1', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(272, 140, 'S2 (t=15)', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(364, 108, 'W1', { tone: 'red', size: 10.5, weight: 'bold' });

        // Right decoding legend + load path
        s += box(390, 20, 164, 178, [
          '結構代號解碼',
          '• C 柱：柱位垂直承重',
          '• G 大梁：兩端接「柱」',
          '• B 小梁：兩端接「大梁」',
          '• S 樓板：水平承載面',
          '• W 牆：RC 結構剪力牆',
          '• 3G1 = 3樓頂版 1號大梁',
          '力流：S → B → G → C → F',
        ], { tone: 'blue', size: 10 });
        return svg(566, 210, s);
      })(),
      takeaways: [
        '區分大梁（G, Girder）與小梁（B, Beam）的關鍵在於支承端點：直接接柱者為大梁，搭在梁上者為小梁。',
        '結構圖樓層代號（如 3G1）代表「三樓地板處（即二樓天花板）」的構件，與建築平面圖差一層高程。',
      ],
    },
  ],

  'perspective-projection': [
    {
      concept: '透視圖基本幾何要素與名詞',
      kind: 'diagram',
      title: '透視投影六大幾何要素立體配置圖（SP 視點・PP 畫面・GP 地平面・HL 視平線・GL 地線・VP 滅點）',
      caption: '透視圖由觀察者眼睛（SP）向物體發射視線，穿透透明垂直畫面（PP）交出近大遠小影像；視線水平面與畫面交出視平線（HL）。',
      svg: (() => {
        let s = '';
        // Ground Plane (GP) oblique parallelogram
        s += polygon([[24, 198], [338, 198], [418, 128], [104, 128]], { tone: 'muted', fill: 'grid', soft: true, w: 1.4 });
        s += text(54, 188, '地平面 GP', { tone: 'muted', size: 10.5, weight: 'bold' });

        // Transparent vertical Picture Plane (PP) intersecting GP at Ground Line (GL)
        // GL: (146, 184) -> (294, 138)
        const gl1: [number, number] = [146, 184], gl2: [number, number] = [294, 138];
        const ppTop1: [number, number] = [146, 54], ppTop2: [number, number] = [294, 8];
        s += polygon([gl1, gl2, ppTop2, ppTop1], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += line(gl1[0], gl1[1], gl2[0], gl2[1], { tone: 'green', w: 2.6 });
        s += text(154, 68, '畫面 PP', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(234, 174, '地線 GL', { tone: 'green', size: 10.5, weight: 'bold' });

        // Horizon Line (HL) on PP at eye height
        const hl1: [number, number] = [146, 114], hl2: [number, number] = [294, 68];
        s += line(hl1[0], hl1[1], hl2[0], hl2[1], { tone: 'red', dash: 'center', w: 1.8 });
        s += text(272, 66, '視平線 HL', { tone: 'red', size: 10.5, weight: 'bold' });

        // Station Point (SP) in front-left at eye height
        const spx = 68, spy = 114;
        s += line(spx, spy, spx, 178, { tone: 'amber', dash: 'dash', w: 1.5 });
        s += dot(spx, 178, 3.2, 'amber');
        s += dot(spx, spy, 5, 'red');
        s += text(spx - 10, spy - 8, '視點 SP', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(spx - 22, 152, '視高 h', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle' });

        // Object (cube) behind PP on GP
        const obj1: [number, number] = [318, 152], obj2: [number, number] = [362, 152], obj3: [number, number] = [362, 102], obj4: [number, number] = [318, 102];
        s += polygon([obj1, obj2, obj3, obj4], { tone: 'ink', fill: 'amber', soft: true, w: 1.8 });
        s += polygon([obj4, obj3, [378, 90], [334, 90]], { tone: 'ink', fill: 'amber', soft: true, w: 1.4 });
        s += polygon([obj2, [378, 140], [378, 90], obj3], { tone: 'ink', fill: 'paper', w: 1.4 });
        s += text(340, 168, '實物', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });

        // Visual rays from SP to object, intersecting PP
        s += line(spx, spy, obj4[0], obj4[1], { tone: 'violet', dash: 'dash', w: 1.3 });
        s += line(spx, spy, obj1[0], obj1[1], { tone: 'violet', dash: 'dash', w: 1.3 });
        // Perspective image projected on PP
        s += rect(206, 106, 22, 30, { tone: 'violet', fill: 'violet', soft: true, w: 1.8 });
        s += text(217, 100, '透視像', { tone: 'violet', size: 9.5, weight: 'bold', anchor: 'middle' });

        // CV & VP on HL
        s += dot(220, 91, 4, 'red');
        s += text(220, 82, 'VP / CV', { tone: 'red', size: 9.5, weight: 'bold', anchor: 'middle' });

        // Right glossary card
        s += box(404, 18, 152, 184, [
          '六大英文代號速記',
          '• SP：視點（人眼位置）',
          '• PP：畫面（透明玻璃）',
          '• GP：地平面（水平基準）',
          '• GL：地線（PP∩GP）',
          '• HL：視平線（與眼等高）',
          '• VP：滅點（平行線交點）',
          '★ 視角以 30°–60° 最自然',
        ], { tone: 'blue', size: 10 });
        return svg(568, 214, s);
      })(),
      takeaways: [
        '水平面上所有互相平行的直線，在透視圖上都會收斂於視平線（HL）上的同一個滅點（VP）。',
        '人眼與畫面的距離決定視角大小，繪製建築透視時視錐角應控制在 30°–60° 內以免邊緣嚴重變形。',
      ],
    },
  ],

  'building-codes-far': [
    {
      concept: '建蔽率與容積率的法規定義與空間管制原理',
      kind: 'chart',
      title: '相同容積率 FAR = 240% 下，不同建蔽率（60% / 40% / 30%）對應樓層數與開放空地比較圖',
      caption: '在基地面積 1,000 m² 且總容積樓地板 2,400 m² 不變下，壓低建蔽率可換取更多法定空地與較高的瘦長塔樓量體（概估樓層數 = FAR ÷ BCR）。',
      svg: barChart({
        w: 530,
        h: 256,
        categories: ['BCR 60%（矮胖型）', 'BCR 40%（中層均衡）', 'BCR 30%（瘦高塔樓）'],
        series: [
          { name: '基準樓層數（層）', tone: 'blue', values: [4, 6, 8] },
          { name: '基地法定空地率（×10%）', tone: 'green', values: [4, 6, 7] },
        ],
        y: { min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10], label: '樓層數（層）／ 空地率（×10%）' },
        values: true,
        catSize: 11,
      }),
      table: {
        headers: ['設計方案（基地 1000 m²）', '建蔽率 BCR', '單層建築面積', '基準樓層數 (FAR/BCR)', '法定空地率與面積'],
        rows: [
          ['低層高覆蓋（矮胖型）', '60%', '600 m²', '4 層（共 2,400 m²）', '40%（400 m²）'],
          ['中層均衡配置', '40%', '400 m²', '6 層（共 2,400 m²）', '60%（600 m²）'],
          ['高層塔樓＋開放廣場', '30%', '300 m²', '8 層（共 2,400 m²）', '70%（700 m²）'],
        ],
      },
      takeaways: [
        '容積率決定「總樓地板面積上限」，建蔽率決定「單層占地投影上限」；不計免計容積時，平均樓層數 ≈ FAR ÷ BCR。',
        '實務中常刻意「壓低建蔽率（小於法定上限）」來爭取大面積開放綠地、通風採光與高樓景觀。',
      ],
    },
  ],

  'cad-basics': [
    {
      concept: '圖層 (Layer) 管理與色彩線型控制',
      kind: 'diagram',
      title: 'AutoCAD 圖層（Layer）疊層架構與 ByLayer 屬性繼承管理圖',
      caption: '將建築牆體、門窗、軸線與標註分別放置於專屬圖層，物件顏色、線型與線寬一律設為 ByLayer，即可一鍵控管全圖顯示與出圖層次。',
      svg: (() => {
        let s = '';
        // Left: 4 stacked isometric transparent layer plates
        const layers: { y: number; name: string; prop: string; tone: 'ink' | 'blue' | 'amber' | 'green' }[] = [
          { y: 22, name: 'A-DIMS', prop: '標註文字・細實線 0.18', tone: 'green' },
          { y: 60, name: 'A-DOOR', prop: '門窗設備・中實線 0.30', tone: 'amber' },
          { y: 98, name: 'A-WALL', prop: '結構牆體・粗實線 0.50', tone: 'blue' },
          { y: 136, name: 'A-GRID', prop: '中心軸網・細鏈線 0.18', tone: 'ink' },
        ];
        for (const ly of layers) {
          s += polygon(
            [[42, ly.y + 16], [174, ly.y], [268, ly.y + 20], [136, ly.y + 36]],
            { tone: ly.tone, fill: ly.tone, soft: true, w: 1.6 },
          );
          s += text(280, ly.y + 22, `${ly.name}：${ly.prop}`, { tone: ly.tone, size: 10.5, weight: 'bold' });
        }
        // Vertical projection dashed guide lines
        s += line(136, 58, 136, 178, { tone: 'muted', dash: 'dot', w: 1.2 });
        s += arrow(155, 174, 155, 198, { tone: 'red', w: 2, label: '疊合成完整施工圖', labelPos: 'end', labelOffset: [10, 4], labelSize: 10.5 });

        // Right bottom: ByLayer & 4 Layer switches box
        s += box(320, 140, 232, 74, [
          '圖層四大控制開關與鐵律',
          '• 燈泡(關) / 太陽(凍結)：隱藏不顯示',
          '• 鎖頭(鎖護)：看得到但防誤刪修改',
          '• 印表機(禁印)：參考軸線不出圖',
          '★ 顏色/線型/線寬全設 ByLayer！',
        ], { tone: 'violet', size: 10 });
        return svg(564, 224, s);
      })(),
      takeaways: [
        '物件屬性維持 ByLayer（隨圖層）後，只需更改圖層設定即可一次調整數百條牆線或標註的顏色與線寬。',
        '圖層「鎖護（Lock）」適合保護已定案的結構柱心軸網，既可鎖點對齊又可防止誤選刪除。',
      ],
    },
  ],

  'bim-concepts': [
    {
      concept: 'CDE 共通資料環境與 IFC／BCF 協同工作流',
      kind: 'diagram',
      title: 'ISO 19650 共通資料環境（CDE）四區狀態閘門與 OpenBIM（IFC / BCF）協同交換圖',
      caption: '跨專業團隊於 ISO 19650 共通資料環境中依四區狀態閘門控管單一真實版本，並以開放格式 IFC 交換模型、BCF 追蹤碰撞議題。',
      svg: (() => {
        let s = '';
        // 4 CDE stage boxes with approval gates
        s += flow(14, 22, [
          ['① WIP 工作區', '各專業獨立建模', '建築/結構/機電'],
          ['② Shared 共享區', '跨專業套圖協調', '碰撞檢查與審查'],
          ['③ Published 發布', '業主核定施工版', '發包算量與施工'],
          ['④ Archive 歸檔區', '竣工歷程與稽核', '移交 FM 維運'],
        ], { w: 120, h: 74, gap: 18, tones: ['amber', 'blue', 'green', 'violet'], size: 10.5 });

        // Gate badges above arrows
        s += pill(143, 14, '核查閘門', 'ink', 9.5);
        s += pill(281, 14, '業主核准', 'green', 9.5);
        s += pill(419, 14, '版本留存', 'violet', 9.5);

        // Bottom: OpenBIM IFC vs BCF comparison cards
        s += box(14, 114, 260, 86, [
          'IFC（開放建築資料模型格式）',
          '• 跨軟體（Revit / Archicad / Tekla）互通',
          '• 同時攜帶「3D 幾何形狀 + 元件屬性參數」',
          '• 避免專案被單一商用軟體格式鎖死',
        ], { tone: 'blue', size: 10.5 });

        s += box(288, 114, 260, 86, [
          'BCF（BIM 協同議題溝通格式）',
          '• 輕量 XML：僅傳視角、元件 GUID 與留言',
          '• 管線碰撞報告不重傳整包數百 MB 模型',
          '• 點擊 BCF 卡片立即跳轉至衝突 3D 位置',
        ], { tone: 'red', size: 10.5 });
        return svg(562, 212, s);
      })(),
      takeaways: [
        'CDE（共通資料環境）透過 WIP → Shared → Published → Archive 狀態閘門，徹底終結「最終版_v3_真的最後.dwg」版本混亂。',
        'IFC 用於傳遞完整建築幾何與資訊；BCF 則專門輕量傳遞碰撞檢討視角與修改意見，兩者相輔相成。',
      ],
    },
  ],
};

export const mathCVisualsV103: TopicVisualMap = {
  'functions-graphs': [
    {
      concept: '實數系與根式運算：√(x²) = |x| 與分母有理化',
      kind: 'diagram',
      title: '√(x²) = |x|（非 x！）折線防錯圖、實數分類與共軛分母有理化速查圖',
      caption: '平方再開根號恆為非負值，故 √(x²) = |x|；當 x < 0 時結果為 −x（正數），絕不可直接把根號與平方消掉寫成 x！',
      svg: (() => {
        let s = '';
        // Left: Graph of y = sqrt(x^2) = |x| vs wrong y = x
        const f = frame([-3.4, 3.4], [-3.2, 3.6], { left: 34, top: 26, width: 222, height: 162 });
        s += axes(f, { xTicks: [-3, -2, -1, 1, 2, 3], yTicks: [-2, 1, 2, 3], xLabel: 'x', yLabel: 'y', grid: true });
        // Wrong negative branch y = x for x < 0
        s += line(f.X(-3), f.Y(-3), f.X(0), f.Y(0), { tone: 'red', dash: 'dash', w: 2 });
        // Correct y = |x|
        s += polyline([f.P(-3, 3), f.P(0, 0), f.P(3, 3)], { tone: 'blue', w: 2.8 });
        s += point(f, -2, 2, '(-2, 2)', { tone: 'blue', dx: -44, dy: -8, guides: true, size: 10.5 });
        s += point(f, -2, -2, '✕ 誤寫成 -2', { tone: 'red', dx: 6, dy: 6, size: 10 });
        s += text(f.X(1.7), f.Y(2.9), 'y = √(x²) = |x|', { tone: 'blue', size: 11, weight: 'bold' });

        // Right: Real number tree + Conjugate rationalization card
        s += box(284, 20, 266, 78, [
          '實數系 ℝ（數線上所有點）',
          '• 有理數 ℚ：可化分數 p/q（整數、有限/循環小數）',
          '• 無理數：不循環無限小數（√2, √3, π, e）',
        ], { tone: 'green', size: 10.5 });

        s += box(284, 110, 266, 86, [
          '分母有理化（配平方差共軛因式）',
          '1 / (√a − √b)  上下同乘 (√a + √b)',
          '= (√a + √b) / (a − b)',
          '雙重根號：√[(a+b) ± 2√(ab)] = √a ± √b (a>b)',
        ], { tone: 'violet', size: 10.5 });
        return svg(562, 210, s);
      })(),
      takeaways: [
        '遇見 √(a − b)² 先改寫成 |a − b|，判斷正負號後再脫去絕對值，永不落入負數陷阱。',
        '化簡雙重根號 √(A ± 2√B) 時，務必先確認內層根號前的係數恰好為 2，再找和為 A、積為 B 的兩數。',
      ],
    },
  ],

  'trigonometry': [
    {
      concept: '三角函數的圖形與週期：y = A sin(ωx + φ) + k 的四個參數',
      kind: 'diagram',
      title: '正弦波 y = A sin(ωx + φ) + k 四參數變換對照圖（振幅 |A|・週期 2π/|ω|・中線 k）',
      caption: '將基準波 y = sin x 變換為 y = 2 sin(2x) + 1：振幅倍增為 2、週期減半為 π、平衡中線向上平移 1 單位，值域由 [−1, 1] 變為 [−1, 3]。',
      svg: (() => {
        let s = '';
        const PI = Math.PI;
        const f = frame([0, 2.15 * PI], [-1.6, 3.6], { left: 46, top: 24, width: 324, height: 168 });
        s += axes(f, {
          xTicks: [PI / 2, PI, 1.5 * PI, 2 * PI],
          xTickLabel: (v) => (v < 2 ? 'π/2' : v < 4 ? 'π' : v < 5.5 ? '3π/2' : '2π'),
          yTicks: [-1, 1, 2, 3],
          xLabel: 'x',
          yLabel: 'y',
          grid: true,
        });
        // Baseline y = sin(x)
        s += curve(f, (x) => Math.sin(x), { from: 0, to: 2 * PI, tone: 'muted', dash: 'dash', w: 1.8 });
        // Midline y = 1
        s += line(f.X(0), f.Y(1), f.X(2 * PI), f.Y(1), { tone: 'amber', dash: 'center', w: 1.4 });
        // Transformed wave y = 2 sin(2x) + 1
        s += curve(f, (x) => 2 * Math.sin(2 * x) + 1, { from: 0, to: 2 * PI, tone: 'blue', w: 2.6 });

        // Amplitude marker at x = pi/4 (peak y=3, midline y=1)
        const xp = PI / 4;
        s += arrow(f.X(xp), f.Y(1), f.X(xp), f.Y(3), { tone: 'red', both: true, w: 1.8, head: 7 });
        s += text(f.X(xp) + 8, f.Y(2.1), '|A|=2', { tone: 'red', size: 10.5, weight: 'bold' });

        // Period marker between peaks x = pi/4 and x = 5pi/4
        s += dim(f.X(PI / 4), f.Y(3), f.X(5 * PI / 4), f.Y(3), '週期 T = 2π/2 = π', { offset: -14, tone: 'green', size: 10.5 });
        s += text(f.X(1.75 * PI), f.Y(-1.2), '原波 y=sin x', { tone: 'muted', size: 10, anchor: 'middle' });
        s += text(f.X(1.85 * PI), f.Y(1.25), '中線 k=1', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle' });

        // Right 4-parameter legend card
        s += box(392, 22, 162, 174, [
          '四參數快速解讀',
          '• 振幅 = |A|（最高−最低）/2',
          '• 週期 T = 2π / |ω|',
          '  （tan 週期為 π / |ω|）',
          '• 鉛直平移 = k（中線）',
          '• 最大值 = |A| + k = 3',
          '• 最小值 = −|A| + k = −1',
        ], { tone: 'blue', size: 10 });
        return svg(564, 212, s);
      })(),
      takeaways: [
        '週期只受 x 的係數 ω 影響（sin/cos 為 2π/|ω|，tan 為 π/|ω|），振幅 A 與上下平移 k 皆不影響週期。',
        '由圖形反求參數順序：先由最大／最小值求中線 k 與振幅 |A|，再量兩相鄰波峰距得週期 T 算出 ω。',
      ],
    },
  ],

  'vectors': [
    {
      concept: '分點公式與向量的線性組合',
      kind: 'diagram',
      title: '平面向量線性組合 OP = x·OA + y·OB 係數幾何區域與三點共線判定圖',
      caption: '將任意向量分解為兩不平行基底 OA、OB 的線性組合時，係數和 x + y = 1 代表終點 P 落在直線 AB 上，搭配非負條件即可鎖定線段、三角形或平行四邊形區域。',
      svg: (() => {
        let s = '';
        const ox = 56, oy = 172;
        const ax = 228, ay = 172; // OA
        const bx = 114, by = 60;  // OB
        const cx = ax + (bx - ox), cy = ay + (by - oy); // OA + OB

        // Parallelogram region (0<=x<=1, 0<=y<=1)
        s += polygon([[ox, oy], [ax, ay], [cx, cy], [bx, by]], { tone: 'amber', fill: 'amber', soft: true, w: 1.4, dash: 'dash' });
        // Triangle OAB region (x>=0, y>=0, x+y<=1)
        s += polygon([[ox, oy], [ax, ay], [bx, by]], { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });

        // Extended line AB (x + y = 1)
        s += line(bx - 22, by - 22, ax + 24, ay + 24, { tone: 'red', w: 2.2 });
        // Basis vectors OA, OB
        s += arrow(ox, oy, ax, ay, { tone: 'blue', w: 2.6, label: 'OA', labelOffset: [8, 4] });
        s += arrow(ox, oy, bx, by, { tone: 'green', w: 2.6, label: 'OB', labelOffset: [-26, -6] });
        // Internal division point P (m:n = 2:1 => t=2/3 from A to B => OP = 1/3 OA + 2/3 OB)
        const px = ax + (bx - ax) * 0.62, py = ay + (by - ay) * 0.62;
        s += arrow(ox, oy, px, py, { tone: 'red', w: 2.4 });
        s += dot(px, py, 4.5, 'red');
        s += text(px + 12, py - 8, 'P (x+y=1)', { tone: 'red', size: 10.5, weight: 'bold' });
        s += text(ox - 12, oy + 14, 'O', { tone: 'ink', size: 12, weight: 'bold' });
        s += text(132, 136, '△OAB', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(218, 96, '平行四邊形', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(262, 198, '直線 AB：x + y = 1', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'end' });

        // Right rules box
        s += box(316, 20, 236, 174, [
          'OP = x·OA + y·OB 區域速判',
          '• 三點 A, P, B 共線：x + y = 1',
          '• P 在線段 AB 上：x+y=1 且 x,y ≥ 0',
          '• P 在 △OAB 內：x≥0, y≥0, x+y≤1',
          '• P 在平行四邊形內：0≤x≤1, 0≤y≤1',
          '• 內分點 AP:PB = m:n ⇒',
          '  OP = [n/(m+n)]OA + [m/(m+n)]OB',
        ], { tone: 'blue', size: 10.5 });
        return svg(564, 210, s);
      })(),
      takeaways: [
        '只要檢驗出「同起點三向量」滿足 OP = x·OA + y·OB 且係數和 x + y = 1，立刻可判定 A、P、B 三點共線。',
        '求斜線段交點比例時，常將同一個向量 OP 以兩組不同共線條件各列一次，利用基底唯一性解出係數 x、y。',
      ],
    },
  ],

  'algebra': [
    {
      concept: '分式運算與部分分式分解',
      kind: 'diagram',
      title: '部分分式分解「蓋手指法（Heaviside 掩蓋法）」與三種分母拆解流程圖',
      caption: '分解相異一次因式分母之真分式時，欲求 A/(x−a) 的係數 A，只需用手遮住原分母的 (x−a) 並將 x = a 代入其餘部分即可一秒心算。',
      svg: (() => {
        let s = '';
        // Top equation banner
        s += box(16, 14, 530, 38, '範例：(5x − 1) / [(x − 1)(x + 2)]  =  A / (x − 1)  +  B / (x + 2)', { tone: 'blue', size: 12 });

        // Middle: Cover-up steps for A and B
        s += box(16, 64, 254, 72, [
          '求 A：蓋住分母 (x − 1)，代入 x = 1',
          'A = (5·1 − 1) / (1 + 2) = 4 / 3',
          '（免通分、免解聯立方程！）',
        ], { tone: 'green', size: 10.5 });
        s += box(292, 64, 254, 72, [
          '求 B：蓋住分母 (x + 2)，代入 x = −2',
          'B = (5·(−2) − 1) / (−2 − 1) = 11 / 3',
          '驗算：4/3 + 11/3 = 5（恰等於 x 係數）',
        ], { tone: 'amber', size: 10.5 });

        // Bottom: 3 Denominator forms
        s += flow(16, 148, [
          ['① 相異一次因式', 'A/(x−a) + B/(x−b)'],
          ['② 重根因式 (x−a)²', 'A/(x−a) + B/(x−a)²'],
          ['③ 不可約二次式', '(Bx+C) / (x²+px+q)'],
        ], { w: 164, h: 52, gap: 19, tones: ['blue', 'red', 'violet'], size: 10.5 });
        return svg(562, 214, s);
      })(),
      takeaways: [
        '做部分分式前必先檢查「分子次數 < 分母次數」（真分式）；若是假分式須先用多項式長除法化為商式加真分式。',
        '遇到重根分母 (x − a)² 時切記須逐次保留一次項與二次項兩項，不可漏掉 A/(x − a)。',
      ],
    },
  ],

  'lines-circles': [
    {
      concept: '斜率、斜角與直線方程式的四種形式',
      kind: 'diagram',
      title: '直線斜角 θ 與斜率 m = tan θ 四象態比較及平行／垂直快速設線圖',
      caption: '斜率 m = Δy/Δx = tan θ 刻畫直線傾斜程度：銳角斜率為正、鈍角斜率為負、水平線為 0、鉛直線斜率不存在，且兩垂直線斜率乘積恆為 −1。',
      svg: (() => {
        let s = '';
        const f = frame([-3.2, 3.2], [-2.6, 2.8], { left: 26, top: 22, width: 256, height: 174 });
        s += axes(f, { xTicks: [-2, -1, 1, 2], yTicks: [-2, -1, 1, 2], xLabel: 'x', yLabel: 'y', grid: true });
        // 4 slope lines
        s += line(f.X(-1.3), f.Y(-2.6), f.X(1.3), f.Y(2.6), { tone: 'blue', w: 2.3 });
        s += text(f.X(1.4), f.Y(2.3), 'm=2 (正陡)', { tone: 'blue', size: 10, weight: 'bold' });
        s += line(f.X(-2.8), f.Y(-1.4), f.X(2.8), f.Y(1.4), { tone: 'green', w: 2.1 });
        s += text(f.X(2.1), f.Y(1.45), 'm=½ (正緩)', { tone: 'green', size: 10, weight: 'bold' });
        s += line(f.X(-2.4), f.Y(2.4), f.X(2.4), f.Y(-2.4), { tone: 'amber', w: 2.2 });
        s += text(f.X(-2.5), f.Y(2.5), 'm=−1 (鈍角)', { tone: 'amber', size: 10, weight: 'bold' });
        s += line(f.X(-1.6), f.Y(-2.4), f.X(-1.6), f.Y(2.4), { tone: 'red', dash: 'dash', w: 2 });
        s += text(f.X(-1.6), f.Y(-2.55), '鉛直 m 無意義', { tone: 'red', size: 9.5, weight: 'bold', anchor: 'middle' });
        // Slope angle arc
        s += angle(f.X(0), f.Y(0), 26, 0, 63.4, 'θ', { tone: 'blue', size: 10.5, labelR: 37 });

        // Right card: 4 forms + parallel/perpendicular trick
        s += box(302, 18, 250, 182, [
          '直線四式與平行垂直速設',
          '• 點斜式：y − y₀ = m(x − x₀)',
          '• 斜截式：y = mx + b（b 為 y 截距）',
          '• 截距式：x/a + y/b = 1（a,b ≠ 0）',
          '• 一般式：ax + by + c = 0 ⇒ m = −a/b',
          '★ 平行線（同斜率）：ax + by + k = 0',
          '★ 垂直線（m₁m₂=−1）：bx − ay + k = 0',
        ], { tone: 'blue', size: 10.5 });
        return svg(564, 212, s);
      })(),
      takeaways: [
        '比較斜率大小須連同正負號判斷：在第一象限角越大斜率越大，跨過 90° 變負後反而是越陡越負（如 −3 < −1）。',
        '設與 ax + by + c = 0 垂直的直線，直接「係數互換、中間變號」寫成 bx − ay + k = 0 再代點求 k，連斜率都不用算。',
      ],
    },
  ],

  'sequences-series': [
    {
      concept: '等比級數：有限項和、複利與成長比較',
      kind: 'chart',
      title: '本金 10 萬元於年利率 6% 下「單利（等差）vs 複利（等比）」20 年本利和累積曲線',
      caption: '單利每年固定加息 0.6 萬元呈直線等差成長；複利每期以 1.06 倍利滾利呈等比指數曲線，20 年後總額高出單利超過 10 萬元。',
      svg: lineChart({
        w: 530,
        h: 266,
        x: { min: 0, max: 20, ticks: [0, 5, 10, 15, 20], label: '期數 n（年）' },
        y: { min: 8, max: 35, ticks: [10, 15, 20, 25, 30, 35], label: '本利和（萬元）' },
        series: [
          { name: '複利（等比 10×1.06ⁿ）', tone: 'blue', points: [[0, 10], [5, 13.38], [10, 17.91], [15, 23.97], [20, 32.07]], markers: true, smooth: true },
          { name: '單利（等差 10+0.6n）', tone: 'amber', points: [[0, 10], [5, 13], [10, 16], [15, 19], [20, 22]], dash: 'dash', markers: true },
        ],
        overlay: (f) =>
          arrow(f.X(20), f.Y(22), f.X(20), f.Y(32.07), { tone: 'red', both: true, w: 1.6, head: 7 }) +
          text(f.X(19.3), f.Y(27.2), '複利多 +10.07 萬', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'end' }),
      }),
      table: {
        headers: ['年數 n', '單利本利和（萬元）', '複利本利和（萬元）', '複利領先差額（萬元）'],
        rows: [
          ['第 0 年', '10.00', '10.00', '0.00'],
          ['第 5 年', '13.00', '13.38', '+0.38'],
          ['第 10 年', '16.00', '17.91', '+1.91'],
          ['第 15 年', '19.00', '23.97', '+4.97'],
          ['第 20 年', '22.00', '32.07', '+10.07'],
        ],
      },
      takeaways: [
        '定期定額每期存入固定金額 P 之終值，相當於公比 r = 1 + i 的有限項等比級數求和 S_n = a₁(rⁿ − 1)/(r − 1)。',
        '期初計息比期末計息多複利 1 期，寫題時務必先確認「年初存入」或「年底存入」以決定首項 a₁。',
      ],
    },
  ],

  'permutations-combinations': [
    {
      concept: '排列組合綜合策略：先選後排、限制優先與扣除法',
      kind: 'diagram',
      title: '棋盤格捷徑路徑數（不盡相異物排列）與「扣除法（全體 − 經過禁點）」幾何圖解',
      caption: '由 A 走捷徑至 B 必走 4 步右、3 步上，總數為 C(7,3) = 35；欲求「不經過禁點 P」時，以全體扣掉「必經 P」的 18 條最快且不遺漏。',
      svg: (() => {
        let s = '';
        // 4x3 lattice grid: x in [0..4], y in [0..3]
        const gx = (i: number) => 42 + i * 56;
        const gy = (j: number) => 176 - j * 46;
        for (let i = 0; i <= 4; i++) s += line(gx(i), gy(0), gx(i), gy(3), { tone: 'grid', w: 1.4 });
        for (let j = 0; j <= 3; j++) s += line(gx(0), gy(j), gx(4), gy(j), { tone: 'grid', w: 1.4 });

        // Highlight one sample shortest path passing through P(2,2)
        s += polyline([[gx(0), gy(0)], [gx(1), gy(0)], [gx(2), gy(0)], [gx(2), gy(2)], [gx(3), gy(2)], [gx(4), gy(2)], [gx(4), gy(3)]], { tone: 'blue', w: 2.2, dash: 'dash' });

        // Nodes A(0,0), P(2,2), B(4,3)
        s += dot(gx(0), gy(0), 5, 'green'); s += text(gx(0) - 12, gy(0) + 14, 'A(0,0)', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += dot(gx(4), gy(3), 5, 'blue'); s += text(gx(4) + 14, gy(3) - 8, 'B(4,3)', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += circle(gx(2), gy(2), 9, { tone: 'red', fill: 'red', soft: true, w: 2 });
        s += text(gx(2), gy(2) + 4, '✕', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(gx(2) + 14, gy(2) - 10, '禁點 P(2,2)', { tone: 'red', size: 10, weight: 'bold' });

        // Pascal sums for avoiding P (quick node counts)
        const avoidCounts: [number, number, number][] = [
          [1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1],
          [0, 1, 1], [1, 1, 2], [2, 1, 3], [3, 1, 4], [4, 1, 5],
          [0, 2, 1], [1, 2, 3], [3, 2, 4], [4, 2, 9],
          [0, 3, 1], [1, 3, 4], [2, 3, 4], [3, 3, 8], [4, 3, 17],
        ];
        for (const [i, j, v] of avoidCounts) {
          if (i === 4 && j === 3) {
            s += text(gx(i) - 14, gy(j) - 8, String(v), { tone: 'violet', size: 11, weight: 'bold', anchor: 'end' });
          } else {
            s += text(gx(i) - 6, gy(j) - 5, String(v), { tone: 'muted', size: 9.5, anchor: 'end' });
          }
        }
        s += text(154, 202, '數字為「避開 P」逐點相加累加數（右下角 A → 右上角 B = 17）', { tone: 'muted', size: 9.5, anchor: 'middle' });

        // Right strategy card
        s += box(302, 20, 250, 178, [
          '反面扣除法 vs 綜合三大策略',
          '① 全體捷徑：7! / (4!3!) = 35',
          '② 必經 P(2,2)：',
          '   A→P [4!/(2!2!)] × P→B [3!/(2!1!)]',
          '   = 6 × 3 = 18',
          '③ 不經 P = 35 − 18 = 17 條！',
          '★ 通則：正面分類多改用「反面扣除」',
          '★ 有特殊條件「限制優先、先選後排」',
        ], { tone: 'violet', size: 10.5 });
        return svg(564, 212, s);
      })(),
      takeaways: [
        '遇見「至少一個」「不得同時」「不經過某點」等字眼，優先檢驗反面事件是否更單純，以扣除法秒解。',
        '不規則缺角棋盤無法直接套組合公式時，直接在網格交點使用「左鄰＋下鄰」逐點加法最穩不出錯。',
      ],
    },
  ],

  'trig-applications': [
    {
      concept: '極式的乘除與極坐標',
      kind: 'diagram',
      title: '複數極式相乘「長度相乘 r₁r₂、輻角相加 θ₁+θ₂」幾何旋轉縮放圖',
      caption: '在複數平面上，兩複數相乘的幾何本質即「伸縮 r 倍＋逆時針旋轉 θ 角」；相除則是「長度相除、輻角相減」。',
      svg: (() => {
        let s = '';
        const ox = 86, oy = 180, sc = 46;
        // Complex plane axes
        s += arrow(34, oy, 290, oy, { tone: 'ink', w: 1.4, label: 'Re (實軸)', labelOffset: [-2, 16], labelSize: 10.5 });
        s += arrow(ox, 200, ox, 16, { tone: 'ink', w: 1.4, label: 'Im (虛軸)', labelOffset: [8, 4], labelSize: 10.5 });

        // Concentric scale arcs for r = 1, 2, 3
        for (const r of [1, 2, 3]) {
          const [x1, y1] = polar(ox, oy, r * sc, 0);
          const [x2, y2] = polar(ox, oy, r * sc, 90);
          s += path(`M${x1},${y1} A${r * sc},${r * sc} 0 0 0 ${x2},${y2}`, { tone: 'grid', dash: 'dot', w: 1 });
        }

        // z1: r=2, 30 deg
        const [x1, y1] = polar(ox, oy, 2 * sc, 30);
        s += arrow(ox, oy, x1, y1, { tone: 'blue', w: 2.4 });
        s += dot(x1, y1, 4, 'blue');
        s += text(x1 + 8, y1 + 4, 'z₁ (r₁=2, 30°)', { tone: 'blue', size: 10.5, weight: 'bold' });

        // z2: r=1.5, 45 deg
        const [x2, y2] = polar(ox, oy, 1.5 * sc, 45);
        s += arrow(ox, oy, x2, y2, { tone: 'green', w: 2.4 });
        s += dot(x2, y2, 4, 'green');
        s += text(x2 + 10, y2 - 4, 'z₂ (r₂=1.5, 45°)', { tone: 'green', size: 10.5, weight: 'bold' });

        // z1 * z2: r=3, 75 deg
        const [xp, yp] = polar(ox, oy, 3 * sc, 75);
        s += arrow(ox, oy, xp, yp, { tone: 'red', w: 2.8 });
        s += dot(xp, yp, 4.5, 'red');
        s += text(xp + 8, yp - 4, 'z₁·z₂ (r=3, 75°)', { tone: 'red', size: 11, weight: 'bold' });

        // Angle arcs
        s += angle(ox, oy, 34, 0, 30, '30°', { tone: 'blue', size: 9.5, labelR: 46 });
        s += angle(ox, oy, 56, 30, 75, '+45°', { tone: 'red', size: 9.5, labelR: 70 });

        // Right summary box
        s += box(314, 22, 240, 174, [
          '複數極式與極坐標核心公式',
          '• 轉換：x = r cos θ,  y = r sin θ',
          '  r = √(x²+y²),  tan θ = y/x',
          '• 極式乘法：長度 r₁r₂、輻角 θ₁ + θ₂',
          '  (r₁r₂)[cos(θ₁+θ₂) + i sin(θ₁+θ₂)]',
          '• 極式除法：長度 r₁/r₂、輻角 θ₁ − θ₂',
          '  (r₁/r₂)[cos(θ₁−θ₂) + i sin(θ₁−θ₂)]',
          '★ 乘以 i = 逆時針旋轉 90°',
        ], { tone: 'violet', size: 10 });
        return svg(566, 212, s);
      })(),
      takeaways: [
        '標準極式必滿足三個條件：① r > 0 ② 實部配 cos、虛部配 +i sin ③ 兩角同為 θ。',
        '若題目出現 cos θ − i sin θ 或 sin θ + i cos θ，必先用負角或餘角轉換成標準極式再做乘除與乘冪。',
      ],
    },
  ],

  'exponents-logarithms': [
    {
      concept: '指數律與有理數指數：從 aⁿ 到 a^(p/q)',
      kind: 'diagram',
      title: '指數推廣四階段演進（正整數 → 零與負數 → 有理分數根式）與底數限制圖',
      caption: '為使指數律 aᵐ·aⁿ = aᵐ⁺ⁿ 一路成立，數學逐步推廣出零指數、負指數與分數根式指數，而每次推廣皆須相應收緊底數 a 的範圍條件。',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['① 正整數 aⁿ', '連乘 n 次', '底數 a ∈ ℝ'],
          ['② 零與負指數', 'a⁰=1, a⁻ⁿ=1/aⁿ', '底數 a ≠ 0'],
          ['③ 分數指數', 'a^(p/q) = ᵠ√(aᵖ)', '底數 a > 0'],
          ['④ 實數指數 aˣ', '平滑單調曲線', '恆正 aˣ > 0'],
        ], { w: 120, h: 74, gap: 18, tones: ['blue', 'green', 'amber', 'violet'], size: 10.5 });

        // Bottom: Numeric examples & classic pitfalls
        s += box(14, 110, 260, 86, [
          '分數與負指數秒算實例',
          '• 2⁻³ = 1 / 2³ = 1/8（取倒數，不是 −8！）',
          '• 8^(2/3) = (³√8)² = 2² = 4（先開根再乘方）',
          '• (1/4)^(−3/2) = 4^(3/2) = (√4)³ = 8',
        ], { tone: 'blue', size: 10.5 });

        s += box(288, 110, 260, 86, [
          '指數律適用防雷警示',
          '✕ 陷阱：(−2)² = 4 ⇒ (−2)^(2×½) ≠ (−2)¹',
          '✓ 規則：底數為負時，分數指數律會失效！',
          '★ 遇分數次方或指數方程，先確認底數 a > 0',
        ], { tone: 'red', size: 10.5 });
        return svg(562, 210, s);
      })(),
      takeaways: [
        '計算分數指數 a^(p/q) 時，「先開 q 次方根、再乘 p 次方」數字較小且不易算錯。',
        '負指數代表「取倒數」而非負號，因此只要底數 a > 0，無論指數正負，結果 aˣ 永遠大於 0。',
      ],
    },
  ],

  'space-vectors': [
    {
      concept: '空間向量：運算、內積、夾角與正射影',
      kind: 'diagram',
      title: '空間長方體坐標點 P(a, b, c) 對三坐標平面與三坐標軸之投影及距離幾何圖',
      caption: '空間點 P(a, b, c) 到三坐標平面的距離只看「缺少的那一個坐標絕對值」；到三坐標軸的距離則看「另外兩坐標平方和開根號」。',
      svg: (() => {
        let s = '';
        // Oblique 3D projection: y right, z up, x down-left
        const P3 = oblique(116, 134, 28, 0.65, 220);
        const O = P3(0, 0, 0);
        const Ax = P3(4.2, 0, 0), Ay = P3(0, 5.4, 0), Az = P3(0, 0, 4.2);
        s += arrow(O[0], O[1], Ax[0], Ax[1], { tone: 'muted', w: 1.4, label: 'x', labelOffset: [-10, 12] });
        s += arrow(O[0], O[1], Ay[0], Ay[1], { tone: 'muted', w: 1.4, label: 'y', labelOffset: [8, 4] });
        s += arrow(O[0], O[1], Az[0], Az[1], { tone: 'muted', w: 1.4, label: 'z', labelOffset: [8, 2] });

        // Cuboid vertices for P(a=2.6, b=3.8, c=3.0)
        const a = 2.6, b = 3.8, c = 3.0;
        const pA = P3(a, 0, 0), pB = P3(0, b, 0), pC = P3(0, 0, c);
        const pAB = P3(a, b, 0), pAC = P3(a, 0, c), pBC = P3(0, b, c);
        const pP = P3(a, b, c);

        // Cuboid dashed edges
        for (const [u, v] of [[pA, pAB], [pB, pAB], [pA, pAC], [pC, pAC], [pB, pBC], [pC, pBC], [pAC, pP], [pBC, pP]]) {
          s += line(u[0], u[1], v[0], v[1], { tone: 'blue', dash: 'dash', w: 1.2 });
        }
        // Highlight vertical drop P -> P_xy (dist to xy-plane = |c|)
        s += line(pP[0], pP[1], pAB[0], pAB[1], { tone: 'green', w: 2.2 });
        s += text(pP[0] + 10, (pP[1] + pAB[1]) / 2, '|c|', { tone: 'green', size: 11, weight: 'bold' });
        // Highlight perpendicular P -> z-axis (dist to z-axis = sqrt(a^2+b^2))
        s += line(pP[0], pP[1], pC[0], pC[1], { tone: 'amber', w: 2.2 });
        s += text((pP[0] + pC[0]) / 2, (pP[1] + pC[1]) / 2 - 8, '√(a²+b²)', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle' });
        // Space vector OP
        s += arrow(O[0], O[1], pP[0], pP[1], { tone: 'red', w: 2.8 });
        s += dot(pP[0], pP[1], 4.5, 'red');
        s += text(pP[0] + 8, pP[1] - 6, 'P(a, b, c)', { tone: 'red', size: 11, weight: 'bold' });
        s += dot(pAB[0], pAB[1], 3.5, 'green');
        s += text(pAB[0] + 8, pAB[1] + 10, 'P_xy(a,b,0)', { tone: 'green', size: 9.5, weight: 'bold' });

        // Right comparison card
        s += box(308, 18, 246, 184, [
          '空間點 P(a, b, c) 距離與向量速查',
          '• 到原點 O 距離：√(a² + b² + c²)',
          '• 到 xy 平面距離：|c|（看缺的坐標）',
          '• 到 z 軸距離：√(a² + b²)（非 |c|！）',
          '• 空間內積：u·v = x₁x₂ + y₁y₂ + z₁z₂',
          '• 夾角餘弦：cos θ = (u·v)/(|u||v|)',
          '• 正射影長：|u·v| / |v|',
        ], { tone: 'blue', size: 10.5 });
        return svg(566, 214, s);
      })(),
      takeaways: [
        '常考辨析：點 P(3, 4, 12) 到 xy 平面的距離是 12，但到 z 軸的距離是 √(3² + 4²) = 5，兩者切勿搞混。',
        '空間向量正射影公式與平面向量完全一致，僅多出第三分量 z₁z₂ 與 z²。',
      ],
    },
  ],

  'matrices': [
    {
      concept: '矩陣乘法的三個「不一定」',
      kind: 'diagram',
      title: '矩陣乘法與實數代數三大反例對照圖（不交換・零因子・展開公式不成立）',
      caption: '矩陣乘法不滿足實數的交換律與消去律，兩個非零矩陣相乘可能得到零矩陣，展開 (A + B)² 時更不可合併成 2AB。',
      svg: (() => {
        let s = '';
        // 3 counterexample cards
        s += box(14, 16, 170, 134, [
          '① 不一定交換 (AB ≠ BA)',
          'A=[1 0; 0 0], B=[0 1; 0 0]',
          'AB = [0 1; 0 0]',
          'BA = [0 0; 0 0]',
          '⇒ AB ≠ BA！',
        ], { tone: 'red', size: 10.5 });

        s += box(196, 16, 170, 134, [
          '② 非零相乘可得零矩陣',
          'A=[1 0; 0 0] ≠ O',
          'B=[0 0; 1 0] ≠ O',
          'AB = [0 0; 0 0] = O',
          '⇒ 消去律 AB=AC 失效！',
        ], { tone: 'amber', size: 10.5 });

        s += box(378, 16, 170, 134, [
          '③ 乘法公式須保留順序',
          '(A + B)²',
          '= A² + AB + BA + B²',
          '✕ 不可寫成 A²+2AB+B²',
          '（除非題目保證 AB=BA）',
        ], { tone: 'violet', size: 10.5 });

        // Bottom strip: What DOES hold
        s += box(14, 162, 534, 48, [
          '✓ 矩陣乘法仍成立的基本運算律',
          '結合律 (AB)C = A(BC)　・　分配律 A(B+C) = AB + AC　・　單位方陣 AI = IA = A',
        ], { tone: 'green', size: 10.5 });
        return svg(562, 222, s);
      })(),
      takeaways: [
        '僅當兩方陣可交換（例如其中一方為單位矩陣 I、零矩陣 O 或互為反方陣）時，才可套用 (A+B)² = A²+2AB+B²。',
        '由 AB = AC 想消去左方的 A，必須確認 det(A) ≠ 0（存在反方陣 A⁻¹）並由「左側」同乘 A⁻¹。',
      ],
    },
  ],

  'linear-programming': [
    {
      concept: '同側異側判別式：判斷兩點在直線同一邊還是被直線隔開',
      kind: 'diagram',
      title: '直線 L: x + y − 3 = 0 正負半平面與兩點同側（乘積 > 0）／異側（乘積 < 0）判別圖',
      caption: '將兩點坐標分別代入直線左式 L(x, y) = ax + by + c：同號（乘積 > 0）代表位於直線同側，異號（乘積 < 0）代表分居異側且連線必與直線相交。',
      svg: (() => {
        let s = '';
        const f = frame([-0.8, 4.8], [-0.8, 4.2], { left: 36, top: 22, width: 256, height: 176 });
        // Shaded half-planes for L: x + y - 3 = 0
        // Positive side (x+y > 3): triangle/poly upper-right
        s += area([f.P(-0.8, 3.8), f.P(-0.8, 4.2), f.P(4.8, 4.2), f.P(4.8, -0.8), f.P(3.8, -0.8)], 'blue', true);
        // Negative side (x+y < 3): lower-left
        s += area([f.P(-0.8, -0.8), f.P(3.8, -0.8), f.P(-0.8, 3.8)], 'red', true);

        s += axes(f, { xTicks: [1, 2, 3, 4], yTicks: [1, 2, 3, 4], xLabel: 'x', yLabel: 'y', grid: true });
        // Boundary line x + y = 3
        s += line(f.X(-0.6), f.Y(3.6), f.X(3.6), f.Y(-0.6), { tone: 'ink', w: 2.4 });
        s += text(f.X(1.7), f.Y(1.9), 'L: x+y−3=0', { tone: 'ink', size: 10.5, weight: 'bold', rotate: -34 });

        // Points A(3, 2), B(4, 1) on positive side; C(0.5, 0.5) on negative side
        s += line(f.X(3), f.Y(2), f.X(4), f.Y(1), { tone: 'green', w: 2 });
        s += line(f.X(3), f.Y(2), f.X(0.5), f.Y(0.5), { tone: 'red', dash: 'dash', w: 2 });
        s += point(f, 3, 2, 'A(3,2) L=+2', { tone: 'blue', dx: -24, dy: -12, size: 10 });
        s += point(f, 4, 1, 'B(4,1) L=+2', { tone: 'blue', dx: -52, dy: 16, size: 10 });
        s += point(f, 0.5, 0.5, 'C(½,½) L=−2', { tone: 'red', dx: 8, dy: 12, size: 10 });

        // Right rules box
        s += box(312, 20, 240, 178, [
          '同側異側與線段相交判別',
          '設 L(x,y) = ax + by + c',
          '• 同側（不相交）：',
          '  L(P) · L(Q) > 0（同正或同負）',
          '• 異側（線段穿過 L）：',
          '  L(P) · L(Q) < 0（一正一負）',
          '• 線段 PQ 與 L 相交（含端點）：',
          '  L(P) · L(Q) ≤ 0！',
        ], { tone: 'blue', size: 10.5 });
        return svg(564, 212, s);
      })(),
      takeaways: [
        '將直線整理成 x 係數為正（a > 0）時，右側半平面恆為正（L > 0）、左側半平面恆為負（L < 0）。',
        '題目問「直線與線段 AB 相交」時，切記端點落在直線上也算相交，條件必須包含等號 L(A)·L(B) ≤ 0。',
      ],
    },
  ],

  'geometry': [
    {
      concept: '拋物線：焦點、準線、正焦弦',
      kind: 'diagram',
      title: '拋物線 y² = 4cx 幾何構造詳圖（焦距 |c|・準線 x = −c・正焦弦長 |4c|・PF = PD）',
      caption: '拋物線上任意點 P 至焦點 F 的距離恆等於至準線 L 的垂直距離（PF = PD）；過焦點垂直對稱軸之正焦弦長度恰為標準式係數 |4c|。',
      svg: (() => {
        let s = '';
        // Parabola y^2 = 4cx with c = 1.2 => x = y^2 / 4.8
        const c = 1.2;
        const f = frame([-2.2, 4.4], [-3.4, 3.4], { left: 32, top: 20, width: 266, height: 178 });
        s += axes(f, { xTicks: [-1, 1, 2, 3, 4], yTicks: [-3, -2, -1, 1, 2, 3], xLabel: 'x', yLabel: 'y', grid: true });
        // Directrix x = -c
        s += line(f.X(-c), f.Y(-3.3), f.X(-c), f.Y(3.3), { tone: 'red', dash: 'dash', w: 2 });
        s += text(f.X(-c) - 6, f.Y(2.8), '準線 x=−c', { tone: 'red', size: 10, weight: 'bold', anchor: 'end' });

        // Parabola curve via paramCurve (y = t, x = t^2 / (4c))
        s += paramCurve(f, (t) => (t * t) / (4 * c), (t) => t, -3.2, 3.2, { tone: 'blue', w: 2.6 });

        // Latus rectum (正焦弦) at x = c, y in [-2c, 2c]
        s += line(f.X(c), f.Y(-2 * c), f.X(c), f.Y(2 * c), { tone: 'green', w: 2.4 });
        s += dot(f.X(c), f.Y(2 * c), 3.5, 'green');
        s += dot(f.X(c), f.Y(-2 * c), 3.5, 'green');
        s += text(f.X(c) + 8, f.Y(-1.8), '正焦弦長 |4c|', { tone: 'green', size: 10, weight: 'bold' });

        // Focus F(c, 0) & Vertex V(0, 0)
        s += point(f, c, 0, 'F(c,0)', { tone: 'red', dx: 6, dy: 14, size: 10.5 });
        s += point(f, 0, 0, 'V', { tone: 'ink', dx: -14, dy: -8, size: 10.5 });

        // Defining property PF = PD at P(x=3.0, y=sqrt(4*1.2*3)=sqrt(14.4)=3.79 -> use y=2.8 => x=2.8^2/4.8=1.633, better y=3.0 => x=1.875)
        const py = 2.8, px = (py * py) / (4 * c);
        s += line(f.X(px), f.Y(py), f.X(-c), f.Y(py), { tone: 'amber', w: 2 });
        s += line(f.X(px), f.Y(py), f.X(c), f.Y(0), { tone: 'amber', w: 2 });
        s += rightAngle(f.X(-c), f.Y(py), 0, -90, 8, 'amber');
        s += dot(f.X(-c), f.Y(py), 3.5, 'amber');
        s += point(f, px, py, 'P (PF=PD)', { tone: 'amber', dx: 6, dy: -6, size: 10 });

        // Right card: 4 orientations
        s += box(314, 20, 238, 178, [
          '標準拋物線四開口速判',
          '• 誰是一次項，對稱軸就平行該軸！',
          '• y² = 4cx：c>0 開右、c<0 開左',
          '• x² = 4cy：c>0 開上、c<0 開下',
          '• 頂點到焦點距 = 頂點到準線距 = |c|',
          '• 焦點到準線距 = 2|c|',
          '• 正焦弦長 = |4c|（直接讀一次項係數）',
        ], { tone: 'blue', size: 10.5 });
        return svg(564, 212, s);
      })(),
      takeaways: [
        '標準式係數 4c 的絕對值直接就是正焦弦長；除以 4 即得頂點到焦點的有向距離 c。',
        '凡題目出現拋物線上點到焦點距離（焦半徑），立即轉換為該點到準線的水平／鉛直距離即可免開根號秒解。',
      ],
    },
  ],

  'calculus': [
    {
      concept: '函數的極限與連續',
      kind: 'diagram',
      title: '函數連續三條件與三種不連續型態（可去孔洞・跳躍斷裂・無窮漸近）視覺對照圖',
      caption: '函數在 x = a 連續必須同時滿足「函數值存在、雙邊極限存在、且極限等於函數值」三條件，缺一即形成孔洞、跳躍或無窮不連續。',
      svg: (() => {
        let s = '';
        // 3 panels side by side
        // Panel 1: Removable discontinuity (hole)
        s += box(14, 12, 168, 24, '① 可去不連續（空心孔洞）', { tone: 'amber', size: 10.5 });
        const f1 = frame([-0.4, 3.2], [-0.4, 3.2], { left: 26, top: 44, width: 146, height: 106 });
        s += axes(f1, { xTicks: [1.5], xTickLabel: () => 'a', yTicks: [], origin: true });
        s += curve(f1, (x) => 0.45 * x + 1.1, { from: 0, to: 3, tone: 'blue', w: 2.3 });
        s += node(f1.X(1.5), f1.Y(1.775), 4.5, 'blue');
        s += dot(f1.X(1.5), f1.Y(2.6), 4, 'red');
        s += text(98, 168, '極限存在，但 lim ≠ f(a)', { tone: 'amber', size: 10, weight: 'bold', anchor: 'middle' });

        // Panel 2: Jump discontinuity
        s += box(194, 12, 168, 24, '② 跳躍不連續（左右斷裂）', { tone: 'red', size: 10.5 });
        const f2 = frame([-0.4, 3.2], [-0.4, 3.2], { left: 206, top: 44, width: 146, height: 106 });
        s += axes(f2, { xTicks: [1.5], xTickLabel: () => 'a', yTicks: [], origin: true });
        s += line(f2.X(0.1), f2.Y(1.0), f2.X(1.5), f2.Y(1.0), { tone: 'blue', w: 2.4 });
        s += line(f2.X(1.5), f2.Y(2.4), f2.X(3.0), f2.Y(2.4), { tone: 'blue', w: 2.4 });
        s += dot(f2.X(1.5), f2.Y(1.0), 4, 'blue');
        s += node(f2.X(1.5), f2.Y(2.4), 4.5, 'blue');
        s += line(f2.X(1.5), f2.Y(1.0), f2.X(1.5), f2.Y(2.4), { tone: 'red', dash: 'dot', w: 1.4 });
        s += text(278, 168, '左極限 ≠ 右極限（極限無）', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });

        // Panel 3: Infinite discontinuity
        s += box(374, 12, 168, 24, '③ 無窮不連續（漸近發散）', { tone: 'violet', size: 10.5 });
        const f3 = frame([-0.4, 3.2], [-2.8, 2.8], { left: 386, top: 44, width: 146, height: 106 });
        s += axes(f3, { xTicks: [1.5], xTickLabel: () => 'a', yTicks: [], origin: true });
        s += line(f3.X(1.5), f3.Y(-2.7), f3.X(1.5), f3.Y(2.7), { tone: 'red', dash: 'dash', w: 1.5 });
        s += curve(f3, (x) => 0.45 / (x - 1.5), { from: 0.1, to: 1.32, tone: 'violet', w: 2.3 });
        s += curve(f3, (x) => 0.45 / (x - 1.5), { from: 1.68, to: 3.0, tone: 'violet', w: 2.3 });
        s += text(458, 168, '分母為 0 趨近 ±∞', { tone: 'violet', size: 10, weight: 'bold', anchor: 'middle' });

        s += pill(278, 198, '連續三條件：① f(a) 有定義　② 左極限 = 右極限　③ lim_{x→a} f(x) = f(a)', 'green', 10.5);
        return svg(556, 220, s);
      })(),
      takeaways: [
        '雙邊極限只看「逼近 x = a 附近的值」，完全不管 x = a 該點有沒有空洞；但「連續」則要求該點補滿且等於極限。',
        '分段函數檢查連續性時，必在交界點分別計算左極限、右極限與該點函數值，三者相等才連續。',
      ],
    },
    {
      concept: '導數就是瞬時變化率：位置、速度與加速度',
      kind: 'chart',
      title: '鉛直上拋運動 s(t) = 20t − 5t² 與速度 v(t) = s′(t)、加速度 a(t) = v′(t) 微分連動圖',
      caption: '將高度函數 s(t) 微分一次得瞬時速度 v(t) = 20 − 10t、再微分一次得重力加速度 a(t) = −10；當 v(t) 過零點（t = 2 s）恰對應最高點 20 m。',
      svg: lineChart({
        w: 534,
        h: 274,
        x: { min: 0, max: 4, ticks: [0, 1, 2, 3, 4], label: '時間 t（秒）' },
        y: { min: -22, max: 24, ticks: [-20, -10, 0, 10, 20], label: '數值（m、m/s、m/s²）' },
        series: [
          { name: '位置 s(t)=20t−5t² (m)', tone: 'blue', points: [[0, 0], [0.5, 8.75], [1, 15], [1.5, 18.75], [2, 20], [2.5, 18.75], [3, 15], [3.5, 8.75], [4, 0]], smooth: true, markers: true },
          { name: '速度 v(t)=20−10t (m/s)', tone: 'green', points: [[0, 20], [1, 10], [2, 0], [3, -10], [4, -20]], markers: true },
          { name: '加速度 a(t)=−10 (m/s²)', tone: 'red', points: [[0, -10], [4, -10]], dash: 'dash' },
        ],
        overlay: (f) =>
          line(f.X(0), f.Y(0), f.X(4), f.Y(0), { tone: 'ink', w: 1.1 }) +
          line(f.X(2), f.Y(-20), f.X(2), f.Y(20), { tone: 'amber', dash: 'dot', w: 1.6 }) +
          dot(f.X(2), f.Y(20), 4.5, 'blue') +
          dot(f.X(2), f.Y(0), 4.5, 'green') +
          text(f.X(2.08), f.Y(20.6), '最高點 s=20 (v=0)', { tone: 'blue', size: 10.5, weight: 'bold' }) +
          text(f.X(2.08), f.Y(2.2), '轉折點 v(2)=0', { tone: 'green', size: 10, weight: 'bold' }),
      }),
      table: {
        headers: ['時間 t (s)', '高度 s(t) (m)', '瞬時速度 v(t) (m/s)', '加速度 a(t) (m/s²)', '物理運動狀態'],
        rows: [
          ['t = 0', '0', '+20', '−10', '地面以初速 20 m/s 鉛直上拋'],
          ['t = 1', '15', '+10', '−10', '上升中但速度漸減'],
          ['t = 2', '20（最高）', '0（駐點）', '−10', '達最高點瞬間靜止轉向'],
          ['t = 3', '15', '−10', '−10', '加速向下墜落'],
          ['t = 4', '0', '−20', '−10', '落回原拋出高度'],
        ],
      },
      takeaways: [
        '位置微分得速度、速度微分得加速度：v(t) > 0 表正向移動，v(t) = 0 往往對應位置極值（最高點或折返點）。',
        '平均速度是割線斜率 Δs/Δt，瞬時速度是切線斜率 ds/dt，兩者在時間區間縮為零時重合。',
      ],
    },
  ],

  'integration': [
    {
      concept: '無窮等比級數收斂門檻 |r| < 1 與循環小數秒轉分數',
      kind: 'diagram',
      title: '無窮等比級數幾何面積收斂（½ + ¼ + ⅛ + … = 1）與收斂區間 |r| < 1 數線圖',
      caption: '將邊長 1 的單位正方形依序對半分割，無窮塊面積總和恰填滿整個正方形 1；無窮等比級數唯獨公比落在開區間 −1 < r < 1 內才收斂。',
      svg: (() => {
        let s = '';
        // Left: Unit square partitioned recursively: 1/2 + 1/4 + 1/8 + 1/16 + ... = 1
        const sx = 24, sy = 24, L = 160;
        s += rect(sx, sy, L, L, { tone: 'ink', fill: 'paper', w: 2 });
        // 1/2 left half
        s += rect(sx, sy, L / 2, L, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 });
        s += text(sx + L / 4, sy + L / 2 + 5, '1/2', { tone: 'blue', size: 14, weight: 'bold', anchor: 'middle' });
        // 1/4 top-right
        s += rect(sx + L / 2, sy, L / 2, L / 2, { tone: 'green', fill: 'green', soft: true, w: 1.5 });
        s += text(sx + 0.75 * L, sy + L / 4 + 5, '1/4', { tone: 'green', size: 13, weight: 'bold', anchor: 'middle' });
        // 1/8 bottom-right left half
        s += rect(sx + L / 2, sy + L / 2, L / 4, L / 2, { tone: 'amber', fill: 'amber', soft: true, w: 1.5 });
        s += text(sx + 0.625 * L, sy + 0.75 * L + 4, '1/8', { tone: 'amber', size: 11.5, weight: 'bold', anchor: 'middle' });
        // 1/16 top of remaining
        s += rect(sx + 0.75 * L, sy + L / 2, L / 4, L / 4, { tone: 'violet', fill: 'violet', soft: true, w: 1.4 });
        s += text(sx + 0.875 * L, sy + 0.625 * L + 4, '1/16', { tone: 'violet', size: 9.5, weight: 'bold', anchor: 'middle' });
        // 1/32 & ...
        s += rect(sx + 0.75 * L, sy + 0.75 * L, L / 8, L / 4, { tone: 'red', fill: 'red', soft: true, w: 1.2 });
        s += text(sx + 0.92 * L, sy + 0.91 * L, '…', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += text(sx + L / 2, 202, 'S = (1/2) / (1 − 1/2) = 1', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });

        // Right top: Number line for |r| < 1
        s += text(384, 28, '無窮等比級數收斂範圍：−1 < r < 1（不含端點！）', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
        s += arrow(222, 62, 544, 62, { tone: 'muted', w: 1.6, label: 'r', labelOffset: [4, -8] });
        // Convergent segment (-1, 1)
        const rM1 = 310, r0 = 384, rP1 = 458;
        s += line(rM1, 62, rP1, 62, { tone: 'green', w: 4.5 });
        s += node(rM1, 62, 5, 'red');
        s += node(rP1, 62, 5, 'red');
        s += dot(r0, 62, 3, 'ink');
        s += text(rM1, 82, '−1 (震盪發散)', { tone: 'red', size: 9.5, weight: 'bold', anchor: 'middle' });
        s += text(r0, 82, '0', { tone: 'muted', size: 10, anchor: 'middle' });
        s += text(rP1, 82, '+1 (加總發散)', { tone: 'red', size: 9.5, weight: 'bold', anchor: 'middle' });
        s += text(r0, 50, '✓ 收斂：S = a₁ / (1 − r)', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });

        // Right bottom: Repeating decimal conversion card
        s += box(220, 102, 330, 96, [
          '循環小數秒轉分數（本質即無窮等比級數）',
          '• 0.2323… = 23/100 + 23/100² + … = 23/99',
          '• 0.12323… = (123 − 1) / 990 = 61 / 495',
          '口訣：分母「循環幾位寫幾個 9、不循環補 0」',
          '　　　分子 = 全部數字 − 不循環部分',
        ], { tone: 'violet', size: 10 });
        return svg(562, 214, s);
      })(),
      takeaways: [
        '區分「數列收斂」與「級數收斂」：等比數列 r = 1 會收斂到常數，但無窮等比級數在 r = 1（且 a₁ ≠ 0）會無窮累加發散！',
        '凡含變數 x 的無窮等比級數問收斂範圍，一律解 −1 < r(x) < 1，若首項本身可為 0 須另外補驗 a₁ = 0。',
      ],
    },
  ],
};
