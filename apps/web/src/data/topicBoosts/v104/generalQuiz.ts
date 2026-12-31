import { q, type BoostQuizItem, type SubjectBoostMap } from '../types';

const quizOnly = (items: Record<string, BoostQuizItem[]>): SubjectBoostMap =>
  Object.fromEntries(Object.entries(items).map(([slug, quiz]) => [slug, { concepts: [], quiz }]));

/**
 * V10.4 共同科目與建築進階高鑑別度頂標挑戰題庫（55 主題 × 1 題 = +55 題）
 * 連同 proQuiz (65 題)，V10.4 合計新增 120 題頂標挑戰題（全站 398 → 518，+30.2%），同步平衡 A/B/C/D 正解分布。
 */
export const chineseQuizV104 = quizOnly({
  'classical-literature': [
    q(
      '歸有光〈項脊軒志〉寫自己修繕老屋時「又北向，不能得日，日過午已昏」，於是開鑿北窗引進庭院漫射天光。此段書寫展現何種寫作手法？',
      ['藉空間細節修繕映照家族興衰與孤寂心境', '單純記錄明代民宅採光規範條文', '純粹炫耀豪門宅第的華麗規模', '諷刺官場貪墨導致建築年久失修'],
      0,
      '〈項脊軒志〉以「一間老書房的微改造與家族分家隔牆」串聯三代親情記憶，屬於借空間變遷抒懷的經典散文。',
    ),
  ],
  'modern-literature': [
    q(
      '民間建築師事務所函請縣市政府都市發展局釋疑法規條文時，公文「函」之稱謂與期望語最恰當的組合為何？',
      ['鈞局／請 鑒核', '大局／希 照辦', '該局／請 核備', '貴局／請 查照惠復'],
      3,
      '民間事務所與市政府無上下隸屬關係，稱謂用「貴局」，期望語採平行禮貌用語「請 查照」或「請 惠復」；「鈞」僅限下屬對直屬長官。',
    ),
  ],
  linguistics: [
    q(
      '下列各句何者屬於「借代」修辭（借相關事物特徵直接代稱本體），而非譬喻？',
      ['這道曲線屋頂宛如停泊港灣的白帆', '晨曦下的玻璃帷幕像一面巨大的鏡子', '朱門酒肉臭，路有凍死骨', '古老的石拱橋如長虹般橫跨溪谷'],
      2,
      '「朱門」以豪宅紅漆大門直接代稱權貴富家，靠相關性而非相似性且無喻詞，屬典型借代；其餘三句皆有「宛如、像、如」屬明喻。',
    ),
  ],
  'reading-comprehension': [
    q(
      '閱讀一篇介紹綠建築的科普文章時，若某選項出現「只要採用綠建材，建築就絕對能零耗能」，此類選項通常屬於哪種閱讀誘答陷阱？',
      ['過度絕對化（以偏概全並誇大因果）', '時間軸倒置（先後順序錯置混雜）', '專有名詞誤譯（音譯語意偏移誤植）', '標點斷句語病（句法主詞殘缺不清）'],
      0,
      '綠建材有助健康與減碳，但無法「絕對」保證整棟建築零耗能；閱讀測驗見到「只要……就絕對／全部／唯一」必回文嚴格查核。',
    ),
  ],
  'writing-expression': [
    q(
      '撰寫統測國文「建築與生活空間」主題論說文時，哪一種立論結構最容易展現思辨層次與高分說服力？',
      ['全程堆砌華麗空泛成語，不舉具體生活實例', '提出立場 → 結合具體空間觀察舉證 → 回應反方限制並提出折衷解方', '僅重述題幹文字並反覆強調個人情緒感受', '每段都換一個毫無關聯的新主題'],
      1,
      '高分論說文強調「立論清晰＋具象例證＋正反思辨（駁論或權衡）」，能顧及反面限制並提出務實解方者最受閱卷評審青睞。',
    ),
  ],
  'cultural-knowledge': [
    q(
      '已知 2024 年為干支「甲辰年」，依十天干配十二地支循環規則推算，西元 2026 年應為何干支年？',
      ['乙巳年', '丙辰年', '丁未年', '丙午年'],
      3,
      '天干順推 2 步：甲 → 乙 → 丙；地支順推 2 步：辰 → 巳 → 午，故 2026 年為「丙午年」（個位數 6 亦對應天干丙）。',
    ),
  ],
});

