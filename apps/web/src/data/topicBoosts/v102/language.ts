import { c, q, type SubjectBoostMap } from '../types';

/** V10.2 統測建築科系深耕加值包：國文與英文 (+36 觀念、+18 實戰題) */
export const chineseV102: SubjectBoostMap = {
  'classical-literature': {
    concepts: [
      c(
        '108 課綱 15 篇核心古文建築與空間意象速查：〈桃花源記〉到〈晚遊六橋待月記〉',
        ['CH1.2.1', 'CH2.1.1'],
        '統測國文文言閱讀不再只背注釋，而是聚焦**核心古文 15 篇**的敘事視角、空間層次與跨文本比較！以建築人最熟悉的空間眼光讀古文，反而記得最牢：〈桃花源記〉呈現「狹窄洞口（收束）→ 豁然開朗（釋放）」的東方園林抑揚動線；〈赤壁賦〉以江水明月討論「變與不變」的宇宙空間哲學；〈晚遊六橋待月記〉描寫西湖桃柳與月色，點出「**此樂留與山僧遊客受用**」的獨到審美體驗；〈鹿港乘桴記〉則以日治時期的眼光，對照清代鹿港的繁盛與港口淤塞後的蕭條。解題時先定作者立場、時間轉折詞（既而、俄而、於是）與反問句真正主旨！',
        ['核心古文篇目', '核心空間／結構視角', '統測常考文意主旨'],
        [
          ['〈桃花源記〉陶淵明', '林盡水源 → 狹口 → 豁然開朗', '對比現實戰亂與理想安居社會'],
          ['〈赤壁賦〉蘇軾', '主客問答＋江月動靜對比', '從「不變者觀之」體悟曠達超脫'],
          ['〈晚遊六橋待月記〉袁宏道', '時間軸（朝煙、夕嵐、月景）', '主張性靈獨賞，不隨俗人盲從'],
          ['〈項脊軒志〉歸有光', '百年老屋修繕前後＋庭院枇杷樹', '藉極小建築空間寄託三代親情與悲喜'],
        ],
        [
          ['〈項脊軒志〉', '空間改造（修繕採光）承載家族記憶'],
          ['主客問答', '賦體常用客提疑問、主揭真正主旨'],
          ['關鍵轉折', '然而、抑、豈、獨皆為文意轉捩點'],
          ['借代與象徵', '軒、亭、樓、閣常寄託作者志節'],
        ],
      ),
      c(
        '文言五大高頻虛詞（之、其、以、而、於）語法定位表',
        ['CH1.1.3', 'CH1.2.2'],
        '統測文言文必考一題「下列各組『之／以／而』字意義何者相同？」。破解祕訣是不靠語感亂猜，直接看**前後詞性位置**：(1) **「之」**：放動詞後是代名詞（他／它）、放兩名詞間是結構助詞「的」、放主謂之間則取消句子獨立性（無實義）、放地名前則是動詞「往、到」；(2) **「而」**：前後詞性同向表並列或順承（而且、就），前後語意相反表**轉折（卻、但是）**；(3) **「以」**：接工具表「用、拿」、接原因表「因為」、接目的表「用來」；(4) **「於」**：引進地點「在」、比較對象「比」、被動來源「被」！',
        ['高頻虛詞', '常見語法位置', '精準白話翻譯'],
        [
          ['之', '動＋之 / 名＋之＋名 / 之＋地名', '代詞「它」/ 助詞「的」/ 動詞「前往」'],
          ['而', '語意順向 / 語意逆轉 / 狀語＋而＋動', '而且、就 / 卻、但是 / 表修飾方式'],
          ['以', '以＋工具 / 以＋原因 / 以＋動詞', '用、憑藉 / 因為 / 用來、以便'],
          ['於', '動＋於＋處 / 形＋於＋名 / 被動句', '在、到 / 比（青於藍）/ 被（受制於人）'],
        ],
        [
          ['之字四用', '代、的、往、主謂取消獨立'],
          ['而字轉折', '前後相反必譯「卻、但是」'],
          ['倒裝辨認', '賓語提前常配「何…之有」「唯…是」'],
          ['被動標記', '見…於、為…所皆表被動語態'],
        ],
      ),
    ],
    quiz: [
      q('下列文句中的「之」字，何者作為動詞、解釋為「前往、到」？', ['學而時習之，不亦說乎', '項脊軒，舊南閣子也，余久居之', '送孟浩然之廣陵', '古之學者必有師'], 2, '「送孟浩然之廣陵」的「之」後接地名「廣陵」，為動詞「前往、到」之意。'),
    ],
  },
  'modern-literature': {
    concepts: [
      c(
        '書信提稱語、問候語與公文「上行、平行、下行」稱謂精準配對',
        ['CH2.4.1', 'CH2.4.2'],
        '統測國文應用文常以情境題考「建築事務所發函給政府機關」或「學生寫信給指導教授」的用語規範：(1) **書信提稱語**必須嚴格對準收信人身分：對父母長輩用「**膝下、膝前**」；對師長用「**函丈、壇席、道席**」；對平輩朋友用「**足下、大鑒、惠鑒**」；對晚輩用「**青覽、如晤**」；對喪家不可道賀須用「**禮鑒**」；(2) **書信封套啟封詞**：對長輩師長用「**鈞啟、道啟**」，平輩用「**大啟、台啟**」，切忌誤用「敬啟」（敬啟是叫收信人恭敬打開，對長輩大不敬！）；(3) **公文稱謂**：上行（對上級）用「**鈞（府／局）**」、平行用「**貴（單位）**」、下行用「**貴／該**」，期望語上行用「**請鑒核**」、平行用「**請查照**」。',
        ['對象層級', '書信提稱語', '信封啟封詞', '公文期望語'],
        [
          ['父母長輩', '膝下、膝前', '安啟、福啟', '—'],
          ['師長／上級機關', '函丈、壇席、鈞鑒', '道啟、鈞啟', '請 鑒核／請 核示'],
          ['平輩／平行機關', '大鑒、惠鑒、足下', '大啟、台啟', '請 查照／請 惠辦'],
          ['晚輩／下級機關', '青覽、如晤、知悉', '收啟、啟', '希 照辦／請 查明見復'],
        ],
        [
          ['敬啟地雷', '信封絕不可寫「○○敬啟」'],
          ['稱呼禁忌', '信封稱收信人「大名＋職稱」不寫家父'],
          ['公文三向', '上鈞、平貴、下該'],
          ['賀詞辨析', '新居落成：美輪美奐、華廈開新'],
        ],
      ),
      c(
        '喜慶、開業、居室與哀輓題辭速查：建築落成與職涯常用辭彙',
        ['CH2.4.2', 'CH2.3.2'],
        '建築科學生畢業進職場或考統測，最常考**祝賀題辭的正確場合歸屬**：(1) **新居落成／建築竣工**：美輪美奐、棟宇維新、華廈開新、竹苞松茂、里仁為美；(2) **商店開業／事務所成立**：駿業宏開、大展鴻圖、近悅遠來、鴻猷大展；(3) **婚嫁喜慶**：天作之合、百年好合、宜室宜家（女嫁用「于歸之喜、之子于歸」）；(4) **祝壽**：男壽用「松柏長青、南極星輝」、女壽用「慈竹長春、萱堂日永」、雙壽用「椿萱並茂」；(5) **哀輓**：男喪「典型夙昔、哲人其萎」、女喪「彤管流芳、坤儀足式」、師長「教澤永懷、立雪神傷」！',
        ['應用場合', '正確代表題辭', '最常混搭陷阱'],
        [
          ['新居／建築落成', '美輪美奐、竹苞松茂、華廈開新', '「美輪美奐」專形容建築高大華美，不用於風景食物'],
          ['生子／生女', '弄璋之喜（男）／弄瓦之喜（女）', '璋為玉器（男）、瓦為紡磚（女）勿寫反'],
          ['醫療診所開業', '杏林春暖、華佗再世、仁心仁術', '「杏壇」指教育界、「杏林」才是醫界！'],
          ['教育界／退休', '春風化雨、杏壇之光、桃李滿門', '勿將「杏林」送給老師'],
        ],
        [
          ['杏壇 vs 杏林', '杏壇＝教育界、杏林＝醫療界'],
          ['美輪美奐', '專頌建築物宏偉華美（新居落成）'],
          ['弄璋弄瓦', '生男弄璋、生女弄瓦'],
          ['椿萱意象', '椿樹喻父、萱草喻母'],
        ],
      ),
    ],
    quiz: [
      q('學生寄信感謝建築系指導老師的悉心指導，信封中路收信人欄應寫「陳大明老師 ＿＿」，空格中選用哪一個啟封詞最為得體？', ['敬啟', '道啟', '膝下', '惠存'], 1, '對師長寄信封套應使用「道啟」或「鈞啟」；「敬啟」意為請對方恭敬開啟，屬不敬失禮誤用；「膝下」為對父母之提稱語。'),
    ],
  },
  'linguistics': {
    concepts: [
      c(
        '統測高頻修辭辨識矩陣：借代、轉化、映襯、雙關與排比一次釐清',
        ['CH1.3.1', 'CH1.3.2'],
        '修辭辨析是統測國文穩拿分的關鍵，辨別五組最常混肴的修辭：(1) **借代 vs 譬喻**：譬喻有本體與喻體的「相似聯想」（像、如、是），**借代是「直接以相關特徵取代本體」**（如用「朱門」代豪門、「干戈」代戰爭、「杏壇」代教育）；(2) **轉化（擬人、擬物、形象化）**：賦予無生命建築物人類情感或將抽象化為具體動作（如「梁柱在夜色裡沉思」、「把陽光切成幾何薄片」）；(3) **映襯**：把相反觀點並列突顯張力（如「朱門酒肉臭，路有凍死骨」）；(4) **層遞**：按大小、輕重、遠近依序推進；(5) **設問**：有問無答稱「懸問」、問而自答稱「提問」、答案在反面稱「激問（反詰）」！',
        ['修辭格', '核心判斷線索', '建築與文學例句'],
        [
          ['借代', '不出現本體，用局部／特徵／專名取代', '「朱門」代豪宅、「布衣」代平民'],
          ['轉化（形象化）', '物擬人、人擬物、虛化實', '「清水模牆面靜靜吞嚥午後喧囂」'],
          ['映襯', '兩相反概念緊密對照', '「越是宏大的穹頂，越顯出人影的渺小」'],
          ['激問（反詰）', '疑問句式，答案已明擺在反面', '「不注重耐震施工，豈能保障生命安全？」'],
        ],
        [
          ['借代無喻詞', '無相似比喻，靠密切相關性取代'],
          ['設問三類', '懸問留白、提問自答、激問反義'],
          ['排比門檻', '三句以上結構相似語氣連貫'],
          ['互文足義', '「秦時明月漢時關」前後互相補充'],
        ],
      ),
      c(
        '統測易錯形音義與常見病句四大類型：冗贅、搭配不當與歧義',
        ['CH1.1.1', 'CH1.1.2'],
        '現代語文測驗常以「下列文句何者用字完全正確／語意最通順」出題。字形防雷口訣看部首本義：**「按部就班」**（部隊的部，非步驟之步）、**「再接再厲」**（磨石厲，非勵）、**「迫不及待」**（來不及，非急）、**「一籌莫展」**（竹籌，非愁）、**「美輪美奐」**（輪高大、奐眾多，非倫／煥）！病句快篩四檢查：(1) **語意冗贅重複**（如「切忌不要忘記」、「約莫三十餘人左右」）；(2) **主語殘缺或中途易轍**（如「經過建築師設計，使這棟老屋煥然一新」缺主詞！）；(3) **動賓搭配不當**（如「發揚建築品質」應改「提升」）；(4) **否定失當**（雙重否定變肯定，如「難免不發生意外」意思寫反！）。',
        ['病句類型', '典型錯誤句例', '精準修改方式'],
        [
          ['雙重否定誤用', '施工切忌不要疏忽安全細節', '刪去「不要」→ 施工切忌疏忽安全細節'],
          ['介詞掩蓋主語', '透過綠建築設計，讓室溫降低三度', '刪「透過」或「讓」，使主詞明確'],
          ['詞語冗贅疊床', '基地面積大約將近五百坪左右', '「大約、將近、左右」三留一即可'],
          ['成語誤用對象', '設計師對這張草圖「如數家珍」地批判', '「如數家珍」為對熟悉事物娓娓道來，非批判'],
        ],
        [
          ['部首辨義', '按「部」就班、再接再「厲」'],
          ['否定陷阱', '切忌、防止、避免後不可再加「不」'],
          ['成語防雷', '「炙手可熱」多喻權勢氣焰盛'],
          ['謙敬詞位', '「拋磚引玉」只用於自謙不評他人'],
        ],
      ),
    ],
    quiz: [
      q('下列各句中的成語與用字，何者完全正確且使用得當？', ['工地監造必須按步就班落實檢核，絕不可掉以輕心', '新落成的市立圖書館外觀美輪美奐，結合自然採光成為城市地標', '他對建築法規一愁莫展，決定先從基礎平面圖重頭學起', '這份施工計畫切忌不要遺漏防颱排水措施'], 1, '「美輪美奐」專指建築物高大華美且用字正確；其餘應改為「按部就班」、「一籌莫展」、刪去「不要」。'),
    ],
  },
  'reading-comprehension': {
    concepts: [
      c(
        '統測長文與跨文本閱讀「三層證據定位法」：踢除過度推論誘答',
        ['CH2.2.1', 'CH2.2.2'],
        '近年統測國文高達 7 成以上為長篇閱讀與雙文本比較（111–115 年累積逾 140 題！）。多數學生不是讀不懂文章，而是掉進選項設下的四大誘答陷阱：(1) **偷換主詞／範疇擴張**：文章說「部分老屋適合活化」，選項寫成「所有老屋皆應保留」；(2) **無中生有／過度推論**：帶入自己常識腦補文章沒寫的因果；(3) **張冠李戴／時序顛倒**：把甲學者的反對意見安在乙學者頭上，或把結果當原因；(4) **忽略分母與條件**（如圖表閱讀只看絕對人數沒看總母數比例！）。解題黃金習慣：**先掃題幹鎖定關鍵字 → 回文劃出對應原句 → 逐選項比對動詞、程度詞（皆、必、僅、最）與因果關係**！',
        ['統測四大誘答陷阱', '典型危險關鍵字', '防雷對策'],
        [
          ['以偏概全／絕對化', '皆、全部、必然、唯有、絕不', '回查原文是否有「多數、往往、可能」等限定詞'],
          ['張冠李戴（移花接木）', '把甲條件或甲人物屬性套到乙身上', '雙文本題必用圓圈與底線分標甲乙立場'],
          ['因果倒置／強加因果', '因此、導致、全因、源於', '確認原文是否僅為並列現象而非因果'],
          ['圖表分母誤判', '人數多 ≠ 比例高；成長率 ≠ 總量', '核對座標軸單位、圖例與備註小字'],
        ],
        [
          ['原文為王', '答案永遠在文本證據裡，不靠腦補'],
          ['絕對詞警戒', '看到「皆、必、唯一」立刻提高警覺'],
          ['雙文本比較', '先列甲乙兩文「共識」與「分歧」'],
          ['先題後文', '長題組先讀題幹鎖定找證據目標'],
        ],
      ),
      c(
        '非連續性文本（圖表、雷達圖、時間軸）交叉判讀四檢核',
        ['CH2.2.2', 'CH2.1.3'],
        '108 課綱統測極偏愛把文字搭配統計圖、雷達圖、流程圖或公告表單出成題組（甚至連 115 年國文寫作都結合雷達圖！）。判讀非連續文本必做四項檢核：(1) **標題與時間範圍**：先看資料統計的是哪一年、哪個族群；(2) **軸線單位與起點**：檢查縱軸是否從 0 開始、單位是「千人」還是「百分比」、是「累計值」還是「單年增量」；(3) **極值與反轉點**：找出最高、最低、交會或趨勢翻轉處；(4) **圖文互證**：選項若寫「圖表顯示甲原因導致乙趨勢」，須檢查圖表本身是否只有呈現「相關」而真正原因須回到文字說明確認！',
        ['圖表檢核項', '必查細節', '常見誤讀案例'],
        [
          ['圖表標題與註腳', '調查母體、樣本條件與例外註記', '忽略「不含公部門」等附註而錯判全體'],
          ['坐標單位與比例', '百分比 vs 絕對數量', '把市占率上升誤解為總產量必然增加'],
          ['雷達圖各向度', '頂點代表最高分、面積代表綜合表現', '誤把單一向度最高當作整體各項皆優'],
        ],
        [
          ['看圖先看框', '先讀標題、軸單位、圖例、註腳'],
          ['相關非因果', '單純折線同步不自動證明因果'],
          ['比例與總量', '分母變動時比例與總數方向可相反'],
          ['跨頁對應', '文字段落常補充圖表未畫的條件'],
        ],
      ),
    ],
    quiz: [
      q('閱讀統測非連續性文本圖表題時，若短文寫「甲街區中午有 30 人經過遮雨廊道，傍晚僅 12 人經過」，據此推出「傍晚行人比中午更不喜歡走遮雨廊道」，這項推論主要犯了何種邏輯疏失？', ['將長度與面積的單位換算完全寫錯', '缺乏各時段總行人母數與天氣條件對照', '把折線圖數據誤當成圓餅圖百分比', '文章中過度使用反詰激問修辭手法'], 1, '傍晚人數少可能是總體行人基數原本就少（例如 12/15 = 80% 反高於 30/60 = 50%），未查分母與降雨條件即下結論屬過度推論。'),
    ],
  },
  'writing-expression': {
    concepts: [
      c(
        '統測國文寫作 24 分高分架構：四段起承轉合與「具體事例」破題術',
        ['CH3.1.1', 'CH3.2.1'],
        '統測國文寫作佔總分比例高（24 分），批閱時間極短，最忌諱「空泛喊口號、整篇講大道理卻沒有生活畫面」。高分結構首推精煉**四段式（約 600–750 字）**：(1) **第一段（破題定調，100 字）**：緊扣題目核心詞（若題本附圖表或引文，必精準回應其中至少一項向度！），用簡潔意象直接亮出立場；(2) **第二段（具體事例與變化經過，250 字）**：寫一個真實細膩的經驗（如建築科做模型重做三次、在工地實習見識一磚一瓦、或一件隨時間改變價值的日常物件），寫出**感官細節與轉折點**；(3) **第三段（反思辯證與拓寬視野，200 字）**：由個人跳脫至群體／專業層面，討論正反兩面或界線拿捏；(4) **第四段（首尾呼應昇華，100 字）**：回扣首段意象餘韻作結！',
        ['段落配置', '建議字數', '得分關鍵動作'],
        [
          ['首段（破題立意）', '80–120 字', '精準回應題幹關鍵詞與圖表向度，點出主旨'],
          ['二段（具體敘事）', '220–280 字', '寫出前後「轉變過程」與真實細節，忌流水帳'],
          ['三段（深度思辨）', '180–220 字', '剖析原因、探討正反影響或提煉人生判準'],
          ['末段（總結昇華）', '80–120 字', '回扣開頭意象與題名，收束俐落有力'],
        ],
        [
          ['審題第一', '必讀清題名、字數與引文規定'],
          ['細節勝口號', '一個真實場景勝過十句空洞名言'],
          ['回應圖表', '遇雷達圖或引文必明確援引分析'],
          ['建築人題材', '實作模型、老屋觀察是極佳獨家素材'],
        ],
      ),
      c(
        '111–115 年統測寫作真題題型解碼：從「經驗反思」到「圖表整合」',
        ['CH3.2.1', 'CH3.3.1'],
        '回顧近五年統測國文寫作命題脈絡，呈現鮮明的「**生活情境＋思辨轉折**」趨勢：111 年〈心眼〉考辨析謹慎防備與算計的界線；112 年〈選項多的自由或負擔〉考決策兩難與取捨；113 年結合閱讀題組「IKEA 效應」考親手投入如何改變價值評價；114 年〈人際邊界〉考界線受挑戰後的覺察與調整；115 年結合雷達圖考「物品價值如何隨時間改變」。高工建築科考生極佔優勢：舉凡**親手鋸木製模產生的情感價值（IKEA 效應）**、**保留或拆除老屋的價值演變**、**設計定案時選項過多的取捨**，都是天然且毫不撞題的滿分級素材庫！',
        ['近五年統測寫作主題', '命題核心考驗', '建築科獨家高分取材方向'],
        [
          ['115 物品價值隨時間改變', '時間軸對比＋回應雷達圖向度', '祖父舊木工刨刀或老磚瓦從實用轉為情感文化價值'],
          ['114 人際邊界', '具體界線衝突事件＋溝通調整', '專題分組製模時的分工界線與尊重同伴創意'],
          ['113 親手投入與 IKEA 效應', '扣緊引文＋正反效果反思', '熬夜手做 1:50 建築模型：成就感與不願割捨缺陷的盲點'],
          ['112 選項多是自由或負擔', '決策案例＋立場論證', '材料與設計草圖方案過多時的收斂取捨原則'],
        ],
        [
          ['避免偏題', '每一段都應有一句話回扣題目核心'],
          ['時間變化', '「改變」題必同時寫出前期與後期對照'],
          ['雙面思辨', '看見正面效應也檢視盲點更能拿高分'],
          ['時間控管', '選擇題限 45 分，預留 50 分寫作文'],
        ],
      ),
    ],
    quiz: [
      q('面對 115 年統測國文寫作「物品價值如何隨時間改變」（附價值向度雷達圖）這類題目，下列哪一種寫作規劃最容易獲得高分？', ['整篇空泛歌頌歷史文物的重要性，完全不寫具體物品', '選定一件具體物品，對比兩階段的變化經過，並明確援引雷達圖中至少一項價值向度深化反思', '只抄寫題本雷達圖數據湊滿字數，不分享任何觀點', '改成介紹自己最喜歡旅遊的城市風景'], 1, '高分寫作需緊扣「具體物品」、「時間前後轉變過程」與「回應題本圖表向度」，方符合審題與思辨評分標準。'),
    ],
  },
  'cultural-knowledge': {
    concepts: [
      c(
        '天干地支紀年與十二時辰速算：民國年份秒轉干支與古籍時段',
        ['CH2.3.1', 'CH2.3.2'],
        '國學與文化常識偶爾會考歲時節令與干支換算。**十天干**（甲乙丙丁戊己庚辛壬癸，10 循環）配**十二地支**（子丑寅卯辰巳午未申酉戌亥，12 循環）每 **60 年（一甲子）**重演一次。考場快速推算任意西元年干支的絕招：**西元尾數 4 必為「甲」**（例：2024 甲辰年、2026 丙午年、1911 辛亥年），故往後推幾年就順數天干與地支！十二時辰各占 **2 小時**，**子時為 23:00–01:00（半夜正中）**、**午時為 11:00–13:00（正午）**、卯時 05:00–07:00（日出）、酉時 17:00–19:00（日落）；另有五更（一更 19–21 點至五更 03–05 點）！',
        ['時辰／年齡代稱', '精準對應範圍', '記憶聯想'],
        [
          ['子時 / 午時 / 卯時 / 酉時', '23–01 / 11–13 / 05–07 / 17–19', '子午線（南北中軸）、卯時點卯上班'],
          ['志學 / 弱冠 / 而立 / 不惑', '15 / 20（男）/ 30 / 40 歲', '出自《論語》與《禮記》成年禮'],
          ['知命 / 耳順（花甲）/ 古稀', '50 / 60 / 70 歲', '一甲子 60 歲、人生七十古來稀'],
          ['豆蔻 / 及笄 / 雙十年華', '13–14（女）/ 15（女）/ 20 歲', '專指女子青春年華，不可誤用男性'],
        ],
        [
          ['一甲子', '10 與 12 最小公倍數 = 60 年'],
          ['子午定位', '子時 23–01 點、午時 11–13 點'],
          ['對聯貼法', '面對大門：右貼上聯（仄聲尾）、左貼下聯（平聲尾）'],
          ['年齡必背', '弱冠 20、而立 30、不惑 40、花甲 60'],
        ],
      ),
      c(
        '《營造法式》《園冶》與傳統建築文化典故：建築人的國學加分庫',
        ['CH2.3.2', 'CH2.1.2'],
        '建築科考生讀國學文化，必收兩部中華建築經典與空間術語：(1) 北宋李誡編修之**《營造法式》**：中國現存最完備的官式建築技術與工料定額專書，首創「**材分制**」模矩系統（以斗栱用材斷面作為全棟建築尺度基準，堪稱古代 BIM 模矩鼻祖！）；(2) 明代計成著**《園冶》**：造園美學聖經，提出「**雖由人作，宛自天開**」與「**巧於因借，精在體宜**」（借景、框景、抑揚頓挫）。此外，傳統建築詞彙常入考題：**「登堂入室」**（由前堂進內室，喻學問造詣由淺入深）、**「鉤心鬥角」**（本指宮室屋角交錯精緻，後多引申明爭暗鬥）、**「雕梁畫棟」**與**「美輪美奐」**！',
        ['建築典籍／文化詞', '作者／原義', '文學與文化考點'],
        [
          ['《營造法式》（北宋）', '李誡・官式建築模矩規範', '確立「材分制」標準化預製構件體系'],
          ['《園冶》（明末）', '計成・江南私家園林設計論', '「巧於因借」：遠借、鄰借、仰借、俯借'],
          ['登堂入室', '古代宮室前堂後室空間序', '比喻學藝漸進高深境界'],
          ['鉤心鬥角', '杜牧〈阿房宮賦〉描寫屋簷結構', '原形容建築宏偉精巧，後引申為爾虞我詐'],
        ],
        [
          ['材分制', '《營造法式》古代標準模矩制度'],
          ['因借哲學', '《園冶》順應地勢、巧借遠山近水'],
          ['堂室序位', '前堂待客、後室私居（登堂入室）'],
          ['四庫分類', '經（儒典）、史、子（諸子藝技）、集'],
        ],
      ),
    ],
    quiz: [
      q('傳統春聯張貼時，當人站在門外「面對大門」觀看，關於上下聯位置與尾字平仄的正確規範為何？', ['右邊貼上聯（尾字仄聲），左邊貼下聯（尾字平聲）', '左邊貼上聯（尾字平聲），右邊貼下聯（尾字仄聲）', '右邊貼上聯（尾字平聲），左邊貼下聯（尾字仄聲）', '左右隨意張貼，只要橫批置中即可'], 0, '傳統對聯「仄起平收」，面對大門時右側為上聯（尾字上、去、入聲之仄聲），左側為下聯（尾字陰平、陽平之平聲）。'),
    ],
  },
};

