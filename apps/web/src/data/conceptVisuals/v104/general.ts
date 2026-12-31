import type { TopicVisualMap } from '../types';
import {
  arrow, box, circle, dot, flow, line, lineChart, path, pill, polygon, rect, svg, text,
} from '../kit';

/**
 * V10.4 共同與進階科目視覺增補包（國文 +4、英文 +8、物理 +4、化學 +4、歷史 +3、地理 +3、公民 +3、建築進階 +3，共 32 幅）
 * 連同 proOne (37) 與 proTwo (41)，V10.4 合計新增 110 幅主題相容視覺圖表（全站 737 → 847，+14.9%）。
 */

export const chineseVisualsV104: TopicVisualMap = {
  'classical-literature': [
    {
      concept: '108 課綱 15 篇核心古文建築與空間意象速查',
      kind: 'table',
      title: '108 課綱核心古文空間動線與建築意象速查對照表',
      caption: '用建築人的空間眼光記憶古文：從桃花源的「收束→開闊」、項脊軒的「老屋改建採光」到晚遊六橋的「湖岸軸線」。',
      table: {
        headers: ['核心古文篇目', '核心空間／建築意象', '敘事動線與空間節奏', '統測素養閱讀考點'],
        rows: [
          ['〈桃花源記〉（陶淵明）', '山口小洞 → 豁然開朗 → 良田美池', '極窄入口壓縮後驟然釋放（欲揚先抑）', '理想空間隱喻與虛實敘事結構'],
          ['〈項脊軒志〉（歸有光）', '百年老屋修繕：補滲漏、開北窗、植蘭桂', '由破敗昏暗轉向明淨幽雅的建築微改造', '藉空間變遷寄託家族興衰與親情'],
          ['〈赤壁賦〉（蘇軾）', '江面孤舟、水月變與不變之宏觀尺度', '主客問答由狹小身世轉入天地自然尺度', '宇宙時空觀與曠達哲思比較'],
          ['〈晚遊六橋待月記〉（袁宏道）', '西湖蘇堤六橋、月景與晝夜人潮對比', '避開俗眾午景，獨賞朝煙夕嵐與花態柳情', '獨抒性靈美學與「空間時段」選擇'],
        ],
      },
      takeaways: [
        '古文空間題常比較「敘事者身體移動的視角順序（定點描寫 vs 移步換景）」與作者心境轉折。',
        '〈項脊軒志〉是建築科必讀古文：歸有光開北窗引漫射光防南曬、隔牆分家改變庭院動線，處處是空間心理學。',
      ],
    },
  ],
  'modern-literature': [
    {
      concept: '工程合約書與建築契約條款用語規範',
      kind: 'diagram',
      title: '建築工程承攬契約五大關鍵條款與「工作天 vs 日曆天」計期比較圖',
      caption: '工程應用文講求精確無歧義：須明定履約標的、工期計算基準、估驗計價、逾期違約金與保固責任，避免日後履約爭議。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '建築工程合約書五大必備條款檢核架構', 'blue', 12);
        s += flow(20, 48, [
          ['甲乙雙方', '定作人／承攬人', '明確法定名稱'],
          ['標的與圖說', '契約優先順序', '圖說規範明細'],
          ['工期與計價', '開工完工日', '分期估驗扣留'],
          ['保固與爭議', '結構／裝修期', '調解仲裁管轄'],
        ], { w: 118, h: 68, gap: 22, tones: ['blue', 'green', 'amber', 'violet'], size: 10.6 });
        s += box(20, 138, 258, 76, [
          '日曆天（Calendar Days）',
          '• 每日皆計，含週末與國定假日',
          '• 僅法定不可抗力／重大天候展延',
          '• 總工期最明確、減少計日爭議',
        ], { tone: 'blue', size: 10.8 });
        s += box(294, 138, 260, 76, [
          '工作天（Working Days）',
          '• 扣除例假日與豪雨停工日',
          '• 每日須詳填公共工程施工日誌',
          '• 易因停工認定標準不同產生爭議',
        ], { tone: 'amber', size: 10.8 });
        return svg(574, 228, s);
      })(),
      takeaways: [
        '簽約金額大寫必用防塗改國字大寫（壹、貳、參、肆、伍、陸、柒、捌、玖、拾），不可用簡寫數字。',
        '契約文件若發生圖說與標單文字衝突，應依合約「文件優先順位條款」與「大比例詳圖優先於小比例圖」原則認定。',
      ],
    },
  ],
  linguistics: [
    {
      concept: '常見修辭法深度解析與建築語境對比',
      kind: 'table',
      title: '統測國文四大高頻易混淆修辭（譬喻／轉化／借代／映襯）辨識對照表',
      caption: '分辨「像不像（譬喻）」、「把物變人（擬人）」、「直接用局部或特徵代稱本體（借代）」與「相反對照（映襯）」，不再選錯。',
      table: {
        headers: ['修辭類別', '關鍵判斷特徵', '建築／文學經典例句', '最常混淆的陷阱'],
        rows: [
          ['譬喻（明／暗／略／借）', '本體與喻體本質不同，存在「相似點」', '清水模牆面像一張靜止的灰色畫布', '「彷彿、好像」表猜測時並非譬喻（如「他好像生病了」）'],
          ['轉化（擬人／擬物）', '賦予無生物人之情感動作，或將抽象具象化', '古老拱橋在晨霧中靜靜傾聽河水低語', '與譬喻區別：擬人不出現喻體，直接把動作主詞擬作人'],
          ['借代', '放棄本名，借用「相關特徵／局部／材質」直接取代', '「朱門」酒肉臭（紅漆大門代稱豪門貴族）', '借代靠「相關性」不靠「相似性」，絕不出現「像、如」'],
          ['映襯', '兩種截然相反或對比強烈的詞彙並列凸顯', '冷硬的鋼骨裡包覆著最溫潤的木質光影', '須有明確對立張力（如冷／暖、輕／重、黑／白）'],
        ],
      },
      takeaways: [
        '秒分譬喻與借代：「白帆點點」以局部帆代整艘船是「借代」（相關）；「白雲像白帆」兩物無關但形似是「譬喻」（相似）。',
        '雙關與誇飾亦為常考題：注意詩句是否同時具備諧音／語義雙重解讀（如「東邊日出西邊雨，道是無晴卻有晴」）。',
      ],
    },
  ],
  'cultural-knowledge': [
    {
      concept: '天干地支紀年、十二時辰與傳統年齡成語對照表',
      kind: 'diagram',
      title: '天干（10）× 地支（12）60 年一甲子循環與十二時辰對應鐘面圖',
      caption: '十天干配十二地支取最小公倍數 60 年循環；西元年尾數可直接鎖定天干（尾數 4 必為甲，如 2024 甲辰年），十二時辰每時辰 2 小時。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '干支紀年速推法則與十二時辰對應圖', 'violet', 12);
        s += box(20, 46, 260, 174, [
          '西元年秒算天干（看個位數！）',
          '4:甲  5:乙  6:丙  7:丁  8:戊',
          '9:己  0:庚  1:辛  2:壬  3:癸',
          '例：1911 尾數 1 → 辛（辛亥年）',
          '例：2026 尾數 6 → 丙（丙午年）',
          '地支：(西元年 − 3) ÷ 12 取餘數',
          '1:子 2:丑 … 7:午 … 0(12):亥',
        ], { tone: 'blue', size: 10.6 });
        s += box(294, 46, 260, 174, [
          '十二時辰與古人年齡代稱速記',
          '• 子時 23–01 ｜ 卯時 05–07（日出）',
          '• 午時 11–13 ｜ 酉時 17–19（日落）',
          '• 志學 15 ｜ 弱冠 20（男）｜ 笄年 15（女）',
          '• 而立 30 ｜ 不惑 40 ｜ 知命 50',
          '• 耳順／花甲 60 ｜ 從心／古稀 70',
          '• 耄耋 80–90 ｜ 期頤 100 歲',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        '「陽干（甲丙戊庚壬）只配陽支（子寅辰午申戌）」，因此絕不可能出現「甲丑年」或「乙子年」。',
        '每一個時辰固定跨越 2 小時，且子時跨夜（23:00–01:00），三更半夜即指子時。',
      ],
    },
  ],
};