export const englishQuizV104 = quizOnly({
  'vocabulary-phrases': [
    q(
      'The chief engineer decided to ___ the concrete pouring until the typhoon warning was lifted.',
      ['put off', 'put out', 'put away', 'put up with'],
      0,
      'put off = postpone（延期）；put out 為熄滅、put away 為收妥、put up with 為忍受。配合 until the typhoon warning was lifted 選 put off。',
    ),
  ],
  'grammar-patterns': [
    q(
      'The team is looking forward to ___ the renovated timber pavilion next month.',
      ['visit', 'visited', 'visits', 'visiting'],
      3,
      '片語 look forward to 中的 to 為「介系詞」，後方一律接名詞或動名詞（V-ing），絕不接原形動詞。',
    ),
  ],
  'conversation-daily-use': [
    q(
      'Site Visitor: "Would you mind if I took a photo of the brick facade?" / Architect: "___ Go right ahead."',
      ['Not at all.', 'Yes, please do.', 'Yes, I mind very much.', 'Never mind about it.'],
      0,
      '面對 Would you mind...?（你介意……嗎？），表達「不介意、請便」須以否定答覆 "Not at all." / "Of course not."，不可答 Yes。',
    ),
  ],
  'reading-comprehension': [
    q(
      'In a reading passage, "The north wing was closed for seismic retrofitting, so classes moved to the east hall." What does "retrofitting" most nearly mean?',
      ['Permanent demolition of a building', 'Weekly janitorial floor cleaning', 'Upgrading an existing structure with new reinforcement', 'Painting decorative murals on exterior walls'],
      2,
      'seismic retrofitting 指既有建築「耐震補強／結構升級改造」，由上下文「暫時關閉進行耐震工程、班級移往東廳」即可準確推知。',
    ),
  ],
  'vocabulary-professional': [
    q(
      'On a structural specification sheet, which English term refers specifically to "擋土牆" used to resist lateral earth pressure?',
      ['Curtain wall', 'Partition wall', 'Parapet wall', 'Retaining wall'],
      3,
      'retaining wall = 擋土牆；curtain wall = 帷幕牆、partition wall = 隔間牆、parapet wall = 女兒牆。',
    ),
  ],
  'grammar-clauses': [
    q(
      'This is the historic brick warehouse ___ my grandfather worked as a carpenter for thirty years.',
      ['where', 'which', 'what', 'whom'],
      0,
      'work 為不及物動詞（worked in the warehouse），關係子句主謂完整僅缺地點副詞，故選關係副詞 where（= in which）。',
    ),
  ],
  'reading-infographics': [
    q(
      'A solar panel chart shows Building A generated 240 kWh with 60 m² of panels, while Building B generated 180 kWh with 36 m² of panels. Which building had higher output per square meter?',
      ['Building A (4.0 vs 3.0 kWh/m²)', 'Both had identical efficiency', 'Not enough data to calculate', 'Building B (5.0 vs 4.0 kWh/m²)'],
      3,
      '單位面積發電量：A = 240/60 = 4.0 kWh/m²；B = 180/36 = 5.0 kWh/m²，故 B 棟雖然總量較低但單位面積效率更高。',
    ),
  ],
  'cloze-passage-structure': [
    q(
      '___ the heavy downpour, the survey crew completed all benchmark readings before dusk.',
      ['Despite', 'Although', 'Because', 'However'],
      0,
      '空格後 "the heavy downpour" 為名詞片語而非完整子句，須選介系詞 Despite（= In spite of）；Although 與 Because 皆須接主詞＋動詞。',
    ),
  ],
  'grammar-mastery': [
    q(
      '___ the architect checked the wind tunnel data earlier, the canopy would not have vibrated.',
      ['If', 'Were', 'Should', 'Had'],
      3,
      '與過去事實相反假設語氣省略 If 之倒裝句型：Had + S + Vpp, S + would/could have + Vpp。',
    ),
  ],
  'workplace-communication': [
    q(
      'Which email closing sentence is most appropriate when requesting structural feedback before a Friday noon deadline?',
      ['Send it whenever you feel like it.', 'Please share your comments on Revision C by Friday at 12:00 p.m.', 'You must finish Revision C until Friday morning.', 'Revision C was late so fix it now.'],
      1,
      '職場書信應禮貌明確交代版本編號（Revision C）並以 "by + 截止時間" 表達不晚於某時刻交付（非 until）。',
    ),
  ],
  'reading-advanced': [
    q(
      'An article argues that "daylighting cuts office electricity use, yet poorly shaded skylights can actually raise cooling loads." What is the author\'s tone toward skylights?',
      ['Balanced and cautious about trade-offs', 'Completely opposed to all natural light', 'Enthusiastically promoting unshaded glass roofs', 'Indifferent to building energy performance'],
      0,
      '作者同時指出自然採光省照明電費的優點與「缺乏遮陽將增加空調冷房負荷」的代價，屬於客觀平衡的權衡觀點。',
    ),
  ],
  'translation-writing': [
    q(
      '下列哪一句正確翻譯「這座公園不僅提供遮蔭，還能滯留暴雨雨水」且完全合乎英文對等文法？',
      ['Not only the park provides shade, but also retains stormwater.', 'This park not only provides shade but also retaining stormwater.', 'This park provides not only shade but it also retains stormwater.', 'Not only does this park provide shade, but it also retains stormwater.'],
      3,
      'Not only 置於句首時前子句必須倒裝（does this park provide），後接 but (it) also + 動詞 retains，結構最道地無誤。',
    ),
  ],
});