export const englishV102: SubjectBoostMap = {
  'vocabulary-phrases': {
    concepts: [
      c(
        '統測字彙高頻字根字首密碼：struct、duct、spec、port 一舉背百字',
        ['EN1.2.1', 'EN1.3.1'],
        '統測英文第一大題 10 題字彙幾乎全出自 3,000 核心字，靠字根字首拆解能在遇到陌生長字時精準鎖定詞義：(1) **struct（建造、結構）**：construct（建造）、destruct（破壞）、instruct（指導）、infrastructure（基礎建設）；(2) **spec / spect（看）**：inspect（檢查驗收）、perspective（透視／觀點）、respect（尊重）、prospect（前景）；(3) **port（攜帶、運送）**：transport（運輸）、export（出口）、portable（可攜的）、support（支承）；(4) **字首方向密碼**：`pre-`（之前）、`re-`（再次／向後）、`inter-`（之間）、`sub-`（之下）、`co-/com-`（共同），配合字尾秒判詞性！',
        ['核心字根', '基本意義', '統測與建築高頻衍生字'],
        [
          ['struct', '建造、堆疊', 'construct, structure, instruct, destroy, infrastructure'],
          ['spect / spec', '觀看、檢視', 'inspect, perspective, aspect, respect, spectator'],
          ['duct / duce', '引導、拉出', 'conduct, produce, reduce, introduce, viaduct'],
          ['press / form', '壓迫 / 形狀', 'compress, express, transform, perform, uniform'],
        ],
        [
          ['字首表方向', 'in-/ex- 進出、pre-/post- 前後'],
          ['字根表核心', 'struct 建、spect 看、port 運'],
          ['字尾定詞性', '-tion 名、-ive/-al 形、-ize 動'],
          ['否定字首', 'un-/in-/im-/dis-/ir-/il-'],
        ],
      ),
      c(
        '統測高頻動詞片語 12 組必背群組：turn、put、look、take 一次區分',
        ['EN1.3.2', 'EN1.3.3'],
        '統測字彙與克漏字常考動詞片語（Phrasal Verbs），最常把同一個動詞配四種介副詞當選項：(1) **put 家族**：`put off`（延期 = postpone）、`put out`（撲滅火）、`put up with`（忍受 = tolerate）；(2) **turn 家族**：`turn down`（拒絕／調小聲）、`turn out`（結果證明是）、`turn in`（繳交）；(3) **look 家族**：`look into`（調查）、`look up to`（敬仰）、`look down on`（輕視）、`look forward to + V-ing`（期待）；(4) **take 家族**：`take over`（接管）、`take place`（發生，無被動！）、`take turns`（輪流）、`take advantage of`（善用／佔便宜）！',
        ['核心動詞', '高頻片語', '精準同義字／中文'],
        [
          ['put', 'put off / put out / put up with', 'postpone 延期 / extinguish 撲滅 / tolerate 忍受'],
          ['turn', 'turn down / turn out / turn up', 'reject 拒絕 / prove to be 結果是 / appear 出現'],
          ['look', 'look into / look after / look up to', 'investigate 調查 / take care of 照顧 / admire 景仰'],
          ['take', 'take place / take over / take part in', 'happen 發生 / control 接管 / participate in 參與'],
        ],
        [
          ['無被動動詞', 'take place / happen / occur 絕不用被動'],
          ['put off', '= postpone = delay（後接 V-ing）'],
          ['turn down', '雙義：拒絕提議／調降音量'],
          ['give in/up', 'give up 放棄；give in 屈服讓步'],
        ],
      ),
    ],
    quiz: [
      q('Because of the heavy typhoon, the outdoor surveying exam had to be ____ until next Monday.', ['put out', 'put off', 'turned out', 'looked into'], 1, 'put off 意為「延期（= postpone）」，符合因颱風將戶外測量考延期至下週一的語境。'),
    ],
  },
  'grammar-patterns': {
    concepts: [
      c(
        '現在完成式 vs 過去簡單式：since、for、ago、in the past 關鍵時間訊號',
        ['EN2.1', 'EN2.2'],
        '統測克漏字常考時態辨識（如 114 年英文第 27 題 `in the past five years` 配現在完成式 `has doubled`！）。快速切開「過去式」與「現在完成式」只需看時間副詞：(1) **明確結束的過去時間點**（`yesterday`、`last week`、`two years ago`、`in 2020`、`when I was a child`）→ 只能用**過去簡單式（V-ed）**；(2) **從過去持續至今的時段**（`since + 過去點`、`for + 一段時間`、`so far`、`in/over the past/last + 數字 years`、`ever/never/already/yet`）→ 必用**現在完成式（have/has + p.p.）**！別忘同步檢查**主詞單複數**（`The number of + 複名` 動詞用單數 `has`！）。',
        ['時間副詞訊號', '對應必選時態', '統測典型例句'],
        [
          ['yesterday / in 2022 / … ago', '過去簡單式 (V-ed)', 'The bridge opened in 2022.'],
          ['since + 過去點 / for + 時段', '現在完成式 (have/has + p.p.)', 'She has worked here since 2023.'],
          ['in the past / last 5 years', '現在完成式 (have/has + p.p.)', 'The number of green buildings has doubled.'],
          ['by the time + 過去式', '過去完成式 (had + p.p.)', 'The concrete had set before we arrived.'],
        ],
        [
          ['since 鐵律', 'since 後接過去點，主句必用完成式'],
          ['the number of', '主詞核心是 number → 單數動詞'],
          ['a number of', '= many → 接複數名詞與複數動詞'],
          ['過去之過去', '兩過去事件先發生者用 had + p.p.'],
        ],
      ),
      c(
        '動名詞（V-ing）vs 不定詞（to V）必背清單：五組換受詞意思全變的動詞',
        ['EN2.3', 'EN2.4'],
        '統測文法選擇與克漏字常測驗動詞後該接 `V-ing` 還是 `to V`。(1) **只接 V-ing 口訣（MEGAFPS）**：`mind, enjoy, give up, avoid, finish, practice, suggest`（另有 `keep, quit, admit, consider, deny`）；(2) **只接 to V**：`decide, plan, hope, refuse, promise, manage, afford, fail`；(3) **五組語意大不同的黃金動詞**：`stop + V-ing`（停止正在做的事）vs `stop + to V`（停下來去做另一件事）；`remember/forget + V-ing`（記得／忘了**做過**的事）vs `to V`（記得／忘了**該去做**的事）；`try + V-ing`（試試看某法）vs `try + to V`（努力設法做到）！',
        ['雙面動詞', '後接 V-ing（已做／正在）', '後接 to V（未做／目的）'],
        [
          ['stop', 'stop smoking（戒菸）', 'stop to rest（停下來去休息）'],
          ['remember / forget', 'remember locking the door（記得鎖過門）', 'remember to lock the door（記得要去鎖門）'],
          ['try', 'try restarting the CAD（試試重開看看）', 'try to finish on time（努力試圖準時完成）'],
          ['regret', 'regret saying that（後悔說過那句話）', 'regret to inform you（遺憾地通知您）'],
        ],
        [
          ['只接 V-ing', 'enjoy, avoid, finish, mind'],
          ['只接 to V', 'decide, plan, refuse, manage'],
          ['介系詞後', '凡介系詞（含 look forward to）必接 V-ing'],
          ['spend/cost', '人 spend 時間 V-ing；物 cost 人 錢'],
        ],
      ),
    ],
    quiz: [
      q('The number of students applying to architecture departments ____ steadily over the past five years.', ['have increased', 'has increased', 'are increasing', 'increased yesterday'], 1, '「The number of + 複數名詞」主詞核心為單數 number，且 over the past five years 搭配現在完成式，故選 has increased。'),
    ],
  },
  'conversation-daily-use': {
    concepts: [
      c(
        '統測對話題「問句關鍵字配對」：How long、How often、How soon 秒殺法',
        ['EN1.5.1', 'EN1.5.2'],
        '統測英文第二大題（10 題對話）佔 20 分，是衝刺頂標最穩的得分區！除了語氣禮貌，最常考「**答句單位反推問句**」或「**問句配正確回答**」（如 112 年英文第 18 題！）：(1) **How long**（多久時間）→ 答 `For three hours` 或 `Since 2021`；(2) **How often**（頻率）→ 答 `Twice a week` / `Every other day`；(3) **How soon**（還要多久才發生，表未來）→ 答 `In two days`（兩天後！）；(4) **How far**（距離）→ 答 `Two blocks away` / `Ten minutes\' walk`；(5) **What is he like?**（問個性或外貌）vs **What does he like?**（問興趣嗜好），少一個 `does` 意義天差地遠！',
        ['疑問詞組', '詢問重點', '標準正確回應範例'],
        [
          ['How long …?', '持續時間長短', 'For two weeks. / Since last May.'],
          ['How often …?', '發生頻率', 'Once a month. / Three times a week.'],
          ['How soon …?', '距離未來多久（常配未來式）', 'In ten minutes. / In three days.'],
          ['What is X like? vs What does X like?', '個性外貌 vs 喜好事物', 'He is very kind. vs He likes sketching.'],
        ],
        [
          ['in + 時段', '配未來式表「再過多久」答 How soon'],
          ['since + 點', '答 How long，絕不答 How often'],
          ['Would you mind', '不介意答 No / Not at all'],
          ['排除字面陷阱', '切勿看到重複單字就選，要看對話邏輯'],
        ],
      ),
      c(
        '統測對話必考慣用口語回應：委婉拒絕、表達同理與職場應對',
        ['EN1.5.3', 'EN1.5.4'],
        '許多考生看懂每個單字卻在對話選錯，是因為把英文習慣用語逐字直翻！必背統測高頻功能回應：(1) **贊同與附和**：`You can say that again.`（你說得太對了！不是叫你再唸一遍！）、`I couldn\'t agree more.`（完全同意！）；(2) **委婉拒絕邀約**：`I\'d love to, but I have a tight deadline.` / `Maybe next time.` / `Count me out.`；(3) **不用客氣與安慰**：`Don\'t mention it.` / `My pleasure.` / `Better luck next time.`（下次會更好！）；(4) **點餐與購物**：`For here or to go?`（內用或外帶）、`I\'m just browsing.`（我先隨便看看）、`It\'s on me.`（我請客！）。',
        ['高頻口語句', '真實語境意義', '新手常見誤譯陷阱'],
        [
          ['You can say that again.', '深表贊同（說得太有道理了）', '誤以為沒聽清楚叫對方重說'],
          ['I couldn\'t agree more.', '完全同意（無比贊同）', '看到 couldn\'t 誤以為是「不同意」'],
          ['It\'s on the house. / It\'s on me.', '店家招待／這攤我請客', '誤譯成「在房子上面」'],
          ['Break a leg! / Fingers crossed!', '祝演出順利！／祈禱好運！', '誤以為詛咒對方摔斷腿'],
        ],
        [
          ['雙重肯定', 'couldn\'t agree more = 100% 同意'],
          ['請客說法', 'It\'s on me / My treat'],
          ['再說一遍', 'I beg your pardon? / Come again?'],
          ['語氣禮貌', '對話題優先刪掉粗魯無禮的選項'],
        ],
      ),
    ],
    quiz: [
      q('A: "The new library has such amazing natural lighting!"  B: "____ It is my favorite place to study on campus."', ['You can say that again.', 'Never mind about it.', 'I beg your pardon?', 'Take it with a grain of salt.'], 0, 'You can say that again 意為「你說得太對了（深表贊同）」，符合 B 接著表示那裡是自己最愛讀書地點的語境。'),
    ],
  },
  'reading-comprehension': {
    concepts: [
      c(
        '統測英文閱讀「主旨題、細節題、NOT 反向題與詞義推論題」四套刀法',
        ['EN3.1', 'EN3.2', 'EN3.3'],
        '統測閱讀測驗（113 年起 14 題、28 分）決勝關鍵在於「**分題型用對策略、不從頭到尾逐字硬譯**」：(1) **主旨題（Main Idea / Best Title）**：讀首段尾句、各段第一句（Topic Sentence）與末段結論，剔除「太窄（只講單一例子）」與「太寬（超出文章範疇）」選項；(2) **細節定位題**：用題幹專有名詞、數字、年代快速掃讀（Scanning）定位原句，尋找**同義改寫（Paraphrase）**；(3) **NOT true / NOT mentioned 反向題**：把四個選項當四張查核卡，逐一標記在原文第幾行找到，切記 `NOT mentioned as a reason` 是問「**沒被用來當原因**」，不是那個詞沒出現過！；(4) **推論題（infer / imply）**：選離原文「一步之遙」的邏輯必然，刪去過度腦補！',
        ['閱讀題型', '破題定位區', '核心防錯規則'],
        [
          ['主旨／標題題', '首段＋各段首句＋末段結論', '刪去只提單一段落細節的「以偏概全」選項'],
          ['細節事實題', '掃讀專名／數字回原文前後句', '正解多為同義改寫，照抄原文反常偷偷改條件'],
          ['NOT / EXCEPT 題', '逐項回文打勾消去三個正確者', '圈出題幹 NOT，防看太快誤選第一個正確項'],
          ['生字猜義題', '看同位語、破折號、舉例與轉折詞', '將四個選項代回原句檢查邏輯是否順暢'],
        ],
        [
          ['同義改寫', '統測正解愛用同義字替換原句'],
          ['反向圈記', '看到 NOT / EXCEPT 先畫大圈警惕'],
          ['段落重心', 'However / But 之後常是作者真正觀點'],
          ['配速策略', '每篇閱讀限 5–7 分鐘，先掃題幹'],
        ],
      ),
      c(
        '同義改寫（Paraphrase）與指代詞（it / they / this / former）追蹤術',
        ['EN3.4', 'EN3.5'],
        '為什麼明明看懂文章，選項卻還是二選一猜錯？關鍵就在**同義改寫（Paraphrasing）**與**指代關係（Reference）**！命題委員常把原文的 `cost a fortune` 改寫成選項 `expensive`、把 `lack of sunlight` 改寫成 `insufficient natural light`、把 `drop by half` 改寫成 `decrease by 50%`。而面對 `What does "it / they / the former" refer to?` 時，先看**單複數一致性**（`they` 絕不可能指單數名詞！），再往**前一句的主詞與受詞**代入原句讀通順，並注意 `the former` 指前者、`the latter` 指後者！',
        ['原文常見表達', '統測選項典型改寫', '解讀技巧'],
        [
          ['cut down on / drop sharply', 'reduce / decrease significantly', '動詞片語改為單一正式動詞'],
          ['play a vital role in', 'be essential / important to', '慣用語改為核心形容詞'],
          ['the former … the latter', '前者 … 後者', '依序對應前句出現的兩個名詞'],
          ['not only A but also B', 'both A and B', '句型結構等效轉換'],
        ],
        [
          ['數的一致', 'this/it 找單數或整句；these/they 找複數'],
          ['否定改寫', 'hardly / rarely / fail to = 否定意味'],
          ['雙重否定', 'not uncommon = common（常見）'],
          ['原字陷阱', '原文原字重組卻改掉反義詞常是誘答'],
        ],
      ),
    ],
    quiz: [
      q('In a reading passage, "The two towers share a base; the former houses offices, while the latter serves as a museum." What does "the latter" refer to?', ['The shared base', 'The first tower', 'The second tower', 'The office workers'], 2, 'the former 指前者（第一座塔），the latter 指後者（第二座塔）。'),
    ],
  },
  'vocabulary-professional': {
    concepts: [
      c(
        '建築工程與工地現場必背 24 個專業英文核心詞：結構、材料與製圖',
        ['EN1.3.4', 'EN1.4.1'],
        '建築科學生不論應考 PVQC 建築專業英文、閱讀國際建築案例或看懂 AutoCAD/Revit 英文介面，都必須熟記三大工程詞庫：(1) **結構與力學**：`beam`（梁）、`column`（柱）、`slab`（樓板）、`truss`（桁架）、`foundation`（基礎）、`tension / compression / shear`（拉／壓／剪力）、`equilibrium`（平衡）；(2) **材料與施工**：`reinforced concrete (RC)`（鋼筋混凝土）、`aggregate`（粒料）、`slump test`（坍度試驗）、`formwork`（模板）、`scaffolding`（鷹架）、`curing`（養護）；(3) **製圖與測量**：`elevation`（立面／高程）、`section`（剖面）、`scale`（比例尺）、`benchmark`（水準點）、`azimuth`（方位角）！',
        ['專業領域', '高頻核心英文詞彙', '中文精準對照'],
        [
          ['結構與力學', 'beam, column, slab, truss, load, tension, shear', '梁、柱、樓板、桁架、載重、拉力、剪力'],
          ['材料與試驗', 'cement, aggregate, mortar, slump, curing, ductility', '水泥、粒料、砂漿、坍度、養護、延性'],
          ['製圖與設計', 'plan, elevation, section, perspective, blueprint, facade', '平面、立面、剖面、透視、藍圖、建築立面'],
          ['施工與安全', 'foundation, formwork, scaffolding, helmet, harness', '基礎、模板、鷹架、安全帽、安全背帶'],
        ],
        [
          ['RC 全名', 'Reinforced Concrete（鋼筋混凝土）'],
          ['PPE 全名', 'Personal Protective Equipment（防護具）'],
          ['facade', '建築外觀主立面（法文外來語）'],
          ['curing', '混凝土「養護」，非醫療治癒！'],
        ],
      ),
      c(
        '建築規範與圖說常用英文縮寫解碼：FAR、BCR、HVAC、MEP 與 GL/FL',
        ['EN1.4.1', 'EN1.3.4'],
        '打開國際設計圖說或綠建築報告，滿滿的英文字母縮寫其實都有規律可循：空間管制看 **BCR**（Building Coverage Ratio 建蔽率）與 **FAR**（Floor Area Ratio 容積率）；設備工程看 **MEP**（Mechanical, Electrical & Plumbing 機電水電管線）與 **HVAC**（Heating, Ventilation & Air Conditioning 空調通風系統）；施工進度與圖審看 **RFI**（Request for Information 釋疑單）、**BOQ**（Bill of Quantities 工程數量表）與 **BIM / CAD**；圖面高度則看 **GL / FL / CL / NTS**（Not To Scale 不按比例繪製）！背熟這些代碼，進大學看原文書與圖面毫無障礙！',
        ['英文縮寫', '英文全稱', '建築實務意義'],
        [
          ['BCR / FAR', 'Building Coverage Ratio / Floor Area Ratio', '建蔽率 / 容積率'],
          ['HVAC / MEP', 'Heating, Ventilation & AC / Mech-Elec-Plumbing', '暖通空調 / 建築機電水電系統'],
          ['NTS / TYP', 'Not To Scale / Typical', '不按比例繪製 / 標準典型做法（全區通用）'],
          ['RFI / SOP', 'Request for Information / Standard Operating Procedure', '工程圖說釋疑單 / 標準作業程序'],
        ],
        [
          ['NTS', '圖面標 NTS 代表「不依比例繪製」'],
          ['TYP', '標 TYP 代表「其餘相同處比照辦理」'],
          ['HVAC', '建築環境控制核心（採暖通風空調）'],
          ['LEED / EEWH', '美國／台灣綠建築評估標章系統'],
        ],
      ),
    ],
    quiz: [
      q('On an architectural detail drawing, the abbreviation "NTS" next to the title indicates that the drawing is ____.', ['New Timber Structure', 'Not To Scale', 'North To South', 'National Technical Standard'], 1, 'NTS 是建築與工程圖說常用縮寫 Not To Scale（不按比例繪製），提醒讀者以標註數字為準，不可直接用比例尺量圖。'),
    ],
  },
  'grammar-clauses': {
    concepts: [
      c(
        '關係代名詞 who / which / that / whose 與關副 where / when 黃金判別樹',
        ['EN2.5', 'EN2.6'],
        '統測克漏字與句型重組最常考「該選 `which`、`that`、`whose` 還是 `where`？」。用**兩步骨架檢核**絕不再猜錯：**第一步看前面有沒有先行詞**（沒有先行詞就直接選複合關代 `what` = `the thing(s) which`）；**第二步把先行詞代入後面子句，看子句「缺不缺名詞（主詞／受詞）」**！(1) 子句**缺主詞或受詞** → 選關係代名詞（人 `who/that`、物 `which/that`；**逗號後或介系詞後禁用 `that`**！）；(2) 子句**主詞受詞皆完整**，只是少了「在某地／在某時」副詞 → 選關係副詞 `where`（= `in/at which`）或 `when`（= `on/in which`）；(3) 空格後緊接名詞表「…的」→ 選所有格 `whose`！',
        ['空格特徵與後句完整度', '應選關代／關副', '經典統測例句'],
        [
          ['有先行詞 + 後句缺主／受詞', 'who / which / that', 'The studio which/that we visited won an award.'],
          ['逗號後（非限定）或介系詞後', 'who / which（禁用 that！）', 'Taipei 101, which was built in 2004, is iconic.'],
          ['有地點／時間先行詞 + 後句完整', 'where / when (= 介詞 + which)', 'This is the site where the museum stands.'],
          ['無先行詞（先行詞已包在內）', 'what', 'What matters most is structural safety.'],
        ],
        [
          ['that 兩大禁區', '逗號後禁用、介系詞後禁用'],
          ['which vs where', '後句缺受詞用 which；完整用 where'],
          ['whose 訊號', '「名詞 + whose + 名詞」表所屬關係'],
          ['間接問句', '疑問詞後必用「主詞 + 動詞」直述序'],
        ],
      ),
      c(
        '分詞片語主動 V-ing vs 被動 p.p. 與使役／感官動詞受詞補語',
        ['EN2.7', 'EN2.8'],
        '看懂長難句的鑰匙是辨識**省略關代的分詞修飾**與**使役／感官動詞結構**：(1) 名詞後方緊跟 `V-ing` 表「主動／正在進行」（`the engineer inspecting the bridge`），緊跟 `p.p.` 表「被動／已完成」（`the bridge designed by Hadid`）；(2) **使役動詞 `make / have / let`** + 受詞 + **原形動詞 V**（主動）或 **p.p.**（被動，如 `have the roof repaired` 請人把屋頂修好！）；特別注意 `get` 雖有使役意，主動須接 `to V`（`get him to check`）、被動接 `p.p.`；(3) **感官動詞 `see / watch / hear / notice`** 接主動動作可用原形 V（全程）或 V-ing（正在），接被動則一律用 `p.p.`！',
        ['文法結構', '主動關係補語', '被動關係補語'],
        [
          ['名詞後分詞片語', 'V-ing（主動進行）', 'p.p.（被動完成）'],
          ['使役 make / have / let', '原形動詞 V（主詞令受詞做）', 'p.p.（主詞讓受詞被做；let 用 be p.p.）'],
          ['感官 see / hear / watch', '原形 V 或 V-ing', 'p.p.（看見某物被…）'],
          ['介系詞 vs 連接詞', 'because of / despite + 名詞', 'because / although + 完整子句'],
        ],
        [
          ['although/but', '英文絕不同時出現 although 與 but'],
          ['despite 用法', 'despite 後不加 of，接名詞／V-ing'],
          ['被動分詞', 'built in 1920（省 which was）'],
          ['使役被動', 'have + 物 + p.p.（請人處理某物）'],
        ],
      ),
    ],
    quiz: [
      q('This is the historic temple ____ was carefully restored by traditional wooden craftsmen last year.', ['where', 'what', 'which', 'whose'], 2, '先行詞為物（the historic temple），且後方子句 was carefully restored 缺少主詞，故選關係代名詞 which（不可選 where）。'),
    ],
  },
  'reading-infographics': {
    concepts: [
      c(
        '時刻表、票價表與方案註腳（*）交叉查核法：113–115 統測必考實戰',
        ['EN3.6', 'EN3.7'],
        '近三年統測英文閱讀測驗最愛考**高鐵時刻表（113-29）、手機資費方案表（114-31）與企業營收比較圖（115-33）**！高分關鍵是建立「**三核對紀律**」：(1) **先核對列與欄名稱**：特別留意行駛日（Daily / Mon–Fri / Sat–Sun）、價格單位（NT$ / USD / billion）與時間跨度（per hour vs total 3 hours）；(2) **必讀角落星號（*）與底端附註（Note）**：學生優惠、兒童免票、最低消費或限時加價幾乎全藏在表格下方小字；(3) **交叉對話還原角色條件**：當考題把表格與兩人對話綁在一起時，直接在紙上畫小表寫出甲與乙「原本方案、預算上限、最終決定」，絕不憑腦袋硬記！',
        ['實務圖表類型', '頭號命題陷阱位置', '速解動作'],
        [
          ['交通時刻表', '行駛日（Daily vs Sat）與起訖站差時', '直接用「抵達 − 出發」算出精確分鐘數'],
          ['資費／票價／優惠券', '底部星號 * 註解與適用對象限制', '先掃所有 * 號條件，再排除不合資格方案'],
          ['統計折線／長條／圓餅圖', '縱軸起點、年份配對與總量平均加權', '逐一核對每個年份數值是否與選項對調'],
        ],
        [
          ['先看星號 *', '表格下方的附註幾乎必出一題'],
          ['區分時長時刻', '出發時刻 ≠ 行車耗時（須相減）'],
          ['加權平均', '總次數 ÷ 總小時，勿平均分段率'],
          ['百分比用語', 'increase by 20%（增幅）vs to 20%（終值）'],
        ],
      ),
      c(
        '圖表變化與數據描述英文核心句型：by、to、sharply、steadily 精準判讀',
        ['EN3.6', 'EN1.4.1'],
        '英文數據圖表題常考「圖表折線走勢」與「英文句意」互相配對，錯一個介系詞就全盤皆輸：(1) **`increase/drop by + 數值`** 表示「增加／減少了（差額）」；**`increase/drop to + 數值`** 表示「上升／下降到（最終落點）」；(2) **程度副詞對照折線斜率**：`dramatically / sharply / rapidly`（陡峭急變）、`steadily / gradually`（平穩漸變）、`slightly`（微幅變動）、`remain stable / level off`（持平不變）、`reach a peak`（達最高峰）；(3) **比例倍數**：`double`（變 2 倍）、`triple`（變 3 倍）、`account for / make up 30%`（佔比 30%）、`twice as high as`（是…的兩倍高）！',
        ['英文數據表達', '精準數學意義', '圖表視覺特徵'],
        [
          ['rise from 20 to 50 / rise by 30', '起點 20、終點 50、增幅 +30', '折線向上爬升 30 單位'],
          ['drop by half / halve', '減少為原本的 50%', '柱狀高度砍半'],
          ['reach a peak / hit a record low', '達到最高點 / 跌至歷史新低', '全圖最高頂點 / 最低谷底'],
          ['level off / remain unchanged', '趨於平緩／維持不變', '呈現水平直線段'],
        ],
        [
          ['by vs to', 'by 看「差額」、to 看「終點」'],
          ['account for', '圓餅圖「佔百分之幾」最高頻片語'],
          ['outnumber', '數量上超過（A outnumbers B）'],
          ['fall short of', '未達到預期目標或標準'],
        ],
      ),
    ],
    quiz: [
      q('According to the chart, the energy consumption of the renovated building dropped from 80 units to 60 units. Which sentence accurately describes this change?', ['Consumption dropped to 20 units.', 'Consumption dropped by 20 units.', 'Consumption increased by 25%.', 'Consumption remained stable at 80 units.'], 1, '從 80 降至 60，減少的「差額」為 20 單位，應用 dropped by 20 units（dropped to 20 則錯表終點變為 20）。'),
    ],
  },
  'cloze-passage-structure': {
    concepts: [
      c(
        '綜合測驗（克漏字）五大必考空格型態與三秒定位法則',
        ['EN2.9', 'EN3.8'],
        '統測克漏字（113 年起 8 題、16 分）從來不是亂挖空，而是精準鎖定五大考點：先看四個選項長相，就能秒知這題在考什麼！(1) **四選項同字根不同字尾** → 考**詞性（Word Form）**，只看空格前後 3 個字即可定詞性（冠詞＋形＋名；副詞修飾動／形）；(2) **四選項皆轉折詞（However / Therefore / Besides / Otherwise）** → 考**前後句邏輯關係**，讀懂前句與後句是否反轉或因果；(3) **四選項為同一動詞不同時態／語態** → 查主詞單複數、主動被動與整段時間軸；(4) **四選項皆不同介系詞** → 考**固定搭配（Collocation）**；(5) **四選項詞性相同意義不同** → 考**上下文語意呼應**！',
        ['選項特徵', '考查類型', '最快破題鎖定法'],
        [
          ['create / creative / creation / creatively', '詞性判斷', '分析空格在句中擔任主、動、形、副哪個成分'],
          ['However / Therefore / Moreover / Otherwise', '轉折邏輯', '比對前後兩句語氣：順向因果、逆向轉折或遞進'],
          ['build / built / was built / has been built', '動詞時態與語態', '先判主詞主動或被動，再看時間副詞與並列動詞'],
          ['in / on / at / for / with / of', '介系詞固定搭配', '回看空格前動詞／形容詞（如 consist of, rely on）'],
        ],
        [
          ['先看選項分類', '文法題看局部、文意題看整句上下文'],
          ['標點防呆', 'however/therefore 前用句點或分號'],
          ['平行結構', 'and / or / but 兩側詞性與時態須對稱'],
          ['整段時態', '敘事故事多採統一過去式，切忌亂跳'],
        ],
      ),
      c(
        '篇章結構與轉折詞標點規範：however、although、despite 不再混用',
        ['EN2.10', 'EN3.8'],
        '統測克漏字與文法最愛設計「中文翻譯一模一樣，但英文詞性不同」的連詞／副詞／介系詞三胞胎：(1) **表「雖然／但是」**：`Although / Even though` 是**從屬連接詞**（接完整子句，絕不與 `but` 並用）；`Despite / In spite of` 是**介系詞**（接名詞或 `V-ing`）；`However / Nevertheless` 是**轉折副詞**（獨立置於新句或分號後加逗號 `; however,`）；(2) **表「因為／所以」**：`Because / Since`（連詞接子句）vs `Because of / Due to`（介系詞接名詞）vs `Therefore / Thus / As a result`（副詞置句首或分號後）！',
        ['邏輯功能', '連接詞（接 S+V）', '介系詞（接 N/V-ing）', '轉折副詞（獨立句；後加逗號）'],
        [
          ['讓步／轉折', 'although, though, while', 'despite, in spite of', 'however, nevertheless, yet'],
          ['因果關係', 'because, since, as', 'because of, due to, owing to', 'therefore, thus, consequently'],
          ['條件／否則', 'if, unless (= if not)', 'without, in case of', 'otherwise（否則，不然的話）'],
        ],
        [
          ['三大分類', '連接詞接子句、介詞接名詞、副詞獨立'],
          ['unless 意義', 'unless = if … not（本身已含否定）'],
          ['otherwise', '表「否則」，後常接 would/might 假設結果'],
          ['in addition', 'in addition 單獨用；in addition to 接名詞'],
        ],
      ),
    ],
    quiz: [
      q('____ the budget was tight, the architects still managed to include a sunlit courtyard in the school renovation.', ['Despite', 'Because of', 'Although', 'However'], 2, '空格後為完整子句「the budget was tight」，且與主句構成讓步轉折，須選從屬連接詞 Although（Despite 接名詞、However 需獨立標點）。'),
    ],
  },
  'grammar-mastery': {
    concepts: [
      c(
        '假設語氣三時態公式與「省略 If 倒裝」：Were / Had / Should 放句首',
        ['EN2.11', 'EN2.12'],
        '假設語氣看似複雜，其實只要記得一個總規則——**「與事實相反時，時態一律往過去退一格」**！(1) **與現在事實相反**：`If + S + V-ed (be 用 were), S + would/could/might + V`；(2) **與過去事實相反**：`If + S + had + p.p., S + would/could/might + have + p.p.`；(3) **未來極不可能（萬一）**：`If + S + should + V, S + will/would + V`。高階統測與閱讀偶爾出現**省略 If 的倒裝假設句**：只要把條件句裡的 **`Were`、`Had` 或 `Should` 直接搬到主詞最前面**即可（例：`Had we checked the soil earlier, the wall would not have cracked.` = `If we had checked...`）！此外，**`It is time (that) + S + V-ed`** 與 **`I wish + 過去式 / 過去完成式`** 同屬假設！',
        ['假設語氣類型', 'If 條件子句動詞', '主要子句動詞', '省略 If 倒裝起頭'],
        [
          ['與現在事實相反', 'V-ed / were（全人稱用 were）', 'would / could + V', 'Were + S …'],
          ['與過去事實相反', 'had + p.p.', 'would / could + have p.p.', 'Had + S + p.p. …'],
          ['對未來極低機率假設', 'should + V / were to + V', 'will / would + V', 'Should + S + V …'],
          ['堅持／建議虛擬式', 'suggest / insist / demand that S (should) + V', '動詞保持原形（不分單複數！）', '—'],
        ],
        [
          ['退格記憶', '現在反退過去式；過去反退過去完成'],
          ['be 動詞規則', '與現在相反一律用 were'],
          ['建議命令句', 'suggest/insist that S (should) 原V'],
          ['沒有若是', 'Without / But for + N（要不是…）'],
        ],
      ),
      c(
        '否定副詞倒裝、分裂強調句與助動詞 + have p.p. 對過去推測',
        ['EN2.12', 'EN2.13'],
        '統測進階文法三大必考高頻結構：(1) **否定副詞置句首必倒裝**：當 `Never, Seldom, Hardly, Little, Not only, Only + 副詞` 移到句首強調時，主句立刻變「**助動詞 / be + 主詞 + 原形動詞**」（例：`Not only did the design save energy, but it also won first prize.`）；(2) **It is/was + 被強調部分 + that/who 分裂強調句**：把 `It is ... that` 拿掉後，剩下字詞必能拼回完整正常句子；(3) **情態助動詞 + have p.p. 對過去推測與後悔**：`must have p.p.`（過去**一定**…）、`can\'t have p.p.`（過去**不可能**…）、`should have p.p.`（當時**本應該做卻沒做**，表懊悔！）、`needn\'t have p.p.`（當時本不必做卻做了）！',
        ['高階文法句型', '標準結構公式', '經典範例'],
        [
          ['否定副詞倒裝', 'Never / Not only + aux/be + S + V', 'Never have I seen such a sleek timber span.'],
          ['分裂強調句', 'It is/was [強調項] that/who [其餘]', 'It was the drainage issue that caused the leak.'],
          ['must have p.p.', '對過去極有把握的肯定推測', 'The floor is wet; it must have rained last night.'],
          ['should have p.p.', '對過去未做的遺憾責備', 'You should have double-checked the scale.'],
        ],
        [
          ['Not only 倒裝', '前子句倒裝、後子句正常語序'],
          ['Only 倒裝前提', 'Only 修飾副詞才倒裝，修飾主詞不倒'],
          ['should have', '本應該做卻沒做（與事實相反）'],
          ['must have 否定', '否定過去推測用 can\'t have p.p.，不用 mustn\'t'],
        ],
      ),
    ],
    quiz: [
      q('The concrete slab cracked soon after pouring. The crew ____ the proper curing steps during the hot afternoon.', ['must follow', 'should have followed', 'needn\'t follow', 'had followed'], 1, 'should have + p.p. 表示「當時本應該做卻沒做」，符合樓板開裂後檢討當初未落實養護步驟之語意。'),
    ],
  },
  'workplace-communication': {
    concepts: [
      c(
        '職場商務 Email 黃金四段式與禮貌請求語氣分級',
        ['EN1.5.7', 'EN1.5.8'],
        '建築事務所、工程顧問與跨國建材採購幾乎全靠英文 Email 往來，也是統測生活與職場閱讀題組的常客。一封專業 Email 包含標準四結構：(1) **主旨（Subject）**：精準寫出專案編號、議題與期限（如 `RFI #04: Window Spec Clarification – Due May 12`）；(2) **稱呼與開頭目的**：`Dear Ms. Lin,` 接 `I am writing to inquire about / confirm / follow up on ...`；(3) **具體條列重點與附件指引**：`Please find attached the revised floor plan (Rev. B).`；(4) **明確行動呼籲與敬語**：`Could you please confirm by Friday?` 接 `Best regards, / Sincerely,`。職場用語切忌命令式 `Send me the file now`，改用 `Would you mind sending...` 或 `I would appreciate it if you could...` 展現專業度！',
        ['商務 Email 區段', '高頻實用句型', '對應情境'],
        [
          ['開頭說明來意', 'I am writing to follow up on / confirm …', '追蹤詢價、確認會議或報修進度'],
          ['提示附件檔案', 'Attached please find … / Please see the attached …', '寄送 CAD 圖檔、報價單或施工日誌'],
          ['禮貌請求協助', 'I would appreciate it if you could … / Could you please …', '向業主、建築師或廠商要求補件'],
          ['延期與致歉', 'We apologize for the delay / We regret to inform you …', '通知交期延後、變更工期或取消預約'],
        ],
        [
          ['附件動詞', 'attach (v.) / attachment (n.) 必認'],
          ['by vs until', 'by Friday 截稿前；until 持續到週五'],
          ['reschedule', '重新排定會議或工期時間'],
          ['詢價報價', 'inquire 詢價；quote 報價單'],
        ],
      ),
      c(
        '會議溝通、工地安全通報與工程合約關鍵條款英文',
        ['EN1.5.9', 'EN1.5.10'],
        '統測職場對話與商業公告常涉及會議延期、訂單核對、安全標示與合約條款。必背四大職場語境關鍵字：(1) **會議與排程**：`agenda`（議程）、`minutes`（會議紀錄，非分鐘！）、`postpone`（延期）、`move up`（提前）、`cancel`（取消）；(2) **訂單與帳務**：`invoice`（請款發票）、`receipt`（收據）、`refund`（退款）、`warranty`（保固）、`out of stock`（缺貨）；(3) **安全規定**：`mandatory`（強制規定的）、`authorized personnel only`（限授權人員進入）、`in case of emergency`（遇緊急狀況）；(4) **合約驗收**：`specification (spec)`（規格書）、`inspection`（驗收檢查）、`defect`（瑕疵缺失）、`comply with`（遵守規範）！',
        ['職場高頻字', '精準職場字義', '統測常考陷阱對比'],
        [
          ['minutes', '會議紀錄（複數形）', '常被誤解為時間「分鐘」'],
          ['move up / put off', '提前（原定日程）/ 延後', 'move up 是往前移早，不是往後推！'],
          ['warranty / guarantee', '產品保固期 / 保證', '維修公告必查是否仍在保固期內'],
          ['mandatory / optional', '強制必須的 / 可自由選配的', '安全帽配戴為 mandatory，非 optional'],
        ],
        [
          ['minutes', '職場語境常指「會議紀錄」'],
          ['comply with', '= follow / obey 遵守安全或建築法規'],
          ['in stock', '有現貨；out of stock 缺貨'],
          ['sign off on', '正式核准簽名放行圖說或驗收'],
        ],
      ),
    ],
    quiz: [
      q('In the project email, the manager wrote: "Due to the client\'s early flight, we have to move up Thursday\'s design review to Wednesday afternoon." What does "move up" mean here?', ['Cancel the meeting completely', 'Postpone the meeting to next week', 'Reschedule the meeting to an earlier time', 'Move the meeting to a higher floor'], 2, 'move up 在排程語境中意為「提前（將會議或截止日往前調整）」，與 put off（延後）正好相反。'),
    ],
  },
  'reading-advanced': {
    concepts: [
      c(
        '作者態度、語氣判讀（Tone & Attitude）與事實 vs 觀點辨識',
        ['EN3.7', 'EN3.9'],
        '高階統測長篇閱讀壓軸題常問 `What is the author\'s attitude toward ...?` 或 `Which statement is a fact rather than an opinion?`。破解**語氣態度題**不靠猜測，直接圈出作者使用的**評價形容詞與情態副詞**：支持讚賞用 `supportive, enthusiastic, optimistic, admiring`；懷疑保留用 `skeptical, doubtful, cautious`；客觀中立（科普報導最常見！）用 `objective, neutral, informative`；批評擔憂用 `critical, concerned, pessimistic`！辨別**事實（Fact）vs 觀點（Opinion）**則看「能否客觀查證真偽」：具日期、數據、實驗結果者為事實；含 `should, best, more beautiful, unfair, believe` 等主觀價值判斷者為觀點！',
        ['作者態度字彙', '中文意義', '原文常見線索詞'],
        [
          ['objective / neutral', '客觀中立的（呈現正反雙方）', 'on the one hand … on the other hand, studies show'],
          ['skeptical / doubtful', '抱持懷疑保留態度的', 'questionable, fail to prove, remains to be seen'],
          ['optimistic / supportive', '樂觀支持的', 'promising, breakthrough, effective, encourage'],
          ['critical / concerned', '批判的／擔憂警戒的', 'alarming, flaw, pose a threat, urge immediate action'],
        ],
        [
          ['中立最多', '科普與建築趨勢介紹文多屬 objective'],
          ['態度看形容詞', '圈出文章中的褒貶詞與轉折後句'],
          ['事實可查證', '數字與歷史事件為 Fact；價值評判為 Opinion'],
          ['刪極端詞', '冷嘲熱諷或漠不關心多半不是統測正解'],
        ],
      ),
      c(
        '永續議題（SDGs）、都市熱島與智慧建築高階閱讀背景字庫',
        ['EN3.9', 'EN1.4.1'],
        '近五年統測英文長篇閱讀高度青睞**氣候變遷、再生能源、循環經濟、AI 科技與高齡無障礙城市**等 108 課綱跨領域素養文章！預先掌握這些主題核心詞群，閱讀速度立刻倍增：(1) **氣候與永續**：`carbon footprint`（碳足跡）、`emission`（排放）、`renewable`（可再生的）、`sustainable`（永續的）、`urban heat island`（都市熱島）、`biodiversity`（生物多樣性）；(2) **建築與都市韌性**：`ventilation`（通風）、`insulation`（隔熱保溫）、`retrofit / renovate`（舊屋改造翻新）、`resilient`（具韌性的）；(3) **論證框架**：先提都市危機 → 再介紹創新對策 → 最後評估限制與未來展望（`limitation / challenge / prospect`）！',
        ['素養高頻主題', '核心閱讀字群', '文章常見結構'],
        [
          ['淨零與碳排', 'carbon neutral, emission, fossil fuel, solar panel', '問題背景 → 減碳技術 → 成效與挑戰'],
          ['都市與建築改造', 'urbanization, green roof, insulation, retrofit', '熱島問題 → 建築設計對策 → 實測數據'],
          ['AI 與科技倫理', 'algorithm, automation, privacy, bias, regulate', '新科技應用 → 優點 → 風險與法規平衡'],
        ],
        [
          ['retrofit', '既有建築節能或耐震「改造補強」'],
          ['mitigate', '減緩（氣候災害或都市熱島衝擊）'],
          ['feasible', '切實可行的（= practical / workable）'],
          ['drawback', '缺點限制（= disadvantage / downside）'],
        ],
      ),
    ],
    quiz: [
      q('If an article presents both the energy-saving benefits and the high initial costs of green roofs without telling readers which choice is better, what is the author\'s tone?', ['Sarcastic', 'Objective', 'Enthusiastic', 'Pessimistic'], 1, '同時均衡呈現優點與限制、未主觀推銷或批評，屬於客觀中立（objective）的寫作語氣。'),
    ],
  },
  'translation-writing': {
    concepts: [
      c(
        '統測英文非選擇題 16 分（填充、句子重組、中譯英）零失分六點檢核',
        ['EN4.1', 'EN4.2', 'EN4.3'],
        '統測英文非選擇題共三大題（字首提示填空、句子重組、中譯英），是衝破 90 分的最後關鍵，且改分極講究細節精準！(1) **單字填充**：先判空格詞性與單複數／動詞時態（如 115 年 `managed to reach` 原形、`91 minutes` 複數！），**抄寫首尾字母不可重複寫兩次**；(2) **句子重組**：絕不靠直覺硬湊！用「**找主詞 S + 主要動詞 V → 拼固定片語（Chunking）→ 串連接詞／關代子句 → 數清題目給的字數一個不漏**」；(3) **中譯英**：先抽中文「誰＋做什麼」主幹，優先套用簡潔有把握的高中核心句型，寫完逐字執行**六點防錯掃描**：大小寫、標點、主詞動詞單複數一致、時態一致、冠詞 a/an/the 與介系詞搭配！',
        ['非選三大題型', '最高頻扣分失誤', '考場搶分檢核術'],
        [
          ['字首提示填充', '拼出對的字卻忘改過去式、p.p. 或複數 -s', '填完回查主詞單複數、助動詞與時間副詞'],
          ['句子重組', '漏抄一個 the/to/in，或主詞後動詞錯位', '每寫進一個區塊就在題本輕劃掉並點清總字數'],
          ['中譯英', '逐字中式直翻（如 There are many people like...）', '一句限一組主謂；善用 It is adj to V 與被動語態'],
        ],
        [
          ['中式大忌', '一句絕不可出現兩個主要動詞（There are...like 錯！）'],
          ['被動意識', '「應該被尊重」必寫 should be respected'],
          ['詞性對齊', '「很受歡迎的活動」用 popular（形）非 popularity'],
          ['六點掃描', '大寫、標點、單複數、時態、冠詞、拼字'],
        ],
      ),
      c(
        '中譯英五大中式英文（Chinglish）矯正與萬用句型轉換表',
        ['EN4.4', 'EN4.6'],
        '統測中譯英的句型考點相當集中，只要避開台灣學生最常踩的五大中式英文地雷，就能穩拿滿分：(1) **「雖然…但是…」與「因為…所以…」**：英文只能二擇一，寫了 `Although` 絕不能再寫 `but`；(2) **「有許多人喜歡…」**：絕不可寫 `There are many people like...`，要寫 `Many people like...` 或 `There are many people who like...`；(3) **「花費時間／金錢」主詞混淆**：`人 + spend + 時間/錢 + (in) V-ing`，`物/It + take + 人 + 時間 + to V`，`物 + cost + 人 + 錢`；(4) **「建議／鼓勵某人做某事」**：`encourage sb to V`（112 統測真題！），但 `suggest` **絕不能**寫 `suggest sb to V`，須改 `suggest (that) sb (should) V`；(5) **名詞單複數裸奔**：單數可數名詞前必有 `a/an/the/所有格`，否則改複數！',
        ['常見中文語句', '典型中式英文錯誤 (×)', '道地滿分英文譯法 (✓)'],
        [
          ['有很多學生喜歡戶外活動。', 'There are many students like outdoor activities.', 'Many students like outdoor activities.'],
          ['這座橋花了三年才完工。', 'This bridge spent three years to finish.', 'It took three years to complete this bridge.'],
          ['政府鼓勵民眾回收塑膠袋。', 'The government encourages people recycle bags.', 'The government encourages people to recycle plastic bags.'],
          ['所有生命都應該被尊重。', 'All life should respect.', 'All forms of life should be respected.'],
        ],
        [
          ['encourage', 'encourage + 人 + to V（勿漏 to）'],
          ['suggest', '忌 suggest sb to V；用 that 子句'],
          ['花費主詞', '人 spend、事 take、物 cost'],
          ['副詞位置', 'very much 放句尾，不放動詞前'],
        ],
      ),
    ],
    quiz: [
      q('下列哪一句是中文「這間事務所花了六個月設計這座社區圖書館」最正確且道地的英文翻譯？', ['This studio spent six months to design the community library.', 'It took this studio six months designing the community library.', 'This studio spent six months designing the community library.', 'This studio cost six months to design the community library.'], 2, '人／單位當主詞用 spend + 時間 + (in) V-ing；若用 It 當虛主詞則應配 It took + 人 + 時間 + to V。'),
    ],
  },
};
