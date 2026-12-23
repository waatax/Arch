import type { TopicVisualMap } from '../types';
import {
  arrow, barChart, box, circle, dim, dot, flow, ground, line, lineChart,
  path, pill, polar, polygon, polyline, rect, svg, text, timeline,
} from '../kit';

/** V10.2 國英、建築延伸與自然社會跨科新增 36 幅教學向量圖解與數據圖表 */
export const chineseVisualsV102: TopicVisualMap = {
  'classical-literature': [
    {
      concept: '文言五大高頻虛詞（之、其、以、而、於）語法定位表',
      kind: 'diagram',
      title: '文言文「之、而、以、於」語法位置速判定位圖',
      caption: '不憑語感硬猜，直接檢查虛詞前後的詞性與語意順逆，3 秒鎖定精準詞義。',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['「之」看後字', '動+之 → 代詞它', '名+之+名 → 的', '之+地名 → 前往'],
          ['「而」看順逆', '同向 → 而且、就', '相反 → 卻、但是', '修飾 → 著、地'],
          ['「以」看對象', '+工具 → 用、拿', '+原因 → 因為', '+動作 → 用來'],
          ['「於」看位置', '+處所 → 在、到', '形+於 → 比', '被動 → 被'],
        ], { w: 122, h: 98, gap: 14, tones: ['blue', 'red', 'green', 'amber'], size: 11 });
        return svg(554, 134, s);
      })(),
      takeaways: [
        '「送孟浩然之廣陵」之字後接地名，為動詞「前往、到」。',
        '前後語意對立時，「而」必譯作轉折詞「卻、但是」。',
      ],
    },
  ],
  'modern-literature': [
    {
      concept: '書信提稱語、問候語與公文「上行、平行、下行」稱謂精準配對',
      kind: 'diagram',
      title: '標準中式書信信封格式與三路稱謂啟封防雷示意圖',
      caption: '中路寫收信人姓名職稱加啟封詞（師長道啟／平輩台啟，絕禁「敬啟」），左下為寄信人自稱緘。',
      svg: (() => {
        let s = '';
        s += rect(36, 20, 176, 174, { tone: 'ink', fill: 'paper', w: 2 });
        s += rect(170, 30, 30, 34, { tone: 'red', fill: 'red', soft: true, dash: 'dash' });
        s += text(185, 51, '郵票', { tone: 'red', size: 10, anchor: 'middle' });
        s += text(162, 118, '收信人地址（右路）', { tone: 'muted', size: 10.5, anchor: 'middle', rotate: 90 });
        s += rect(108, 42, 34, 132, { tone: 'blue', fill: 'blue', soft: true });
        s += text(125, 108, '陳大明老師 道啟', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle', rotate: 90 });
        s += text(66, 136, '學生 〇〇 敬緘', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle', rotate: 90 });
        s += box(240, 26, 298, 160, ['統測應用文三鐵律', '1. 禁寫「〇〇敬啟」（不敬！）', '2. 提稱語：父母膝下、師長函丈、', '   平輩大鑒／足下、晚輩青覽', '3. 公文三向：上行「鈞／鑒核」、', '   平行「貴／查照」、下行「該／照辦」', '4. 新居建築落成：美輪美奐、棟宇維新'], { tone: 'amber', size: 11.5 });
        return svg(554, 208, s);
      })(),
      takeaways: [
        '「杏壇」指教育界、「杏林」指醫療界，賀詞切忌混搭。',
        '寫信給長輩不寫「家父」給郵差看，信封須寫收信人全名加尊稱。',
      ],
    },
  ],
  'reading-comprehension': [
    {
      concept: '統測長文與跨文本閱讀「三層證據定位法」',
      kind: 'diagram',
      title: '統測閱讀測驗四大誘答陷阱排雷檢查表流程圖',
      caption: '先題後文劃證據，逐一過濾「絕對化擴張、張冠李戴、因果倒置、忽略分母」四大陷阱即可穩拿高分。',
      svg: (() => {
        let s = '';
        s += flow(14, 20, [
          ['陷阱 1：絕對化', '皆、必、唯一', '原文多寫「部分」'],
          ['陷阱 2：張冠李戴', '甲立場塞給乙', '雙文本必分圈標記'],
          ['陷阱 3：強加因果', '並列說成導致', '回原文查因果詞'],
          ['陷阱 4：漏查分母', '人數少≠比例低', '核對母體與附註'],
        ], { w: 122, h: 88, gap: 14, tones: ['red', 'amber', 'violet', 'blue'], size: 11 });
        return svg(554, 126, s);
      })(),
      takeaways: [
        '答案 100% 須由文章或圖表內證據支持，切忌靠常識腦補。',
        '非連續性圖表先讀標題、座標單位、圖例與註腳四要素。',
      ],
    },
  ],
  'writing-expression': [
    {
      concept: '統測國文寫作 24 分高分架構',
      kind: 'diagram',
      title: '統測國文四段式高分寫作結構與 50 分鐘時間配置藍圖',
      caption: '四段精煉 600–750 字：首段破題扣圖表、二段具體感官轉折事例、三段思辨拓寬視野、末段回扣收束。',
      svg: (() => {
        let s = '';
        s += flow(14, 20, [
          ['① 破題定調', '約 100 字', '扣題名＋圖表向度'],
          ['② 具體事例', '約 250 字', '寫出前後「轉變細節」'],
          ['③ 思辨反思', '約 200 字', '正反辯證・界線拿捏'],
          ['④ 餘韻收束', '約 100 字', '回扣首段意象作結'],
        ], { w: 122, h: 88, gap: 14, tones: ['blue', 'green', 'violet', 'amber'], size: 11 });
        s += pill(278, 136, '建築科獨家加分素材：手做模型 IKEA 效應、老屋修復價值演變、設計取捨', 'green', 11.5);
        return svg(554, 160, s);
      })(),
      takeaways: [
        '一個細膩真實的生活或實作場景，得分遠勝滿紙空洞名言佳句。',
        '考試時間分配：選擇題限 45 分鐘內完成，保留足額 50 分鐘從容寫作。',
      ],
    },
  ],
  'cultural-knowledge': [
    {
      concept: '天干地支紀年與十二時辰速算',
      kind: 'diagram',
      title: '十二時辰 24 小時對照羅盤（子時 23–01 點、午時 11–13 點基準）',
      caption: '每個時辰涵蓋 2 小時，牢記「子半夜、卯日出、午正午、酉日落」四正點，即可秒推全天十二時辰！',
      svg: (() => {
        let s = '';
        const cx = 148, cy = 104, r = 68;
        s += circle(cx, cy, r, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        const pts: [number, string, 'red' | 'blue' | 'amber' | 'green'][] = [
          [90, '午 (11-13)', 'red'],
          [0, '酉 (17-19)', 'amber'],
          [-90, '子 (23-01)', 'blue'],
          [180, '卯 (05-07)', 'green'],
        ];
        for (const [deg, lbl, tone] of pts) {
          const [px, py] = polar(cx, cy, r, deg);
          const [lx, ly] = polar(cx, cy, r + (deg === 0 || deg === 180 ? 42 : 22), deg);
          s += dot(px, py, 4.5, tone);
          s += text(lx, ly, lbl, { tone, size: 11, weight: 'bold', anchor: 'middle', baseline: 'middle' });
        }
        s += text(cx, cy + 4, '一甲子 = 60 年', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += box(286, 28, 256, 152, ['必背傳統年齡代稱', '• 15 歲：志學（男）／及笄（女）', '• 20 歲：弱冠（男）', '• 30 歲：而立｜40 歲：不惑', '• 50 歲：知命｜60 歲：花甲耳順', '• 70 歲：古稀／從心所欲', '• 春聯面對大門：右仄上聯、左平下聯'], { tone: 'amber', size: 11 });
        return svg(556, 206, s);
      })(),
      takeaways: [
        '十天干配十二地支最小公倍數為 60 年（一甲子），西元尾數 4 必為「甲」。',
        '建築經典《營造法式》（北宋李誡材分制）與《園冶》（明計成因借造園）常入文化題。',
      ],
    },
  ],
};

export const englishVisualsV102: TopicVisualMap = {
  'vocabulary-phrases': [
    {
      concept: '統測字彙高頻字根字首密碼',
      kind: 'diagram',
      title: '建築與統測高頻字根樹（struct 建造 / spect 看 / port 運）擴字圖',
      caption: '結合字首方向（con-/in-/re-/de-）與核心字根，不死背也能看穿長單字的核心意義。',
      svg: (() => {
        let s = '';
        s += flow(14, 20, [
          ['struct = 建造', 'construct 建造', 'destruct 破壞', 'infrastructure 基建'],
          ['spect = 看', 'inspect 驗收檢查', 'perspective 透視', 'respect 尊重'],
          ['port = 運送', 'support 支承', 'transport 運輸', 'portable 可攜的'],
        ], { w: 162, h: 102, gap: 18, tones: ['blue', 'green', 'violet'], size: 11.5 });
        return svg(542, 142, s);
      })(),
      takeaways: [
        '先看字尾定詞性（-tion 名、-ive/-al 形、-ly 副），再拆字根猜字義。',
        'take place / happen / occur 絕無被動語態。',
      ],
    },
  ],
  'grammar-patterns': [
    {
      concept: '現在完成式 vs 過去簡單式',
      kind: 'diagram',
      title: '過去簡單式（過去斷點）vs 現在完成式（過去延續至今）時間軸對照圖',
      caption: 'saw yesterday / in 2020 為已結束之過去點必用 V-ed；since 2020 / in the past 5 years 連到 Now 必用 have/has + p.p.！',
      svg: (() => {
        let s = '';
        s += arrow(32, 92, 514, 92, { tone: 'ink', w: 2, label: 'Time' });
        // Past point
        s += dot(146, 92, 5.5, 'blue');
        s += box(64, 22, 166, 46, ['過去簡單式 V-ed', 'yesterday / in 2020 / ago'], { tone: 'blue', size: 11 });
        s += line(146, 68, 146, 86, { tone: 'blue', w: 1.8 });
        // Present perfect span
        s += dot(446, 92, 6, 'red');
        s += text(446, 114, 'NOW (現在)', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += line(236, 92, 440, 92, { tone: 'green', w: 5 });
        s += box(244, 128, 222, 50, ['現在完成式 have/has + p.p.', 'since + 過去點 / in the past 5 years'], { tone: 'green', size: 11 });
        return svg(548, 192, s);
      })(),
      takeaways: [
        '「The number of + 複名」接單數動詞 has；「A number of + 複名」接複數動詞 have。',
        '過去兩事件中「更早發生者」用過去完成式 had + p.p.。',
      ],
    },
  ],
  'conversation-daily-use': [
    {
      concept: '統測對話題「問句關鍵字配對」',
      kind: 'diagram',
      title: '統測英文對話題四大疑問詞（How long / often / soon / far）精準配對圖',
      caption: '從答句時間／距離單位反鎖疑問詞，秒殺統測第二大題誘答陷阱。',
      svg: (() => {
        let s = '';
        s += flow(14, 20, [
          ['How long?', '持續多久', 'For 2 years / Since…'],
          ['How often?', '發生頻率', 'Twice a week'],
          ['How soon?', '還要多久(未來)', 'In 3 days'],
          ['How far?', '兩地距離', 'Two blocks away'],
        ], { w: 122, h: 86, gap: 14, tones: ['blue', 'green', 'amber', 'violet'], size: 11 });
        return svg(554, 126, s);
      })(),
      takeaways: [
        'Would you mind...? 表示「不介意」必答否定詞 No / Not at all / Of course not。',
        'I couldn\'t agree more 與 You can say that again 皆表「100% 贊同」。',
      ],
    },
  ],
  'grammar-clauses': [
    {
      concept: '關係代名詞 who / which / that / whose 與關副 where / when 黃金判別樹',
      kind: 'diagram',
      title: '關係子句選字決策樹（what / who / which / where / whose 三秒定位）',
      caption: '先查前面有無先行詞，再查後面子句缺不缺主／受詞，逗號與介系詞後一律禁用 that！',
      svg: (() => {
        let s = '';
        s += box(188, 12, 168, 34, '空格前有「先行詞」嗎？', { tone: 'blue', size: 12 });
        s += arrow(216, 46, 98, 76, { tone: 'red', w: 2, label: '無', labelPos: 'mid', labelOffset: [-20, -4] });
        s += arrow(328, 46, 396, 76, { tone: 'green', w: 2, label: '有', labelPos: 'mid', labelOffset: [8, -4] });
        s += box(22, 80, 148, 56, ['選 what', '(= the thing which)', '無先行詞專用！'], { tone: 'red', size: 11.5 });
        s += box(256, 80, 276, 34, '後面子句「缺主詞或受詞」嗎？', { tone: 'green', size: 11.5 });
        s += arrow(326, 114, 250, 144, { tone: 'blue', w: 2, label: '缺', labelPos: 'mid', labelOffset: [-18, 0] });
        s += arrow(454, 114, 468, 144, { tone: 'amber', w: 2, label: '完整', labelPos: 'mid', labelOffset: [8, 0] });
        s += box(154, 148, 198, 46, ['關代 who / which / that', '(逗號／介系詞後禁用 that)'], { tone: 'blue', size: 11 });
        s += box(368, 148, 180, 46, ['關副 where / when', '或所有格 whose + N'], { tone: 'amber', size: 11 });
        return svg(562, 208, s);
      })(),
      takeaways: [
        '先將先行詞代回後句檢查及物動詞是否缺受詞，是區分 which 與 where 的不二法門。',
        '名詞後分詞修飾：主動進行用 V-ing、被動完成用 p.p.。',
      ],
    },
  ],
  'reading-infographics': [
    {
      concept: '圖表變化與數據描述英文核心句型',
      kind: 'chart',
      title: '英文數據趨勢介系詞精準辨析（increase BY 差額 vs increase TO 終點）',
      caption: '折線從 40 升至 70：正確描述為 rose by 30（差額）或 rose to 70（終點）；由 70 降至 50 為 dropped by 20 或 dropped to 50。',
      svg: lineChart({
        w: 520, h: 250,
        x: { min: 2021, max: 2025, ticks: [2021, 2022, 2023, 2024, 2025], label: 'Year' },
        y: { min: 0, max: 90, ticks: [0, 20, 40, 60, 80], label: 'Index Value' },
        series: [{ name: 'Green Index', tone: 'blue', markers: true, points: [[2021, 40], [2022, 70], [2023, 70], [2024, 50], [2025, 80]] }],
        overlay: (f) =>
          text(f.X(2021.5), f.Y(64), 'rose BY 30 (TO 70)', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(2022.5), f.Y(77), 'remained stable', { tone: 'muted', size: 10.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(2023.5), f.Y(42), 'dropped BY 20', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' }),
      }),
      table: {
        headers: ['年度區間', '數值變化', '正確英文句型'],
        rows: [
          ['2021 → 2022', '40 → 70 (+30)', 'rose sharply by 30 / rose to 70'],
          ['2022 → 2023', '70 → 70 (持平)', 'remained stable / leveled off at 70'],
          ['2023 → 2024', '70 → 50 (−20)', 'dropped by 20 / fell to 50'],
          ['2024 → 2025', '50 → 80 (新高)', 'reached a peak of 80'],
        ],
      },
      takeaways: [
        'by 後面永遠接「變化差額」；to 後面永遠接「最終落點數值」。',
        '讀英文圖表與價目表必先檢查底部星號 (*) 附註條件。',
      ],
    },
  ],
  'cloze-passage-structure': [
    {
      concept: '篇章結構與轉折詞標點規範',
      kind: 'diagram',
      title: '「雖然／因為」三類英文詞性與標點配對矩陣圖（連接詞・介系詞・轉折副詞）',
      caption: '中文翻譯相同但文法不可互換：Although 接子句、Despite 接名詞、However 須配分號或句點加逗號！',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['從屬連接詞', 'Although / Because', '後接完整 S + V', '絕不與 but/so 並用'],
          ['介系詞片語', 'Despite / Because of', '後接名詞 / V-ing', '絕不可直接接子句'],
          ['轉折副詞', 'However / Therefore', '獨立句或「; ___,」', '不可僅以逗號連接'],
        ], { w: 162, h: 98, gap: 18, tones: ['blue', 'green', 'red'], size: 11.5 });
        return svg(542, 138, s);
      })(),
      takeaways: [
        '空格後有完整主詞＋動詞 → 選連接詞；只有名詞片語 → 選介系詞。',
        '看到「; ____,」標點特徵，直接鎖定 however / therefore / moreover 等副詞。',
      ],
    },
  ],
  'grammar-mastery': [
    {
      concept: '假設語氣三時態公式與「省略 If 倒裝」',
      kind: 'diagram',
      title: '假設語氣「時態後退一格」與省略 If 倒裝（Were / Had / Should）轉換圖',
      caption: '與現在事實相反退至過去式（be 必用 were）；與過去事實相反退至過去完成式（had + p.p.）。',
      svg: (() => {
        let s = '';
        s += flow(16, 20, [
          ['與「現在」相反', 'If S + V-ed / were,', 'S + would + V', '倒裝：Were S …'],
          ['與「過去」相反', 'If S + had + p.p.,', 'S + would have p.p.', '倒裝：Had S + p.p. …'],
          ['與「未來」極不可能', 'If S + should + V,', 'S + will/would + V', '倒裝：Should S + V …'],
        ], { w: 162, h: 98, gap: 18, tones: ['blue', 'red', 'violet'], size: 11.5 });
        return svg(542, 138, s);
      })(),
      takeaways: [
        'should have p.p. 表示「當時本應該做卻沒做」，must have p.p. 表示「過去一定…」。',
        '否定副詞 Never / Not only 移至句首時，主句須改為助動詞＋主詞倒裝。',
      ],
    },
  ],
  'translation-writing': [
    {
      concept: '統測英文非選擇題 16 分（填充、句子重組、中譯英）零失分六點檢核',
      kind: 'diagram',
      title: '統測英文非選擇題 16 分「拆幹 → 拼塊 → 六點防錯掃描」滿分流程圖',
      caption: '寫完填空、重組與中譯英後必執行六點掃描，把最可惜的時態、單複數 -s 與漏冠詞失分全數救回！',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['1. 抓主幹 S+V', '一句限一主要動詞', '忌 There are…like'],
          ['2. 套核心句型', '被動 be + p.p.', 'encourage sb to V'],
          ['3. 意群組裝', '重組劃掉已用字', '核對總字數不漏'],
          ['4. 六點掃描', '大寫・標點・時態', '單複數・冠詞・拼字'],
        ], { w: 122, h: 88, gap: 14, tones: ['blue', 'green', 'amber', 'red'], size: 11 });
        return svg(554, 126, s);
      })(),
      takeaways: [
        '花費三動詞口訣：人 spend (+V-ing)、It takes (+to V)、物 costs (+錢)。',
        '字首提示填空抄寫答案時切忌把題目已印出的首尾字母重複抄寫。',
      ],
    },
  ],
};