export const physicsQuizV104 = quizOnly({
  'mechanics-motion': [
    q(
      '一物體自 45 m 高的鷹架靜止自由落下（取 g = 10 m/s²，不計空氣阻力），著地所需時間與著地瞬間速率各為何？',
      ['3 s，30 m/s', '4.5 s，45 m/s', '9 s，30 m/s', '3 s，15 m/s'],
      0,
      '由 h = ½gt² ⇒ 45 = 5t² ⇒ t = 3 s；著地速率 v = gt = 10 × 3 = 30 m/s。',
    ),
  ],
  'work-energy': [
    q(
      '一部建築客梯客廂與乘客總重 1,500 kg、配重塊 1,100 kg，以等速度 1.5 m/s 上升（g = 10 m/s²）。不計摩擦時馬達所需輸出功率為多少 kW？',
      ['22.5 kW', '16.5 kW', '4.0 kW', '6.0 kW'],
      3,
      '淨拉升力 ΔF = (1500 − 1100)×10 = 4,000 N；輸出功率 P = ΔF · v = 4,000 × 1.5 = 6,000 W = 6.0 kW。',
    ),
  ],
  thermodynamics: [
    q(
      '建築外牆由兩層材料緊密貼合串聯組成，熱阻分別為 R₁ = 0.4 與 R₂ = 1.6 m²·K/W。若室內外溫差為 20 K，則通過牆面的穩態熱流密度為多少 W/m²？',
      ['10 W/m²', '40 W/m²', '12.5 W/m²', '50 W/m²'],
      0,
      '串聯總熱阻 R_tot = 0.4 + 1.6 = 2.0 m²·K/W；穩態熱流密度 q = ΔT / R_tot = 20 / 2.0 = 10 W/m²。',
    ),
  ],
  'waves-acoustics': [
    q(
      '在無遮擋開闊廣場上，單一台冷卻水塔於 10 m 處測得噪音為 70 dB；若將量測點退遠至 20 m（距離加倍），理論音壓級約降為多少 dB？',
      ['35 dB', '67 dB', '64 dB', '50 dB'],
      2,
      '點聲源球面擴散隨距離加倍衰減 20 log(2) ≈ 6 dB，故 70 − 6 = 64 dB（切勿直接把分貝除以 2）。',
    ),
  ],
  optics: [
    q(
      '建築採光設計中，一束太陽光以與鏡面成 35° 的角度斜射至屋頂導光反射鏡，則入射線與反射線之間的總夾角為多少度？',
      ['70°', '55°', '90°', '110°'],
      3,
      '入射角從法線起算：θᵢ = 90° − 35° = 55°，反射角 θᵣ = 55°，兩光線總夾角 = 55° + 55° = 110°。',
    ),
  ],
  electricity: [
    q(
      '建築室內一迴路採用 110 V 電源與 20 A 斷路器保護，若同時並聯開啟一台 1,100 W 烤箱與一台 1,320 W 電暖器，總電流為多少 A？是否會跳脫？',
      ['22 A，會過載跳脫', '12 A，安全運作', '20 A，剛好不跳脫', '10 A，安全運作'],
      0,
      '總功率 P = 1100 + 1320 = 2420 W；並聯總電流 I = P / V = 2420 / 110 = 22 A > 20 A，超過斷路器額定必跳脫。',
    ),
  ],
});

