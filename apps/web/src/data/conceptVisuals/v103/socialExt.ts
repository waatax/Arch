import type { TopicVisualMap } from '../types';
import {
  arrow, barChart, box, circle, dim, dot, flow, ground, hatchRect,
  line, lineChart, path, pill, polygon, polyline, rect, svg, text, timeline,
} from '../kit';

/**
 * V10.3 社會領域（歷史 +6、地理 +6、公民 +6）與建築實務延伸（+7），共 25 幅主題向量圖解與數據圖表
 */

export const historyVisualsV103: TopicVisualMap = {
  'taiwan-history': [
    {
      concept: '四、日治中後期折衷主義、帝國冠帽與街屋立面演變',
      kind: 'diagram',
      title: '日治時期台灣街屋立面三階段演變：仿巴洛克牌樓 → 折衷主義 → 現代主義水平帶窗',
      caption: '1910–1940 年代台灣騎樓街屋立面隨結構材料（紅磚承重→RC 梁柱）與防空需求，由繁複巴洛克山牆轉向簡潔十三溝面磚水平立面。',
      svg: (() => {
        let s = '';
        s += pill(92, 22, '1910s 仿巴洛克牌樓', 'red', 11.5);
        s += pill(280, 22, '1920s 折衷／Art Deco', 'amber', 11.5);
        s += pill(468, 22, '1930s 現代主義 RC 街屋', 'blue', 11.5);
        // Facade 1: Baroque gable
        s += rect(34, 72, 116, 116, { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += path('M34,72 Q92,34 150,72', { tone: 'red', fill: 'red', soft: true, w: 1.8 });
        s += circle(92, 58, 7, { tone: 'amber', fill: 'paper', w: 1.4 });
        s += rect(54, 92, 24, 34, { tone: 'ink', fill: 'paper', w: 1.3 });
        s += rect(106, 92, 24, 34, { tone: 'ink', fill: 'paper', w: 1.3 });
        s += path('M46,188 L46,154 A16,16 0 0 1 78,154 L78,188', { tone: 'ink', fill: 'paper', w: 1.4 });
        s += path('M106,188 L106,154 A16,16 0 0 1 138,154 L138,188', { tone: 'ink', fill: 'paper', w: 1.4 });
        s += text(92, 206, '紅磚＋洗石子繁複山牆', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // Arrow 1->2
        s += arrow(158, 126, 212, 126, { tone: 'muted', w: 1.8, head: 7 });
        // Facade 2: Stepped Art Deco
        s += rect(222, 66, 116, 122, { tone: 'amber', fill: 'amber', soft: true, w: 1.6 });
        s += polygon([[246, 66], [246, 52], [268, 52], [268, 42], [292, 42], [292, 52], [314, 52], [314, 66]], { tone: 'amber', fill: 'amber', soft: true, w: 1.6 });
        s += rect(240, 86, 22, 44, { tone: 'ink', fill: 'paper', w: 1.3 });
        s += rect(270, 86, 20, 44, { tone: 'ink', fill: 'paper', w: 1.3 });
        s += rect(298, 86, 22, 44, { tone: 'ink', fill: 'paper', w: 1.3 });
        s += rect(236, 148, 88, 40, { tone: 'ink', fill: 'paper', w: 1.4 });
        s += text(280, 206, '幾何階梯女兒牆＋面磚', { tone: 'muted', size: 10.5, anchor: 'middle' });
        // Arrow 2->3
        s += arrow(346, 126, 400, 126, { tone: 'muted', w: 1.8, head: 7 });
        // Facade 3: Modernist RC ribbon window
        s += rect(410, 62, 116, 126, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += rect(418, 84, 100, 24, { tone: 'blue', fill: 'paper', w: 1.5 });
        s += line(444, 84, 444, 108, { tone: 'muted', w: 1 });
        s += line(470, 84, 470, 108, { tone: 'muted', w: 1 });
        s += line(496, 84, 496, 108, { tone: 'muted', w: 1 });
        s += line(410, 118, 526, 118, { tone: 'blue', w: 2.2 });
        s += rect(422, 140, 92, 48, { tone: 'ink', fill: 'paper', w: 1.4 });
        s += text(468, 206, '水平帶窗＋國防色溝面磚', { tone: 'muted', size: 10.5, anchor: 'middle' });
        s += ground(20, 540, 188);
        return svg(560, 224, s);
      })(),
      takeaways: [
        '立面裝飾由高凸浮雕山牆逐步簡化為幾何線腳與平屋頂水平雨庇，呼應 RC 結構普及。',
        '台灣騎樓（亭仔腳）貫穿三時期，提供遮陽避雨並串聯商業步行介面。',
      ],
    },
  ],
  'chinese-history': [
    {
      concept: '四、江南文人園林造景哲學與疊石理水工法',
      kind: 'diagram',
      title: '江南文人園林四大空間手法：障景、框景、借景與曲折理水平面示意圖',
      caption: '江南私家園林在有限基地內運用「欲揚先抑」的障景入口、漏窗框景與遠山借景，創造步移景異的深邃層次。',
      svg: (() => {
        let s = '';
        s += rect(24, 30, 512, 174, { tone: 'ink', fill: 'paper', w: 1.8 });
        // Entry & screen wall (障景)
        s += box(36, 134, 68, 54, ['入口', '月洞門'], { tone: 'amber', size: 11 });
        s += rect(126, 114, 16, 70, { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += text(134, 104, '太湖石障景', { tone: 'red', size: 10.5, anchor: 'middle', weight: 'bold' });
        // Winding water body (理水)
        s += path('M170,162 Q230,96 310,136 T442,102 Q474,132 454,174 Q370,192 276,174 Q212,188 170,162 Z', { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += text(312, 152, '主池理水（聚散有致）', { tone: 'blue', size: 11.5, anchor: 'middle', weight: 'bold' });
        // Zigzag bridge (九曲橋)
        s += polyline([[210, 166], [244, 140], [278, 162], [312, 124]], { tone: 'amber', w: 2.6 });
        s += text(254, 184, '曲橋延緩動線', { tone: 'amber', size: 10, anchor: 'middle' });
        // Framed view pavilion (框景漏窗)
        s += box(196, 46, 98, 42, ['軒亭與漏窗', '（框景視窗）'], { tone: 'green', size: 10.5 });
        // Borrowed view outside wall (借景)
        s += polygon([[448, 30], [478, 8], [504, 30]], { tone: 'violet', fill: 'violet', soft: true, w: 1.5 });
        s += text(476, 48, '遠塔借景', { tone: 'violet', size: 10.5, anchor: 'middle', weight: 'bold' });
        // Sightline arrow from pavilion to distant pagoda
        s += arrow(294, 62, 462, 22, { tone: 'violet', dash: 'dash', w: 1.6, head: 7 });
        // Circulation arrows
        s += arrow(106, 158, 122, 158, { tone: 'ink', w: 1.6, head: 6 });
        s += arrow(144, 144, 194, 88, { tone: 'green', w: 1.6, head: 6 });
        return svg(560, 220, s);
      })(),
      takeaways: [
        '入口先以假山屏壁「障景」阻隔直視，轉折後豁然開朗見池水，放大空間深度感。',
        '漏窗與月洞門形成「框景」，牆外塔影與山勢納入視線即為「借景」。',
      ],
    },
  ],
  'world-history': [
    {
      concept: '四、工業革命與新材料突破：水晶宮、艾菲爾鐵塔與鋼鐵構造',
      kind: 'diagram',
      title: '19 世紀工業革命材料結構躍進時間軸：鑄鐵預鑄 → 熟鐵桁架 → 鋼骨摩天樓',
      caption: '冶鐵與平板玻璃量產徹底解開承重牆跨距束縛，開創預鑄模組化、大跨距桁架與純鋼骨框架建築紀元。',
      svg: (() => {
        const s = timeline(46, 518, 114, [1845, 1900], [
          { at: 1851, label: ['1851 水晶宮', '鑄鐵＋平板玻璃', '預鑄模組 9 個月完工'], tone: 'blue', up: true },
          { at: 1871, label: ['1871 芝加哥大火', '催生防火鋼骨', '電梯與高層辦公樓'], tone: 'amber', up: false },
          { at: 1885, label: ['1885 家庭保險大樓', '金屬骨架承重', '現代摩天樓起點'], tone: 'green', up: true },
          { at: 1889, label: ['1889 艾菲爾鐵塔', '熟鐵桁架 300 m', '抗風曲線受力純粹'], tone: 'red', up: false },
        ], { ticks: [1850, 1860, 1870, 1880, 1890, 1900], size: 11 });
        return svg(560, 220, s);
      })(),
      takeaways: [
        '水晶宮首次實現工廠預製標準構件、現場組裝與拆遷再利用，是現代預鑄建築先驅。',
        '鋼骨框架將承重與外牆分離，讓大面積玻璃帷幕與高層建築成為可能。',
      ],
    },
  ],
  'architectural-history': [
    {
      concept: '三、有機建築論與環境共生哲學',
      kind: 'diagram',
      title: '萊特有機建築（落水山莊）四維整合模型：自然基地 × 水平懸臂 × 在地石材 × 空間流動',
      caption: '有機建築強調建築應從基地地形與地方材料「生長」出來，以深度懸臂與轉角玻璃消融室內外邊界。',
      svg: (() => {
        let s = '';
        s += box(196, 84, 168, 52, ['有機建築核心', 'Organic Architecture'], { tone: 'green', solid: true, size: 12 });
        s += box(20, 22, 146, 52, ['1. 基地共生', '跨越瀑布溪岩而不掩蓋'], { tone: 'blue', size: 11 });
        s += box(394, 22, 146, 52, ['2. 在地材料', '粗鑿砂岩垂直核心壁爐'], { tone: 'amber', size: 11 });
        s += box(20, 146, 146, 52, ['3. 水平懸臂', 'RC 淺黃托盤層層外挑'], { tone: 'violet', size: 11 });
        s += box(394, 146, 146, 52, ['4. 破除盒子', '無角柱轉角窗引景入室'], { tone: 'red', size: 11 });
        s += arrow(166, 54, 196, 96, { tone: 'blue', w: 1.8, head: 7 });
        s += arrow(394, 54, 364, 96, { tone: 'amber', w: 1.8, head: 7 });
        s += arrow(166, 166, 196, 124, { tone: 'violet', w: 1.8, head: 7 });
        s += arrow(394, 166, 364, 124, { tone: 'red', w: 1.8, head: 7 });
        return svg(560, 218, s);
      })(),
      takeaways: [
        '「破除盒子（Breaking the Box）」以開放流動平面取代封閉隔間，成為 20 世紀住宅典範。',
        '將地方砂岩的粗糙垂直量體與光滑水平 RC 懸臂板對比，兼顧結構邏輯與地景融合。',
      ],
    },
  ],
  'cultural-heritage': [
    {
      concept: '二、國際文資保存憲章：《威尼斯憲章》與《奈良真實性文件》',
      kind: 'diagram',
      title: '古蹟修復國際憲章演進對照：《威尼斯憲章》（原真物質）vs《奈良文件》（文化脈絡與工藝延續）',
      caption: '由歐洲石造古蹟出發的《威尼斯憲章》重視原始物質保存；《奈良文件》進一步承認東亞木構定期抽換修繕與傳統工藝的真實性。',
      svg: (() => {
        let s = '';
        s += box(20, 22, 246, 174, [
          '1964《威尼斯憲章》',
          '• 適用背景：歐洲磚石古蹟為主',
          '• 強調最小干預與物質原真性',
          '• 必要新補構件須具備可識別性',
          '• 禁止憑空猜想進行「復古重造」',
          '• 保存周遭歷史場域環境脈絡',
        ], { tone: 'blue', size: 11 });
        s += arrow(270, 109, 290, 109, { tone: 'amber', w: 2.2, head: 7 });
        s += box(294, 22, 246, 174, [
          '1994《奈良真實性文件》',
          '• 適用背景：東亞木構與多元文化',
          '• 尊重文化多樣性，無單一評量尺',
          '• 納入傳統匠藝、機能與精神延續',
          '• 允許依循古法抽換朽壞木構件',
          '• 與台灣大木作修復實務高度契合',
        ], { tone: 'green', size: 11 });
        return svg(560, 214, s);
      })(),
      takeaways: [
        '新舊構件並存時保持「可識別性」與「可逆性」，避免誤導後人對歷史年代的判讀。',
        '台灣木構古蹟兼採兩憲章精神：先保原材，確已腐朽者以傳統榫卯工藝新作並留修復紀錄。',
      ],
    },
  ],
  'social-change': [
    {
      concept: '四、都市更新、權利變換與社區權益保障',
      kind: 'diagram',
      title: '台灣都市更新「權利變換」價值分配與審議程序流程圖',
      caption: '權利變換以估價師評定更新前權利價值比例，扣除共同負擔（營建與財務費用）後，將更新後房地依比例分配給所有權人。',
      svg: (() => {
        let s = '';
        s += flow(20, 34, [
          ['1. 劃定單元', '同意比例檢核'],
          ['2. 事業計畫', '公聽會與審議'],
          ['3. 權利變換', '三家估價評值'],
          ['4. 拆遷興建', '驗收交屋分配'],
        ], { w: 114, h: 56, gap: 22, tones: ['blue', 'amber', 'violet', 'green'], size: 11 });
        s += box(20, 118, 520, 74, [
          '權利變換核心分配公式：更新後可分配價值 ＝（更新後總價值 − 共同負擔）× 更新前權利價值比例',
          '• 透明保障：公開展覽 30 日＋公聽會＋聽證程序，保障弱勢與不同意戶救濟權益',
          '• 與協議合建差異：權利變換具法定估價與稅賦減免機制，無須 100% 私契同意即可依法審議',
        ], { tone: 'blue', size: 11 });
        return svg(560, 210, s);
      })(),
      takeaways: [
        '共同負擔包含工程費用、權利變換費用、貸款利息與合理管理費，須經都更審議會核定。',
        '公辦都更與危老重建程序不同：危老須 100% 土地及合法建物所有權人同意，程序較快速。',
      ],
    },
  ],
};

export const geographyVisualsV103: TopicVisualMap = {
  'environment-terrain': [
    {
      concept: '河流與海岸微地形的防洪選址策略',
      kind: 'diagram',
      title: '曲流地形「凸岸堆積（河階聚落）vs 凹岸侵蝕（護岸高風險）」選址剖面圖',
      caption: '河流彎道因水流離心力造成凹岸流速快、底部掏刷侵蝕，凸岸流速慢、泥沙淤積形成緩坡河階，建築選址應避開凹岸低窪處。',
      svg: (() => {
        let s = '';
        // River meander curve
        s += path('M40,42 Q190,34 260,104 T490,156', { tone: 'blue', w: 28, opacity: 0.25 });
        s += path('M40,42 Q190,34 260,104 T490,156', { tone: 'blue', dash: 'dash', w: 1.5 });
        // Convex bank (safe terrace)
        s += box(54, 108, 134, 62, ['凸岸（堆積緩坡）', '流速慢、較穩定', '傳統聚落與高階地'], { tone: 'green', size: 11 });
        s += arrow(190, 126, 224, 108, { tone: 'green', w: 1.8, head: 7 });
        // Concave bank (erosion risk)
        s += box(334, 24, 198, 66, ['凹岸（主流衝刷侵蝕）', '流速快、河岸淘空崩塌風險高', '建築須退縮並設深基礎護岸'], { tone: 'red', size: 11 });
        s += arrow(334, 66, 284, 92, { tone: 'red', w: 1.8, head: 7 });
        s += text(280, 198, '口訣：凹岸侵蝕（深而陡、慎建）；凸岸堆積（淺而緩、宜設高位河階）', { tone: 'ink', size: 11.5, anchor: 'middle', weight: 'bold' });
        return svg(560, 214, s);
      })(),
      takeaways: [
        '河流彎道外側為凹岸、主流貼近衝刷；內側為凸岸、泥沙淤積成平緩沙洲或河階。',
        '台灣平原建築仍須搭配防洪高程（如 100 年重現期洪水位）檢核一樓地板抬高高度。',
      ],
    },
  ],
  'climate-environment': [
    {
      concept: '局地風場、微氣候與建築自然通風',
      kind: 'diagram',
      title: '建築自然通風雙引擎：風壓穿堂通風（迎風正壓→背風負壓）與熱壓煙囪效應剖面圖',
      caption: '妥善配置迎風面低進風口與背風面高排風口，能同時結合風壓差與室內外溫差浮力，在無風悶熱時依然維持換氣。',
      svg: (() => {
        let s = '';
        s += ground(24, 536, 190);
        // Building shell
        s += rect(150, 74, 250, 116, { tone: 'ink', fill: 'paper', w: 2 });
        // Clerestory solar chimney
        s += rect(290, 34, 64, 40, { tone: 'ink', fill: 'amber', soft: true, w: 1.8 });
        // Openings
        s += line(150, 134, 150, 166, { tone: 'blue', w: 4 });
        s += line(400, 90, 400, 122, { tone: 'green', w: 4 });
        s += line(354, 42, 354, 64, { tone: 'red', w: 4 });
        // Wind arrows
        s += arrow(36, 150, 142, 150, { tone: 'blue', w: 2.6, label: '迎風面正壓 (+)', labelPos: 'start', labelOffset: [4, -12] });
        s += path('M158,150 Q235,148 276,120 T392,106', { tone: 'green', w: 2.2 });
        s += arrow(406, 106, 512, 106, { tone: 'green', w: 2.4, label: '背風面負壓 (−)', labelPos: 'mid', labelOffset: [0, -12] });
        // Stack effect rising warm air
        s += arrow(322, 152, 322, 46, { tone: 'red', w: 2.2, dash: 'dash' });
        s += arrow(360, 52, 456, 36, { tone: 'red', w: 2.2, label: '熱氣上浮排風（煙囪效應）', labelPos: 'end', labelOffset: [-6, -8] });
        s += text(228, 174, '低處進涼風', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(248, 56, '高窗拔風口', { tone: 'amber', size: 11, weight: 'bold', anchor: 'end' });
        return svg(560, 214, s);
      })(),
      takeaways: [
        '進風口設於迎風側低處、出風口設於背風側或屋頂高處，可讓風壓與熱浮力同向疊加。',
        '台灣夏季盛行西南／東南季風、冬季盛行東北季風，開窗大小應順應冬避寒風、夏迎涼風。',
      ],
    },
  ],
  'population-urban': [
    {
      concept: '土地競價理論',
      kind: 'chart',
      title: '阿朗索土地競價曲線（Bid-Rent Curve）：距市中心距離與商業／住宅／工業地租梯度',
      caption: '商業對市中心可及性最敏感、競價曲線最陡；工業與低密度住宅承受交通成本能力較高，向外圍擴展形成同心圓地帶與容積率梯度。',
      svg: lineChart({
        w: 520, h: 256,
        x: { min: 0, max: 12, ticks: [0, 3, 6, 9, 12], label: '距市中心 CBD 距離 (km)' },
        y: { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: '願意支付地租（指數）' },
        series: [
          { name: '商業區（高容積）', tone: 'red', points: [[0, 96], [2, 62], [4, 30], [6, 8]] },
          { name: '住宅區（中容積）', tone: 'blue', points: [[0, 62], [3, 48], [6, 34], [9, 20], [12, 6]] },
          { name: '工業／倉儲（大基地）', tone: 'green', points: [[0, 38], [4, 33], [8, 28], [12, 23]] },
        ],
      }),
      table: {
        headers: ['距 CBD 距離', '商業競價指數', '住宅競價指數', '工業競價指數', '優勢土地使用'],
        rows: [
          ['0–2 km（核心）', '96 → 62', '62 → 53', '38 → 35', '商業（高層大樓）'],
          ['3–6 km（中環）', '46 → 8', '48 → 34', '34 → 30', '住宅（集合住宅）'],
          ['9–12 km（外圍）', '—', '20 → 6', '27 → 23', '工業與物流園區'],
        ],
      },
      takeaways: [
        '各距離區間由競價曲線最高的土地使用勝出，對應都市計畫由內而外遞減的法定容積率。',
        '捷運場站（TOD）在副都心形成次級競價高峰，重塑多核心都市天際線。',
      ],
    },
  ],
  'regional-development': [
    {
      concept: '區位集聚與集聚不經濟',
      kind: 'diagram',
      title: '產業集聚效應雙面刃：集聚經濟（成本下降）vs 集聚不經濟（外部成本飆升）轉折圖',
      caption: '適度產業集聚可共享基礎設施與人才並降低運費；過度集中後地價、塞車與汙染飆升即轉為集聚不經濟，促使產業外移擴散。',
      svg: (() => {
        let s = '';
        s += box(20, 26, 238, 152, [
          '集聚經濟（正向拉力）',
          '• 共享道路、電網與污水廠等基建',
          '• 上下游建材與營造協力廠緊密協作',
          '• 專業建築師與技師人才庫集中',
          '• 資訊外溢加速工法與材料創新',
        ], { tone: 'green', size: 11 });
        s += box(302, 26, 238, 152, [
          '集聚不經濟（負向推力）',
          '• 土地競價導致地租與廠房成本暴漲',
          '• 交通壅塞拉長材料運輸與通勤時間',
          '• 熱島效應、空氣噪音汙染加劇',
          '• 促使製造與倉儲向衛星城鎮擴散',
        ], { tone: 'red', size: 11 });
        s += arrow(262, 82, 298, 82, { tone: 'amber', w: 2.2, head: 7 });
        s += text(280, 68, '超載', { tone: 'amber', size: 11, anchor: 'middle', weight: 'bold' });
        s += pill(280, 198, '區域規劃目標：透過副都心與交通廊道平衡集聚效益與環境承載力', 'blue', 11);
        return svg(560, 218, s);
      })(),
      takeaways: [
        '集聚並非越多越好：超過環境與基建承載極限後，單位生產與居住成本反轉上升。',
        '區域計畫透過科學園區分散布局與軌道運輸，引導產業有序擴散避免過度單極化。',
      ],
    },
  ],
  'environmental-issues': [
    {
      concept: '坡地地質災害：土石流與地滑工程防治',
      kind: 'diagram',
      title: '山坡地災害防治上中下游系統佈設剖面圖（截水排水 → 擋土錨定 → 防砂壩沉砂）',
      caption: '坡地防災遵循「治水優先、分區設防」：坡頂截水降孔隙水壓、坡面護坡加地錨穩固、溪溝設梳子壩攔截巨石減緩土石流衝擊。',
      svg: (() => {
        let s = '';
        // Slope profile
        s += polygon([[24, 52], [180, 52], [350, 166], [536, 166], [536, 200], [24, 200]], { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        // Top drainage ditch
        s += rect(144, 46, 22, 10, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += text(104, 34, '1. 坡頂截水溝（先排水）', { tone: 'blue', size: 11, anchor: 'middle', weight: 'bold' });
        // Ground anchors in mid-slope
        s += line(230, 86, 178, 120, { tone: 'violet', w: 2.2 });
        s += line(268, 112, 216, 146, { tone: 'violet', w: 2.2 });
        s += dot(230, 86, 3.5, 'violet');
        s += dot(268, 112, 3.5, 'violet');
        s += text(292, 74, '2. 格梁植生＋預力地錨', { tone: 'violet', size: 11, weight: 'bold' });
        // Check dam (防砂壩)
        s += polygon([[372, 166], [382, 128], [398, 128], [408, 166]], { tone: 'red', fill: 'red', soft: true, w: 1.8 });
        s += text(418, 120, '3. 梳子防砂壩（攔石排泥）', { tone: 'red', size: 11, weight: 'bold' });
        // Safe buffer zone
        s += rect(452, 134, 62, 32, { tone: 'green', fill: 'green', soft: true, w: 1.6 });
        s += text(483, 154, '退縮安全區', { tone: 'green', size: 10.5, anchor: 'middle', weight: 'bold' });
        s += dim(408, 176, 452, 176, '緩衝帶', { offset: 14, tone: 'green', size: 10 });
        return svg(560, 214, s);
      })(),
      takeaways: [
        '豪雨滲入提高土壤孔隙水壓並降低抗剪強度，是誘發滑動與土石流的主因，因此「排水優先」。',
        '工程構造僅能減災，建地仍須避開順向坡腳與土石流潛勢溪流影響範圍。',
      ],
    },
  ],
  gis: [
    {
      concept: '視域分析與都市天際線/日照權評估',
      kind: 'diagram',
      title: 'GIS 數值地表模型（DSM）視域分析（Viewshed）與遮蔽陰影剖面判定圖',
      caption: '由觀測點向目標發射視線（LOS），凡視線路徑低於地形或既有建物高程（DSM）處即判定為不可見遮蔽區，可精準評估天際線與日照遮擋。',
      svg: (() => {
        let s = '';
        s += ground(24, 536, 186);
        // Observer tower
        s += rect(52, 126, 28, 60, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += dot(66, 122, 4.5, 'blue');
        s += text(66, 110, '觀測點 O', { tone: 'blue', size: 11, anchor: 'middle', weight: 'bold' });
        // Obstruction building
        s += rect(210, 96, 56, 90, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += text(238, 146, '既有高樓', { tone: 'amber', size: 10.5, anchor: 'middle', weight: 'bold' });
        // Target 1 (blocked)
        s += rect(340, 142, 46, 44, { tone: 'red', fill: 'red', soft: true, w: 1.5 });
        s += text(363, 168, '不可見', { tone: 'red', size: 10.5, anchor: 'middle', weight: 'bold' });
        // Target 2 (visible hilltop)
        s += polygon([[416, 186], [472, 62], [526, 186]], { tone: 'green', fill: 'green', soft: true, w: 1.6 });
        s += text(472, 146, '可見山稜線', { tone: 'green', size: 10.5, anchor: 'middle', weight: 'bold' });
        // Line of sight rays
        s += line(66, 122, 210, 96, { tone: 'green', w: 2 });
        s += line(210, 96, 472, 62, { tone: 'green', dash: 'dash', w: 1.6 });
        s += line(66, 122, 363, 142, { tone: 'red', dash: 'dot', w: 1.6 });
        s += text(326, 70, '視線 LOS 通過（可見）', { tone: 'green', size: 10.5, anchor: 'middle', weight: 'bold' });
        s += text(330, 128, '遭高樓遮斷', { tone: 'red', size: 10.5, anchor: 'middle', weight: 'bold' });
        return svg(560, 206, s);
      })(),
      takeaways: [
        '視域分析須使用含建物與樹冠高度的 DSM，而非僅含裸地高程的 DTM。',
        '都市設計審議常以視域與太陽高度角圖層檢核新建高樓是否阻擋景觀軸線或鄰房冬至日照。',
      ],
    },
  ],
};

export const civicsVisualsV103: TopicVisualMap = {
  'citizenship-community': [
    {
      concept: '四、公共建設、NIMBY與YIMBY效應及公民訴訟',
      kind: 'diagram',
      title: '鄰避效應（NIMBY）衝突解方：從「決定—宣佈—辯護」轉向參與式共議機制',
      caption: '垃圾處理場、變電所或社宅引發鄰避爭議時，透過事前資訊公開、環境監測與回饋補償協商，才能將對立轉化為公共信任。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '傳統由上而下模式（易觸發抗爭與訴訟）', 'red', 11.5);
        s += flow(62, 38, ['黑箱選址決定', '片面公告動工', '居民抗爭／鄰避'], { w: 132, h: 42, gap: 22, tones: ['red', 'red', 'red'], size: 11.5 });
        s += pill(280, 108, '現代審議式民主與空間正義路徑（化解衝突）', 'green', 11.5);
        s += flow(18, 128, [
          ['1. 資訊透明', '公開選址評估'],
          ['2. 公民參與', '公聽會納意見'],
          ['3. 減緩補償', '綠美化與回饋'],
          ['4. 共同監督', '即時環境監測'],
        ], { w: 114, h: 58, gap: 22, tones: ['blue', 'amber', 'violet', 'green'], size: 10.5 });
        return svg(560, 206, s);
      })(),
      takeaways: [
        '鄰避設施常出現「全體受益、少數鄰近居民承擔外部成本」的分配不均，須以回饋與減害平衡。',
        '環境影響評估與都市計畫公聽會均賦予公民陳述意見及依法提起行政救濟之權利。',
      ],
    },
  ],
  'law-life': [
    {
      concept: '三、日照權保障、冬至日照規範與採光鄰地退縮',
      kind: 'diagram',
      title: '《建築技術規則》住宅區北向建築物冬至日照檢討幾何剖面圖',
      caption: '新建高層建築（超過 21 公尺或 7 層以上）須檢討冬至日南向低仰角太陽投射之陰影，確保北側住宅區基地仍能享有至少 1 小時有效日照。',
      svg: (() => {
        let s = '';
        s += ground(24, 536, 184);
        // South new tall building
        s += rect(342, 48, 92, 136, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += text(388, 112, '南側新建高樓', { tone: 'amber', size: 11, anchor: 'middle', weight: 'bold' });
        s += text(388, 128, '(> 21 m)', { tone: 'amber', size: 10.5, anchor: 'middle' });
        // North neighbor house
        s += rect(74, 124, 88, 60, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(118, 158, '北側既有住宅', { tone: 'blue', size: 11, anchor: 'middle', weight: 'bold' });
        // Winter solstice low sun ray
        s += circle(500, 34, 14, { tone: 'red', fill: 'amber', soft: true, w: 1.8 });
        s += text(500, 62, '冬至低仰角日照', { tone: 'red', size: 10.5, anchor: 'middle', weight: 'bold' });
        s += arrow(484, 42, 342, 48, { tone: 'red', w: 1.6, dash: 'dash', head: 6 });
        s += line(342, 48, 162, 148, { tone: 'red', dash: 'dash', w: 1.8 });
        // Shadow zone
        s += polygon([[162, 184], [342, 184], [342, 48]], { tone: 'muted', fill: 'muted', soft: true, w: 0.8 });
        s += dim(162, 192, 342, 192, '北向退縮與陰影檢討範圍（確保 ≥ 1 小時日照）', { offset: 14, tone: 'ink', size: 10.5 });
        return svg(560, 220, s);
      })(),
      takeaways: [
        '冬至（12/21 前後）太陽正午高度角最低、影長最長，因此建築法規以冬至作為最嚴格日照檢核日。',
        '高樓採「北側退縮」或「逐層退縮階梯造型」可大幅縮短陰影，兼顧容積與鄰居採光權。',
      ],
    },
  ],
  'economy-sustainability': [
    {
      concept: '四、ESG 企業永續、綠色金融與不動產經濟價值',
      kind: 'diagram',
      title: '建築與營建產業 ESG 三支柱與綠色金融價值正向循環圖',
      caption: '取得綠建築與能效認證（E）、保障工安與無障礙（S）並落實履歷透明（G），可透過綠色貸款降息與租金溢價轉化為長期資產價值。',
      svg: (() => {
        let s = '';
        s += box(20, 24, 164, 108, ['E 環境永續', '• EEWH／近零碳建築', '• 低蘊含碳綠建材', '• 節能省水降營運費'], { tone: 'green', size: 11 });
        s += box(198, 24, 164, 108, ['S 社會共融', '• 工地零職災與移工權益', '• 無障礙與健康室內空氣', '• 社區開放空間回饋'], { tone: 'blue', size: 11 });
        s += box(376, 24, 164, 108, ['G 公司治理', '• 建材碳足跡履歷公開', '• 公共工程採購透明反貪', '• 氣候風險財務揭露'], { tone: 'violet', size: 11 });
        s += arrow(102, 134, 210, 158, { tone: 'green', w: 1.8, head: 7 });
        s += arrow(280, 134, 280, 158, { tone: 'blue', w: 1.8, head: 7 });
        s += arrow(458, 134, 350, 158, { tone: 'violet', w: 1.8, head: 7 });
        s += box(70, 160, 420, 44, ['綠色金融正向回饋：永續連結貸款優惠利率 ＋ 降低碳費風險 ＋ 不動產綠色溢價'], { tone: 'amber', solid: true, size: 11.5 });
        return svg(560, 218, s);
      })(),
      takeaways: [
        'ESG 不只是法規合規，更直接影響銀行授信條件、企業承租意願與建築全生命週期淨現值。',
        '台灣 2050 淨零路徑下，高耗能老舊建物將面臨碳費與折價風險（擱淺資產效應）。',
      ],
    },
  ],
  'society-culture': [
    {
      concept: '二、性別平權與友善空間設計',
      kind: 'diagram',
      title: '性別友善與全齡包容公共空間設計四大檢核對照圖',
      caption: '空間設計若隱含單一使用者假設，會形成排斥；透過提高女廁比例、獨立隔間性別友善廁所與親子哺集乳室，落實平等使用權。',
      svg: (() => {
        let s = '';
        const items: [string, string, 'blue' | 'green' | 'amber' | 'violet'][] = [
          ['1. 公廁便器比例調整', '《建築技術規則》調高女男便器比至 3:1～5:1，縮短女性排隊落差', 'blue'],
          ['2. 性別友善獨立隔間', '全高隔板至天花板＋獨立門鎖與洗手台，兼顧跨性別與異性照護者陪伴', 'green'],
          ['3. 親子與照護友善', '男、女廁與友善廁所皆設尿布台、兒童安全椅與無障礙迴轉半徑 150 cm', 'amber'],
          ['4. 夜間安全照明視線', '減少死角暗巷、增加通透視野與緊急求救鈴，降低夜間通行恐懼', 'violet'],
        ];
        items.forEach(([title, desc, tone], i) => {
          const y = 16 + i * 48;
          s += box(18, y, 162, 38, title, { tone, size: 11.5 });
          s += arrow(184, y + 19, 204, y + 19, { tone, w: 1.8, head: 6 });
          s += box(208, y, 336, 38, desc, { tone: 'ink', size: 10.5, weight: 'normal' });
        });
        return svg(560, 214, s);
      })(),
      takeaways: [
        '「實質平等」不是男女空間面積 1:1，而是依據實際使用時間與照護需求動態配置便器數量。',
        '全高隔間性別友善廁所同時照顧高齡長者由異性子女陪同如廁的真實生活需求。',
      ],
    },
  ],
  'labor-ethics': [
    {
      concept: '二、建築師與專任工程人員職業道德規範',
      kind: 'diagram',
      title: '建築工程倫理衝突決策優先順序金字塔（公眾生命安全永遠置頂）',
      caption: '面對業主趕工省料或違規變更壓力時，建築師與技師的專業倫理明確將「公眾生命與結構安全」置於業主商業利益之上。',
      svg: (() => {
        let s = '';
        // 3-tier pyramid
        s += polygon([[280, 18], [202, 78], [358, 78]], { tone: 'red', fill: 'red', soft: true, w: 2 });
        s += text(280, 60, '1. 公眾安全與健康', { tone: 'red', size: 11.5, anchor: 'middle', weight: 'bold' });
        s += polygon([[202, 82], [358, 82], [416, 134], [144, 134]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(280, 112, '2. 法定建築技術規則與誠信簽證（拒絕借牌）', { tone: 'blue', size: 11.5, anchor: 'middle', weight: 'bold' });
        s += polygon([[144, 138], [416, 138], [478, 192], [82, 192]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += text(280, 168, '3. 業主預算、工期需求、美學表現與永續減碳', { tone: 'green', size: 11.5, anchor: 'middle', weight: 'bold' });
        return svg(560, 206, s);
      })(),
      takeaways: [
        '禁止「借牌（租借建築師或技師牌照）」與未經複核即蓋章簽證，違者負刑事與民事連帶責任。',
        '發現重大結構安全瑕疵時，專任工程人員須依法要求停工改善並留存書面查核紀錄。',
      ],
    },
  ],
  'environment-policy': [
    {
      concept: '四、水資源循環、雨水貯留與中水回收系統',
      kind: 'diagram',
      title: '建築基地水資源雙循環示意圖：雨水貯留滯洪 ＋ 生活雜排水（中水）淨化再利用',
      caption: '將屋頂雨水收集過濾貯存供澆灌沖廁，同時將洗手與沐浴灰水（中水）獨立管線處理再利用，雙管齊下降低自來水耗用與洪峰逕流。',
      svg: (() => {
        let s = '';
        s += box(20, 24, 136, 48, ['屋頂集水雨落管', '初期雨水棄流過濾'], { tone: 'blue', size: 11 });
        s += arrow(156, 48, 194, 48, { tone: 'blue', w: 2, head: 7 });
        s += box(198, 24, 140, 48, ['地下雨水貯留槽', '兼具暴雨滯洪功能'], { tone: 'blue', solid: true, size: 11 });
        s += arrow(338, 48, 384, 72, { tone: 'blue', w: 2, head: 7 });

        s += box(20, 118, 136, 48, ['洗手／沐浴灰水', '（不含糞便黑水）'], { tone: 'amber', size: 11 });
        s += arrow(156, 142, 194, 142, { tone: 'amber', w: 2, head: 7 });
        s += box(198, 118, 140, 48, ['中水生物膜淨化', '消毒後獨立紫色管'], { tone: 'amber', size: 11 });
        s += arrow(338, 142, 384, 118, { tone: 'amber', w: 2, head: 7 });

        s += box(388, 56, 152, 82, ['非飲用再生用途', '• 景觀植栽澆灌', '• 廁所沖水', '• 基地灑水降溫'], { tone: 'green', size: 11 });
        s += text(280, 192, '強制防誤接規範：再生水管線須獨立標示色彩與警示，嚴禁與飲用自來水管連通', { tone: 'red', size: 11, anchor: 'middle', weight: 'bold' });
        return svg(560, 210, s);
      })(),
      takeaways: [
        '生活雜排水（灰水）污染度低於馬桶黑水，回收淨化成本最低、節水效益最顯著。',
        '雨水貯留槽同時滿足綠建築「水資源」與「基地保水／都市滯洪」兩大減災減碳目標。',
      ],
    },
  ],
};

export const extensionsVisualsV103: TopicVisualMap = {
  'construction-methods': [
    {
      concept: '四、門窗與玻璃帷幕牆構造細部',
      kind: 'diagram',
      title: '單元式玻璃帷幕牆樓板交界構造剖面圖（樓板埋件＋層間防火延燒填塞）',
      caption: '玻璃帷幕牆為非承重外皮，透過可調式預埋鐵件懸掛於樓板邊緣，且樓板與帷幕縫隙間必須填滿防火岩棉阻絕濃煙火勢向上竄燒。',
      svg: (() => {
        let s = '';
        // RC Floor slab
        s += rect(36, 92, 236, 44, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        s += hatchRect(36, 92, 236, 44, { spacing: 10, tone: 'muted', deg: 45 });
        s += text(132, 118, 'RC 樓板構造體', { tone: 'ink', size: 12, anchor: 'middle', weight: 'bold' });
        // Anchor bracket (預埋鐵件)
        s += rect(238, 72, 68, 20, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += text(196, 62, '可調式預埋錨栓鐵件', { tone: 'amber', size: 11, anchor: 'middle', weight: 'bold' });
        s += arrow(228, 66, 258, 76, { tone: 'amber', w: 1.5, head: 6 });
        // Firestop mineral wool (層間防火填塞)
        s += rect(272, 92, 46, 44, { tone: 'red', fill: 'red', soft: true, w: 1.8 });
        s += hatchRect(272, 92, 46, 44, { spacing: 6, tone: 'red', deg: -45 });
        s += arrow(394, 114, 322, 114, { tone: 'red', w: 2, head: 7 });
        s += text(400, 110, '層間防火岩棉填塞', { tone: 'red', size: 11, weight: 'bold' });
        s += text(400, 126, '（阻隔火煙竄升上層）', { tone: 'muted', size: 10 });
        // Curtain wall mullion & glass
        s += rect(318, 20, 26, 178, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += line(331, 20, 331, 198, { tone: 'blue', w: 1.4 });
        s += arrow(406, 54, 348, 54, { tone: 'blue', w: 1.8, head: 7 });
        s += text(412, 50, '雙層複層 Low-E 玻璃', { tone: 'blue', size: 11, weight: 'bold' });
        s += text(412, 66, '外氣水密＋等壓排水腔', { tone: 'muted', size: 10 });
        s += text(132, 168, '下層室內空間', { tone: 'muted', size: 11, anchor: 'middle' });
        s += text(132, 42, '上層室內空間', { tone: 'muted', size: 11, anchor: 'middle' });
        return svg(560, 212, s);
      })(),
      takeaways: [
        '帷幕牆僅承受自身重量與風壓／地震側力，絕不承擔樓板垂直重力載重。',
        '樓板邊緣與鋁料之間的「層間防火填塞（Safing Insulation）」是消防查驗的必檢生命線。',
      ],
    },
  ],
  'spatial-design': [
    {
      concept: '二、空間機能與動線規劃',
      kind: 'diagram',
      title: '住宅與公共建築「公私分區」與「動靜分離」機能泡泡圖（Bubble Diagram）',
      caption: '設計初期以機能泡泡圖檢驗入口緩衝、公私分區與服務核（廚衛管線集中）關係，確保訪客動線不穿越私密臥室區。',
      svg: (() => {
        let s = '';
        // Public zone
        s += rect(20, 24, 240, 176, { tone: 'blue', fill: 'blue', soft: true, dash: 'dash', rx: 14, w: 1.5 });
        s += text(36, 44, '公共動態區（入口優先到達）', { tone: 'blue', size: 11, weight: 'bold' });
        s += box(38, 64, 84, 48, ['玄關入口', '緩衝落塵'], { tone: 'blue', size: 11 });
        s += box(154, 58, 92, 58, ['客廳／展示', '大採光面'], { tone: 'blue', size: 11 });
        s += box(154, 132, 92, 50, ['餐廳／廚房', '管線集中'], { tone: 'amber', size: 11 });
        // Private zone
        s += rect(306, 24, 234, 176, { tone: 'green', fill: 'green', soft: true, dash: 'dash', rx: 14, w: 1.5 });
        s += text(322, 44, '私密靜態區（退居深處隔音）', { tone: 'green', size: 11, weight: 'bold' });
        s += box(326, 62, 92, 52, ['主臥／書房', '安靜採光'], { tone: 'green', size: 11 });
        s += box(434, 62, 90, 52, ['次臥室', '自然通風'], { tone: 'green', size: 11 });
        s += box(326, 132, 198, 50, ['衛浴服務核（緊鄰廚房減少管路長度）'], { tone: 'violet', size: 10.5 });
        // Arrows
        s += arrow(122, 88, 152, 88, { tone: 'blue', w: 2, head: 7 });
        s += arrow(200, 116, 200, 130, { tone: 'amber', w: 1.8, head: 6, both: true });
        s += arrow(246, 88, 324, 88, { tone: 'ink', w: 2, head: 7, label: '廊道緩衝', labelPos: 'mid', labelOffset: [0, -10], labelSize: 10 });
        return svg(560, 214, s);
      })(),
      takeaways: [
        '將廚房與衛浴「濕區」相鄰配置，可大幅縮短給排水管道並降低漏水檢修風險。',
        '由玄關進入後應先銜接公共空間，透過過道緩衝進入私密臥室，避免動線交錯干擾。',
      ],
    },
  ],
  'cad-bim': [
    {
      concept: '三、BIM 3D 衝突檢測',
      kind: 'diagram',
      title: 'BIM 跨專業 3D 衝突檢測（Clash Detection）三類碰撞檢核流程圖',
      caption: '施工前將建築（ARC）、結構（STR）與機電（MEP）模型整合至共同座標進行自動碰撞掃描，提前解決穿梁套管與檢修淨空問題。',
      svg: (() => {
        let s = '';
        s += box(18, 22, 128, 42, ['建築模型 (ARC)'], { tone: 'blue', size: 11.5 });
        s += box(18, 82, 128, 42, ['結構模型 (STR)'], { tone: 'amber', size: 11.5 });
        s += box(18, 142, 128, 42, ['機電模型 (MEP)'], { tone: 'green', size: 11.5 });
        s += arrow(146, 43, 198, 92, { tone: 'blue', w: 1.8, head: 7 });
        s += arrow(146, 103, 198, 103, { tone: 'amber', w: 1.8, head: 7 });
        s += arrow(146, 163, 198, 114, { tone: 'green', w: 1.8, head: 7 });
        s += box(202, 70, 124, 66, ['整合模型', '自動碰撞掃描', '(Navisworks)'], { tone: 'violet', solid: true, size: 11 });
        s += arrow(326, 86, 362, 46, { tone: 'red', w: 1.8, head: 7 });
        s += arrow(326, 103, 362, 103, { tone: 'amber', w: 1.8, head: 7 });
        s += arrow(326, 120, 362, 160, { tone: 'blue', w: 1.8, head: 7 });
        s += box(366, 20, 176, 48, ['硬衝突 (Hard Clash)', '風管直接撞穿大梁→預留套管'], { tone: 'red', size: 10.5 });
        s += box(366, 78, 176, 48, ['軟衝突 (Clearance)', '維修空間或門扇迴轉半徑不足'], { tone: 'amber', size: 10.5 });
        s += box(366, 136, 176, 48, ['時程衝突 (4D Clash)', '吊裝與鷹架工序時序重疊'], { tone: 'blue', size: 10.5 });
        return svg(560, 204, s);
      })(),
      takeaways: [
        '硬衝突指實體幾何重疊（如水管穿梁）；軟衝突指雖未碰觸但缺乏施工或維護淨空。',
        '衝突議題輸出為 BCF 檔分派責任專業修正，可避免現場打鑿既有混凝土結構。',
      ],
    },
  ],
  'parametric-design-and-ai-assisted-competition': [
    {
      concept: '數位製造三種工法：雷射切割、3D 列印與 CNC',
      kind: 'diagram',
      title: '建築模型三大數位製造工法比較矩陣：雷射切割 vs 3D 列印 vs CNC 銑削',
      caption: '依模型尺度、曲面複雜度與預算選擇對應數位加工法：層狀地形與立面選雷切、中空自由曲面選 3D 列印、厚實木模地形選 CNC。',
      svg: (() => {
        let s = '';
        s += box(18, 22, 164, 172, [
          '雷射切割 (Laser Cut)',
          '• 原理：2D 減法熱切',
          '• 材料：密集板、壓克力、紙板',
          '• 優勢：極快、切口銳利精準',
          '• 限制：僅限平面板材組裝',
          '• 適用：等高線地形、格子立面',
        ], { tone: 'blue', size: 10.5 });
        s += box(198, 22, 164, 172, [
          '3D 列印 (FDM / SLA)',
          '• 原理：3D 積層加法製造',
          '• 材料：PLA、光固化樹脂',
          '• 優勢：可印複雜中空曲面',
          '• 限制：耗時長、需拆除支撐材',
          '• 適用：參數化曲面殼體、節點',
        ], { tone: 'green', size: 10.5 });
        s += box(378, 22, 164, 172, [
          'CNC 數控銑削',
          '• 原理：3D 多軸刀具減法',
          '• 材料：實木、發泡板、鋁材',
          '• 優勢：結構強度高、質感佳',
          '• 限制：受刀具半徑與底切限制',
          '• 適用：大尺度基地山坡實木模',
        ], { tone: 'amber', size: 10.5 });
        return svg(560, 212, s);
      })(),
      takeaways: [
        '送切雷射前務必整理圖層：切割線（紅）、半切刻線（藍）與掃描雕刻（黑）分層，並清除重疊線段。',
        '3D 列印前必須檢查網格封閉（Watertight）與最小壁厚（通常 ≥ 1.2 mm），避免列印斷裂。',
      ],
    },
  ],
  'portfolio-models': [
    {
      concept: '一、作品集視覺排版、Grid System 與設計敘事邏輯',
      kind: 'diagram',
      title: '建築作品集跨頁 12 欄網格排版（Grid System）與視覺動線配置圖',
      caption: '透過固定頁邊距與 12 欄隱形網格建立視覺秩序，將主透視圖配置於黃金跨頁焦點，分析圖與文字依比例對齊，大幅提升評圖可讀性。',
      svg: (() => {
        let s = '';
        // Spread outer frame
        s += rect(28, 24, 504, 172, { tone: 'ink', fill: 'paper', w: 1.8 });
        // Center spine
        s += line(280, 24, 280, 196, { tone: 'muted', dash: 'dash', w: 1.4 });
        // Subtle 12 columns grid lines
        for (let i = 1; i < 6; i++) {
          s += line(28 + i * 42, 24, 28 + i * 42, 196, { tone: 'grid', w: 0.8 });
          s += line(280 + i * 42, 24, 280 + i * 42, 196, { tone: 'grid', w: 0.8 });
        }
        // Left page: Title + concept text + small diagrams
        s += box(42, 38, 126, 36, ['專案標題＋設計命題', '主視覺階層 H1'], { tone: 'blue', size: 10.5 });
        s += box(42, 84, 108, 96, ['基地與概念文字', '限寬 2–3 欄', '保留 30% 呼吸留白'], { tone: 'muted', size: 10 });
        s += box(160, 84, 106, 44, ['基地分析圖'], { tone: 'green', size: 10.5 });
        s += box(160, 136, 106, 44, ['量體生成步驟'], { tone: 'amber', size: 10.5 });
        // Right page: Hero rendering + section
        s += box(294, 38, 224, 88, ['主空間透視圖（Hero Image）', '佔據跨頁視覺核心焦點'], { tone: 'violet', size: 11.5 });
        s += box(294, 136, 136, 44, ['平／剖面圖（對齊比例尺）'], { tone: 'blue', size: 10 });
        s += box(438, 136, 80, 44, ['指北＋圖例'], { tone: 'green', size: 10 });
        s += text(280, 212, '跨頁編排鐵則：統一字體不超過 2 種、每頁保留 25–35% 留白、圖文邊線對齊網格', { tone: 'ink', size: 10.5, anchor: 'middle', weight: 'bold' });
        return svg(560, 222, s);
      })(),
      takeaways: [
        '避免跨頁中縫切斷關鍵文字或剖面核心細節；跨頁主圖構圖應預留裝訂出血邊。',
        '評審翻閱單頁平均僅數秒，必須靠「大小對比」讓主圖、分析圖與輔助文字階層分明。',
      ],
    },
  ],
  'portfolio-and-design-discourse': [
    {
      concept: '一張圖的基本資訊：圖名、比例、指北與圖例',
      kind: 'diagram',
      title: '建築圖面必備五大基本資訊配置檢查圖（缺一即失去空間判讀基準）',
      caption: '任何平面、配置或剖面圖出圖前，必須齊備圖名、圖像比例尺（Bar Scale）、指北針、圖例符號與尺寸高程，確保縮放不失真。',
      svg: (() => {
        let s = '';
        s += rect(34, 24, 492, 166, { tone: 'ink', fill: 'paper', w: 1.8 });
        // Mock plan inside
        s += rect(74, 48, 220, 96, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += line(168, 48, 168, 144, { tone: 'blue', w: 1.4 });
        s += text(184, 100, '平面／配置圖主體', { tone: 'blue', size: 12, anchor: 'middle', weight: 'bold' });
        // 1. North arrow (top right)
        s += circle(468, 56, 16, { tone: 'red', fill: 'red', soft: true, w: 1.5 });
        s += arrow(468, 66, 468, 42, { tone: 'red', w: 2, head: 7 });
        s += text(468, 86, '① 指北針 (N)', { tone: 'red', size: 10.5, anchor: 'middle', weight: 'bold' });
        // 2. Legend box (mid right)
        s += box(338, 98, 170, 44, ['② 圖例 (Legend)', '剖面線／門窗／鋪面色塊'], { tone: 'green', size: 10.5 });
        // 3. Title + Scale bar (bottom)
        s += box(54, 152, 166, 30, ['③ 圖名：1F 建築平面圖'], { tone: 'violet', size: 10.5 });
        s += rect(238, 160, 40, 10, { tone: 'ink', fill: 'ink', w: 1.2 });
        s += rect(278, 160, 40, 10, { tone: 'ink', fill: 'paper', w: 1.2 });
        s += rect(318, 160, 40, 10, { tone: 'ink', fill: 'ink', w: 1.2 });
        s += text(298, 155, '④ 圖像比例尺 0 — 5 — 10 m（縮印仍準）', { tone: 'amber', size: 10, anchor: 'middle', weight: 'bold' });
        s += box(392, 152, 118, 30, ['⑤ 單位與基準高程'], { tone: 'blue', size: 10.5 });
        return svg(560, 206, s);
      })(),
      takeaways: [
        '作品集或簡報常會縮放頁面，放「圖像比例尺（Bar Scale）」比只寫文字 1:100 更安全可靠。',
        '所有平面圖的指北方向盡量維持一致（慣例朝上），方便評審跨層對照動線與日照方位。',
      ],
    },
  ],
  certification: [
    {
      concept: '一、建築製圖應用技能檢定',
      kind: 'chart',
      title: '建築製圖應用丙級／乙級技能檢定（手繪與電繪項）學科與術科重點配置參考',
      caption: '檢定採學科（60 分及格）與術科雙重過關制；術科涵蓋平面、立面、剖面、結構詳圖與透視表現，時間配速與圖面完整性決定勝敗。',
      svg: barChart({
        w: 520, h: 252,
        horizontal: true,
        categories: ['丙級電繪術科', '丙級手繪術科', '乙級電繪術科', '乙級手繪術科'],
        series: [{ name: '測驗時數（小時）', tone: 'blue', values: [4, 4.5, 4, 6] }],
        y: { min: 0, max: 7, ticks: [0, 1, 2, 3, 4, 5, 6, 7], label: '術科測驗時間（小時）' },
        values: true,
        valueFmt: (v) => `${v} h`,
      }),
      table: {
        headers: ['檢定級別與職類', '術科時長', '核心測驗圖面', '應考關鍵配速'],
        rows: [
          ['丙級電繪（21101）', '4 小時', '壹層平面、正立面、剖面、結構圖', '先建標準圖層與出圖 CTB'],
          ['丙級手繪（21102）', '4.5 小時', '平面、立面、剖面與樓梯大樣', '先輕畫定位線再統一上墨'],
          ['乙級電繪（21101）', '4 小時', '多層平立剖、構造詳圖與基地配置', '活用圖塊與視埠快速配置'],
          ['乙級手繪（21102）', '6 小時', '平立剖、細部大樣＋上色透視圖', '預留最後 90 分鐘給透視與彩繪'],
        ],
      },
      takeaways: [
        '技能檢定乙級證照於四技二專技優甄審具備顯著加分資格（依當年度簡章規定）。',
        '術科閱卷首重「圖面完整不缺項、比例與尺寸正確、線寬層次分明與圖名比例尺齊全」。',
      ],
    },
  ],
};