export const extensionsVisualsV102: TopicVisualMap = {
  'construction-methods': [
    {
      concept: '屋頂五層隔熱防水構造與浴廁彈性防水施作標準細節',
      kind: 'diagram',
      title: '台灣建築平屋頂五層防水隔熱構造與女兒牆泛水 30 cm 剖面詳圖',
      caption: '由下而上依序為 RC 結構版 → 洩水找平 → 轉角倒角＋主防水層（上翻 30 cm）→ 隔熱層 → 保護層面磚。',
      svg: (() => {
        let s = '';
        // Parapet wall on left
        s += rect(46, 26, 36, 160, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        // RC roof slab
        s += rect(82, 152, 260, 34, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        // Slope screed
        s += polygon([[82, 140], [342, 148], [342, 152], [82, 152]], { tone: 'amber', fill: 'amber', soft: true });
        // Waterproof membrane turning up parapet 30cm
        s += polyline([[82, 66], [82, 134], [92, 140], [342, 146]], { tone: 'red', w: 3.2 });
        // Insulation + protection tile
        s += rect(92, 118, 250, 18, { tone: 'blue', fill: 'blue', soft: true, w: 1.5 });
        s += rect(92, 104, 250, 14, { tone: 'green', fill: 'green', soft: true, w: 1.5 });
        s += dim(38, 66, 38, 138, '上翻 ≥30cm', { offset: -20, tone: 'red' });
        s += box(360, 34, 184, 148, ['五層次構造（由上至下）', '1. 面磚保護層＋伸縮縫', '2. XPS 隔熱層防熱脹', '3. 主防水層 (試水48–72hr)', '4. 1%–2% 洩水找平層', '5. RC 結構屋頂版'], { tone: 'blue', size: 11 });
        return svg(556, 204, s);
      })(),
      takeaways: [
        '女兒牆陰角必做 45° 倒角並貼不織布補強網，防水上翻 ≥ 30 cm。',
        '防水施作完畢必做 48–72 小時蓄水試驗檢核零滲漏後再覆蓋隔熱與面磚。',
      ],
    },
  ],
  'spatial-design': [
    {
      concept: '無障礙設計黃金法規數據',
      kind: 'diagram',
      title: '無障礙設計四大黃金空間尺度平面示意（坡度 1:12、150 cm 迴轉圓、門淨寬 80+ cm）',
      caption: '通用設計將輪椅迴轉圓（Ø150 cm）、平緩坡道（≤ 1:12）與順平門寬直接融入平面模矩，造福高齡與推車族群。',
      svg: (() => {
        let s = '';
        // Turning circle bathroom
        s += rect(34, 34, 174, 146, { tone: 'ink', fill: 'paper', w: 2 });
        s += circle(122, 108, 56, { tone: 'blue', fill: 'blue', soft: true, dash: 'dash', w: 2 });
        s += dim(66, 108, 178, 108, 'Ø ≥ 150 cm', { tone: 'blue' });
        s += text(122, 24, '無障礙輪椅 360° 迴轉淨空間', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Door clearance
        s += line(34, 180, 74, 180, { tone: 'ink', w: 3 });
        s += line(144, 180, 208, 180, { tone: 'ink', w: 3 });
        s += dim(74, 192, 144, 192, '門淨寬 ≥80cm', { offset: 8, tone: 'red' });
        // 1:12 Ramp section
        s += ground(252, 526, 166);
        s += polygon([[272, 166], [462, 166], [462, 120], [516, 120], [516, 166]], { tone: 'green', fill: 'green', soft: true, w: 2 });
        s += text(364, 134, '斜率 ≤ 1 : 12 (8.33%)', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle', rotate: -13 });
        s += text(488, 110, '平台 ≥150cm', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += pill(392, 54, '坡道淨寬 ≥ 90 cm｜每升 75 cm 必設水平平台', 'violet', 11);
        return svg(546, 214, s);
      })(),
      takeaways: [
        '扶手設雙層（高 85 cm 與 65 cm）兼顧站立長者、兒童與輪椅使用者。',
        '台灣亞熱帶建築設計：坐北朝南配水平遮陽板、西向採垂直格柵防西曬。',
      ],
    },
    {
      concept: '台灣亞熱帶基地微氣候對策',
      kind: 'diagram',
      title: '台灣亞熱帶建築被動式微氣候對策剖面圖（南向深遮陽＋西南穿堂風＋煙囪拔風）',
      caption: '利用夏季正午高仰角以水平出簷遮熱、冬季低仰角引入暖陽，並以低進高出開窗形成自然穿堂風與熱壓排熱。',
      svg: (() => {
        let s = '';
        s += ground(24, 520, 184);
        s += rect(144, 72, 240, 112, { tone: 'ink', fill: 'paper', w: 2 });
        // Deep south overhang
        s += line(102, 72, 396, 72, { tone: 'amber', w: 4 });
        s += text(152, 62, '南向深出簷', { tone: 'amber', size: 11, weight: 'bold' });
        // Summer vs winter sun
        s += arrow(74, 20, 128, 70, { tone: 'red', w: 2.2, label: '夏陽高角(擋住!)', labelPos: 'start', labelOffset: [8, 2] });
        s += arrow(42, 86, 204, 168, { tone: 'amber', w: 2, dash: 'dash', label: '冬陽低角(入室)', labelPos: 'start', labelOffset: [-6, 16] });
        // Cross ventilation + stack effect
        s += arrow(86, 152, 236, 146, { tone: 'blue', w: 2.4, label: '西南涼風低進', labelPos: 'start', labelOffset: [-12, 16] });
        s += path('M236,146 Q296,136 336,88', { tone: 'blue', w: 2.2 });
        s += arrow(336, 88, 444, 54, { tone: 'green', w: 2.4, label: '熱氣高窗排出', labelOffset: [4, -4] });
        return svg(548, 204, s);
      })(),
      takeaways: [
        '南北向開窗用水平遮陽板；東西向低角度強光改用垂直遮陽格柵。',
        '將樓梯間、浴廁與機房配置在西側作為熱緩衝帶，顯著降低冷氣負荷。',
      ],
    },
  ],
  'portfolio-and-design-discourse': [
    {
      concept: '甄試面試與評圖答辯（Design Crit）結構化論述',
      kind: 'diagram',
      title: '科大建築系甄試 3 分鐘面試答辯「P-A-R 黃金敘事結構」時間軸',
      caption: '30 秒定錨基地痛點 → 90 秒以分析圖展開空間策略 → 60 秒交代構造法規落實與誠實反思，徹底征服評圖教授。',
      svg: (() => {
        let s = '';
        s += flow(16, 22, [
          ['P · Problem (30秒)', '基地痛點觀察', '氣候・動線・社區議題'],
          ['A · Approach (90秒)', '空間設計策略', '量體演變與剖面光影'],
          ['R · Realization (60秒)', '構造落實與反思', '材料尺度＋改進願景'],
        ], { w: 162, h: 92, gap: 18, tones: ['red', 'blue', 'green'], size: 11.5 });
        return svg(542, 134, s);
      })(),
      takeaways: [
        '作品集必附「圖形比例尺」，避免 PDF 螢幕縮放或列印後比例失真。',
        '教授看重「從草圖到修正的迭代過程」，勝過只放華麗最終渲染圖。',
      ],
    },
  ],
  'certification': [
    {
      concept: '116 統測自主選考與 06 群建築校系升學攻略',
      kind: 'diagram',
      title: '高工建築科升學與建築師國家高考完整職涯進階路徑圖',
      caption: '從高工丙／乙級證照與 116 統測專業高加權出發，經大學建築系（B.Arch）實作訓練，邁向國家建築師執照。',
      svg: (() => {
        let s = '';
        s += flow(14, 20, [
          ['高一～高二', '製圖／測量丙乙級', '累積作品集專題'],
          ['高三 116 統測', '06 群專一＋專二', '高加權核心護城河'],
          ['科大建築系', '4–5 年設計評圖', '結構・構造・環控'],
          ['國家建築師高考', '6 科及格制', '開業設計監造簽證'],
        ], { w: 122, h: 88, gap: 14, tones: ['blue', 'red', 'green', 'violet'], size: 11 });
        return svg(554, 128, s);
      })(),
      takeaways: [
        '116 自主選考鐵律：對所有目標校系採計科目取「聯集」，少考一科即失資格。',
        '建築製圖應用丙／乙級檢定學科與統測專二高度重疊，能雙效備考。',
      ],
    },
  ],
};

export const physicsVisualsV102: TopicVisualMap = {
  'thermodynamics': [
    {
      concept: '複層建築外牆串聯熱阻計算與熱傳透率 U 值檢核',
      kind: 'diagram',
      title: '複層隔熱牆串聯熱阻與各層溫度降分布圖（薄 XPS 隔熱板擋掉 70%+ 溫差）',
      caption: '穩態熱流處處相等，各層溫降 ΔT_i 與該層熱阻 R_i = d_i/k_i 成正比；低 k 值隔熱層貢獻最大溫降！',
      svg: (() => {
        let s = '';
        s += rect(74, 42, 130, 120, { tone: 'muted', fill: 'muted', soft: true, w: 1.8 });
        s += rect(204, 42, 46, 120, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += rect(250, 42, 28, 120, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(139, 178, 'RC 牆 15cm (R≈0.10)', { tone: 'muted', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(227, 178, 'XPS 3cm', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Temperature drop line overlay
        s += polyline([[46, 54], [74, 58], [204, 72], [250, 146], [278, 150], [312, 152]], { tone: 'red', w: 2.6 });
        s += text(46, 44, '室外 38°C', { tone: 'red', size: 11, weight: 'bold' });
        s += text(290, 142, '室內 26°C', { tone: 'blue', size: 11, weight: 'bold' });
        s += box(352, 44, 190, 118, ['外殼節能核心', '• R_tot = Σ(d_i / k_i)', '• U = 1 / R_tot（越小越省電）', '• XPS 雖僅 3 cm，熱阻', '  竟為 15 cm RC 牆 8 倍！'], { tone: 'green', size: 11 });
        return svg(556, 196, s);
      })(),
      takeaways: [
        '單靠加厚 RC 牆隔熱效率極低，加貼薄層低 k 隔熱板效果立竿見影。',
        '鋁合金窗框導熱極快易成熱橋，需設斷熱條防止冷氣流失與結露。',
      ],
    },
  ],
  'waves-acoustics': [
    {
      concept: '分貝疊加法則、距離平方反比衰減與賽賓殘響時間 RT60',
      kind: 'chart',
      title: '同分貝聲源（60 dB）台數倍增之對數疊加曲線（×2 僅 +3 dB、×10 才 +10 dB）',
      caption: '分貝採對數尺度：兩台 60 dB 主機並開為 63 dB（絕非 120 dB），十台同時運轉才升高至 70 dB。',
      svg: barChart({
        w: 520, h: 250,
        categories: ['1 台 (基準)', '2 台 (+3 dB)', '4 台 (+6 dB)', '10 台 (+10 dB)'],
        series: [{ name: '合成總音壓級 (dB)', tone: 'violet', values: [60, 63, 66, 70] }],
        y: { min: 50, max: 75, ticks: [50, 55, 60, 65, 70, 75], label: '總音壓級 (dB)' },
        values: true,
        valueFmt: (v) => `${v} dB`,
      }),
      table: {
        headers: ['相同 60 dB 聲源數 N', '對數增量 10 log N', '總分貝數'],
        rows: [
          ['1 台', '+0.0 dB', '60.0 dB'],
          ['2 台', '+3.0 dB', '63.0 dB'],
          ['4 台', '+6.0 dB', '66.0 dB'],
          ['10 台', '+10.0 dB', '70.0 dB'],
        ],
      },
      takeaways: [
        '戶外點聲源距離拉遠 2 倍降 6 dB；道路線聲源拉遠 2 倍降 3 dB。',
        '多孔吸音材改善室內回音（縮短 RT₆₀）；厚重密實牆體才能阻隔鄰房穿透音。',
      ],
    },
  ],
  'optics': [
    {
      concept: '照度平方反比定律、光通量流明與建築自然採光係數 DF',
      kind: 'chart',
      title: '點光源照度平方反比衰減曲線（E = I / r²，距離加倍照度剩 1/4）',
      caption: '吊燈由 1 m 拉高至 2 m，光束涵蓋面積變 4 倍，故桌面照度由 800 lux 驟降至 200 lux！',
      svg: lineChart({
        w: 520, h: 250,
        x: { min: 1, max: 4, ticks: [1, 1.5, 2, 3, 4], label: '燈具至桌面垂直距離 r (m)' },
        y: { min: 0, max: 900, ticks: [0, 200, 400, 600, 800], label: '桌面照度 E (lux)' },
        series: [{ name: 'E = 800 / r² (lux)', tone: 'amber', smooth: true, markers: true, points: [[1, 800], [1.5, 356], [2, 200], [3, 89], [4, 50]] }],
      }),
      table: {
        headers: ['距桌面高度 r (m)', '照度 E (lux)', '與基準 r=1m 比例'],
        rows: [
          ['1.0 m', '800 lux（適合製圖）', '100%'],
          ['2.0 m', '200 lux', '25% (1/4)'],
          ['3.0 m', '89 lux', '11% (1/9)'],
          ['4.0 m', '50 lux', '6.25% (1/16)'],
        ],
      },
      takeaways: [
        '照度單位 1 lux = 1 lm/m²；製圖室與教室桌面設計照度須達 500–750 lux。',
        '演色性 Ra 越高越能準確辨別建材與塗料原色。',
      ],
    },
  ],
};

export const chemistryVisualsV102: TopicVisualMap = {
  'chemical-reactions': [
    {
      concept: '石灰石煅燒脫碳計量與卜作嵐二次水化反應方程式',
      kind: 'diagram',
      title: '水泥熟料煅燒原料脫碳質量計量圖（100 g CaCO₃ → 56 g CaO + 44 g CO₂↑）',
      caption: '即使完全改用綠電加熱旋窯，石灰石分解本身每 100 公斤仍會必然釋放 44 公斤 CO₂，這正是推廣低碳混合水泥的主因。',
      svg: (() => {
        let s = '';
        s += flow(20, 28, [
          ['石灰石原料', 'CaCO₃ (MW = 100)', '100 公斤'],
          ['1450°C 旋窯', '高溫吸熱脫碳', '熟料主源'],
          ['氧化鈣熟料', 'CaO (MW = 56)', '56 公斤'],
        ], { w: 146, h: 74, gap: 26, tones: ['blue', 'amber', 'green'], size: 11.5 });
        s += arrow(266, 26, 396, 12, { tone: 'red', w: 2.4, label: '逸出 CO₂ 44 公斤', labelOffset: [8, 5] });
        return svg(548, 124, s);
      })(),
      takeaways: [
        '減少熟料係數（以爐石、飛灰、細石灰石粉取代）是最直接的營建減碳途徑。',
        '卜作嵐二次反應把可溶 Ca(OH)₂ 轉化為緻密 C-S-H 膠體。',
      ],
    },
  ],
  'redox': [
    {
      concept: '鋼筋電化學鏽蝕陰陽極半反應與陰極保護',
      kind: 'diagram',
      title: 'RC 鋼筋電化學微電池鏽蝕與體積膨脹 2–6 倍撐裂保護層剖面圖',
      caption: '陽極鐵氧化失電子（Fe→Fe²⁺+2e⁻），電子流向陰極遇水氧還原，生成疏鬆紅鏽膨脹數倍將保護層撐裂剝落。',
      svg: (() => {
        let s = '';
        s += rect(36, 42, 310, 124, { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += rect(36, 108, 310, 22, { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += rect(116, 98, 62, 42, { tone: 'red', fill: 'red', soft: true, rx: 12, w: 2 });
        s += text(147, 123, '陽極鏽膨脹', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += polyline([[147, 98], [136, 68], [154, 42]], { tone: 'red', w: 2.2 });
        s += arrow(178, 119, 272, 119, { tone: 'green', w: 2.2, label: '2e⁻ 流向陰極', labelPos: 'mid', labelOffset: [0, 28] });
        s += box(366, 40, 178, 126, ['防止鋼筋鏽蝕四防線', '1. 充足保護層厚度', '2. 低水膠比密實抗滲', '3. 管制氯離子來源', '4. 犧牲陽極 (鍍鋅／鋅塊)'], { tone: 'green', size: 11 });
        return svg(558, 184, s);
      })(),
      takeaways: [
        '陽極氧化（失電子鏽蝕）、陰極還原（受保護），氯離子與中性化會加速破壞鈍化膜。',
        '鋼筋鏽蝕體積膨脹 2–6 倍是造成外牆混凝土剝落的元兇。',
      ],
    },
  ],
};

export const socialVisualsV102: Record<string, TopicVisualMap> = {
  history: {
    'taiwan-history': [
      {
        concept: '台灣近百年建築語彙斷代指南',
        kind: 'diagram',
        title: '台灣建築風格演變時間軸（清領合院 → 日治辰野 → 現代主義 → 地域綠建築）',
        caption: '從傳統磚木合院、日治紅磚白帶官廳、戰後薄殼現代主義到當代回應亞熱帶氣候的永續地域建築。',
        svg: (() => {
          const s = timeline(40, 504, 110, [1850, 2025], [
            { at: 1865, label: ['清領合院', '燕尾馬背磚木'], tone: 'amber', up: true },
            { at: 1912, label: ['日治前期', '辰野紅磚白帶'], tone: 'red', up: false },
            { at: 1938, label: ['日治後期', 'RC 折衷・帝冠'], tone: 'violet', up: true },
            { at: 1963, label: ['戰後現代', '路思義教堂薄殼'], tone: 'blue', up: false },
            { at: 2006, label: ['當代永續', '北投圖書館・宜蘭厝'], tone: 'green', up: true },
          ], { ticks: [1860, 1900, 1940, 1980, 2020] });
          return svg(556, 214, s);
        })(),
        takeaways: [
          '辰野式樣代表：總統府、臺大醫院舊館、舊臺中火車站（紅磚水平白帶）。',
          '地域現代主義強調以深遮陽、通風、在地材料回應台灣多雨強震風土。',
        ],
      },
    ],
    'world-history': [
      {
        concept: '西洋建築結構突破時間軸',
        kind: 'diagram',
        title: '西洋建築結構跨度進化鏈（希臘梁柱 → 羅馬拱穹 → 哥德飛扶壁 → 現代鋼骨）',
        caption: '每一代建築美學的躍升都源自結構材料與傳力系統的突破。',
        svg: (() => {
          let s = '';
          s += flow(14, 20, [
            ['古希臘', '石造梁柱系統', '三柱式・柱距密'],
            ['古羅馬', '拱券與混擬土穹頂', '萬神殿 43m 跨距'],
            ['中世紀哥德', '尖拱＋飛扶壁', '解放高聳花窗'],
            ['現代主義', '鋼骨 RC 框架', '柯比意現代五點'],
          ], { w: 122, h: 88, gap: 14, tones: ['amber', 'red', 'violet', 'blue'], size: 11 });
          return svg(554, 128, s);
        })(),
        takeaways: [
          '哥德式以室外飛扶壁導引側推力，使牆壁不再承重而能大面開窗。',
          '柯比意現代五點：底層架空、屋頂花園、自由平面、自由立面、水平長窗。',
        ],
      },
    ],
  },
  geography: {
    'environment-terrain': [
      {
        concept: '順向坡 vs 逆向坡與等高線地形判讀',
        kind: 'diagram',
        title: '山坡地開發防災剖面：致命順向坡（切腳失穩）vs 相對安全逆向坡',
        caption: '岩層傾向與坡面一致為順向坡，開挖切斷坡腳極易引發大規模層面滑動；建築技術規則規定山坡地平均坡度逾 30% 的坵塊不得配置建築物。',
        svg: (() => {
          let s = '';
          // Dip slope (dangerous)
          s += box(16, 12, 246, 24, '✕ 順向坡（岩層順坡滑出：極危險）', { tone: 'red', size: 11.5 });
          s += polygon([[34, 174], [242, 174], [242, 56]], { tone: 'red', fill: 'red', soft: true, w: 2 });
          for (let d = 24; d <= 96; d += 24) s += line(34 + d * 1.4, 174, 242, 56 + d * 0.85, { tone: 'red', dash: 'dash', w: 1.4 });
          s += rect(122, 100, 44, 26, { tone: 'ink', fill: 'paper', w: 1.6 });
          s += arrow(130, 124, 72, 158, { tone: 'red', w: 2.6, label: '沿層滑動!', labelOffset: [-6, 14] });
          // Scarp slope (safer)
          s += box(288, 12, 250, 24, '✓ 逆向坡（岩層內傾：相對穩定）', { tone: 'green', size: 11.5 });
          s += polygon([[306, 174], [516, 174], [516, 56]], { tone: 'green', fill: 'green', soft: true, w: 2 });
          for (let d = 0; d <= 72; d += 24) s += line(366 + d * 1.3, 140 - d * 0.72, 466 + d * 0.65, 174, { tone: 'green', dash: 'dash', w: 1.4 });
          s += rect(396, 100, 44, 26, { tone: 'ink', fill: 'paper', w: 1.6 });
          s += text(414, 194, '等高線口訣：凸高為山谷、凸低為山脊', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle' });
          return svg(554, 208, s);
        })(),
        takeaways: [
          '等高線越密坡越陡；V 字尖端指向高海拔處為集水山谷，忌設建物。',
          '順向坡嚴禁隨意開挖坡腳，並須強化截水溝避免雨水潤滑岩層面。',
        ],
      },
    ],
    'climate-environment': [
      {
        concept: '台灣太陽高度角計算與都市熱島效應（UHI）五大降溫建築策略',
        kind: 'chart',
        title: '台灣北回歸線（23.5°N）四季正午太陽高度角對比圖',
        caption: '夏至太陽幾近頭頂 90°、春秋分 66.5°、冬至降至 43°，建築南向水平遮陽板可精準「夏擋冬進」！',
        svg: barChart({
          w: 520, h: 245,
          categories: ['夏至 (6/21)', '春分／秋分', '冬至 (12/21)'],
          series: [{ name: '正午太陽高度角 α (°)', tone: 'amber', values: [90, 66.5, 43] }],
          y: { min: 0, max: 100, ticks: [0, 25, 45, 66.5, 90], label: '太陽高度角 (°)' },
          values: true,
          valueFmt: (v) => `${v}°`,
        }),
        table: {
          headers: ['節氣', '太陽直射緯度', '北緯 23.5° 正午高度角', '北緯 25° (台北) 高度角'],
          rows: [
            ['夏至', '23.5°N', '90.0°', '88.5°'],
            ['春分／秋分', '0°', '66.5°', '65.0°'],
            ['冬至', '23.5°S', '43.0°', '41.5°'],
          ],
        },
        takeaways: [
          '公式：正午太陽高度角 α = 90° − |當地緯度 − 太陽直射緯度|。',
          '緩解都市熱島（UHI）五大建築對策：風廊、淺色屋頂、綠化、透水鋪面、騎樓遮陽。',
        ],
      },
    ],
    'environmental-issues': [
      {
        concept: '海綿城市低衝擊開發（LID）與台灣土壤液化潛勢區基礎防災',
        kind: 'diagram',
        title: '土壤液化三要素交集圖與海綿城市 LID 防災工法對應',
        caption: '「疏鬆細砂＋高地下水位＋強烈地震」三者齊聚即誘發土壤液化；須採基樁、深開挖筏基或地盤改良根治。',
        svg: (() => {
          let s = '';
          s += circle(146, 86, 54, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
          s += circle(206, 86, 54, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
          s += circle(176, 136, 54, { tone: 'red', fill: 'red', soft: true, w: 1.8 });
          s += text(118, 76, '疏鬆細砂', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
          s += text(234, 76, '高水位', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
          s += text(176, 168, '強震搖晃', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
          s += text(176, 108, '液化!', { tone: 'ink', size: 12, weight: 'bold', anchor: 'middle' });
          s += box(284, 34, 256, 138, ['土壤液化與都市防洪對策', '• 液化根治：基樁貫入硬盤／', '  地下室筏基／高壓噴射灌漿', '• 海綿城市 LID 六字訣：', '  滲、滯、蓄、淨、用、排', '• 透水磚＋雨水花園＋地下滯洪池'], { tone: 'green', size: 11.5 });
          return svg(556, 204, s);
        })(),
        takeaways: [
          '土壤液化三要件缺一不可，改善地盤或深基礎即可完全確保安全。',
          '海綿城市目標是就地入滲滯洪，大幅削減極端暴雨都市尖峰流量。',
        ],
      },
    ],
  },
  civics: {
    'law-life': [
      {
        concept: '台灣建築法規四層位階與《公寓大廈管理條例》專有／共用界線',
        kind: 'diagram',
        title: '台灣建築法規四層法律位階金字塔（下位不得牴觸上位）',
        caption: '從憲法、立法院建築法、中央建築技術規則到地方分區自治條例，層層銜接規範營建安全與公益。',
        svg: (() => {
          let s = '';
          s += polygon([[276, 18], [344, 56], [208, 56]], { tone: 'red', fill: 'red', soft: true, w: 1.8 });
          s += text(276, 46, '憲法', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' });
          s += polygon([[200, 62], [352, 62], [394, 100], [158, 100]], { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
          s += text(276, 86, '法律：建築法・公寓大廈管理條例', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
          s += polygon([[150, 106], [402, 106], [446, 144], [106, 144]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
          s += text(276, 130, '命令規則：《建築技術規則》（建蔽・防火・無障礙）', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
          s += polygon([[98, 150], [454, 150], [500, 188], [52, 188]], { tone: 'green', fill: 'green', soft: true, w: 1.8 });
          s += text(276, 174, '地方自治條例：各縣市建管與土地使用分區管制', { tone: 'green', size: 11.5, weight: 'bold', anchor: 'middle' });
          return svg(552, 202, s);
        })(),
        takeaways: [
          '建築物施工流程必領三照：建造執照（開工）→ 使用執照（完工）→ 拆除執照。',
          '承重牆、主要柱梁、外牆與逃生梯間皆屬共用與結構安全紅線，嚴禁私自拆除占用。',
        ],
      },
    ],
    'environment-policy': [
      {
        concept: '《氣候變遷因應法》2050 淨零建築路徑與環評（EIA）公民參與程序',
        kind: 'diagram',
        title: '台灣建築能效評估標示（BERS 1⁺ 近零碳～7 級）與環評二階審查流程',
        caption: 'BERS 標示以 1⁺ 級（近零碳建築）為最高能效標竿；大型開發須經一階與二階環境影響評估保障公民參與。',
        svg: (() => {
          let s = '';
          s += flow(16, 20, [
            ['BERS 1⁺ 級', '近零碳建築 ★', '最高能效標竿'],
            ['BERS 1–2 級', '高效節能建築', '公有新建先達標'],
            ['BERS 3–5 級', '一般耗能等級', '鼓勵外殼空調改善'],
            ['BERS 6–7 級', '高耗能待翻修', '優先節能改造對象'],
          ], { w: 120, h: 82, gap: 16, tones: ['green', 'blue', 'amber', 'red'], size: 11 });
          s += pill(278, 132, '環評預防原則：未通過環評審查許可前不得核發建照或動工開發', 'violet', 11.5);
          return svg(554, 156, s);
        })(),
        takeaways: [
          '《氣候變遷因應法》已明文將 2050 淨零排放與碳費徵收入法。',
          '環評具事前預防與公民參與（說明會、聽證會）雙重功能。',
        ],
      },
    ],
  },
};