export const chemistryQuizV104 = quizOnly({
  'matter-composition': [
    q(
      '室內剛粉刷完油性油漆聞到刺鼻甲苯（VOC）氣味，相較同環境中的食鹽（NaCl）結晶毫無揮發味，主要是因甲苯分子間以何種較弱作用力維繫？',
      ['強大離子鍵', '三維共價網狀鍵', '強金屬鍵', '微弱分子間凡得瓦力'],
      3,
      '甲苯屬非極性分子化合物，分子間僅靠微弱凡得瓦力維繫，故沸點低、蒸氣壓高極易常溫揮發。',
    ),
  ],
  'chemical-reactions': [
    q(
      '水泥水化過程中除生成提供強度的 C-S-H 膠體外，同時釋出大量氫氧化鈣 Ca(OH)₂。下列何者正確描述 Ca(OH)₂ 在鋼筋混凝土中的角色？',
      ['維持 pH ≈ 12.5 高鹼環境，使內部鋼筋表面鈍化防鏽', '把混凝土變成強酸性以抑制青苔', '立刻與鋼筋反應生成氧化鐵鏽層', '使混凝土永遠不會與空氣二氧化碳反應'],
      0,
      'Ca(OH)₂ 形成強鹼保護膜防止鋼筋鏽蝕，但也容易與空氣 CO₂ 中性化（碳化），故須維持足夠緻密保護層厚度。',
    ),
  ],
  'acids-bases-salts': [
    q(
      '測得某工業區雨水 pH 值為 4.0，相較未受汙染之天然弱酸雨水（pH ≈ 6.0 計算對比），其氫離子濃度 [H⁺] 約為後者的幾倍？',
      ['2 倍', '20 倍', '100 倍', '10 倍'],
      2,
      'pH 每差 1 單位，[H⁺] 相差 10 倍；pH 4.0 與 pH 6.0 相差 2 單位，故 [H⁺] 為 10² = 100 倍。',
    ),
  ],
  redox: [
    q(
      '海濱碼頭常於水下鋼管樁外側銲接「鎂合金（Mg）或鋅合金（Zn）塊」防蝕，此工法係利用何種電化學原理？',
      ['使鋼樁變為陽極加速氧化', '以高活性金屬作為犧牲陽極優先氧化，保護鋼樁維持陰極', '純粹增加鋼樁重量避免被海浪沖走', '利用鎂塊釋放氯離子覆蓋鋼表面'],
      1,
      'Mg 與 Zn 活性均大於 Fe，在海水中優先失去電子氧化（犧牲陽極），迫使被保護鋼構保持陰極不生鏽。',
    ),
  ],
  'organic-chemistry': [
    q(
      '建築工程常見高分子中，何者屬於受熱可軟化熔融重塑的「熱塑性塑膠」，而非不可逆硬化的熱固性樹脂？',
      ['環氧樹脂（Epoxy）', '酚醛樹脂（電木）', '不飽和聚酯（FRP 基體）', '聚氯乙烯（PVC 給排水管）'],
      3,
      'PVC 為線型鏈狀熱塑性塑膠，加熱可熱彎或承插熔接；Epoxy、酚醛樹脂與不飽和聚酯固化後均呈網狀交聯熱固性結構。',
    ),
  ],
  'environmental-chemistry': [
    q(
      '某低碳設計案將每棟樓 100 噸普通水泥（0.85 kg CO₂e/kg）以 30% 高爐爐石粉（0.10 kg CO₂e/kg）取代，僅就膠結材製造階段約可減少多少公噸 CO₂e 排放？',
      ['22.5 公噸', '85.0 公噸', '7.5 公噸', '30.0 公噸'],
      0,
      '每公斤取代減碳 0.85 − 0.10 = 0.75 kg CO₂e；取代量 100 × 30% = 30 公噸，共減排 30 × 0.75 = 22.5 公噸 CO₂e。',
    ),
  ],
});

