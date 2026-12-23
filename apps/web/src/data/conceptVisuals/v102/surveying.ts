import type { TopicVisualMap } from '../types';
import {
  angle, arrow, box, circle, dim, dot, flow, ground, line, lineChart,
  path, pill, polygon, polyline, rect, rightAngle, svg, text,
} from '../kit';

/** V10.2 測量實習新增 20 幅專業教學向量圖解與數據圖表 */
export const surveyingVisualsV102: TopicVisualMap = {
  'surveying-fundamentals': [
    {
      concept: '系統誤差、偶然誤差與錯誤三辨析',
      kind: 'diagram',
      title: '測量三種偏差（錯誤、系統誤差、偶然誤差）辨識與消除對策流程圖',
      caption: '粗差必重測、系統誤差必靠公式改正或對稱觀測消去、唯有偶然誤差能藉由多測取平均與平差縮小。',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['錯誤（人為粗差）', '看錯尺／記錯位', '不可參與平差！', '唯一解：剔除重測'],
          ['系統誤差（定誤差）', '尺長／溫度／i角', '多測無法消除！', '公式改正・正倒鏡'],
          ['偶然誤差（隨機）', '估讀極限／微風', '正負常態分布', '多測平均 (×1/√n)'],
        ], { w: 162, h: 102, gap: 18, tones: ['red', 'amber', 'green'], size: 11.5 });
        return svg(542, 142, s);
      })(),
      takeaways: [
        '系統誤差具有固定符號與累積性，重複測 100 次也無法自然抵銷。',
        '偶然誤差隨觀測次數平方根遞減，精度提高 2 倍須多測 4 倍次數。',
      ],
    },
    {
      concept: '準確度（Accuracy）與精密度（Precision）靶心判定法',
      kind: 'diagram',
      title: '準確度（近真值）vs 精密度（集中度）靶心三態對照圖',
      caption: '高精密度只表示偶然誤差小；若存在未改正之尺長系統誤差，數據雖極集中仍會偏離靶心（低準確度）。',
      svg: (() => {
        let s = '';
        const targets: { cx: number; title: string; sub: string; tone: 'green' | 'amber' | 'red'; pts: [number, number][] }[] = [
          { cx: 96, title: '高精密・高準確', sub: '無系統偏、偶然小', tone: 'green', pts: [[94, 88], [98, 92], [95, 93], [99, 89], [96, 90]] },
          { cx: 274, title: '高精密・低準確', sub: '藏系統誤差（尺不準）', tone: 'amber', pts: [[294, 68], [298, 72], [295, 74], [300, 70], [296, 71]] },
          { cx: 452, title: '低精密・低準確', sub: '操作不穩、離散大', tone: 'red', pts: [[428, 74], [474, 66], [442, 118], [482, 108], [438, 92]] },
        ];
        for (const t of targets) {
          s += circle(t.cx, 90, 52, { tone: 'grid', w: 1.3 });
          s += circle(t.cx, 90, 32, { tone: 'muted', w: 1.2 });
          s += circle(t.cx, 90, 12, { tone: t.tone, fill: t.tone, soft: true, w: 1.4 });
          for (const [x, y] of t.pts) s += dot(x, y, 3.6, 'red');
          s += text(t.cx, 160, t.title, { tone: t.tone, size: 12, weight: 'bold', anchor: 'middle' });
          s += text(t.cx, 176, t.sub, { tone: 'muted', size: 11, anchor: 'middle' });
        }
        return svg(548, 192, s);
      })(),
      takeaways: [
        '精密度評估重複觀測的離散程度；準確度評估與真值的接近程度。',
        '高準確度必同時要求消除系統誤差並具備高精密度。',
      ],
    },
    {
      concept: '測量常用數學：小角度換算 206265" 與橫向偏差估算',
      kind: 'diagram',
      title: '小角度公式（ρ″ = 206265″）橫向偏差 Δs 與短邊對中效應幾何圖',
      caption: '極小角誤差 Δθ″ 在距離 D 處造成橫向偏移 Δs = D·(Δθ″/206265″)；反之同樣 5 mm 對中偏心在短邊會造成更嚴重測角誤差。',
      svg: (() => {
        let s = '';
        s += line(52, 120, 404, 120, { tone: 'ink', w: 2 });
        s += line(52, 120, 404, 72, { tone: 'red', w: 2, dash: 'dash' });
        s += dot(52, 120, 4.5, 'ink');
        s += angle(52, 120, 74, 0, 8, 'Δθ″', { tone: 'amber', labelR: 96 });
        s += dim(404, 72, 404, 120, 'Δs = D·Δθ″/206265″', { offset: 52, tone: 'red' });
        s += dim(52, 126, 404, 126, '觀測距離 D', { offset: 22, tone: 'blue' });
        s += text(52, 144, '測站 O', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(548, 172, s);
      })(),
      takeaways: [
        '100 m 距離偏移 1 mm 對應約 2 秒角誤差，考場可直接當心算基準。',
        '導線測邊越短，對中偏心誤差引發的角誤差越大，短邊尤須精對中。',
      ],
    },
  ],
  'distance-and-angle': [
    {
      concept: '鋼卷尺尺長改正的「量距 vs 放樣」正負號黃金反轉法則',
      kind: 'diagram',
      title: '「尺太長（ℓ > ℓ₀）」時量距改正（＋）與現場放樣改正（−）反轉對照圖',
      caption: '同一把偏長的卷尺：量測實地固定兩點時讀數會偏小故須加回（＋）；依圖放樣定距時拉出的實地太長故尺面須往回減（−）。',
      svg: (() => {
        let s = '';
        s += box(16, 14, 244, 126, ['情境 1：量距（已知兩點求實距）', '尺子本身變長 → 刻度變稀疏', '讀數比真實距離「小」', '實長改正 C_L 為正（＋加回）'], { tone: 'blue', size: 11.5 });
        s += arrow(264, 77, 294, 77, { tone: 'amber', both: true, w: 2 });
        s += box(298, 14, 246, 126, ['情境 2：放樣（依設計釘實地距）', '照偏長刻度拉出 → 實地會過長', '尺面讀數必須刻意「往回減」', '放樣讀數改正為負（−扣回）'], { tone: 'red', size: 11.5 });
        s += pill(280, 162, '必背口訣：尺太長「量加放減」、尺太短「量減放加」', 'green', 12);
        return svg(560, 186, s);
      })(),
      takeaways: [
        '高溫熱膨脹相當於鋼尺變長（尺太長），同樣遵守「量加放減」。',
        '傾斜改正 C_g = −h²/(2S) 與懸垂改正於量距時恆為負值。',
      ],
    },
    {
      concept: '經緯儀正倒鏡消差清單',
      kind: 'diagram',
      title: '經緯儀正倒鏡（盤左／盤右平均）可消誤差 vs 不可消誤差分類圖',
      caption: '正倒鏡平均能徹底抵銷視準軸、橫軸、偏心與指標差，但對直立軸傾斜（未整平）與對中偏心完全無效！',
      svg: (() => {
        let s = '';
        s += box(16, 16, 250, 134, ['✓ 正倒鏡平均「可完全消除」', '1. 視準軸誤差 (CC ⊥ HH)', '2. 橫軸傾斜誤差 (HH ⊥ VV)', '3. 水平度盤偏心差', '4. 垂直度盤指標差'], { tone: 'green', size: 11.5 });
        s += box(284, 16, 256, 134, ['✕ 正倒鏡平均「無法消除」', '1. 直立軸傾斜（氣泡未居中！）', '2. 測站對中偏心誤差', '3. 標桿立偏（目標偏心）', '4. 隨機偶然讀數誤差'], { tone: 'red', size: 11.5 });
        return svg(556, 168, s);
      })(),
      takeaways: [
        '垂直角天頂距正倒鏡理論和 Z_L + Z_R = 360°，偏離量一半即指標差。',
        '正倒鏡消不掉直立軸傾斜，故開測前務必完成三腳螺旋精平。',
      ],
    },
    {
      concept: '電子測距（EDM）稜鏡加常數三點法測定',
      kind: 'diagram',
      title: '三點共線法率定全測站稜鏡加常數 K = D_AC − (D_AB + D_BC)',
      caption: '於平坦直線依序設 A、B、C 三點分測三段距離，由 (D_AB+K)+(D_BC+K)=D_AC+K 瞬間解出加常數 K。',
      svg: (() => {
        let s = '';
        s += line(52, 92, 488, 92, { tone: 'ink', w: 2.2 });
        for (const [x, lbl] of [[68, 'A'], [250, 'B'], [470, 'C']] as [number, string][]) {
          s += dot(x, 92, 5, 'blue');
          s += text(x, 114, lbl, { tone: 'blue', size: 13, weight: 'bold', anchor: 'middle' });
        }
        s += dim(68, 92, 250, 92, 'D_AB + K', { offset: -28, tone: 'green' });
        s += dim(250, 92, 470, 92, 'D_BC + K', { offset: -28, tone: 'green' });
        s += dim(68, 92, 470, 92, '總段 D_AC + K', { offset: 42, tone: 'red' });
        s += pill(270, 168, '稜鏡加常數 K = 全段 D_AC − (左段 D_AB + 右段 D_BC)', 'violet', 12);
        return svg(542, 192, s);
      })(),
      takeaways: [
        '加常數 K 與測線距離無關（常見 0 mm 或 −30 mm）；乘常數才與距離成正比。',
        '口訣「全段減兩分段」，正負號自然正確無須硬背。',
      ],
    },
  ],
  'elevation-and-leveling': [
    {
      concept: '兩樁法（Peg Test）檢校水準儀視準軸誤差',
      kind: 'diagram',
      title: '水準儀兩樁法（木樁檢驗法）：等距站求真高差、不等距站定 i 角斜率',
      caption: '第 1 站架正中央（d₁=d₂）消除 i 角誤差得真實高差；第 2 站移近 A 端測得偏斜量，除以距離差 (d_far−d_near) 得斜率。',
      svg: (() => {
        let s = '';
        // Station 1
        s += box(16, 12, 240, 24, '第 1 站：等距站（d = d → 得真高差）', { tone: 'green', size: 11.5 });
        s += line(36, 118, 240, 118, { tone: 'muted', w: 1.5 });
        s += line(52, 54, 52, 118, { tone: 'ink', w: 3 }); s += text(52, 134, 'A', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += line(224, 54, 224, 118, { tone: 'ink', w: 3 }); s += text(224, 134, 'B', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += line(52, 74, 224, 74, { tone: 'green', dash: 'dash', w: 1.4 });
        s += line(138, 74, 52, 62, { tone: 'red', w: 1.6 });
        s += line(138, 74, 224, 62, { tone: 'red', w: 1.6 });
        s += dot(138, 74, 4, 'blue');
        s += text(138, 156, '兩側誤差等大相抵 ⇒ ΔH_true = b₁ − f₁', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        // Station 2
        s += box(282, 12, 260, 24, '第 2 站：近 A 站（求 i 角斜率並校正）', { tone: 'red', size: 11.5 });
        s += line(302, 118, 522, 118, { tone: 'muted', w: 1.5 });
        s += line(322, 54, 322, 118, { tone: 'ink', w: 3 }); s += text(322, 134, 'A', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += line(504, 54, 504, 118, { tone: 'ink', w: 3 }); s += text(504, 134, 'B', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
        s += line(322, 78, 504, 78, { tone: 'green', dash: 'dash', w: 1.4 });
        s += line(352, 78, 504, 56, { tone: 'red', w: 2 });
        s += dot(352, 78, 4, 'blue');
        s += text(414, 156, '視線斜率 = 誤差差 ÷ (d_far − d_near)', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(556, 174, s);
      })(),
      takeaways: [
        '平時水準測量保持「前後視距約略相等」即可自動消除視準軸 i 角與球氣差。',
        '校正遠尺讀數時須乘以「遠尺自身視距」，不可誤乘距離差。',
      ],
    },
    {
      concept: '水準路線閉合差平差與雙重算術檢核',
      kind: 'diagram',
      title: '附合水準路線累計距離比例平差示意圖（改正號與閉合差相反）',
      caption: '總閉合差 W_h = H_測 − H_已知，各中間站點改正數按「起點至該點累計距離比」乘以 −W_h 配賦。',
      svg: (() => {
        let s = '';
        s += line(44, 120, 496, 120, { tone: 'muted', dash: 'dash', w: 1.4 });
        s += polyline([[44, 120], [186, 108], [344, 96], [496, 84]], { tone: 'red', w: 2.2 });
        const pts: [number, number, string, string][] = [
          [44, 120, 'A (已知)', '改正 0'],
          [186, 108, 'S1 (4 km)', '−W·4/12'],
          [344, 96, 'S2 (8 km)', '−W·8/12'],
          [496, 84, 'B (12 km)', '−W (全改)'],
        ];
        for (const [x, y, name, corr] of pts) {
          s += dot(x, y, 4.5, 'red');
          s += dot(x, 120, 4, 'green');
          if (y < 118) s += arrow(x, y + 4, x, 116, { tone: 'blue', w: 1.8 });
          s += text(x, 140, name, { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
          s += text(x, y - 10, corr, { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        }
        s += text(270, 32, '平差線（改正後）緊密閉合於已知終點 B 高程', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' });
        return svg(546, 160, s);
      })(),
      takeaways: [
        '先做算術檢核 ΣBS − ΣFS = H_末 − H_首，無計算錯誤才進行平差。',
        '求某點平差後高程時，務必加上自起點至該點的「累計改正數」。',
      ],
    },
    {
      concept: '方格水準土方挖填計算與「面積不均方格」加權陷阱',
      kind: 'diagram',
      title: '等大方格角點權數（1/2/3/4）vs 不等面積方格獨立計算對照圖',
      caption: '全格等大時可用角點被共用次數當權重（內點×4、邊點×2、角點×1）；遇不等面積相鄰格則必逐格算完再加總。',
      svg: (() => {
        let s = '';
        // Left: 2x2 equal grid
        s += box(16, 12, 224, 24, '等大方格網：角點權數法', { tone: 'blue', size: 11.5 });
        for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) s += rect(52 + c * 74, 52 + r * 58, 74, 58, { tone: 'blue', fill: 'blue', soft: true });
        const wts: [number, number, string][] = [
          [52, 52, '×1'], [126, 52, '×2'], [200, 52, '×1'],
          [52, 110, '×2'], [126, 110, '×4'], [200, 110, '×2'],
          [52, 168, '×1'], [126, 168, '×2'], [200, 168, '×1'],
        ];
        for (const [x, y, w] of wts) {
          s += dot(x, y, 4, w === '×4' ? 'red' : w === '×2' ? 'amber' : 'green');
          s += text(x + 8, y - 4, w, { tone: w === '×4' ? 'red' : 'ink', size: 11, weight: 'bold' });
        }
        // Right: uneven grid
        s += box(282, 12, 252, 24, '不等格（如 115-2-7）：逐格分算', { tone: 'red', size: 11.5 });
        s += rect(302, 58, 124, 102, { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += rect(426, 58, 68, 102, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += text(364, 112, 'A₁ = 400 m²', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(460, 112, 'A₂=200', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(408, 184, 'V = A₁·h̄₁ + A₂·h̄₂（禁直接 6 點平均！）', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        return svg(552, 198, s);
      })(),
      takeaways: [
        '正高差為挖方、負高差為填方；平衡高程 = 基準高 + 淨土方 ÷ 總面積。',
        '面積不同之相鄰方格共用角點不可簡單等權平均。',
      ],
    },
  ],
  'instrument-setup': [
    {
      concept: '經緯儀四大幾何軸線條件與校正順序',
      kind: 'diagram',
      title: '經緯儀四大幾何軸（VV、LL、HH、CC）三大垂直檢核條件立體示意圖',
      caption: '校正必由下而上：先確保水準管軸 LL ⊥ 直立軸 VV，再校視準軸 CC ⊥ 橫軸 HH，最後確保橫軸 HH ⊥ 直立軸 VV。',
      svg: (() => {
        let s = '';
        // Vertical axis VV
        s += line(184, 24, 184, 200, { tone: 'blue', w: 2.6 });
        s += text(192, 34, '直立軸 VV', { tone: 'blue', size: 12, weight: 'bold' });
        // Horizontal trunnion axis HH
        s += line(76, 106, 292, 106, { tone: 'green', w: 2.6 });
        s += text(286, 98, '橫軸 HH', { tone: 'green', size: 12, weight: 'bold', anchor: 'end' });
        // Collimation axis CC (oblique)
        s += line(124, 152, 244, 60, { tone: 'red', w: 2.6 });
        s += text(248, 56, '視準軸 CC', { tone: 'red', size: 12, weight: 'bold' });
        // Plate level LL
        s += line(124, 166, 244, 166, { tone: 'amber', w: 2.6 });
        s += text(250, 170, '水準管軸 LL', { tone: 'amber', size: 12, weight: 'bold' });
        s += rightAngle(184, 106, 0, 90, 10, 'ink');
        s += rightAngle(184, 166, 0, 90, 10, 'amber');
        s += box(332, 30, 206, 148, ['校正先後鐵律（由下而上）', '1. LL ⊥ VV（改半法精平）', '2. 十字絲豎絲 ⊥ HH', '3. CC ⊥ HH（1/4 法）', '4. HH ⊥ VV（高低標法）', '5. 垂直度盤指標歸零'], { tone: 'violet', size: 11.5 });
        return svg(552, 214, s);
      })(),
      takeaways: [
        '三大核心正交關係：LL⊥VV、CC⊥HH、HH⊥VV。',
        '調整水準管軸 LL⊥VV 一律使用「改半法」（腳螺絲調半、校正螺絲調半）。',
      ],
    },
    {
      concept: '三腳螺旋精平操作與光學／雷射對中聯動步驟',
      kind: 'diagram',
      title: '三腳螺旋「兩步精平法（平行 AB → 轉 90° 調 C）」與左手大拇指法則',
      caption: '步驟一將管水準管平行 A、B 兩螺絲同步對轉居中；步驟二旋轉照準部 90° 單獨微調第三螺絲 C 居中即告精平。',
      svg: (() => {
        let s = '';
        // Step 1
        s += box(16, 12, 240, 24, '步驟 1：管氣泡平行 A–B（同步對轉）', { tone: 'blue', size: 11.5 });
        s += polygon([[136, 56], [68, 162], [204, 162]], { tone: 'muted', dash: 'dash', w: 1.4 });
        s += circle(136, 56, 14, { tone: 'muted', fill: 'paper', w: 1.6 }); s += text(136, 60, 'C', { tone: 'muted', size: 12, anchor: 'middle' });
        s += circle(68, 162, 14, { tone: 'blue', fill: 'blue', soft: true, w: 2 }); s += text(68, 166, 'A', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += circle(204, 162, 14, { tone: 'blue', fill: 'blue', soft: true, w: 2 }); s += text(204, 166, 'B', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += rect(92, 118, 88, 16, { tone: 'green', fill: 'green', soft: true, rx: 8 });
        s += dot(136, 126, 5, 'green');
        s += text(136, 194, '氣泡跟著「左手大拇指」移動', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Step 2
        s += box(288, 12, 248, 24, '步驟 2：旋轉 90° 指向 C（單調 C）', { tone: 'green', size: 11.5 });
        s += polygon([[412, 56], [344, 162], [480, 162]], { tone: 'muted', dash: 'dash', w: 1.4 });
        s += circle(412, 56, 14, { tone: 'red', fill: 'red', soft: true, w: 2 }); s += text(412, 60, 'C', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
        s += circle(344, 162, 14, { tone: 'muted', fill: 'paper', w: 1.5 }); s += text(344, 166, 'A', { tone: 'muted', size: 12, anchor: 'middle' });
        s += circle(480, 162, 14, { tone: 'muted', fill: 'paper', w: 1.5 }); s += text(480, 166, 'B', { tone: 'muted', size: 12, anchor: 'middle' });
        s += rect(404, 82, 16, 76, { tone: 'green', fill: 'green', soft: true, rx: 8 });
        s += dot(412, 120, 5, 'green');
        s += text(412, 194, '再微鬆中心螺旋平移精對中即完工', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(552, 212, s);
      })(),
      takeaways: [
        '伸縮腳架負責「圓盒氣泡粗平」；三腳螺旋負責「管水準氣泡精平」。',
        '平移對中完成後，務必再次檢視管氣泡有無微偏。',
      ],
    },
  ],
  'indirect-distance-elevation': [
    {
      concept: '傾斜視距公式',
      kind: 'diagram',
      title: '傾斜視線豎尺視距幾何推導（為何斜距乘 cosα、水平距乘 cos²α）',
      caption: '第一次乘 cosα 將鉛直尺夾距 s 轉為垂直視線有效夾距得斜距 S；第二次再乘 cosα 投影至水平面得平距 D。',
      svg: (() => {
        let s = '';
        s += line(52, 178, 430, 178, { tone: 'ink', dash: 'dash', w: 1.5 });
        s += line(52, 178, 380, 74, { tone: 'blue', w: 2.4 });
        s += line(380, 32, 380, 178, { tone: 'ink', w: 3.5 });
        // Upper / lower stadia rays
        s += line(52, 178, 380, 42, { tone: 'red', dash: 'dot', w: 1.4 });
        s += line(52, 178, 380, 106, { tone: 'red', dash: 'dot', w: 1.4 });
        s += angle(52, 178, 72, 0, 18, 'α', { tone: 'amber', labelR: 88 });
        s += dim(388, 42, 388, 106, '尺夾距 s', { offset: 26, tone: 'red' });
        s += text(204, 114, '斜距 S = Ks·cos α', { tone: 'blue', size: 12, weight: 'bold', anchor: 'middle' });
        s += dim(52, 184, 380, 184, '水平距 D = S·cos α = Ks·cos²α', { offset: 18, tone: 'green' });
        return svg(504, 218, s);
      })(),
      takeaways: [
        '題目問斜距 S 乘一次 cosα；問水平距 D 乘兩次 cosα（cos²α）。',
        '視線垂直高差 V = ½ Ks sin 2α，別忘最終地面高差要加減儀高 i 與中絲 m。',
      ],
    },
    {
      concept: '兩差改正與三角高程',
      kind: 'chart',
      title: '地球曲率與大氣折光聯合改正量 C_cr = +0.0675 D² 隨距離增長曲線',
      caption: '曲率誤差 (+0.0785 D²) 與折光抵銷 (−0.011 D²) 合併為 +0.0675 D²，隨距離平方劇增（1 km 達 6.8 cm、3 km 逾 60 cm）。',
      svg: lineChart({
        w: 520, h: 260,
        x: { min: 0, max: 3, ticks: [0, 0.5, 1, 1.5, 2, 2.5, 3], label: '單向觀測距離 D (km)' },
        y: { min: 0, max: 75, ticks: [0, 15, 30, 45, 60, 75], label: '兩差改正量 C_cr (cm)' },
        series: [
          { name: '僅曲率改正 +7.85 D²', tone: 'red', dash: 'dash', smooth: true, points: [[0, 0], [0.5, 1.96], [1, 7.85], [1.5, 17.7], [2, 31.4], [2.5, 49.1], [3, 70.7]] },
          { name: '曲率＋折光聯合 +6.75 D²', tone: 'blue', smooth: true, markers: true, points: [[0, 0], [0.5, 1.69], [1, 6.75], [1.5, 15.2], [2, 27.0], [2.5, 42.2], [3, 60.8]] },
        ],
      }),
      table: {
        headers: ['觀測距離 D', '地球曲率差', '大氣折光差', '聯合兩差改正 C_cr'],
        rows: [
          ['100 m (0.1 km)', '+0.8 mm', '−0.1 mm', '+0.7 mm（短距可略）'],
          ['500 m (0.5 km)', '+1.96 cm', '−0.28 cm', '+1.69 cm'],
          ['1,000 m (1.0 km)', '+7.85 cm', '−1.10 cm', '+6.75 cm'],
          ['2,000 m (2.0 km)', '+31.4 cm', '−4.40 cm', '+27.0 cm'],
        ],
      },
      takeaways: [
        '距離 D 必以公里（km）代入 0.0675 D²，所得結果單位為公尺（m）。',
        '採「對向三角高程觀測」或「前後等距水準」可自動抵銷兩差。',
      ],
    },
    {
      concept: '雙高法與不可達高塔量測',
      kind: 'diagram',
      title: '雙高法與同線雙站測不可達高塔幾何推導圖',
      caption: '利用兩個不同仰角切出已知標尺段差 b 或退後基線長 L，免跨河即可精確反推水平距離 D 與建築總高。',
      svg: (() => {
        let s = '';
        s += ground(24, 512, 180);
        // Tower
        s += rect(418, 46, 36, 134, { tone: 'ink', fill: 'blue', soft: true, w: 2 });
        s += text(436, 36, '目標塔頂', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += line(52, 150, 418, 150, { tone: 'muted', dash: 'dash', w: 1.3 });
        s += line(76, 150, 418, 46, { tone: 'blue', w: 2 });
        s += line(236, 150, 418, 46, { tone: 'red', w: 2 });
        s += dot(76, 150, 4, 'blue'); s += dot(236, 150, 4, 'red');
        s += angle(76, 150, 48, 0, 17, 'α₂', { tone: 'blue', labelR: 62 });
        s += angle(236, 150, 36, 0, 30, 'α₁', { tone: 'red', labelR: 50 });
        s += dim(76, 186, 236, 186, '退後基線 L', { offset: 12, tone: 'green' });
        s += dim(462, 46, 462, 150, 'h', { offset: 12, tone: 'amber' });
        s += text(486, 168, '儀高 i', { tone: 'muted', size: 10.5 });
        s += pill(170, 38, 'h = L / (cot α₂ − cot α₁)，總高 H = h + i', 'violet', 11.5);
        return svg(536, 212, s);
      })(),
      takeaways: [
        '雙高法求距 D = (r₂−r₁)/(tanα₂−tanα₁)；雙站測塔高 h = L/(cotα₂−cotα₁)。',
        '算出視線以上高度 h 後，務必加回儀器高 i 才得塔頂相對地面總高。',
      ],
    },
  ],
  'traverse-surveying': [
    {
      concept: '閉合導線推算方位角 SOP',
      kind: 'diagram',
      title: '閉合導線反方位角轉換與順／逆時針內角推算法則圖解',
      caption: '從前邊正方位角 ±180° 得反方位角後，逆時針繞行（內角在左）加內角、順時針繞行（內角在右）減內角。',
      svg: (() => {
        let s = '';
        // Station A -> B -> C (CCW)
        s += arrow(92, 180, 92, 126, { tone: 'muted', w: 1.4, label: 'N' });
        s += arrow(262, 114, 262, 46, { tone: 'muted', w: 1.4, label: 'N' });
        s += line(92, 180, 262, 114, { tone: 'blue', w: 2.6 });
        s += line(262, 114, 174, 42, { tone: 'green', w: 2.6 });
        s += dot(92, 180, 4.5, 'ink'); s += text(82, 196, 'A', { tone: 'ink', size: 12, weight: 'bold' });
        s += dot(262, 114, 4.5, 'ink'); s += text(276, 118, 'B', { tone: 'ink', size: 12, weight: 'bold' });
        s += dot(174, 42, 4.5, 'ink'); s += text(164, 34, 'C', { tone: 'ink', size: 12, weight: 'bold' });
        s += angle(92, 180, 32, 22, 90, 'φ_AB', { tone: 'blue', labelR: 48 });
        s += angle(262, 114, 36, 140, 202, 'β_B', { tone: 'red', labelR: 50 });
        s += box(314, 38, 224, 134, ['推算下邊方位角三步', '1. 先平差全部內角至 (n−2)180°', '2. 反方位角 = φ_AB ± 180°', '3. 逆時針繞行：φ_BC = 反 + β_B', '   順時針繞行：φ_BC = 反 − β_B', '4. 超過 360° 減、負值加 360°'], { tone: 'violet', size: 11 });
        return svg(552, 208, s);
      })(),
      takeaways: [
        '推算方位角前務必先平差角度閉合差，否則誤差會逐站擴大。',
        '推完一整圈回到起始邊，方位角必與原始已知值完全一致（終極檢核）。',
      ],
    },
    {
      concept: '真北、磁北與製圖北（方格北）轉換與磁偏角計算',
      kind: 'diagram',
      title: '磁偏角西偏（W）與東偏（E）三射線圖解法：東加西減永不搞反',
      caption: '永遠畫出真北、磁北與測線三條射線：西偏時磁北在左邊，磁方位角較大，故真方位角 = 磁方位角 − 西偏角。',
      svg: (() => {
        let s = '';
        // West declination
        s += box(16, 12, 240, 24, '西偏 δ°W（台灣現況）：真 = 磁 − δ', { tone: 'blue', size: 11.5 });
        s += arrow(136, 186, 136, 56, { tone: 'ink', w: 2, label: '真北 N' });
        s += arrow(136, 186, 98, 62, { tone: 'red', w: 2, dash: 'dash', label: '磁北', labelOffset: [-34, -4] });
        s += arrow(136, 186, 232, 114, { tone: 'green', w: 2.5, label: '測線 AB' });
        s += angle(136, 186, 48, 90, 108, 'δ°W', { tone: 'red', labelR: 66 });
        s += angle(136, 186, 62, 37, 90, '真方位', { tone: 'blue', labelR: 82 });
        // East declination
        s += box(292, 12, 244, 24, '東偏 δ°E：真 = 磁 + δ', { tone: 'green', size: 11.5 });
        s += arrow(394, 186, 394, 56, { tone: 'ink', w: 2, label: '真北 N', labelOffset: [-42, 0] });
        s += arrow(394, 186, 434, 62, { tone: 'red', w: 2, dash: 'dash', label: '磁北' });
        s += arrow(394, 186, 504, 122, { tone: 'green', w: 2.5, label: '測線 AB' });
        s += angle(394, 186, 48, 72, 90, 'δ°E', { tone: 'red', labelR: 66 });
        s += angle(394, 186, 64, 30, 72, '磁方位', { tone: 'green', labelR: 84 });
        return svg(556, 204, s);
      })(),
      takeaways: [
        '口訣「磁轉真：東加西減」；若真轉磁則相反。',
        '切忌死背加減號，考場 5 秒畫出三射線草圖即 100% 正確。',
      ],
    },
  ],
  'coordinate-computation': [
    {
      concept: '坐標正算與反算四象限判讀',
      kind: 'diagram',
      title: '測量 (E, N) 四象限方位角反算羅盤圖（N 配 cos、E 配 sin）',
      caption: '測量方位角從正北 N 順時針起算，故 ΔN = L cos φ、ΔE = L sin φ；反算先求銳角 θ = tan⁻¹|ΔE/ΔN| 再依象限換算。',
      svg: (() => {
        let s = '';
        const cx = 160, cy = 114;
        s += arrow(cx, 206, cx, 22, { tone: 'ink', w: 1.6, label: '0° / 360° (+N)', labelOffset: [8, 4] });
        s += arrow(52, cy, 272, cy, { tone: 'ink', w: 1.6, label: '90° (+E)', labelOffset: [-6, -10] });
        s += circle(cx, cy, 74, { tone: 'grid', w: 1.3 });
        s += text(cx + 56, cy - 36, 'I (NE: +,+) φ = θ', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(cx + 58, cy + 44, 'II (SE: +,−) 180°−θ', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(cx - 60, cy + 44, 'III (SW: −,−) 180°+θ', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(cx - 60, cy - 36, 'IV (NW: −,+) 360°−θ', { tone: 'violet', size: 11, weight: 'bold', anchor: 'middle' });
        s += box(308, 42, 232, 134, ['測量正反算速查', '• 正算：ΔN = L·cos φ', '       ΔE = L·sin φ', '• 距離：L = √(ΔE² + ΔN²)', '• 銳角：θ = tan⁻¹|ΔE / ΔN|', '• 先判 ΔE, ΔN 符號再定象限'], { tone: 'blue', size: 11.5 });
        return svg(554, 218, s);
      })(),
      takeaways: [
        '測量與數學三角座標正好對調：測量北軸 N 乘 cos、東軸 E 乘 sin。',
        '象限判斷看 (ΔE, ΔN) 正負號，避免計算機 tan⁻¹ 給錯象限角。',
      ],
    },
    {
      concept: '單邊錯測定位法',
      kind: 'diagram',
      title: '導線單邊量距粗差診斷圖：閉合差向量必平行於出錯測邊',
      caption: '若角度閉合正常但位置閉合差超限，算出閉合差向量 (W_E, W_N) 方位角，即可直接鎖定方位角平行的那一邊回工地重測！',
      svg: (() => {
        let s = '';
        s += polyline([[74, 158], [160, 56], [308, 72], [292, 168], [108, 168]], { tone: 'blue', w: 2.4 });
        s += line(160, 56, 308, 72, { tone: 'red', w: 3.4 });
        s += text(234, 52, '出錯邊 BC（漏量一段！）', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += arrow(108, 168, 74, 158, { tone: 'red', w: 2.6, label: '閉合差 W', labelOffset: [-6, 18] });
        s += text(74, 146, 'A', { tone: 'ink', size: 12, weight: 'bold' });
        s += text(114, 184, 'A\'', { tone: 'red', size: 12, weight: 'bold' });
        s += box(334, 46, 208, 118, ['內業抓漏距兩步', '1. 算 φ_W = 方位角(W_E, W_N)', '2. 找出 φ_i ≈ φ_W (或差 180°)', '   的那條邊即為錯測邊！', '3. 該邊長誤差 ≈ 閉合差 W'], { tone: 'amber', size: 11.5 });
        return svg(556, 198, s);
      })(),
      takeaways: [
        '有明顯粗差時切忌強行平差，應先診斷並局重測該邊。',
        '閉合差方向平行於出錯邊，是導線內業極高效率的除錯技巧。',
      ],
    },
  ],
  'area-and-error': [
    {
      concept: '單次觀測中誤差 vs 平均值中誤差',
      kind: 'chart',
      title: '重複觀測次數 n 與平均值中誤差倍率 (1/√n) 遞減效率曲線',
      caption: '增加觀測次數可壓低平均值偶然誤差，但呈現邊際遞減：從 1 次增至 4 次誤差減半，再減半則需高達 16 次！',
      svg: lineChart({
        w: 520, h: 255,
        x: { min: 1, max: 16, ticks: [1, 2, 4, 9, 16], label: '等精度重複觀測次數 n' },
        y: { min: 0, max: 1.1, ticks: [0, 0.25, 0.5, 0.75, 1.0], label: '平均值中誤差比 m / s' },
        series: [{
          name: 'm / s = 1 / √n',
          tone: 'blue',
          smooth: true,
          markers: true,
          points: [[1, 1.0], [2, 0.707], [4, 0.5], [9, 0.333], [16, 0.25]],
        }],
        overlay: (f) =>
          text(f.X(4.3), f.Y(0.56), 'n=4 → 減半 (0.5s)', { tone: 'green', size: 11, weight: 'bold' }) +
          text(f.X(12.2), f.Y(0.32), 'n=16 → 剩 1/4 (0.25s)', { tone: 'red', size: 11, weight: 'bold' }),
      }),
      table: {
        headers: ['觀測次數 n', '單次中誤差分母', '平均值中誤差比 m/s', '精度提升倍率'],
        rows: [
          ['1 次', '—', '1.000', '1×（基準）'],
          ['4 次', 'n − 1 = 3', '0.500', '2×'],
          ['9 次', 'n − 1 = 8', '0.333', '3×'],
          ['16 次', 'n − 1 = 15', '0.250', '4×'],
        ],
      },
      takeaways: [
        '單次中誤差 s 分母用 (n−1)；平均值中誤差 m = s/√n 分母為 n(n−1)。',
        '所有殘差總和 Σv 恆為零，可用作算完第一步的秒速驗算。',
      ],
    },
    {
      concept: '誤差傳播定律實戰',
      kind: 'diagram',
      title: '誤差傳播定律四大常見運算（和差、倍數、多段、矩形面積）速查圖',
      caption: '兩獨立觀測量相減時誤差依然「平方相加」變大，絕不會互相減小！獨立 n 段相加則放大 √n 倍。',
      svg: (() => {
        let s = '';
        s += box(16, 18, 250, 58, ['獨立和差 Z = X ± Y', 'm_Z = √(m_X² + m_Y²)', '相減亦平方相加！'], { tone: 'blue', size: 11.5 });
        s += box(284, 18, 254, 58, ['常數倍數 Z = k · X', 'm_Z = |k| · m_X', '單一尺量倍數呈線性放大'], { tone: 'amber', size: 11.5 });
        s += box(16, 92, 250, 58, ['獨立 n 等段 L = Σ l_i', 'm_L = √n · m_l', '水準路線容許差 ∝ √K 由來'], { tone: 'green', size: 11.5 });
        s += box(284, 92, 254, 58, ['矩形面積 A = a · b', 'm_A = √[(b·m_a)² + (a·m_b)²]', '偏微分合成長寬誤差'], { tone: 'violet', size: 11.5 });
        return svg(554, 166, s);
      })(),
      takeaways: [
        '區分「同一量乘 n 倍（誤差 ×n）」與「獨立量測 n 次相加（誤差 ×√n）」。',
        '權重 p 與中誤差平方成反比（p ∝ 1/m²）。',
      ],
    },
    {
      concept: '鞋帶法（坐標法）與辛浦生 1/3 法則',
      kind: 'diagram',
      title: '辛浦生 1/3 法則不規則曲邊基地面積（偶數區間・係數 1-4-2-4-1）圖解',
      caption: '將曲邊基地沿基線等分為偶數個間距 d，量出垂直支距 h₀…h₄，依端點×1、奇數點×4、偶數內點×2 加權求面積。',
      svg: (() => {
        let s = '';
        s += line(52, 162, 436, 162, { tone: 'ink', w: 2 });
        const xs = [68, 156, 244, 332, 420];
        const hs = [72, 108, 92, 118, 66];
        const coefs = ['×1', '×4', '×2', '×4', '×1'];
        s += path(`M68,162 L68,${162 - hs[0]} C112,50 132,50 156,${162 - hs[1]} C200,56 216,74 244,${162 - hs[2]} C288,58 304,40 332,${162 - hs[3]} C376,48 396,88 420,${162 - hs[4]} L420,162 Z`, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        xs.forEach((x, i) => {
          s += line(x, 162, x, 162 - hs[i], { tone: i % 2 === 1 ? 'red' : 'blue', dash: 'dash', w: 1.5 });
          s += dot(x, 162 - hs[i], 3.8, i % 2 === 1 ? 'red' : 'blue');
          s += text(x, 162 - hs[i] - 10, `h_${i} (${coefs[i]})`, { tone: i % 2 === 1 ? 'red' : 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        });
        s += dim(68, 170, 156, 170, 'd', { offset: 12, tone: 'muted' });
        s += dim(156, 170, 244, 170, 'd', { offset: 12, tone: 'muted' });
        s += text(244, 204, 'A = (d/3)[h₀ + h₄ + 4(h₁ + h₃) + 2h₂]（區間數 n 必為偶數）', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        return svg(496, 218, s);
      })(),
      takeaways: [
        '辛浦生 1/3 法則區間數 n 必為偶數（如 n = 4, 6），口訣「1-4-2-4-2-…-4-1」。',
        '台灣面積換算：1 坪 ≈ 3.3058 m²；1 公頃 = 10,000 m² ≈ 3,025 坪。',
      ],
    },
  ],
};