export const englishVisualsV104: TopicVisualMap = {
  'vocabulary-phrases': [
    {
      concept: '4. 構詞分析法推測生字',
      kind: 'diagram',
      title: '英文單字「字首（方向否定）＋字根（核心語意）＋字尾（詞性）」拆解圖',
      caption: '考場遇見超綱長單字時，用字首辨正反、字根抓本意、字尾判詞性（名詞／動詞／形容詞），迅速排除錯誤選項。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '英文構詞拆解示範：re- + con- + struct + -ion = reconstruction', 'blue', 11.5);
        s += flow(20, 48, [
          ['字首 Prefix', '決定方向／否定', 're-（再）、un-（不）', 'pre-（前）、inter-（間）'],
          ['字根 Root', '決定核心意義', 'struct（建造）', 'port（運）、vis（看）'],
          ['字尾 Suffix', '決定詞性文法', '-tion（名詞）', '-ive（形）、-ize（動）'],
        ], { w: 164, h: 86, gap: 20, tones: ['amber', 'blue', 'green'], size: 10.6 });
        s += box(20, 152, 534, 72, [
          '建築與統測高頻字根家族速記',
          '• struct（建）：structure（結構）／construct（建造）／instruct（指導）／destroy（破壞）',
          '• port（運）：transport（運輸）／import（進口）／export（出口）／support（支承、支持）',
        ], { tone: 'violet', size: 10.6 });
        return svg(574, 238, s);
      })(),
      takeaways: [
        '克漏字四個選項若為同一字根的不同詞尾（如 construct / construction / constructive / constructively），直接看空格前後文法決定詞性，3 秒搶分！',
        '否定字首 un- / in- / im- / dis- / non- 在閱讀推論題常扭轉整句態度，切勿漏看。',
      ],
    },
    {
      concept: '9. 統測常考易混淆字對與不規則動詞三態陷阱表',
      kind: 'table',
      title: '統測英文最易失分六大易混淆字組（lie/lay、rise/raise、adapt/adopt）表',
      caption: '一字之差或及物／不及物不同就全題失分：特別鎖定 lie（躺／說謊）與 lay（放置）的三態變化！',
      table: {
        headers: ['易混淆字組', '詞性與三態', '精確中文語意', '考場秒辨例句'],
        rows: [
          ['lie（躺，不及物）', 'lie – lay – lain (lying)', '平躺、位於（後不接受詞）', 'The old bridge lies across the river.'],
          ['lay（放／產卵，及物）', 'lay – laid – laid (laying)', '放置、鋪設（後必接受詞）', 'Workers laid concrete on the floor.'],
          ['rise vs raise', 'rise-rose-risen / raise-raised', 'rise 自動上升；raise 舉起／籌募（及物）', 'Costs rose sharply. / They raised funds.'],
          ['adapt vs adopt', 'adapt (to) / adopt (+ N)', 'adapt 適應改編；adopt 採用／領養', 'Adopt green codes; adapt to climate change.'],
          ['affect vs effect', 'affect (v.) / effect (n.)', 'affect 影響（動詞）；effect 效果（名詞）', 'Heat affects steel. / It has a great effect.'],
        ],
      },
      takeaways: [
        '口訣記 lie/lay：「說謊最規則（lie-lied-lied）；躺著不帶受詞（lie-lay-lain）；放置鋪磚必帶受詞（lay-laid-laid）」。',
        'affect 是動詞（A for Action），effect 多為名詞（have an effect on）。',
      ],
    },
  ],
  'grammar-patterns': [
    {
      concept: '不定詞 vs 動名詞',
      kind: 'diagram',
      title: '英文動詞後方接 to V（未來意圖）vs V-ing（已發生／進行）決策對照圖',
      caption: 'remember / forget / stop / try 後接 to V 或 V-ing 語意完全不同：to V 指向尚未做的「未來動作」，V-ing 指向已完成或正在做的「既有動作」。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '不定詞 (to V) vs 動名詞 (V-ing) 語意分流決策圖', 'blue', 12);
        s += box(20, 48, 258, 174, [
          '限接 to V（未來計畫／意願）',
          'want / decide / plan / hope /',
          'expect / promise / refuse / afford',
          '──────────────────',
          'remember to lock：記得要去鎖門',
          'stop to rest：停下手邊事去休息',
          'try to fix：努力嘗試去修復',
        ], { tone: 'blue', size: 10.6 });
        s += box(294, 48, 260, 174, [
          '限接 V-ing（經驗／享受／避免）',
          'enjoy / finish / avoid / mind /',
          'keep / practice / suggest / quit',
          '──────────────────',
          'remember locking：記得曾鎖過門',
          'stop smoking：停止抽菸（戒菸）',
          'look forward to + V-ing（介系詞 to！）',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 236, s);
      })(),
      takeaways: [
        '統測必殺陷阱：look forward to / be used to / devote...to / object to 中的「to」都是介系詞，後面一律接 V-ing，絕不接原形動詞！',
        'spent + 時間/金錢 + (in) V-ing vs It takes + 時間 + to V 亦為克漏字與非選常客。',
      ],
    },
    {
      concept: '9. 主謂一致性 (Subject-Verb Agreement) 八大核心法則',
      kind: 'table',
      title: '統測克漏字必考「主詞與動詞單複數一致」五大黃金法則表',
      caption: '跳過介系詞片語找真正主詞：分辨「the number of（數量，單數）」vs「a number of（許多，複數）」與就近原則。',
      table: {
        headers: ['主詞句型結構', '動詞單複數', '核心判定邏輯', '標準例句'],
        rows: [
          ['A number of + 複數名詞', '複數動詞', '表「許多（= many）」', 'A number of students ARE absent.'],
          ['The number of + 複數名詞', '單數動詞', '主詞是「數量（number）」', 'The number of cars IS increasing.'],
          ['Either A or B / Neither A nor B / Not only A but also B', '依最靠近動詞的 B 決定', '就近原則（Proximity）', 'Neither the manager nor the workers WERE late.'],
          ['A, along with / as well as B', '依前面的 A 決定', '逗號夾住的片語為修飾語', 'The architect, along with her interns, IS arriving.'],
          ['Each / Every / V-ing / To V / That 子句當主詞', '一律單數動詞', '視為單一事件或個別單體', 'Building safe homes TAKES careful planning.'],
        ],
      },
      takeaways: [
        '看到主詞後面跟著長長的 of / with / in / who 片語時，先把修飾語用括號劃掉，就能一眼鎖定真正主詞。',
        '時間、金錢、距離作整體概念（如 Ten years is a long time.）視為單數。',
      ],
    },
    {
      concept: '11. 不定代名詞完全攻略',
      kind: 'diagram',
      title: '不定代名詞（one / another / the other / others / the others）總數矩陣圖',
      caption: '只需問兩題：「總共有 2 個還是 3 個以上？」＋「剩下的有沒有全部包完（有定冠詞 the＝全包）？」立刻零錯誤選答。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '不定代名詞兩步鎖定法（2 個 vs 3+ 個 × 有無 the）', 'violet', 12);
        s += box(20, 48, 258, 80, [
          '總數剛好 2 個',
          'One ... , and THE OTHER ...',
          '（一個……，剩下的那一個……）',
        ], { tone: 'blue', size: 10.8 });
        s += box(294, 48, 260, 80, [
          '總數剛好 3 個',
          'One ..., ANOTHER ..., and THE OTHER ...',
          '（一個、另一個、最後那一個）',
        ], { tone: 'green', size: 10.8 });
        s += box(20, 142, 258, 84, [
          '多數群體（未講完剩下部分）',
          'Some ... , and OTHERS ...',
          '（有些……，另一些……；還有剩）',
        ], { tone: 'amber', size: 10.8 });
        s += box(294, 142, 260, 84, [
          '多數群體（把剩下的全包完！）',
          'Some ... , and THE OTHERS ...',
          '（有些……，其餘全部……；無剩）',
        ], { tone: 'red', size: 10.8 });
        return svg(574, 240, s);
      })(),
      takeaways: [
        'another 來自 an + other，只能接「單數可數名詞」或表「又一個（總數 ≥ 3）」；絕不可用於只有 2 個物品的情境。',
        '有「the」代表「限定的其餘全部」，沒「the」代表「不特定的另一些（後面還有沒提到的）」。',
      ],
    },
  ],
  'conversation-daily-use': [
    {
      concept: '統測對話必考慣用口語回應',
      kind: 'table',
      title: '統測英語會話題四大高頻慣用口語回應（拒絕字面直譯陷阱）對照表',
      caption: '統測第二大題會話最愛考無法逐字直譯的道地口語：例如 "You can say that again." 是強烈贊同而非請對方重說一遍！',
      table: {
        headers: ['溝通功能', '高頻慣用英語回應', '真正語意（非字面！）', '常見錯誤直譯陷阱'],
        rows: [
          ['強烈贊同', 'You can say that again. / I couldn\'t agree more.', '你說得太對了！我完全同意！', '誤以為沒聽清楚要對方再講一次'],
          ['委婉拒絕／抱歉', 'I\'d love to, but I have a prior engagement.', '我很想去，但已有先約。', '直接選過度生硬或答非所問的選項'],
          ['安慰鼓勵', 'Hang in there. / It\'s not the end of the world.', '撐住別放棄！這不是世界末日。', '誤把 hang in there 翻譯成掛在那裡'],
          ['接手與請客', 'It\'s on me. / Leave it to me.', '我請客！／交給我處理！', '誤以為東西放在我身上'],
        ],
      },
      takeaways: [
        '解會話題一定要先看「說話雙方關係（店員／顧客、醫護／病人、同事）」與語氣轉折詞（but / actually / unfortunately）。',
        '"Mind if I open the window?" 回答 "Not at all." / "Go right ahead." 才表示「不介意，請開」；答 "Yes, please." 反而造成語意矛盾！',
      ],
    },
  ],
  'reading-comprehension': [
    {
      concept: '3. 主旨題 Main Idea',
      kind: 'diagram',
      title: '英文閱讀測驗主旨題（Main Idea）三區掃描與誘答排除檢核圖',
      caption: '快速定位文章首段尾句、各段主題句與末段總結；排除「範圍過窄（只講單一例子）」與「範圍過廣（無中生有）」兩個誘答選項。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '英文閱讀測驗主旨題（Main Idea）快速定位四步驟', 'blue', 12);
        s += flow(20, 48, [
          ['1. 抓標題首段', '找文章中心主題', '常在首段末句'],
          ['2. 掃各段首句', '串連各段關鍵字', '辨識轉折 however'],
          ['3. 驗末段結論', '確認作者立場', '總結或呼籲'],
          ['4. 剔除兩極選項', '刪太細（細節）', '刪太大（超範圍）'],
        ], { w: 118, h: 72, gap: 22, tones: ['blue', 'green', 'violet', 'red'], size: 10.5 });
        s += box(20, 140, 534, 72, [
          '三大典型主旨問法辨識',
          '• What is the passage mainly about? / What is the best title for this passage?',
          '• Which of the following best summarizes the main idea of the article?',
        ], { tone: 'amber', size: 10.8 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '選項出現極端限定字（always / never / only / all）時，通常與客觀論述文章不符，須特別回原文查證。',
        '若文章首段先講傳統觀念、第二段出現 However / Yet 轉折，真正主旨往往落在轉折之後的新觀點。',
      ],
    },
    {
      concept: '4. 細節題與推論題解析',
      kind: 'diagram',
      title: '閱讀理解「細節題（同義改寫）」vs「推論題（依據推演）」破題對照圖',
      caption: '細節題答案必在原文找得到同義字替換（Paraphrasing）；推論題（infer / imply）絕不能憑常識腦補，必須有原文線索支持。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '細節題（Detail）vs 推論題（Inference）解題策略對照', 'green', 12);
        s += box(20, 48, 258, 168, [
          '細節題（According to / Which is TRUE）',
          '• 先抓題幹專有名詞／數字／年代',
          '• 回原文掃描定位該句前後兩句',
          '• 答案幾乎總是「同義改寫」',
          '  例：原文 free of charge',
          '  選項改寫為 costs nothing',
        ], { tone: 'blue', size: 10.6 });
        s += box(294, 48, 260, 168, [
          '推論題（infer / imply / suggest）',
          '• 答案不會逐字照抄原文',
          '• 必須由原文兩句邏輯合理推得',
          '• 嚴防「常識正確但文章沒提」陷阱',
          '• EXCEPT / NOT 題先做三對一錯標記',
          '  避免看到正確敘述就衝動選下！',
        ], { tone: 'violet', size: 10.6 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '做 NOT / EXCEPT 題時，先在題號旁畫大大的「✗」，逐一核對並勾出原文有提到的三個選項，剩下那個才是正解。',
        '統測近年大量結合圖表、票券、活動時刻表等「非連續文本」，先看題目要查的欄位再回表定位最快。',
      ],
    },
  ],
};

export const physicsVisualsV104: TopicVisualMap = {
  'mechanics-motion': [
    {
      concept: '摩擦力與建築斜面鋪面設計',
      kind: 'diagram',
      title: '無障礙坡道與防滑鋪面之斜面重力分解（W sinθ vs μs W cosθ）圖',
      caption: '斜面上防滑安全取決於沿坡下滑力 W sinθ 是否小於最大靜摩擦力 μs W cosθ（即 tanθ ≤ μs）；雨天濕滑時 μs 驟降，坡面必須刻防滑溝紋。',
      svg: (() => {
        let s = '';
        // Inclined ramp
        s += polygon([[34, 206], [312, 206], [312, 102]], { tone: 'ink', fill: 'muted', soft: true, w: 1.8 });
        s += text(96, 198, 'θ（坡道傾角）', { tone: 'violet', size: 10.5, weight: 'bold' });
        // Block on ramp
        s += polygon([[162, 158], [216, 138], [204, 106], [150, 126]], { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        const cx = 183;
        const cy = 132;
        s += dot(cx, cy, 3.5, 'ink');
        // Forces
        s += arrow(cx, cy, cx, cy + 70, { tone: 'red', w: 2.2, label: 'W', labelOffset: [6, 2], labelSize: 11.5 });
        s += arrow(cx, cy, cx - 22, cy - 58, { tone: 'green', w: 2, label: 'N = W cosθ', labelOffset: [-6, -6], labelSize: 10.5 });
        s += arrow(cx, cy, cx + 52, cy - 20, { tone: 'blue', w: 2, label: 'f ≤ μs N', labelOffset: [6, -6], labelSize: 10.5 });
        s += arrow(cx, cy, cx - 44, cy + 16, { tone: 'amber', w: 1.8, dash: 'dash', label: 'W sinθ', labelOffset: [-46, 10], labelSize: 10.5 });
        s += box(334, 28, 224, 182, [
          '建築坡道防滑檢核原則',
          '• 垂坡正向力：N = W cosθ',
          '• 沿坡下滑力：F∥ = W sinθ',
          '• 不滑動條件：tanθ ≤ μs',
          '• 台灣無障礙坡道坡度 ≤ 1/12',
          '  (tanθ ≤ 0.083)，搭配防滑條',
          '  確保輪椅與雨天行人安全！',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 228, s);
      })(),
      takeaways: [
        '坡面正向力是 W cosθ 而非 W；傾角越大，下滑分力 W sinθ 增加同時正向力 W cosθ 反而減小，雙重惡化防滑安全。',
        '台灣建築技術規則無障礙坡道坡度規定不大於 1/12（高度 75 cm 以上須設水平休息平台）。',
      ],
    },
    {
      concept: '力學物理量與工程單位換算表',
      kind: 'table',
      title: '物理力學（SI 制）與建築結構工程常用單位精準對照表',
      caption: '統測物理與工程力學跨科互通：功與能（J = N·m）、功率（W = J/s，1 HP ≈ 746 W）與壓力／應力（Pa = N/m²）必須熟練轉換。',
      table: {
        headers: ['物理量', 'SI 標準單位', '基本因次展開', '工程常用單位與換算'],
        rows: [
          ['力 Force (F)', '牛頓 (N)', 'kg · m / s²', '1 kN = 10³ N；1 kgf = 9.8 N'],
          ['功與能量 Work / Energy', '焦耳 (J)', 'N · m = kg·m²/s²', '1 kWh（1 度電）= 3.6 × 10⁶ J；1 cal ≈ 4.186 J'],
          ['功率 Power (P)', '瓦特 (W)', 'J / s = N·m/s', '1 kW = 1000 W；1 英制馬力 (HP) ≈ 746 W'],
          ['壓力／應力 Stress (σ)', '帕斯卡 (Pa)', 'N / m²', '1 MPa = 10⁶ Pa = 1 N/mm²；1 atm ≈ 101.3 kPa'],
        ],
      },
      takeaways: [
        '「度（kWh）」是電能（功／能量）單位，不是功率單位：1 kW 電器運轉 1 小時消耗 1 度電 = 3.6 × 10⁶ 焦耳。',
        '等速拉升重物之機械功率 P = F · v（力乘速度），算電梯馬達輸出功率時別漏掉配重塊抵銷的重力。',
      ],
    },
  ],
  'work-energy': [
    {
      concept: '建築電梯平衡配重與機械效率',
      kind: 'diagram',
      title: '建築電梯「客廂＋配重塊（Counterweight）」淨載重與馬達功率節能圖',
      caption: '配重塊通常設為「空廂重 ＋ 40%～50% 額定載重」，使馬達只需克服兩側重量差 ΔF，大幅縮減馬達容量與耗電量。',
      svg: (() => {
        let s = '';
        // Pulley at top
        s += circle(146, 56, 26, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        s += dot(146, 56, 4, 'red');
        s += text(146, 22, '曳引機馬達 (P = ΔF·v)', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        // Left cable & elevator car
        s += line(120, 56, 120, 120, { tone: 'blue', w: 2 });
        s += rect(86, 120, 68, 76, { tone: 'blue', fill: 'blue', soft: true, w: 1.8, rx: 4 });
        s += text(120, 152, '客廂＋乘客\nm_car', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += arrow(74, 174, 74, 134, { tone: 'green', w: 2, label: 'v 向上', labelOffset: [-40, 2], labelSize: 10 });
        // Right cable & counterweight
        s += line(172, 56, 172, 144, { tone: 'amber', w: 2 });
        s += rect(154, 144, 36, 52, { tone: 'amber', fill: 'amber', soft: true, w: 1.8, rx: 3 });
        s += text(218, 174, '配重塊\nm_cw', { tone: 'amber', size: 10.5, weight: 'bold' });
        s += arrow(198, 146, 198, 186, { tone: 'amber', w: 1.8 });
        // Right formula box
        s += box(282, 30, 274, 184, [
          '電梯節能核心力學公式',
          '• 淨拉升力：ΔF = (m_car − m_cw) · g',
          '• 等速輸出功率：P_out = ΔF · v',
          '• 考慮機械效率 η：P_in = P_out / η',
          '例：m_car = 1400 kg, m_cw = 1100 kg',
          '  ΔF = 300 × 9.8 = 2940 N',
          '  v = 2 m/s → P = 5880 W = 5.88 kW',
          '  （比無配重節省近 78% 馬達功率！）',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 226, s);
      })(),
      takeaways: [
        '配重塊下降釋放的重力位能直接幫助拉起客廂，因此馬達只需供應兩者質量差 (m_car − m_cw)g 的功率。',
        '若客廂總重小於配重塊（空車上行或滿載下行），再生變頻電梯甚至可將位能回饋電網發電。',
      ],
    },
    {
      concept: '冰蓄冷空調系統與潛熱儲能',
      kind: 'diagram',
      title: '建築冰蓄冷空調「夜間離峰製冰（334 J/g 潛熱）→ 日間尖峰融冰」圖',
      caption: '水的熔化潛熱高達 334 J/g（約 80 cal/g），相較純粹靠冰水升溫 1°C 僅吸熱 4.186 J/g，相變儲冰能以小體積槽體移轉龐大日間尖峰用電。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '冰蓄冷系統削峰填谷（時間電價與相變潛熱應用）', 'blue', 12);
        s += box(20, 48, 258, 96, [
          '夜間離峰（22:30 – 07:30）',
          '電價低廉＋外氣較涼（主機 COP 高）',
          '冷凍主機運轉製冰，釋放熔化潛熱',
          '334 kJ / kg 儲存冷能於蓄冰槽',
        ], { tone: 'blue', size: 10.8 });
        s += arrow(280, 96, 294, 96, { tone: 'green', w: 2 });
        s += box(296, 48, 258, 96, [
          '日間尖峰（10:00 – 17:00）',
          '電價高昂＋建築日照冷房負荷達峰',
          '停止或減載主機，改由融冰吸熱供冷',
          '大幅降低契約容量與台電尖峰負載',
        ], { tone: 'green', size: 10.8 });
        s += box(20, 160, 534, 58, [
          '潛熱 vs 顯熱吸熱量對比：1 kg 0°C 冰融成 0°C 水吸熱 334 kJ，相當於 1 kg 水升溫 80°C 的顯熱！',
        ], { tone: 'violet', size: 11 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        '「相變潛熱（Q = mL）」過程中溫度維持 0°C 不變，但吸收的熱量是同質量水升溫 1°C（顯熱 Q = msΔT）的 80 倍！',
        '冰蓄冷主要節省「電費支出（離尖峰價差＋契約容量）」與減輕電網尖峰負擔，並不一定減少總耗電度數。',
      ],
    },
  ],
};

export const chemistryVisualsV104: TopicVisualMap = {
  'matter-composition': [
    {
      concept: '氣體擴散與室內 TVOC 濃度隨時間衰減一階動力學模型',
      kind: 'chart',
      title: '室內裝修 TVOC 濃度隨通風換氣時間之指數一階衰減曲線圖',
      caption: '依一階動力學 C(t) = C₀ e^(−kt)：換氣率 k 越高，甲醛／TVOC 濃度半衰期越短；先用低逸散綠建材壓低初始源頭 C₀ 再輔以通風最有效。',
      svg: lineChart({
        w: 540,
        h: 258,
        x: { min: 0, max: 24, ticks: [0, 4, 8, 12, 16, 20, 24], label: '通風時間 t (hr)' },
        y: { min: 0, max: 1.0, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1.0], label: '相對濃度 C(t)/C₀' },
        series: [
          { name: '低換氣（緊閉窗 k = 0.05/h）', tone: 'red', smooth: true, markers: true, points: [[0, 1.0], [4, 0.82], [8, 0.67], [12, 0.55], [16, 0.45], [20, 0.37], [24, 0.30]] },
          { name: '機械＋自然對流通風（k = 0.20/h）', tone: 'green', smooth: true, markers: true, points: [[0, 1.0], [4, 0.45], [8, 0.20], [12, 0.09], [16, 0.04], [20, 0.02], [24, 0.01]] },
        ],
      }),
      takeaways: [
        '半衰期 t₁/₂ = ln(2) / k ≈ 0.693 / k：通風換氣率提高 4 倍，污染物降至安全基準所需時間縮短為四分之一。',
        '板材內部甲醛會持續緩慢釋放數月至數年，僅靠短期開窗 72 小時並不能一勞永逸，根本之道是選用健康綠建材（F1 等級）。',
      ],
    },
  ],
  'chemical-reactions': [
    {
      concept: '波特蘭水泥之化學水化反應',
      kind: 'diagram',
      title: '矽酸三鈣（C₃S）水化生成 C-S-H 膠體（強度）與 Ca(OH)₂（鹼性保護）圖',
      caption: '水泥加水並非單純乾燥，而是化學鍵結反應：生成占硬化漿體主體的 C-S-H 針狀膠體提供強度，並產生高鹼 Ca(OH)₂ 使鋼筋表面鈍化不生鏽。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '卜特蘭水泥核心水化反應方程式與雙重工程功能', 'blue', 12);
        s += box(20, 48, 534, 48, '2 C₃S (矽酸三鈣) ＋ 6 H₂O  →  C₃S₂H₃ (C-S-H 膠體，提供強度) ＋ 3 Ca(OH)₂ (氫氧化鈣，pH ≈ 12.5)', { tone: 'blue', size: 11 });
        s += box(20, 114, 258, 108, [
          'C-S-H 水化矽酸鈣膠體',
          '• 占水化產物約 50%～60%',
          '• 呈奈米纖維網狀互鎖結構',
          '• 貢獻混凝土絕大部分抗壓強度',
          '• 越低水灰比 → 孔隙越少越緻密',
        ], { tone: 'green', size: 10.6 });
        s += box(294, 114, 260, 108, [
          'Ca(OH)₂ 氫氧化鈣（雙面刃）',
          '• 優點：維持 pH ≈ 12.5 強鹼環境，',
          '  在鋼筋表層形成保護鈍化膜防鏽',
          '• 弱點：易與空氣 CO₂ 中性化（碳化），',
          '  一旦 pH < 9.5 鋼筋即喪失保護生鏽',
        ], { tone: 'amber', size: 10.6 });
        return svg(574, 236, s);
      })(),
      takeaways: [
        '水泥硬化是「水化放熱化學反應」而非水分蒸發乾燥，因此澆置後必須灑水或覆膜「濕治養護」，太早乾掉反會停止水化。',
        '混凝土中性化（Ca(OH)₂ + CO₂ → CaCO₃ + H₂O）不會立刻使混凝土失去強度，真正致命危機是破壞高鹼環境導致內部鋼筋鏽蝕膨脹爆裂。',
      ],
    },
  ],
  'acids-bases-salts': [
    {
      concept: '酸雨 (Acid Rain) 的化學成因與建築石材溶蝕',
      kind: 'diagram',
      title: '酸雨（pH < 5.0）成因與大理石／石灰岩（CaCO₃）化學溶蝕路徑圖',
      caption: '正常雨水溶有 CO₂ 呈弱酸性（pH ≈ 5.6）；工業與汽機車排放 SO₂ 與 NOx 氧化成硫酸與硝酸使雨水 pH < 5.0，快速腐蝕碳酸鈣石材與金屬。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '酸雨形成與建築石材／金屬腐蝕反應鏈', 'red', 12);
        s += flow(20, 48, [
          ['汙染源排放', 'SO₂（燃煤）', 'NOx（汽機車）'],
          ['大氣氧化溶水', 'H₂SO₄ 硫酸', 'HNO₃ 硝酸'],
          ['酸雨降落', 'pH < 5.0', '（正常雨 ≈ 5.6）'],
          ['建材溶蝕破壞', '大理石起粉', '鋼構加速鏽蝕'],
        ], { w: 118, h: 72, gap: 22, tones: ['muted', 'amber', 'red', 'violet'], size: 10.6 });
        s += box(20, 140, 534, 76, [
          '大理石溶蝕核心化學式（CaCO₃ 轉為可溶硫酸鈣／重碳酸鈣）',
          'CaCO₃ (s) ＋ H₂SO₄ (aq)  →  CaSO₄·2H₂O (石膏膨脹剝落) ＋ CO₂ (g)↑',
          '防制選材：戶外紀念碑與外牆宜選用耐酸之「花崗岩（SiO₂ 為主）」取代大理石！',
        ], { tone: 'red', size: 10.8 });
        return svg(574, 230, s);
      })(),
      takeaways: [
        '記住兩個關鍵 pH 值：未受汙染天然雨水因溶解大氣 CO₂ 生成碳酸，pH 約 5.6（本就微酸，並非 7.0）；氣象學通常將 pH < 5.0 定義為酸雨。',
        '大理石與石灰石主成分皆為 CaCO₃，遇酸反應冒 CO₂ 氣泡並使表面失光粗化。',
      ],
    },
    {
      concept: '地下水硫酸鹽侵蝕',
      kind: 'diagram',
      title: '硫酸鹽侵蝕混凝土生成膨脹性鈣礬石（Ettringite）致開裂機制圖',
      caption: '土壤或海水中 SO₄²⁻ 滲入混凝土與水化鋁酸鈣（C₃A 產物）反應生成體積暴增 2 倍以上的鈣礬石結晶，由內撐裂基礎結構。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '地下水／海水硫酸鹽侵蝕與三大工程防禦對策', 'amber', 12);
        s += flow(20, 48, [
          ['SO₄²⁻ 滲入', '海水／汙水／', '含硫酸鹽土壤'],
          ['與 Ca(OH)₂ 反應', '生成二水石膏', '體積初次膨脹'],
          ['與 C₃A 產物反應', '生成鈣礬石', '體積膨脹 >2 倍'],
          ['結構膨脹崩解', '表層白華開裂', '保護層剝落'],
        ], { w: 118, h: 72, gap: 22, tones: ['blue', 'amber', 'red', 'violet'], size: 10.5 });
        s += box(20, 140, 534, 76, [
          '三大對策：1. 採用 CNS 61 第 V 型抗硫酸鹽水泥（C₃A ≤ 5%）　2. 降低水膠比（≤ 0.45）提升緻密水密性',
          '　　　　　3. 摻入飛灰／高爐爐石消耗游離 Ca(OH)₂，斷絕硫酸鹽反應鏈！',
        ], { tone: 'green', size: 10.8 });
        return svg(574, 230, s);
      })(),
      takeaways: [
        '硫酸鹽侵蝕直接攻擊水泥中的 C₃A（鋁酸三鈣）與 Ca(OH)₂，這正是抗硫酸鹽水泥（第 V 型）把 C₃A 壓到最低的化學原因。',
        '區分兩種海事侵蝕：「氯離子 Cl⁻」主要誘發內部鋼筋鏽蝕；「硫酸根 SO₄²⁻」主要直接侵蝕水泥漿體膨脹崩解。',
      ],
    },
  ],
};

export const historyVisualsV104: TopicVisualMap = {
  'taiwan-history': [
    {
      concept: '燕尾、馬背與合院：臺灣傳統民居的辨識重點',
      kind: 'diagram',
      title: '臺灣傳統合院民居屋脊（燕尾 vs 五行馬背）與三合院尊卑軸線圖',
      caption: '屋頂正脊兩端上翹分岔為「燕尾」（昔日官宦或廟宇專用），圓弧或曲折收頭為「馬背」（依金木水火土五行分五種造型）；正廳居最高中軸最尊。',
      svg: (() => {
        let s = '';
        // Left: Swallowtail roof ridge
        s += box(20, 16, 256, 108, '', { tone: 'red' });
        s += path('M 42,74 Q 78,96 148,96 Q 218,96 254,74', { tone: 'red', w: 2.6 });
        s += path('M 34,68 L 44,76 L 34,82', { tone: 'red', w: 2 });
        s += path('M 262,68 L 252,76 L 262,82', { tone: 'red', w: 2 });
        s += text(148, 44, '燕尾脊（官宅／宗祠／廟宇）', { tone: 'red', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(148, 114, '正脊端點上揚分叉，象徵科舉功名尊榮', { tone: 'muted', size: 10, anchor: 'middle' });
        // Right: Horseback roof gable
        s += box(296, 16, 258, 108, '', { tone: 'blue' });
        s += path('M 366,102 L 392,70 Q 425,46 458,70 L 484,102', { tone: 'blue', w: 2.6 });
        s += text(425, 38, '馬背山牆（一般民居五行造型）', { tone: 'blue', size: 11.5, weight: 'bold', anchor: 'middle' });
        s += text(425, 114, '金(圓)、木(直)、水(曲)、火(銳)、土(方)', { tone: 'muted', size: 10, anchor: 'middle' });
        // Bottom: Sanheyuan plan hierarchy
        s += box(20, 138, 534, 88, [
          '傳統三合院「左尊右卑、中軸為大」空間秩序',
          '• 正身中央：正廳（神明與祖先牌位，最尊）　• 左梢間（大房／長子）尊於右梢間（二房）',
          '• 兩側護龍（伸手）：包圍中央「稻埕（內埕）」，兼具曬穀、通風採光、家族聚會與防禦機能',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 240, s);
      })(),
      takeaways: [
        '判定傳統合院「左（青龍）與右（白虎）」時，是以「坐在正廳裡面朝大門看出去」的方向為準（座北朝南時，左為東、右為西）。',
        '臺灣傳統建築的「穿斗式」多見於民居、「抬梁式」多見於大跨距廟宇正殿。',
      ],
    },
  ],
  'chinese-history': [
    {
      concept: '抬梁式與穿斗式：兩種木構架的取捨',
      kind: 'diagram',
      title: '中國傳統木構兩大體系：抬梁式（大空間宮殿）vs 穿斗式（省大材民居）圖',
      caption: '抬梁式柱少室內寬敞、多用於北方宮殿廟宇；穿斗式柱密徑細、直接以柱承檁並用穿枋拉結，抗側穩固且省大木料，盛行於南方與臺灣民居。',
      svg: (() => {
        let s = '';
        // Left: Tailiang (post-and-beam)
        s += box(20, 14, 256, 26, '抬梁式（宮殿廟宇・柱少大跨）', { tone: 'red', size: 11.2 });
        s += line(48, 194, 48, 118, { tone: 'ink', w: 3.4 });
        s += line(248, 194, 248, 118, { tone: 'ink', w: 3.4 });
        s += line(40, 118, 256, 118, { tone: 'red', w: 4 });
        s += line(88, 118, 88, 84, { tone: 'ink', w: 2.6 });
        s += line(208, 118, 208, 84, { tone: 'ink', w: 2.6 });
        s += line(80, 84, 216, 84, { tone: 'red', w: 3.2 });
        s += line(148, 84, 148, 56, { tone: 'ink', w: 2.4 });
        s += path('M 36,116 L 148,54 L 260,116', { tone: 'amber', w: 2 });
        s += text(148, 158, '無中柱・室內開闊', { tone: 'red', size: 10.8, weight: 'bold', anchor: 'middle' });
        s += text(148, 214, '樑疊短柱逐層抬高（需粗大長木）', { tone: 'muted', size: 10, anchor: 'middle' });
        // Right: Chuandou (column-and-tie)
        s += box(296, 14, 258, 26, '穿斗式（南方民居・柱密省材）', { tone: 'blue', size: 11.2 });
        const cx = [326, 376, 425, 474, 524];
        const ch = [116, 86, 56, 86, 116];
        cx.forEach((x, i) => s += line(x, 194, x, ch[i], { tone: 'ink', w: 2.4 }));
        s += line(320, 142, 530, 142, { tone: 'blue', w: 2.4 });
        s += line(366, 108, 484, 108, { tone: 'blue', w: 2.2 });
        s += path('M 314,118 L 425,54 L 536,118', { tone: 'amber', w: 2 });
        s += text(425, 214, '落地細柱直承屋頂檁條＋水平穿枋串連', { tone: 'muted', size: 10, anchor: 'middle' });
        return svg(574, 230, s);
      })(),
      takeaways: [
        '記住最大視覺差別：抬梁式是「梁上立短柱（瓜柱）」，室內中央開闊；穿斗式是「每根細柱直接落到地上」，用穿枋橫向鎖成網架。',
        '臺灣清代大型寺廟常採「抬梁與穿斗混合式」：中央明間用抬梁換取宏偉祭祀大廳，兩側次間用穿斗節省木料。',
      ],
    },
  ],
  'world-history': [
    {
      concept: '三、文藝復興與巴洛克/洛可可',
      kind: 'table',
      title: '西方建築史文藝復興（理性對稱）vs 巴洛克（戲劇動感）比較表',
      caption: '由 15 世紀文藝復興回歸古羅馬理性比例與圓穹頂，演進至 17 世紀巴洛克強調曲線立面、強烈光影對比與劇場式軸線廣場。',
      table: {
        headers: ['比較維度', '文藝復興 (15–16 世紀)', '巴洛克 (17 世紀)', '洛可可 (18 世紀)'],
        rows: [
          ['核心美學精神', '人文理性、數學黃金比例、靜態均衡對稱', '宗教激情、動態曲線、戲劇光影與誇張尺度', '宮廷貴族精緻享樂、柔美不對稱自然曲線'],
          ['平面與幾何語彙', '圓形、正方形集中式平面；古典柱式與半圓拱', '橢圓形交疊空間、波浪狀凹凸曲面立面', '主要表現於室內裝修：貝殼、藤蔓與粉彩鍍金'],
          ['經典代表建築', '佛羅倫斯大教堂圓頂（布魯內萊斯基）、圓廳別墅（帕拉迪奧）', '羅馬聖彼得大教堂廣場（貝尼尼）、聖卡羅教堂（波羅米尼）', '法國凡爾賽宮室內沙龍、德國維斯朝聖教堂'],
        ],
      },
      takeaways: [
        '帕拉迪奧（Andrea Palladio）的《建築四書》與圓廳別墅深遠影響歐洲新古典與美國白宮設計。',
        '建築測驗抓關鍵詞：看到「橢圓、曲面立面、強烈明暗劇場感」鎖定巴洛克；看到「幾何對稱、古典柱式復興、透視法」鎖定文藝復興。',
      ],
    },
  ],
};

export const geographyVisualsV104: TopicVisualMap = {
  'environment-terrain': [
    {
      concept: '活動斷層地質敏感區與地震工程退縮規定',
      kind: 'diagram',
      title: '活動斷層錯動影響帶（上盤效應）與建築地質安全退縮評估剖面圖',
      caption: '逆斷層活動時「上盤（Hanging Wall）」地表加速度與破裂變形通常顯著大於下盤；基地落於活動斷層地質敏感區須依法辦理基地地質調查與退縮。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '逆斷層上盤效應與活動斷層建築基地安全退縮示意', 'red', 12);
        // Footwall (left) & Hanging wall (right thrust up)
        s += polygon([[24, 152], [238, 152], [176, 214], [24, 214]], { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += polygon([[252, 126], [550, 126], [550, 214], [190, 214]], { tone: 'amber', fill: 'amber', soft: true, w: 1.6 });
        // Fault plane line
        s += line(182, 214, 258, 122, { tone: 'red', w: 3 });
        s += arrow(234, 174, 256, 146, { tone: 'red', w: 2, head: 7 });
        s += text(98, 186, '下盤（Footwall）', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(418, 178, '上盤（Hanging Wall，強震集中區）', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle' });
        // Setback buffer zone around fault scarp
        s += rect(194, 62, 114, 152, { tone: 'red', fill: 'red', soft: true, dash: 'dash', w: 1.6 });
        s += text(251, 82, '斷層破裂退縮帶\n（宜規劃綠帶／廣場）', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        // Safe building away from zone
        s += rect(404, 66, 94, 60, { tone: 'green', fill: 'green', soft: true, w: 1.8 });
        s += text(451, 98, '退縮＋提高\n耐震係數設計', { tone: 'green', size: 10, weight: 'bold', anchor: 'middle' });
        return svg(574, 228, s);
      })(),
      takeaways: [
        '依台灣《地質法》，位於公告「活動斷層地質敏感區」之土地開發行為，開發前必須執行基地地質調查與地質安全評估。',
        '台灣 921 車籠埔斷層即屬典型逆衝斷層，上盤側（東側）受災與地表隆起變位顯著大於下盤側。',
      ],
    },
  ],
  'climate-environment': [
    {
      concept: '臺灣的四種降雨類型與季節分布',
      kind: 'table',
      title: '臺灣四大降雨類型（對流／地形／鋒面／颱風）季節空間分布與防災重點表',
      caption: '臺灣年均雨量約 2,500 mm 卻因時空極度不均與山高坡陡而容易洪旱交替：建築基地保水（透水鋪面、滯洪池）與屋頂排水必須對應短延時強降雨。',
      table: {
        headers: ['降雨類型', '主要好發季節', '高頻區域與成因', '建築與都市防洪設計對應'],
        rows: [
          ['鋒面雨（梅雨）', '5 – 6 月（春夏之交）', '全臺滞留鋒面，降雨時間長、累積雨量大', '山坡地擋土牆洩水孔暢通與地下室防水檢核'],
          ['對流雨（西北雨）', '7 – 9 月夏季午後', '盆地與山麓高溫熱對流，短時暴雨極強', '屋頂落水頭與基地明溝須按高降雨強度設計'],
          ['颱風雨', '7 – 10 月夏秋', '迎風山區豪雨夾帶強陣風', '帷幕門窗抗風壓氣密水密試驗＋基地滯洪池'],
          ['地形雨', '11 – 3 月冬季', '基隆宜蘭（東北季風迎風坡）終年多雨', '北部外牆防潮壁癌、斜屋頂排水與除濕設計'],
        ],
      },
      takeaways: [
        '臺灣「北濕南乾」的冬季降水反差源於東北季風受雪山與中央山脈阻擋：基隆宜蘭多地形雨，中南部進入顯著枯水期。',
        '綠建築九大指標中的「基地保水指標」，正是透過滲透鋪面、草溝與貯留滲透池減緩強降雨對都市下水道的洪峰衝擊。',
      ],
    },
  ],
  'population-urban': [
    {
      concept: '大眾運輸導向開發 (TOD) 與都市蔓延應對',
      kind: 'diagram',
      title: '大眾運輸導向開發（TOD：核心高密混合 → 步行 500 m 生活圈）空間結構圖',
      caption: '以捷運／鐵路場站為核心，在步行 400–500 公尺（約 5–8 分鐘）半徑內集中高容積混合使用與公共設施，有效抑制都市蛙跳蔓延與私人運具碳排。',
      svg: (() => {
        let s = '';
        const cx = 148;
        const cy = 122;
        s += circle(cx, cy, 94, { tone: 'green', fill: 'green', soft: true, dash: 'dash', w: 1.5 });
        s += circle(cx, cy, 58, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += circle(cx, cy, 24, { tone: 'red', fill: 'red', soft: true, w: 2 });
        s += text(cx, cy + 4, '捷運站', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(cx, cy - 38, '核心商辦高容積', { tone: 'blue', size: 9.8, weight: 'bold', anchor: 'middle' });
        s += text(cx, cy - 72, '步行 500m 住宅＋公園', { tone: 'green', size: 9.8, weight: 'bold', anchor: 'middle' });
        s += box(276, 24, 280, 194, [
          'TOD（Transit-Oriented Development）3D 原則',
          '1. 高密度 (Density)：場站周邊給予容積獎勵',
          '2. 多樣性 (Diversity)：住商辦混合減少長程通勤',
          '3. 人本設計 (Design)：連續騎樓、人行道與自行車道',
          '─────────────────────',
          '對比「都市蔓延 (Urban Sprawl)」：',
          '低密度郊區擴張 → 過度依賴汽車 → 農地破碎與高碳排',
        ], { tone: 'blue', size: 10.6 });
        return svg(574, 232, s);
      })(),
      takeaways: [
        'TOD 的黃金步行圈通常定義為半徑 400–500 公尺（步行約 5–8 分鐘）；台灣各縣市捷運聯開案與增額容積皆為典型 TOD 實踐。',
        '都市規劃同時兼顧 TOD 與社會住宅供給，可避免捷運站周邊地價飆漲引發的「紳士化」排擠效應。',
      ],
    },
  ],
};

export const civicsVisualsV104: TopicVisualMap = {
  'citizenship-community': [
    {
      concept: '六、空間正義、居住權與社會住宅政策',
      kind: 'diagram',
      title: '居住權政策光譜（社會住宅「只租不售」＋租金補貼＋包租代管）架構圖',
      caption: '空間正義強調市民平等享有安全可負擔之居住與公共空間；依《住宅法》，社會住宅採只租不售並保留至少 40% 比例予經濟或社會弱勢。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '台灣《住宅法》多元居住支持與空間正義三支柱', 'blue', 12);
        s += box(20, 48, 170, 108, [
          '1. 直接興建社會住宅',
          '• 政府興辦「只租不售」',
          '• ≥ 40% 提供經濟／',
          '  社會弱勢戶承租',
          '• 混居設計避免標籤化',
        ], { tone: 'blue', size: 10.6 });
        s += box(204, 48, 170, 108, [
          '2. 社會住宅包租代管',
          '• 導引民間空餘屋釋出',
          '• 房東享稅賦減免與補助',
          '• 減輕政府興建財務與',
          '  土地取得時間壓力',
        ], { tone: 'green', size: 10.6 });
        s += box(388, 48, 168, 108, [
          '3. 租金補貼與都更公益',
          '• 直接減輕青年與弱勢',
          '  租屋族每月租金負擔',
          '• 都市更新回饋公共',
          '  托育、公園與社宅空間',
        ], { tone: 'violet', size: 10.6 });
        s += box(20, 172, 536, 48, '空間正義核心檢視：公共資源（公園、捷運、無障礙設施）分配是否公平？高房價是否迫使弱勢邊緣化？', { tone: 'amber', size: 10.6 });
        return svg(574, 234, s);
      })(),
      takeaways: [
        '社會住宅與昔日「國宅」最大的制度差別：國宅多採出售易淪為炒作標的，現代社會住宅堅持「只租不售」讓公共資產循環服務世代弱勢與青年。',
        '優質社會住宅透過底層開放社區圖書館、托嬰中心與日照中心，促進「青銀共居、鄰里共融」，化解鄰避效應（NIMBY）。',
      ],
    },
  ],
  'law-life': [
    {
      concept: '四、《公寓大廈管理條例》、專有共用與社區自治',
      kind: 'table',
      title: '《公寓大廈管理條例》專有／共用／約定專用空間權責對照表',
      caption: '釐清「誰能用、誰出錢修繕、不能擅自做什麼」：外牆、屋頂與結構柱梁屬共用部分，即使約定專用亦不得私自違建搭蓋。',
      table: {
        headers: ['空間產權類型', '典型建築部位舉例', '使用權與處分限制', '修繕費用負擔原則'],
        rows: [
          ['專有部分', '住戶室內空間（不含主要結構柱梁承重牆）', '區分所有權人獨立使用，裝修不得破壞結構與防火', '由各該所有權人自行負擔'],
          ['共用部分', '樓梯間、電梯、大廳、結構柱梁、外牆面、屋頂板', '全體住戶共同享有，不可分割單獨買賣', '由管理委員會自「公共基金／管理費」支應'],
          ['約定專用部分', '一樓露台、特定頂樓平台（須經規約或區權會約定）', '交由特定住戶專用，但仍屬共用產權，嚴禁私搭違建', '一般日常維護由使用人負責，重大結構防水依規約／管委會'],
        ],
      },
      takeaways: [
        '社區最高權力決策機構是「區分所有權人會議」，管理委員會（管委會）則是執行機構。',
        '住戶不得於樓梯間、共同走廊或防空避難室堆置雜物鞋櫃（妨礙逃生避難，主管機關可依法開罰）。',
      ],
    },
    {
      concept: '民法的行為能力：幾歲可以自己簽約',
      kind: 'diagram',
      title: '中華民國《民法》成年門檻（18 歲）與三級行為能力契約效力圖',
      caption: '2023 年元旦起民法成年年齡已下修為滿 18 歲：未滿 7 歲無行為能力（自簽無效）；7–18 歲限制行為能力（除純獲法律利益與日常必需外須法定代理人同意）。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '民法行為能力三階梯（112 年起滿 18 歲即完全行為能力）', 'violet', 12);
        s += box(20, 48, 168, 166, [
          '無行為能力人',
          '• 未滿 7 歲未成年人',
          '• 受監護宣告之人',
          '─────────────',
          '自行簽約：絕對無效',
          '必由法定代理人代為',
          '及代受意思表示',
        ], { tone: 'red', size: 10.6 });
        s += box(204, 48, 168, 166, [
          '限制行為能力人',
          '• 滿 7 歲未滿 18 歲',
          '─────────────',
          '• 原則須法定代理人',
          '  事前允許或事後承認',
          '• 例外有效：純獲利益',
          '  或年齡身分日常必需',
        ], { tone: 'amber', size: 10.6 });
        s += box(388, 48, 168, 166, [
          '完全行為能力人',
          '• 滿 18 歲成年人',
          '  （未受監護宣告）',
          '─────────────',
          '可獨立租屋、開戶、',
          '簽立工程承攬契約',
          '並自負完全民事責任',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 228, s);
      })(),
      takeaways: [
        '高三剛滿 18 歲的同學即可獨立簽署租屋契約、辦信用卡與買賣機車，無須父母同意（已非舊法 20 歲門檻）。',
        '受「輔助宣告」之成年人做一般日常交易有效，但不動產買賣、擔保、借貸等重大行為須經輔助人同意。',
      ],
    },
  ],
};

export const extensionsVisualsV104: TopicVisualMap = {
  'construction-methods': [
    {
      concept: '鋼筋保護層：厚度與作用',
      kind: 'diagram',
      title: 'RC 構件鋼筋保護層（量測至最外緣箍筋表面！）三大防護功能與規範厚度圖',
      caption: '保護層厚度是從「混凝土最外表面量至最外側鋼筋（通常是箍筋）外緣」，不是量到主筋圓心；兼具防火隔熱、高鹼防鏽與握裹力三重使命。',
      svg: (() => {
        let s = '';
        // RC beam cross-section
        s += rect(46, 34, 178, 178, { tone: 'ink', fill: 'muted', soft: true, w: 2 });
        // Stirrup inside with cover
        s += rect(76, 64, 118, 118, { tone: 'blue', w: 3, rx: 6 });
        // 4 corner main rebars
        for (const [rx, ry] of [[86, 74], [184, 74], [86, 172], [184, 172]]) {
          s += circle(rx, ry, 7, { tone: 'red', fill: 'red', w: 1.2 });
        }
        // Highlight cover c on left
        s += arrow(46, 124, 75, 124, { tone: 'red', both: true, w: 1.8, head: 5 });
        s += text(60, 112, '保護層 c', { tone: 'red', size: 10, weight: 'bold', anchor: 'middle' });
        s += text(135, 224, '淨保護層＝混凝土面至「箍筋外緣」', { tone: 'red', size: 10.2, weight: 'bold', anchor: 'middle' });
        // Right規範厚度 table box
        s += box(258, 30, 298, 184, [
          '規範最小淨保護層厚度速查（ACI / 台灣規範）',
          '• 直接接觸土壤澆置（如基礎底面）：7.5 cm',
          '• 曝露於天候／土壤（#6 以上鋼筋）：5.0 cm',
          '• 室內非曝露梁、柱（含箍筋外緣）：4.0 cm',
          '• 室內非曝露樓板、牆面：2.0 cm',
          '─────────────────────',
          '三大使命：防鏽（阻水氣碳化）、防火、傳遞握裹力',
        ], { tone: 'blue', size: 10.6 });
        return svg(574, 238, s);
      })(),
      takeaways: [
        '現場紮筋必用墊塊（Spacer）確實撐起保護層：保護層太薄容易碳化爆裂生鏽；但過厚（如無故超厚）反而增加表層無筋區寬裂風險。',
        '記住三個經典數字：室內板牆 2 cm、室內梁柱 4 cm、直接著土基礎 7.5 cm！',
      ],
    },
    {
      concept: '磚牆的厚度稱呼與砌法',
      kind: 'diagram',
      title: '台灣紅磚標準尺寸（20×9.5×5.3 cm）與 1/2B、1B 牆厚及順丁砌交丁圖',
      caption: '疊砌磚牆最高原則「上下皮垂直灰縫必須錯開（交丁），嚴禁通縫」；常用 1/2B 隔間牆（約 12 cm 含粉刷）與 1B 承重外牆（約 24 cm）。',
      svg: (() => {
        let s = '';
        s += pill(280, 20, '標準紅磚（CNS 382）尺度與順砌／英式／法式砌法比較', 'amber', 12);
        // Running bond (1/2B staggered)
        s += box(20, 44, 258, 108, '', { tone: 'amber' });
        s += text(149, 62, '1/2B 順砌法（隔間牆・上下皮交丁錯縫）', { tone: 'amber', size: 10.6, weight: 'bold', anchor: 'middle' });
        for (let r = 0; r < 3; r++) {
          const y = 74 + r * 22;
          const off = r % 2 === 0 ? 0 : 28;
          for (let c = 0; c < 3; c++) {
            const bx = 42 + off + c * 60;
            if (bx + 56 <= 264) s += rect(bx, y, 56, 18, { tone: 'red', fill: 'amber', soft: true, w: 1.4 });
          }
        }
        // Right: wall thickness & bond types
        s += box(294, 44, 260, 178, [
          '磚牆厚度與砌法速記',
          '• 台灣標準紅磚：20 × 9.5 × 5.3 cm',
          '  （灰縫約 1 cm → 模矩 21 × 10.5 × 6.3）',
          '• 1/2B 牆（半磚）：素牆 ≈ 10 cm，粉刷 ≈ 12 cm',
          '• 1B 牆（一磚）：素牆 ≈ 20 cm，粉刷 ≈ 24 cm',
          '• 英式砌法：一皮全順、一皮全丁（強度最高）',
          '• 法式砌法：同皮順丁交替（美觀常用於景觀）',
        ], { tone: 'blue', size: 10.5 });
        s += box(20, 164, 258, 58, [
          '施工鐵律：砌磚前紅磚須充分澆水濕潤',
          '（防乾磚吸乾砂漿水分致黏結失強）',
        ], { tone: 'green', size: 10.6 });
        return svg(574, 236, s);
      })(),
      takeaways: [
        '「通縫（上下皮豎縫連成一條直線）」會讓牆體形成垂直弱面，遇地震極易沿豎縫撕裂倒塌，施工監造必拒收。',
        '每日砌磚高度不宜超過 1.2–1.5 m，避免下層未硬化的砂漿受壓擠出造成牆體偏斜。',
      ],
    },
  ],
  'cad-bim': [
    {
      concept: '常見檔案格式：誰開得了、能不能改',
      kind: 'table',
      title: '建築數位設計與 BIM 跨軟體檔案格式（DWG / RVT / IFC / PDF）互通表',
      caption: '依協作階段選對格式：原生檔（RVT / 3DM / SKP）供內部深化編輯，開放標準 IFC 負責跨廠牌 BIM 交換，PDF 鎖定最終圖說版面供審查施工。',
      table: {
        headers: ['副檔名', '歸屬性質與代表軟體', '幾何／資訊保留程度', '建築實務最佳交付用途'],
        rows: [
          ['.DWG / .DXF', '2D/3D CAD（AutoCAD 原生／交換）', '精確向量圖層線段，缺乏參數化 BIM 物件屬性', '平立剖施工圖繪製、雷射切割與工地 CNC 放樣底圖'],
          ['.RVT / .PLN', '原生 BIM（Revit / Archicad）', '完整 3D 幾何＋構件材質數量屬性＋連動平立剖', '建築／結構／機電同平台協作建模與施工圖產出'],
          ['.IFC', 'openBIM 國際開放交換標準', '保留跨廠牌 3D 幾何與構件分類屬性（偏檢視與檢核）', '跨軟體整合（如 Archicad 轉 Revit）、政府建照 BIM 審查'],
          ['.PDF', '版面鎖定電子圖說', '固定字型、線寬 CTB 與圖紙比例，不易誤改', '正式建照送審、合約附件、工地平板閱圖與印製藍晒'],
        ],
      },
      takeaways: [
        '交付模型給跨廠牌結構或機電技師時，使用 openBIM 的「.IFC」標準可避免軟體版本鎖死問題。',
        '出圖交付業主或申請執照一律轉成鎖定線寬的 PDF，切勿直接寄出未封裝字型與 CTB 的裸 DWG 檔。',
      ],
    },
  ],
};