export const historyQuizV104 = quizOnly({
  'taiwan-history': [
    q(
      '造訪臺灣傳統三合院古厝時，發現其屋頂正脊兩端高高上翹且分岔如剪刀狀，此種屋脊形制稱為什麼？傳統上多用於何種身分建築？',
      ['馬背脊，專用於一般庶民平房', '歇山脊，專用於歐式洋樓', '尖塔脊，專用於日治車站', '燕尾脊，傳統多用於官宦宅第、宗祠與廟宇'],
      3,
      '正脊端點上揚分岔稱「燕尾」，象徵科舉功名與禮制尊崇；一般民居則以金木水火土五行造形之「馬背」收頭。',
    ),
  ],
  'chinese-history': [
    q(
      '北宋李誡奉敕編修的《營造法式》是中國古代最重要建築技術專書，書中以斗栱構件斷面建立的標準化模矩單位稱為什麼？',
      ['材分制', '黃金分割制', '米突公制', '柱徑模數制'],
      0,
      '《營造法式》首創以單拱斷面高寬定「材」分八等、每材高 15「分」的「材分制」，讓木構跨距與工料皆可依比例推算。',
    ),
  ],
  'world-history': [
    q(
      '法國巴黎聖母院與沙特爾大教堂等哥德式教堂能將厚重石牆大幅打開、鑲嵌高聳彩繪玫瑰窗，最關鍵的三項結構語彙組合為何？',
      ['多立克柱、三角楣飾與平頂石梁', '厚實筒形拱、小圓窗與純承重磚牆', '尖拱、肋拱頂與飛扶壁', '鋼筋混凝土無梁板與自由平面'],
      2,
      '尖拱減小側推力、肋拱頂集中載重、飛扶壁將側推力凌空導向外部墩柱，共同把牆體從承重任務中解放。',
    ),
  ],
  'architectural-history': [
    q(
      '建築師勒·柯比意（Le Corbusier）在〈薩伏伊別墅〉實踐的「現代建築五點」中，透過鋼筋混凝土柱網撐起建築、解放室內隔牆限制的兩點分別為何？',
      ['底層架空柱與自由平面', '厚重承重石牆與對稱山牆', '哥德式尖拱與彩色玻璃花窗', '雕花柱頭與巴洛克曲面廣場'],
      0,
      '現代建築五點為：底層架空柱、屋頂花園、自由平面、水平長窗與自由立面，均建立在 RC 獨立柱網框架結構上。',
    ),
  ],
  'cultural-heritage': [
    q(
      '依《威尼斯憲章》古蹟修復國際原則，修復受損歷史磚牆時補砌新磚應保持「可識別性」的真正目的為何？',
      ['節省採購舊磚的經費開支', '故意破壞整體視覺美感吸引媒體', '縮短古蹟修復工期一半以上', '避免偽造歷史，讓後人與研究者能誠實分辨原構件與後補範圍'],
      3,
      '可識別性強調新補材與古蹟整體和諧但近看可辨，防止「假古董」混淆歷史證據，同時配合最小干預與可逆原則。',
    ),
  ],
  'social-change': [
    q(
      '一棟 40 年屋齡、基地面積僅 220 m² 的老舊四層公寓已獲 100% 全部住戶同意重建，依台灣現行法規走哪一條管道最快速合適？',
      ['《危老條例》（不受最小基地面積限制且免冗長都更審議）', '《都市更新條例》強制多數決權利變換', '《文化資產保存法》古蹟指定程序', '《區域計畫法》農地變更程序'],
      0,
      '危老條例不設最小基地面積限制，但要求 100% 所有權人同意，正好契合小基地且意見完全一致的老屋重建案。',
    ),
  ],
});

export const geographyQuizV104 = quizOnly({
  'environment-terrain': [
    q(
      '台灣中部與西南部多數災害性強震源自逆衝斷層錯動，相較斷層「下盤」，位於斷層面之上的「上盤」通常表現出何種震害特徵？',
      ['地表搖晃遠小於下盤且完全不會隆起', '僅會發生慢速滑動不會有垂直錯動', '地表加速度較高且常伴隨劇烈隆起破裂（上盤效應）', '與下盤震害程度必然完全對稱相等'],
      2,
      '逆斷層錯動時，上盤較接近破裂面且能量集中向上傳遞，產生顯著「上盤效應」（如 921 車籠埔斷層東側上盤重災區）。',
    ),
  ],
  'climate-environment': [
    q(
      '位於台灣東北角迎風面的基隆與宜蘭在冬季依然陰雨綿綿，而中南部卻呈現明顯乾季，造成此「冬雨北濕南乾」的主要降雨類型為何？',
      ['夏季午後熱對流雨', '東北季風受山脈抬升形成的地形雨', '西南氣流颱風暴雨', '高空反氣旋下沉雨'],
      1,
      '冬季東北季風行經東海吸收水氣後，受雪山與中央山脈迎風抬升在北東角形成豐沛地形雨，越山後在中南部下沉呈乾燥背風面。',
    ),
  ],
  'population-urban': [
    q(
      '都市計畫推動「大眾運輸導向開發（TOD）」時，核心高密度混合使用與人本步行生活圈通常以場站為中心劃設多大適宜步行半徑？',
      ['約 400 ～ 500 公尺（步行約 5–8 分鐘）', '約 5 ～ 8 公里', '僅限車站大廳內部 30 公尺', '約 15 ～ 20 公里'],
      0,
      '400–500 m 為一般市民最願意日常步行的黃金距離，在此範圍集中高容積商住混合與轉乘設施可大幅降低私人運具依賴。',
    ),
  ],
  'regional-development': [
    q(
      '依韋伯工業區位理論，水泥熟料燒製廠（每 1.5 噸石灰石僅產 1 噸熟料）與預拌混凝土廠（拌水後須於 90 分鐘內送達澆置）各屬何種區位指向？',
      ['兩者皆屬純勞力指向', '水泥窯屬市場指向、預拌廠屬原料指向', '兩者皆屬純海運港口指向', '水泥窯屬原料指向、預拌廠屬市場指向'],
      3,
      '水泥熟料屬顯著失重原料（原料指數 MI > 1）故緊鄰礦區設廠；預拌混凝土具嚴格初凝時效性，必鄰近都會工地市場設廠。',
    ),
  ],
  'environmental-issues': [
    q(
      '面對短延時強降雨引發的都市內澇，社區將原本不透水柏油廣場改建為「透水磚＋下凹式雨水花園」，最直接對應台灣綠建築哪一項評估指標？',
      ['基地保水指標', '室內環境指標', '日常節能指標', '汙水垃圾改善指標'],
      0,
      '基地保水指標專責評估基地讓雨水就地滲透、貯留與延緩逕流洪峰的能力，透水鋪面與雨水花園是最經典實踐。',
    ),
  ],
  gis: [
    q(
      '都市規劃師在 GIS 中欲篩選「距捷運站 500 m 內且不得位於淹水潛勢區」之社宅候選基地，最應依序使用哪兩項核心空間分析工具？',
      ['環域分析（Buffer）→ 疊圖分析（Overlay）', '地形剖面圖 → 衛星雷達測高', '等高線內插 → 視域分析', '純屬性表格排序 → 文字雲統計'],
      0,
      '先對捷運站點作 500 m 環域分析（Buffer）建立服務圈，再與淹水潛勢圖層進行疊圖差集分析（Overlay）扣除淹水區。',
    ),
  ],
});

export const civicsQuizV104 = quizOnly({
  'citizenship-community': [
    q(
      '依台灣現行《住宅法》，政府興辦社會住宅為落實居住正義與防杜炒作，最核心的產權經營模式與弱勢保障比例規定為何？',
      ['低價出售產權、保留 10% 弱勢戶', '僅限建商贈與、不設弱勢比例', '全部抽籤給首購族出售牟利', '採「只租不售」、至少保留 40% 比例予經濟或社會弱勢戶'],
      3,
      '現行《住宅法》明定社會住宅只租不售，使公共住宅資源永續循環，並保障至少 40% 提供經濟或社會弱勢承租。',
    ),
  ],
  'law-life': [
    q(
      '依現行《民法》（民國 112 年施行新制），一名剛滿 18 歲的大學新鮮人未經父母同意，自行在外簽署一年期租屋契約，該契約法律效力為何？',
      ['完全有效（滿 18 歲已具完全行為能力）', '絕對無效，須等滿 20 歲', '效力未定，必經父母事後書面承認', '僅限租金低於五千元時有效'],
      0,
      '民法成年年齡已自 112 年元旦下修至滿 18 歲，未受監護宣告之 18 歲成年人具完全行為能力，可獨立有效簽約。',
    ),
  ],
  'economy-sustainability': [
    q(
      '建案夜間違規趕工產生嚴重噪音干擾周遭居民睡眠，建商帳面並未支付這筆損害代價。經濟學將此種未反映於市場價格的第三方損害稱為什麼？',
      ['規模經濟效益', '正向外部效益', '負向外部性（外部成本）', '比較利益法則'],
      2,
      '未由生產者自行承擔而轉嫁給周邊社會大眾的噪音、空汙或交通衝擊即為「負外部性」，政府常藉噪音罰鍰或時段管制使其內部化。',
    ),
  ],
  'society-culture': [
    q(
      '公共圖書館入口取消傳統門檻改採 1:12 緩坡與自動感應門，讓輪椅族、推嬰兒車家長與拖行李民眾共用同一動線，最符合何種設計理念？',
      ['通用設計的公平使用原則', '極端客製化的專屬分眾設計', '純視覺造型的形式裝飾主義', '動線嚴格分離的隔離規劃'],
      0,
      '通用設計強調單一友善環境讓所有年齡與能力的使用者都能平等、自然、免標籤地共用同一空間。',
    ),
  ],
  'labor-ethics': [
    q(
      '依《職業安全衛生設施規則》，工地高差達多少公尺以上之屋頂邊緣、樓梯開口或施工架作業面，雇主依法即須設置護欄、安全網或要求配戴安全帶？',
      ['5 公尺以上', '3.5 公尺以上', '10 公尺以上', '2 公尺以上'],
      3,
      '台灣職安法規高處作業防墜紅線為「高度 2 公尺以上」，即須強制採取護欄、安全網或安全帶等防墜防護設施。',
    ),
  ],
  'environment-policy': [
    q(
      '下列哪一項建築與都市政策措施屬於因應極端氣候衝擊的「氣候調適（Adaptation）」，而非減少溫室氣體排放的「氣候減緩（Mitigation）」？',
      ['將醫院地下室發電機移往高樓層並於基地設滯洪池防淹水', '將工地柴油發電機更換為太陽能光電系統', '以低碳爐石混合水泥取代普通水泥降低製程碳排', '推廣建築外殼隔熱降低冷氣耗電碳排'],
      0,
      '調適著重「降低已發生或將發生之極端災害脆弱度」（如墊高設備、滯洪防澇）；其餘三項皆著重減少碳排，屬「減緩」。',
    ),
  ],
});

export const extensionsQuizV104 = quizOnly({
  'construction-methods': [
    q(
      '依台灣混凝土結構設計規範，現場直接接觸土壤澆置之鋼筋混凝土基礎底面，以及室內非曝露之梁柱構件，其最小鋼筋「淨保護層」厚度各為何？',
      ['基礎底面 7.5 cm；室內梁柱 4.0 cm', '基礎底面 2.0 cm；室內梁柱 2.0 cm', '基礎底面 4.0 cm；室內梁柱 7.5 cm', '基礎底面 1.0 cm；室內梁柱 1.5 cm'],
      0,
      '著土澆置基礎須 7.5 cm（防地下水侵蝕與地坪誤差）、室內梁柱 4.0 cm、室內板牆 2.0 cm，且均量測至最外緣箍筋表面。',
    ),
  ],
  'spatial-design': [
    q(
      '建築空間規劃中，將公領域（客廳、餐廳）與私領域（臥室、衛浴）明確區隔並減少走廊浪費面積，最主要能提升哪一項平面配置品質？',
      ['增加結構梁深與建材損耗', '消除所有自然採光開口', '降低室內淨高至 2.1 公尺', '兼顧動線效率、生活隱私與得房實坪利用率'],
      3,
      '清楚的公私分區能防止訪客穿過私密臥室動線，縮短無效走道同時提高空間使用效率與居住舒適度。',
    ),
  ],
  'cad-bim': [
    q(
      '在 BIM 跨專業碰撞檢測（Clash Detection）中，設備管線並未直接撞上牆壁，但電氣盤箱前方淨深不足 80 cm 導致維修門打不開，這屬於哪一類衝突？',
      ['軟碰撞（Soft / Clearance Clash，淨距衝突）', '硬碰撞（Hard Clash，實體交錯）', '4D 排程工序衝突', '檔案圖層命名衝突'],
      0,
      '幾何實體未重疊但侵犯操作檢修、安裝或法規淨空包絡線者稱為「軟碰撞」，常是現場完工才發現無法維修的隱藏殺手。',
    ),
  ],
  'parametric-design-and-ai-assisted-competition': [
    q(
      '使用生成式 AI 輔助建築競圖發想時，為確保視覺提案能對應真實樓層淨高、結構柱網與法規基地退縮，最專業的工作流程起點為何？',
      ['直接輸入單句文字抽卡並逕當施工圖直接送審', '先建精確 3D 白模並以深度線稿約束 AI 生成', '刪除所有平面剖面圖僅保留單張透視效果圖', '將 AI 產出影像直接轉成結構梁柱鋼筋配筋表'],
      1,
      '先由 3D 空間白模鎖定真實量體、柱網與樓高，再透過深度圖／線稿約束 AI 材質與光影迭代，才能兼顧創意與工程合理性。',
    ),
  ],
  'portfolio-models': [
    q(
      '欲製作一座清晰展現「木構屋架榫接細部與室內光影氛圍」的審查模型並拍攝照片，最合適的模型比例與相機鏡頭高度為何？',
      ['1:500 保麗龍量體模型＋正上方鳥瞰', '1:1000 基地塊體＋遠距俯拍', '1:200 塑膠平板＋45° 高空俯拍', '1:50 或 1:20 椴木／卡紙細部模型＋對齊約 155 cm 人眼視高'],
      3,
      '1:50～1:20 才能呈現桿件厚度與榫接構造；鏡頭貼近相當於真實人眼高度（約 150–160 cm）拍攝才具真實空間沉浸感。',
    ),
  ],
  'portfolio-and-design-discourse': [
    q(
      '大學建築系甄試作品集排版時，在每個作品開頭放置一張「基地問題診斷 → 核心概念圖解 → 平立剖對照」流程導覽，最主要的作用為何？',
      ['讓評審在 30 秒快速讀懂設計脈絡與解決問題的空間邏輯', '刻意填滿空白頁數湊足 100 頁', '取代所有比例尺與指北針標記', '隱藏平面機能動線不合理的缺陷'],
      0,
      '評審閱覽每份作品集時間有限，開篇以清晰圖解建立「問題 → 策略 → 空間落實」邏輯軸線，遠勝堆砌無說明的華麗渲染圖。',
    ),
  ],
  certification: [
    q(
      '報考「建築製圖應用丙級（電腦繪圖項）」術科測驗前，關於圖框、比例與出圖設定最能避免慘痛零分失誤的檢核習慣為何？',
      ['直接在模型空間把整棟房屋縮小 100 倍再標註尺寸', '考前確認 1:1 模型空間繪製、配置視埠比例鎖定與 CTB 黑白線寬預覽', '全部圖形畫在 0 圖層且不設定線寬以求快速', '出圖時勾選「布滿圖紙」讓軟體任意縮放比例'],
      1,
      '電繪檢定嚴格評核比例精準度與線條粗細層次；務必於模型 1:1 繪圖、鎖定視埠精確比例、並於出圖前預覽 CTB 黑白線寬。',
    ),
  ],
});
