import { pr } from './types';
import type { V103DeepeningAddon } from './v103Pro';

/** V10.3 共同語文、自然、社會與實務延伸綜合檢核練習（每主題 +1 題附理由與驗算，共 55 題） */
export const topicDeepeningV103General: Record<string, Record<string, V103DeepeningAddon>> = {
  chinese: {
    'classical-literature': {
      practice: pr(
        '比較兩句文言之「以」字用法：(1)「以叢草為林，以蟲蟻為獸」；(2)「不以物喜，不以己悲」。兩者詞性與意思有何不同？',
        [
          '觀察「以……為……」固定結構：(1) 意為「把叢草當作樹林」，此處「以」是介詞「把、拿」｜先辨認固定搭配框最不易誤譯。',
          '觀察 (2) 因果語境：意為「不因為外物順逆而喜、不因為個人得失而悲」，此處「以」作介詞「因為」｜把兩種譯法互換代入即可立刻看出語意通不通。',
          '檢核：讀文言虛詞不可死背單一義項，必須結合前後動詞與句式判定｜「以」在古文兼有把、用、因為、憑藉四高頻義。',
        ],
        '(1) 把、拿（以……為……）；(2) 因為（表原因）。',
      ),
      checks: [],
    },
    'modern-literature': {
      practice: pr(
        '撰寫一則校慶「建築科成果展」公文函的「主旨」與「說明」，說明兩欄分工差異，並指出何處應寫明具體時間地點。',
        [
          '主旨欄須用一句精煉完整句概括行文目的與期望（約 50–60 字內），例如「檢送本校建築科成果展海報，敬請惠予公告並蒞臨指導」｜讓收文者一眼看懂這份公文要做什麼。',
          '說明欄分項條列具體事實依據、活動日期、展場地點、聯絡窗口與注意事項｜把細節移入說明欄才不會讓主旨冗長失焦。',
          '若需對方執行具體配合事項則另列「辦法」欄；一般邀請或通知僅需主旨、說明兩段｜依《文書處理手冊》結構精簡明確。',
        ],
        '主旨一句點明目的與期望；說明欄分點詳列日期、地點、議程與聯絡方式。',
      ),
      checks: [],
    },
    linguistics: {
      practice: pr(
        '辨析兩組建築與文學常用易錯字詞：(1)「按部就班」與「按步就班」何者正確？(2)「刻不容緩」與「迫在眉睫」在寫施工防汛搶修報告時是否同義？',
        [
          '字源辨正：(1)「按部就班」的「部」指文章門類與部隊編制、「班」指次序，絕非腳步之「步」｜從字義追源比死背筆畫更牢靠。',
          '語境檢核：(2)「刻不容緩」強調一刻都不能拖延、「迫在眉睫」強調危機緊逼眼前，皆適用於豪雨前擋土搶修之緊急情境｜兩成語皆表時間緊迫，可依句型靈活互搭。',
          '防誤用檢核：避免將「美輪美奐」誤用於讚美風景或衣著，該詞專用於形容建築物高大華美｜成語適用對象是統測高頻考點。',
        ],
        '(1) 正確為「按部就班」；(2) 兩者皆表極度緊迫，均適用防汛搶修語境。',
      ),
      checks: [],
    },
    'reading-comprehension': {
      practice: pr(
        '一篇社論先寫「許多人認為加高堤防就能徹底免於淹水」，下段以「然而近年極端強降雨顯示，單靠堤防反讓內水無法排出」轉折，提出海綿城市滯洪主張。請用三步驟定位作者的核心論點與反駁靶心。',
        [
          '步驟一找對立靶心：「許多人認為……」是作者先豎起來要質疑的流行迷思（單靠高堤防萬能論）｜切勿把第一句引述的舊觀點誤當作者立場。',
          '步驟二鎖定轉折訊號：「然而」後方提供反證（極端降雨下高堤阻礙內水外排）｜轉折詞是議論文真正的邏輯拐點。',
          '步驟三收斂核心主張：整合出「須搭配海綿城市滯洪與排水系統，不可單獨依賴堤防」｜正確選項必同時涵蓋批判前提與替代方案。',
        ],
        '靶心為「單靠堤防即可根治淹水」；作者主張須結合滯洪與排水（海綿城市）而非只加高堤防。',
      ),
      checks: [],
    },
    'writing-expression': {
      practice: pr(
        '若統測寫作題目為「空間裡的微光」，要求兼顧具體觀察與自我體悟。比較「直接開頭說光線對建築很重要」與「從高二實習教室西曬窗影寫起」兩種破題效果，並擬定四段架構。',
        [
          '破題比較：抽象口號空洞且難與他人區隔；從「午後四點斜進製圖桌的長影與畫錯重描的汗跡」切入，立刻建立畫面與情感錨點｜具體感官場景最能抓住閱卷者目光。',
          '四段節奏規劃：起（教室斜光與挫折實景）→ 承（如何透過調整遮陽板與重讀圖面找到方法）→ 轉（微光由物理光線升華為設計為人留白的心念）→ 合（扣回未來走進建築專業的初心）｜層次由實入虛、前後呼應。',
          '結尾防範：避免突兀喊口號，回到開頭同一道窗影，以心境變化收束｜首尾圓合最能展現結構完整度。',
        ],
        '以具體空間光影實景破題，採「實景→卡關轉折→理念升華→首尾呼應」四段推進。',
      ),
      checks: [],
    },
    'cultural-knowledge': {
      practice: pr(
        '傳統四合院空間講究「長幼尊卑、內外有別」，正房（北房）、東西廂房與倒座分別由誰居住或作何用途？又「坐北朝南」在中國北方與台灣氣候上各有何實質環境考量？',
        [
          '禮制空間對應：正房坐北朝南採光最優，由家中最長輩居住兼作廳堂；東西廂房分給晚輩（東廂為尊）；大門內側倒座多作書房、客房或僕役雜物室｜建築軸線直接體現家族倫理秩序。',
          '環境物理考量：坐北朝南可使冬季北面厚實牆體擋住凜冽北風／東北季風，並讓南向低仰角冬陽深入室內，夏季高仰角烈日則由深屋簷遮擋｜傳統擇向結合氣候智慧而非純粹迷信。',
          '對照台灣民居：台灣三合院同樣多以正身坐北朝南為主，並搭配稻埕通風與左右護龍防風遮蔭｜將文化常識與環境物理互證最不易遺忘。',
        ],
        '正房尊長、廂房晚輩、倒座客雜用；坐北朝南兼顧冬避北風採暖、夏迎南風深簷遮陽。',
      ),
      checks: [],
    },
  },
  english: {
    'vocabulary-phrases': {
      practice: pr(
        'Distinguish "rise / raise" and "borrow / lend" in two site sentences: (1) "Material costs have ___ by 10%." (2) "Could you ___ me your scale ruler for a minute?"',
        [
          'Check transitivity for (1): no direct object follows the blank, so use intransitive rise (past participle risen)｜raise requires an object (raise the ceiling).',
          'Check direction for (2): "you" are giving the ruler temporarily to "me", so use lend ("lend sb sth")｜borrow means taking from someone ("borrow sth from sb").',
          'Verify tenses: "have risen" fits present perfect; "Could you lend" uses base verb after modal Could｜Checking object presence solves most confusable verb pairs.',
        ],
        '(1) risen; (2) lend.',
      ),
      checks: [],
    },
    'grammar-patterns': {
      practice: pr(
        'Compare "Each of the six beams ___ tested" and "A wide range of timber panels ___ displayed in the hall." Choose is/are for each and identify the true subject head.',
        [
          'Strip prepositional phrases ("of the six beams"): the true subject head is singular Each, so use singular "is"｜Indefinite pronouns each, every, and one always take singular verbs.',
          'For "A wide range of + plural noun", the phrase means "many/various" (like "a number of"), or if emphasizing the single range as one unit check context; in standard TCTE usage "A number of panels are..." takes plural while "The number of panels is..." takes singular｜Here "panels" as plural items displayed takes "are" (contrast: "The range of prices is wide").',
          'Cross-check rule: always circle the noun BEFORE "of", except quantifier idioms ("a number of", "a lot of", "most of") which follow the noun AFTER "of"｜Knowing the quantifier exception prevents agreement traps.',
        ],
        'First sentence: is (subject Each); second sentence: are (quantifier + plural panels).',
      ),
      checks: [],
    },
    'conversation-daily-use': {
      practice: pr(
        'In a TCTE dialogue, Clerk asks: "How often does the shuttle bus run to the architecture expo?" Which reply matches the question cue: "About twenty minutes" or "Every fifteen minutes"? Explain.',
        [
          'Match the WH-cue: "How often" asks for frequency (頻率), which requires expressions like "Every 15 minutes" or "Twice a day"｜"About twenty minutes" answers "How long" (時長), not "How often".',
          'Check the other classic pair: "How soon" asks how much time from now ("In ten minutes"), while "How far" asks distance ("Two kilometers away")｜Distinguishing long / often / soon / far eliminates three distractors instantly.',
          'Read both turns together to verify natural conversation coherence｜Dialogue questions test exact functional alignment.',
        ],
        '"Every fifteen minutes" matches "How often" (frequency); "About twenty minutes" is a "How long" distractor.',
      ),
      checks: [],
    },
    'reading-comprehension': {
      practice: pr(
        'A passage ends with: "While bamboo grows five times faster than hardwood, outdoor decks still require heat treatment to resist moisture decay." What is the best main idea among: (A) Bamboo never decays outdoors, (B) Bamboo is fast-growing yet needs treatment for outdoor durability, or (C) Hardwood should be banned?',
        [
          'Check the "While..., ..." concession structure: the author balances an advantage (fast growth) with a necessary condition (heat treatment outdoors)｜Good main ideas preserve both halves of a contrast sentence.',
          'Eliminate extreme distortions: (A) contradicts "require heat treatment to resist decay"; (C) invents a ban never mentioned in the text｜Words like "never" and "banned" signal unsupported scope inflation.',
          'Confirm (B) accurately paraphrases both fast growth and moisture-resistance treatment without adding external claims｜Paraphrase accuracy beats word-for-word copying.',
        ],
        '(B) accurately captures both the fast-growth benefit and the outdoor treatment requirement.',
      ),
      checks: [],
    },
    'vocabulary-professional': {
      practice: pr(
        'Translate and explain three high-frequency drawing notes: "NTS (Not To Scale)", "TYP (Typical)", and "R.C. Column (Reinforced Concrete Column)".',
        [
          'NTS warns readers never to measure lengths directly off the print with a scale ruler—rely strictly on written dimension numbers｜Common on schematic details and enlarged diagrams.',
          'TYP indicates that the same dimension, bolt spacing, or detail repeats at all identical locations unless noted otherwise｜Saves drawing clutter while enforcing consistency.',
          'R.C. stands for Reinforced Concrete (鋼筋混凝土), combining concrete compression strength with steel rebar tensile strength｜Recognizing standard abbreviations speeds up reading international BIM sheets.',
        ],
        'NTS 不按比例繪製（以標註數字為準）；TYP 標準典型重複做法；R.C. Column 鋼筋混凝土柱。',
      ),
      checks: [],
    },
    'grammar-clauses': {
      practice: pr(
        'Reduce the adverbial clause cleanly: "When the steel frame was inspected by the engineer, it passed every load test." Explain why keeping "inspecting" would be a dangling/voice error.',
        [
          'Check shared subject: both clauses share "the steel frame" (it), which RECEIVES the inspection (passive voice)｜Adverbial clause reduction requires identical subjects in both clauses.',
          'Delete "the steel frame was" and keep the past participle: "When inspected by the engineer, the steel frame passed every load test."｜Passive meaning reduces to p.p., never V-ing.',
          'Test with "inspecting": "When inspecting..." would falsely claim the steel frame itself was inspecting something｜Always check whether the main subject does or receives the action.',
        ],
        '"When inspected by the engineer, the steel frame passed every load test." (passive subject takes p.p., not V-ing).',
      ),
      checks: [],
    },
    'reading-infographics': {
      practice: pr(
        'A museum pass table lists: "Single Entry: USD 12; Day Pass: USD 20; *Students with valid ID receive 25% off Single Entry only." How much does a student pay for one Single Entry vs. one Day Pass?',
        [
          'Check the asterisk (*) footnote carefully: the 25% student discount applies ONLY to Single Entry, not Day Pass｜Footnotes with "only" or "except" are the top infographic trap.',
          'Compute Single Entry for student: 12 × (1 − 0.25) = USD 9｜Verify 25% of 12 is 3, and 12 − 3 = 9.',
          'Compute Day Pass for student: still USD 20 because the discount excludes Day Pass｜Always cross-check every price row against all table footnotes.',
        ],
        'Student pays USD 9 for Single Entry and USD 20 for Day Pass (footnote limits discount to Single Entry only).',
      ),
      checks: [['12*(1-0.25)', 9]],
    },
    'cloze-passage-structure': {
      practice: pr(
        'In a cloze passage: "The old warehouse had poor ventilation; _____, summer temperatures inside often exceeded 36°C." Choose between "consequently", "nevertheless", and "meanwhile", and check punctuation.',
        [
          'Analyze logical flow: poor ventilation (cause) leads directly to excessive indoor heat (effect)｜Determine cause-effect vs. contrast before looking at vocabulary.',
          'Match connector meaning: "consequently" signals result (因此); "nevertheless" signals contrast (然而); "meanwhile" signals simultaneous time｜Only consequently fits the causal chain.',
          'Check punctuation grammar: semicolon + conjunctive adverb + comma ("; consequently,") properly joins two independent clauses｜Remember "so" cannot sit between a semicolon and a comma.',
        ],
        'consequently（因果關係，且符合「分號＋轉折副詞＋逗號」標點格式）。',
      ),
      checks: [],
    },
    'grammar-mastery': {
      practice: pr(
        'Invert this sentence for emphasis without changing its meaning: "The studio had never built a zero-carbon pavilion before." Explain the auxiliary rule.',
        [
          'Move negative adverb "Never" to sentence front to trigger negative inversion｜Negative or restrictive adverbs at the front (Never, Seldom, Not only, Little) require question-like auxiliary inversion.',
          'Swap subject "the studio" and auxiliary "had": "Never had the studio built a zero-carbon pavilion before."｜Keep the main participle "built" after the subject.',
          'Check tense preservation: past perfect "had built" stays intact—never change "had" to "did" when an auxiliary already exists｜Verify the sentence still ends with a period, not a question mark.',
        ],
        '"Never had the studio built a zero-carbon pavilion before."',
      ),
      checks: [],
    },
    'workplace-communication': {
      practice: pr(
        'You need to email a supplier because 20 acoustic ceiling tiles arrived cracked. List the 4 essential parts of a concise professional email and draft a polite action request sentence.',
        [
          'Follow the 4-part business structure: (1) Clear Subject with order number, (2) Brief statement of defect & quantity, (3) Evidence/photo attachment & impact on schedule, (4) Specific requested action with deadline｜Concise structured emails get faster resolutions than emotional complaints.',
          'Draft polite action sentence: "Could you please arrange a replacement shipment of 20 tiles by Friday, May 15, so our installation stays on schedule?"｜Use "Could you please..." + concrete deadline ("by") + reason.',
          'Review tone: neutral, factual, and solution-oriented preserves long-term vendor partnerships｜Avoid blaming language while staying firm on specs.',
        ],
        '含單號主旨、瑕疵數量說明、照片佐證與截止日請求；例句："Could you please arrange 20 replacement tiles by May 15?"',
      ),
      checks: [],
    },
    'reading-advanced': {
      practice: pr(
        'Passage A praises glass skyscrapers for daylight and skyline identity; Passage B warns that unshaded glass facades double cooling loads in humid cities. What single issue do both authors agree matters, even though their conclusions differ?',
        [
          'Compare the shared premise behind both viewpoints: both passages focus on how large glass facades interact with sunlight and indoor environmental performance｜Synthesis questions ask for the common ground or exact point of disagreement.',
          'Contrast their emphasis: A highlights visual daylight and aesthetics, while B emphasizes solar heat gain and energy cost in humid climates｜Neither author claims glass has zero effect on the indoor environment.',
          'Synthesize a balanced takeaway: façade glazing design must balance natural daylighting against solar heat-gain control (e.g., Low-E glass and exterior shading)｜Dual-passage mastery connects competing criteria.',
        ],
        '兩文皆承認大面玻璃外牆深刻影響室內日照與熱環境，分歧在於 A 強調採光美學而 B 聚焦濕熱氣候之冷房負荷。',
      ),
      checks: [],
    },
    'translation-writing': {
      practice: pr(
        'Correct this Chinglish translation of「這棟圖書館不只是讀書的地方，也是社區聚會的空間」: "This library not only is a place to read, also is a space for community to meet."',
        [
          'Fix correlative conjunction placement: "not only" must follow "is" so both halves share the same structure ("not only a place..., but also a space...")｜Never drop "but" in formal "not only... but also..." writing.',
          'Polish noun phrase naturalness: replace awkward "for community to meet" with "for the community to gather" or "for community gatherings"｜Check article "the" before countable singular "community".',
          'Final verification: "This library is not only a place to read, but also a space for community gatherings."｜Read aloud to check parallel rhythm and verb count.',
        ],
        '"This library is not only a place to read, but also a space for community gatherings."',
      ),
      checks: [],
    },
  },
  physics: {
    'mechanics-motion': {
      practice: pr(
        '一棟建築自然振動週期 T = 0.80 s，在地震中測得樓層水平最大加速度為 0.25 g（取 g = 9.8 m/s²），樓層總質量 200 公噸。求該樓層自然頻率與所受水平地震慣性力（kN）。',
        [
          '自然頻率 f = 1 ÷ T = 1 ÷ 0.80 = 1.25 Hz｜頻率與週期互為倒數，週期接近地盤卓越週期易發生共振。',
          '計算水平加速度 a = 0.25 × 9.8 = 2.45 m/s²；質量 m = 200000 kg｜統一轉換為 SI 基本單位 kg 與 m/s²。',
          '由牛頓第二定律 F = ma = 200000 × 2.45 = 490000 N = 490 kN｜地震力與結構質量成正比，故輕量化屋頂可顯著降震。',
        ],
        '自然頻率 1.25 Hz，水平地震慣性力 490 kN。',
      ),
      checks: [['1/0.8', 1.25], ['200000*0.25*9.8/1000', 490]],
    },
    'work-energy': {
      practice: pr(
        '一部載重電梯連配重淨提升質量 500 kg，以等速 1.5 m/s 向上運行（g = 10 m/s²），驅動系統總機械效率 75%。求所需馬達輸入電功率（kW）。',
        [
          '等速上升時牽引力等於淨重力：F = mg = 500 × 10 = 5000 N｜等速無加速度，動能不變，功全轉為重力位能。',
          '有效機械輸出功率 P_out = F × v = 5000 × 1.5 = 7500 W = 7.5 kW｜功率等於力乘速度。',
          '計入 75% 效率得輸入電功率 P_in = 7.5 ÷ 0.75 = 10.0 kW｜效率永遠小於 1，輸入功率必大於輸出功率。',
        ],
        '所需輸入電功率 10.0 kW。',
      ),
      checks: [['500*10*1.5/1000', 7.5], ['7.5/0.75', 10]],
    },
    thermodynamics: {
      practice: pr(
        '一面 20 m² 建築外牆由內至外總熱阻 R_total = 0.50 m²·K/W，夏季室外 35°C、室內空調維持 25°C。求熱傳透率 U 值與通過此牆面之穩態熱傳導率（W）。',
        [
          '熱傳透率 U = 1 ÷ R_total = 1 ÷ 0.50 = 2.0 W/(m²·K)｜U 值與總熱阻互為倒數，U 越低隔熱越佳。',
          '套用穩態熱傳公式 Q = U × A × ΔT = 2.0 × 20 × (35 − 25) = 400 W｜溫差 ΔT 在攝氏與克耳文完全相同（10 K）。',
          '若加貼熱阻 0.50 之隔熱板使總熱阻加倍至 1.0，則傳入熱量立刻減半為 200 W｜串聯隔熱層直接相加熱阻最直覺。',
        ],
        'U = 2.0 W/(m²·K)，穩態傳入熱率 400 W（總熱阻加倍則降至 200 W）。',
      ),
      checks: [['1/0.5', 2], ['2*20*(35-25)', 400]],
    },
    'waves-acoustics': {
      practice: pr(
        '一間容積 V = 400 m³ 的簡報室，原有等效吸音面積 A₁ = 40 m²，加裝吸音天花後等效吸音面積增至 A₂ = 80 m²。依賽賓公式 T₆₀ = 0.161 V / A 求改造前後殘響時間。',
        [
          '改造前 T₁ = 0.161 × 400 ÷ 40 = 1.61 秒｜語音講堂理想殘響約 0.6–0.9 秒，1.61 秒會明顯回音模糊。',
          '改造後 T₂ = 0.161 × 400 ÷ 80 = 0.805 秒（約 0.81 秒），殘響減半進入清晰語音區間｜等效吸音面積加倍使殘響時間減半。',
          '吸音與隔音分清：多孔吸音材降低室內回音，但阻隔室外噪音仍須靠高面密度隔音牆｜兩者物理機制不同。',
        ],
        '殘響時間由 1.61 秒降至約 0.81 秒。',
      ),
      checks: [['0.161*400/40', 1.61], ['0.161*400/80', 0.805]],
    },
    optics: {
      practice: pr(
        '一間面積 50 m² 教室安裝 10 盞 LED 燈具，每盞光通量 4000 lm，假設利用係數 U = 0.70、維護係數 M = 0.80。估算桌面平均照度 E（lx）是否達教室 500 lx 基準。',
        [
          '計算總光通量 Φ_total = 10 × 4000 = 40000 lm｜先求燈具總發光輸出。',
          '代入平均照度公式 E = (Φ_total × U × M) ÷ A = (40000 × 0.70 × 0.80) ÷ 50 = 448 lx｜利用與維護係數反映牆面吸收與燈具老化折減。',
          '判定：448 lx 略低於 500 lx 基準，須至少補增至 12 盞（達 538 lx）或選用更高光效燈具｜設計階段必預留維護係數以免數年後照度不足。',
        ],
        '平均照度 448 lx（未達 500 lx，建議改設 12 盞達 538 lx）。',
      ),
      checks: [['40000*0.7*0.8/50', 448], ['12*4000*0.7*0.8/50', 538]],
    },
    electricity: {
      practice: pr(
        '工地臨時配電使用一條往返總電阻 R = 0.5 Ω 的延長纜線供應 220 V、電流 20 A 之電焊機。求線路電壓降 ΔV 與線路焦耳熱損耗功率 P_loss。',
        [
          '線路電壓降 ΔV = I × R = 20 × 0.5 = 10 V（佔 220 V 約 4.5%，接近一般分路 3–5% 壓降上限）｜過長細線會使末端電壓偏低損毀馬達。',
          '線路焦耳熱損耗 P_loss = I² R = 20² × 0.5 = 200 W｜線損與電流平方成正比，電流加倍發熱變 4 倍。',
          '安全對策：拉長線距應加大導線截面積（降低 R）並避免把延長線捲成一捆造成散熱不良起火｜捲線盤未展開是工地常見電氣火災成因。',
        ],
        '壓降 10 V（約 4.5%），線損發熱功率 200 W。',
      ),
      checks: [['20*0.5', 10], ['20**2*0.5', 200]],
    },
  },
  chemistry: {
    'matter-composition': {
      practice: pr(
        '建築工地常見四種物質：(1) 純鋁窗框原料 Al、(2) 熟石灰粉 Ca(OH)₂、(3) 預拌濕混凝土、(4) 空氣。分別歸類為元素、化合物、均勻混合物或非均勻混合物並說明判準。',
        [
          '純物質檢核：Al 由單一原子組成屬「元素」；Ca(OH)₂ 由固定比例多元素鍵結屬「化合物」，兩者皆具固定熔沸點｜組成比例固定即純物質。',
          '混合物檢核：潔淨空氣各氣體分子均勻混合屬「均勻混合物（溶液）」；混凝土肉眼可見粗細粒料與水泥漿分界屬「非均勻混合物」｜混合物無固定熔點且配比可調。',
          '建築意義：調配混凝土即是在調整非均勻混合物之固液比與級配，以控制工作性與強度｜辨清相態與組成是材料試驗起點。',
        ],
        '(1) 元素、(2) 化合物、(3) 非均勻混合物、(4) 均勻混合物。',
      ),
      checks: [],
    },
    'chemical-reactions': {
      practice: pr(
        '混凝土表面滲水析出氫氧化鈣 Ca(OH)₂（分子量 74）與空氣中二氧化碳 CO₂（分子量 44）反應生成白色碳酸鈣白華 CaCO₃（分子量 100）。若 148 g 的 Ca(OH)₂ 完全反應，可生成幾克 CaCO₃？',
        [
          '寫出平衡反應式：Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O（係數比 1:1:1:1）｜先檢核左右 Ca、C、O、H 原子數完全守恆。',
          '換算莫耳數：148 ÷ 74 = 2.0 mol Ca(OH)₂，依 1:1 係數生成 2.0 mol CaCO₃｜質量比須先透過莫耳數橋接。',
          '換算質量：2.0 × 100 = 200 g CaCO₃（同時消耗 88 g CO₂ 並生成 36 g H₂O；驗算 148 + 88 = 236 = 200 + 36）｜白華源於水滲出帶動游離石灰，防白華根本在於做好防水層。',
        ],
        '生成 200 g 碳酸鈣（CaCO₃）。',
      ),
      checks: [['148/74*100', 200]],
    },
    'acids-bases-salts': {
      practice: pr(
        '配製混凝土中性化試驗用酚酞指示劑前，比較 pH = 12 之新鮮混凝土孔隙液與 pH = 8 之已中性化表層混凝土，兩者氫氧根離子濃度 [OH⁻] 相差幾倍？酚酞滴上去各呈何色？',
        [
          '換算 pOH（25°C 下 pH + pOH = 14）：pH 12 對應 pOH = 2（[OH⁻] = 10⁻² M）；pH 8 對應 pOH = 6（[OH⁻] = 10⁻⁶ M）｜每差 1 單位 pH 代表離子濃度差 10 倍。',
          '濃度倍率：10⁻² ÷ 10⁻⁶ = 10⁴ = 10000 倍（劇降一萬倍）｜對數標尺容易低估實際鹼度流失幅度。',
          '酚酞顯色判定（變色點約 pH 8.2–10）：pH 12 呈明顯紫紅色（未中性化）；pH 8 呈無色（已中性化，須檢核深度是否觸及鋼筋保護層）｜酚酞噴灑即工地標準碳化深度測法。',
        ],
        '[OH⁻] 相差 10000 倍；pH 12 酚酞呈紫紅色，pH 8 呈無色。',
      ),
      checks: [['10**(12-8)', 10000]],
    },
    redox: {
      practice: pr(
        '在鋼構海濱棧橋水下鋼樁加裝犧牲鋅塊（Zn）以防止鐵（Fe）鏽蝕。寫出陽極與陰極角色歸屬，並說明若誤把銅塊（Cu）焊在鋼樁上會產生何種反效果。',
        [
          '比較金屬活性序列：Zn ＞ Fe ＞ Cu｜活性較大金屬氧化傾向強，在電偶電池中必然充當陽極。',
          '裝鋅塊時：Zn 為陽極優先失電子腐蝕（Zn → Zn²⁺ + 2e⁻），電子流向鋼樁使其成為陰極受保護｜需定期巡檢補充耗盡之鋅塊。',
          '誤接銅塊時：Fe 活性大於 Cu，反而讓鋼樁成為陽極加速局部電偶腐蝕穿孔｜異種金屬直接接觸處須設絕緣墊片隔絕。',
        ],
        '裝鋅時鋅為陽極犧牲、鐵為陰極受護；誤接銅會使鐵淪為陽極反而加速鏽蝕。',
      ),
      checks: [],
    },
    'organic-chemistry': {
      practice: pr(
        '室內木作裝修比較「溶劑型油性聚胺酯漆」與「水性壓克力乳膠漆」的分散介質、VOC 逸散風險與固化後清潔特性。',
        [
          '分散介質差異：油性漆採甲苯、二甲苯等有機揮發性溶劑稀釋；水性漆以純水為主要分散介質｜介質決定塗刷與乾燥過程釋放至室內的有機揮發物總量。',
          '健康風險：油性漆乾燥期間 VOC 逸散濃度高且具易燃性；水性漆低臭低 VOC，較容易通過健康綠建材標準｜密閉室內施工首選低 VOC 水性系統。',
          '工程取捨：油性雙劑漆漆膜硬度與耐溶劑性傳統上較高，但現代高性能水性聚胺酯已足敷多數室內耐磨需求｜選漆須依室內外與耐磨等級權衡。',
        ],
        '水性漆以水為介質、低 VOC 較安全健康；油性漆有機溶劑逸散高且具燃爆風險。',
      ),
      checks: [],
    },
    'environmental-chemistry': {
      practice: pr(
        '某新建案總樓地板面積 1000 m²，傳統 RC 結構蘊含碳 450 kgCO₂e/m²；改採低碳混合水泥與部分集成木構後降至 315 kgCO₂e/m²。求全棟減碳總量（公噸 CO₂e）與減碳比例。',
        [
          '計算單位面積減碳量 = 450 − 315 = 135 kgCO₂e/m²｜先看每平方公尺差異再乘總面積。',
          '全棟總減碳量 = 135 × 1000 = 135000 kg = 135 公噸 CO₂e｜1 公噸 = 1000 kg。',
          '減碳比例 = 135 ÷ 450 × 100% = 30.0%｜結構主體佔建築蘊含碳逾六成，從水泥與結構選材減碳效果最顯著。',
        ],
        '全棟減碳 135 公噸 CO₂e，減碳比例 30.0%。',
      ),
      checks: [['(450-315)*1000/1000', 135], ['(450-315)/450*100', 30]],
    },
  },
  history: {
    'taiwan-history': {
      practice: pr(
        '走訪台南與大稻埕老街，遇見一棟二層街屋：一樓為磚造亭仔腳騎樓，二樓立面採紅磚牆夾白色水平飾帶、山牆刻有花草泥塑與巴洛克勳章。推測其年代、結構特徵與騎樓的氣候功能。',
        [
          '風格斷代：紅磚配白灰飾帶（俗稱辰野式風格）＋繁複泥塑山牆，為日治前期「市區改正」後約 1910–1920 年代典型仿巴洛克街屋｜1930 年代後即轉向現代主義簡潔立面。',
          '結構特徵：以磚石承重牆搭配木桁架斜屋頂為主，立面牌樓高聳用以展現商號財力｜與戰後 RC 柱梁框架明顯不同。',
          '騎樓功能：日治法令強制臨街留設「亭仔腳」，在台灣多雨烈日氣候下兼具遮陽避雨、串聯店面與公共步行廊道功能｜展現法規與在地氣候的結合。',
        ],
        '約 1910–1920 年代日治前期市區改正街屋，磚牆承重配仿巴洛克牌樓，騎樓回應亞熱帶遮陽避雨需求。',
      ),
      checks: [],
    },
    'chinese-history': {
      practice: pr(
        '北宋李誡編纂《營造法式》提出「材分制」（以斗拱單材高度定 15 分，全棟柱高、梁跨皆為其倍數）。說明此制度為何被譽為古代建築的「模組化標準手冊」。',
        [
          '比例模組化：只要決定建築等級對應的一至八等「材」，整棟木構件的斷面尺寸、開間與出簷比例即可依統一倍數換算｜不須每棟從零試誤計算。',
          '工料估價透明：書中同時詳列各工種工時定額（功限）與材料消耗（料例），防止營造浮報貪污｜兼具今日建築規範與工程預算書雙重功能。',
          '與現代對照：這種以基準模數控制預製構件互換的思維，正與現代建築模矩協調（Modular Coordination）與預鑄工法一脈相承｜讀建築史要看懂背後的營造管理制度。',
        ],
        '材分制以單材高度為模數統一結構比例、構件規格與工料預算，實現古代預製模組化與防弊管理。',
      ),
      checks: [],
    },
    'world-history': {
      practice: pr(
        '對照「羅馬萬神殿穹頂」與「哥德式大教堂飛扶壁」，兩者各如何解決大跨距石造屋頂產生的「向外水平側推力」？空間光線氣氛有何截然不同的結果？',
        [
          '羅馬萬神殿：採厚達 6 公尺的實心圓筒承重牆壓住穹頂推力，並向上逐層改用輕質浮石減輕自重，光線僅從頂部圓洞（Oculus）垂直灑落｜厚重封閉而莊嚴聚焦。',
          '哥德式教堂：以尖拱、肋拱將屋頂重量集中至點狀柱墩，再於室外架設「飛扶壁」將水平側推力導至外牆扶墩，徹底解放非承重牆面｜結構骨架外露化。',
          '光影結果：飛扶壁使牆面可開出大片高聳彩色花窗，讓室內充滿穿透性的神聖彩色光線｜結構突破直接改寫了建築空間與光影美學。',
        ],
        '萬神殿靠厚牆與輕質上層承推、頂孔單點採光；哥德式靠尖拱與飛扶壁導力、解放牆面成大面積彩窗。',
      ),
      checks: [],
    },
    'architectural-history': {
      practice: pr(
        '柯比意《現代建築五點》提出「底層架空、屋頂花園、自由平面、水平帶窗、自由立面」。說明是哪一項核心結構系統（多米諾骨牌系統）讓這五點得以同時實現？',
        [
          '結構前提：多米諾（Dom-Ino）鋼筋混凝土柱板系統將承重責任完全交給獨立柱與樓板，內外牆不再承重｜沒有柱板框架就無法實現自由平面與立面。',
          '五點連鎖因果：因內牆不承重故可自由隔間（自由平面）；外牆懸挑不承重故可開連續橫窗（水平帶窗與自由立面）；一樓只留柱列釋放地面（底層架空），並把被佔據的綠地還給屋頂（屋頂花園）｜五點是同一結構邏輯的自然推演。',
          '在地反思：台灣濕熱氣候套用全玻璃自由立面須加外遮陽，否則易產生西曬過熱｜批判地域主義正是對國際式樣一體適用的修正。',
        ],
        'RC 多米諾（Dom-Ino）獨立柱板框架系統解除牆體承重，使自由平面、水平帶窗與底層架空一次成立。',
      ),
      checks: [],
    },
    'cultural-heritage': {
      practice: pr(
        '一棟市定歷史建築磚造倉庫準備活化為青年設計中心，業主想把斑駁紅磚牆全部打除重貼亮面磁磚並拆掉舊木屋架。依據文資修復原則指出兩項不當處並提出共生替代方案。',
        [
          '違背真實性與最小干預：打除原紅磚與舊木屋架會抹除歷史建築最珍貴的物質年代見證｜活化再利用前提是保留核心價值構件。',
          '共生替代方案：檢修並原位加固舊紅磚牆與木桁架，新增之空調管線、玻璃隔間與無障礙電梯採「獨立輕鋼構造」脫開舊牆施作｜落實新舊「可識別性」與「可逆性」。',
          '使用機能對接：保留大跨距木屋架挑高氛圍作為展覽主廳，既省下拆除廢棄碳排又賦予場域獨特歷史魅力｜再利用是文資保存與永續循環的交集。',
        ],
        '不得打除原紅磚與木屋架；應原位補強舊構件，並以可識別、可逆之獨立輕鋼與玻璃介面植入新機能。',
      ),
      checks: [],
    },
    'social-change': {
      practice: pr(
        '比較霍華德（Ebenezer Howard）「花園城市」構想與台灣當代「大眾運輸導向開發（TOD）」，兩者面對都市過度擁擠的解方有何異同？',
        [
          '共同出發點：兩者皆批判無秩序都市蔓延、長距離私家車通勤與居住環境惡化，並強調鐵道公共運輸串聯｜都把交通骨架視為都市形態的骨幹。',
          '空間策略差異：花園城市主張在外圍建立被永久綠帶包圍、限容 3.2 萬人的自給自足衛星新市鎮；TOD 則在既有都會軌道站周邊 500–800 m 適度提高容積與混合使用，把人流留在步行與捷運圈內｜前者為分散式新鎮，後者為集約式節點。',
          '台灣現況應用：地狹人稠且高齡化下，台灣更需結合 TOD 高可及性與微氣候綠網，減少長者外出對私人運具的依賴｜都市理論須隨人口結構調整。',
        ],
        '兩者皆以軌道串聯抗都市蔓延；花園城市採外圍綠帶衛星鎮，TOD 採捷運站周邊步行圈高密度混合使用。',
      ),
      checks: [],
    },
  },
  geography: {
    'environment-terrain': {
      practice: pr(
        '一張 1:5000 地形圖（等高距 5 m）上，甲坡道圖上水平長 2 cm 跨過 4 條等高距（上升 20 m）；乙坡道圖上水平長 4 cm 同樣上升 20 m。求兩者實際坡度百分比並判斷何者陡峭。',
        [
          '換算實際水平距離：甲坡 2 cm × 5000 = 100 m；乙坡 4 cm × 5000 = 200 m｜先乘比例尺分母換為實地公尺。',
          '計算坡度（高差 ÷ 水平距）：甲坡 20 ÷ 100 = 20%；乙坡 20 ÷ 200 = 10%｜等高線越密集（水平距越短），坡度越陡。',
          '山坡地開發提醒：台灣山坡地建築法規對坡度超過 30% 之土地多限制開發為建築基地｜等高線判讀直接決定基地可開發範圍。',
        ],
        '甲坡 20% 較陡，乙坡 10% 較緩（等高線越密坡度越陡）。',
      ),
      checks: [['2*5000/100', 100], ['20/100*100', 20], ['20/200*100', 10]],
    },
    'climate-environment': {
      practice: pr(
        '台北約位於北緯 25°N。計算夏至（太陽直射 23.5°N）與冬至（太陽直射 23.5°S）正午太陽高度角 α，並說明建築南向水平遮陽板為何能「夏遮陽、冬進光」。',
        [
          '套用正午太陽高度角公式 α = 90° − |當地緯度 − 太陽直射緯度|：夏至 α = 90° − |25 − 23.5| = 88.5°（近乎天頂直射）｜夏季正午太陽極高。',
          '冬至 α = 90° − |25 − (−23.5)| = 90° − 48.5° = 41.5°（斜射入室）｜冬季正午太陽偏南且仰角大幅壓低。',
          '建築應用：南向窗上方出挑適度深度的水平遮陽板，可擋住高仰角夏陽減少空調負荷，卻不擋 41.5° 低仰角冬陽入室採暖採光｜東西向因低仰角斜曬則應改設垂直遮陽百葉。',
        ],
        '夏至正午 88.5°、冬至正午 41.5°；南向水平深遮陽可藉仰角差達成夏擋冬迎。',
      ),
      checks: [['90-abs(25-23.5)', 88.5], ['90-abs(25+23.5)', 41.5]],
    },
    'population-urban': {
      practice: pr(
        '某行政區總人口 100000 人：0–14 歲幼年人口 12000 人、15–64 歲壯年人口 66000 人、65 歲以上老年人口 22000 人。計算老年人口比例與老化指數，並判定其高齡社會分級。',
        [
          '老年人口比例 = 22000 ÷ 100000 × 100% = 22.0%｜依世界衛生組織定義，≥ 7% 高齡化、≥ 14% 高齡、≥ 20% 超高齡社會。',
          '老化指數 = (老年人口 ÷ 幼年人口) × 100% = (22000 ÷ 12000) × 100% ≈ 183.3%｜超過 100% 表示銀髮族人數已超越孩童。',
          '空間規劃意涵：屬「超高齡社會」，都市更新與公共設施須優先轉型為無障礙步行系統、日照中心與全齡通用住宅｜人口指標直接牽動建築需求結構。',
        ],
        '老年比例 22.0%（超高齡社會），老化指數約 183.3%。',
      ),
      checks: [['22000/100000*100', 22], ['22000/12000*100', 183.3]],
    },
    'regional-development': {
      practice: pr(
        '比較「水泥熟料廠」與「預拌混凝土廠」依韋伯工業區位理論的設廠指向差異：為何水泥廠緊鄰東部石灰岩礦區，預拌廠卻多設在都會建築工地 30–60 分鐘車程內？',
        [
          '水泥熟料廠屬「原料指向」：每生產 1 噸熟料約需 1.5 噸石灰石（失重原料），設於礦區旁可大幅節省笨重原石運費｜原料失重比高者往產地靠攏。',
          '預拌混凝土廠屬「市場指向」：拌合後須在初凝前（約 60–90 分鐘內）送達工地澆置，屬高度易變質且須即時交付之產品｜時間限制壓倒運費成為首要選址條件。',
          '供應鏈協同：熟料磨粉後由散裝水泥車或海運集中送往都會儲倉，再由在地預拌廠搭配骨材即時出貨｜同一條建材鏈上下游區位邏輯截然不同。',
        ],
        '水泥廠失重高屬原料指向（近石灰石礦區）；預拌廠受初凝時限屬市場指向（近都會工地）。',
      ),
      checks: [],
    },
    'environmental-issues': {
      practice: pr(
        '一座建築基地面積 2000 m²，法規要求暴雨時每平方公尺基地至少滯洪 0.05 m³。求最小滯洪池有效容積，並舉出兩項基地保水（LID）減量工法。',
        [
          '計算最小滯洪容積 = 2000 × 0.05 = 100 m³（相當於長 10 m × 寬 5 m × 有效水深 2 m 之地下儲水箱）｜先算清法定最低蓄水體積才能配置地下室空間。',
          'LID 低衝擊開發工法：例如「透水鋪面配碎石滲透儲水層」、「雨水花園／下凹式植生滯洪綠帶」與「綠屋頂」｜讓雨水就地入滲滯留而非全數排入下水道。',
          '防災減碳雙效：滯洪池可削平都市洪峰避免淹水，貯存雨水過濾後還可供澆灌與沖廁節水｜把治水負擔轉化為水資源資產。',
        ],
        '最小滯洪容積 100 m³；可搭配透水鋪面、下凹式雨水花園或綠屋頂等 LID 工法。',
      ),
      checks: [['2000*0.05', 100]],
    },
    gis: {
      practice: pr(
        '規劃新消防分隊基地時，同時需要「距離活動斷層帶 500 m 外」、「5 分鐘車程覆蓋最多老舊木造街區」與「排除淹水潛勢區」三個條件。分別應運用哪三項 GIS 空間分析功能？',
        [
          '距離斷層 500 m 外：對斷層線圖層作「環域分析（Buffer）」產生 500 m 禁建帶並排除｜環域分析專門處理距離管制範圍。',
          '5 分鐘救災車程覆蓋：在道路向量圖上套用速限與單行道權重執行「網路分析（Network Analysis／服務區分析）」｜不可用直線圓半徑取代真實路網時間。',
          '整合排除淹水區與斷層帶：以「疊圖分析（Overlay）」交集多張圖層，篩出同時滿足安全與時效之候選基地｜多準則選址標準流程為環域→路網→疊圖。',
        ],
        '依序運用環域分析（斷層退縮）、網路分析（5 分鐘車程服務區）與疊圖分析（多條件交集）。',
      ),
      checks: [],
    },
  },
  civics: {
    'citizenship-community': {
      practice: pr(
        '某舊市場改建為青年社會住宅附設托嬰中心，附近少數居民憂心車流與房價而反對。設計團隊如何透過參與式設計與公共利益溝通，將鄰避（NIMBY）轉化為迎鄰（YIMBY）？',
        [
          '釐清反對焦點：居民真正擔心的往往是停車外溢、施工噪音與缺乏回饋，而非單純反對年輕住戶｜先同理具體生活顧慮才對症下藥。',
          '導入參與式工作坊：邀請在地里民共同討論一樓開放空間、地下增設鄰里共享停車位、保留市場攤位與托嬰／長照日照優先名額｜讓周邊居民成為新設施的直接受益者。',
          '建立公開監督機制：公告交通影響評估與施工減噪時段，落實審議式民主與居住權空間正義｜透明共享是化解鄰避的關鍵。',
        ],
        '透過參與式工作坊回應交通與施工顧慮，並以共享開放空間、停車與托嬰長照回饋將鄰避轉為迎鄰。',
      ),
      checks: [],
    },
    'law-life': {
      practice: pr(
        '社區大樓頂樓漏水，頂樓住戶認為應由全體管委會公共基金修繕，低樓層住戶卻覺得那是頂樓自家事。依《公寓大廈管理條例》區分專有與共用部分，判定責任歸屬與決議程序。',
        [
          '界定法律屬性：依條例規定，建築物主體結構、外牆與屋頂平台屬全體區分所有權人「共用部分」，並非頂樓住戶單獨專有｜漏水原因若屬屋頂防水層自然老化，即屬共用部分修繕。',
          '費用歸屬：原則由社區公共基金支出或全體區分所有權人按應有部分比例分擔；僅當漏水係因頂樓住戶私自違建敲鑿所致，才由該可歸責住戶自負｜先查明成因再依歸責分工。',
          '社區自治程序：重大修繕經管理委員會或區分所有權人會議依規約決議執行，不可由單方私自變更屋頂構造｜熟知條例可預防多數鄰里裝修糾紛。',
        ],
        '屋頂平台屬共用部分，自然老化漏水由公共基金或全體分擔；若因特定住戶私改破壞則由該住戶負責。',
      ),
      checks: [],
    },
    'economy-sustainability': {
      practice: pr(
        '某廠商比較外牆方案：標準方案建造成本台幣 200 萬元、每年冷氣電費 30 萬元；節能外遮陽方案建造成本台幣 260 萬元、每年冷氣電費 18 萬元。計算多投入的 60 萬元幾年回收，並以機會成本概念解讀。',
        [
          '計算年節省電費 = 30 − 18 = 12 萬元／年；增量建造成本 = 260 − 200 = 60 萬元｜生命週期成本（LCC）須合併初設費與營運費。',
          '簡單回收年限 = 60 ÷ 12 = 5 年｜在建築 40–50 年壽命中，第 6 年起每年淨省 12 萬元且持續減碳。',
          '外部成本與碳費視角：若未來納入碳費或電價調漲，節能方案回收期將進一步縮短，只看最低發包價反會造成長期總成本最高｜破除只比初始造價的短視迷思。',
        ],
        '年省 12 萬元，5 年即可回收多投入之 60 萬元，長期生命週期總成本更低。',
      ),
      checks: [['30-18', 12], ['60/12', 5]],
    },
    'society-culture': {
      practice: pr(
        '改造老舊社區活動中心入口時，原設計僅保留正門台階，將輪椅斜坡藏到堆滿雜物的後門。從「通用設計（Universal Design）」公平使用原則批判此設計並提出改善方案。',
        [
          '核心原則檢核：通用設計第一原則「公平使用」強調避免隔離或標籤化任何使用者；把輪椅、推嬰兒車家長趕到後門即構成空間排除｜無障礙不該是事後補貼的次等通道。',
          '友善改善方案：將正門入口整合為緩坡道（坡度 ≤ 1:12）配平緩大踏面台階與雙層扶手，使長者、輪椅族、推車家長與一般人共享同一處體面正門入口｜一個好的緩坡對所有人都更省力安全。',
          '細節延伸：同步設置自動門或輕推門把、防滑鋪面與清晰高對比導視牌｜真正落實全齡共融空間。',
        ],
        '後門斜坡違背通用設計「公平使用」並造成隔離；應於正門整合 ≤ 1:12 緩坡道與防滑扶手供全齡共享。',
      ),
      checks: [],
    },
    'labor-ethics': {
      practice: pr(
        '工地 3 公尺高鷹架作業缺乏護欄，包商主張「給工人戴安全帽就好，省時又省錢」。依《職業安全衛生法》與「危害控制層級」反駁此說法並列出正確防護優先順序。',
        [
          '法規底線：高度 2 公尺以上高處作業屬法定墜落危害，雇主必須優先設置護欄、護蓋或安全網等集體防墜設施，不得僅以個人安全帽搪塞｜安全帽只能減緩物體飛落撞擊，無法阻止人員墜落。',
          '危害控制層級（由最有效至最後防線）：消除／取代（地面預組吊裝）→ 工程控制（堅固護欄、安全網）→ 管理控制（作業許可與教育訓練）→ 個人防護具 PPE（背負式安全帶配母索）｜PPE 永遠是最後一道防線而非唯一手段。',
          '職業倫理：專任工程人員與監造發現立即危險應依法要求停工改善，絕不向趕工壓力妥協｜人命安全沒有折衷空間。',
        ],
        '2 m 以上必優先採地面預組與護欄安全網等工程控制，再輔以安全帶與安全帽，絕不能只靠 PPE 替代防墜設施。',
      ),
      checks: [],
    },
    'environment-policy': {
      practice: pr(
        '台灣推動「2050 淨零建築路徑」採公有新建建築率先達到建築能效 1 級或近零碳（1+ 級），再逐步擴大至民間新建與既有建築。解釋此政策結合「資訊揭露標示（BERS）」如何同時引導供給端與需求端減碳。',
        [
          '公部門示範帶動供給端：公有建築先行採購高效空調、外殼隔熱與綠建材，創造穩定市場規模以壓低低碳技術成本｜先養大產業鏈再推向民間阻力較小。',
          'BERS 能效標示解決資訊不對稱：讓購屋與租屋者清楚看見建物耗能分級，形成市場綠色溢價，促使建商主動優化設計｜透明標章讓節能效益可被市場定價。',
          '補齊既有建築：新建案僅佔總存量一小部分，唯有同步補助既有老屋隔熱換窗與設備汰換，才能真正達成 2050 淨零目標｜新舊並重是政策成敗關鍵。',
        ],
        '公有建築先行拉動低碳供應鏈，搭配 BERS 能效揭露引導市場定價，並須同步補助既有建築節能改造。',
      ),
      checks: [],
    },
  },
  extensions: {
    'construction-methods': {
      practice: pr(
        '一層 RC 樓板與大梁澆置混凝土前進行現場自主檢查，列出 4 項最不可遺漏的「封模前／澆置前」檢核重點。',
        [
          '結構配筋檢核：① 核對主筋號數、支數、箍筋彎鉤 135° 與搭接位置（避開最大彎矩區）；② 檢查墊塊保護層厚度是否符合規範（梁柱一般 ≥ 4 cm、樓板 ≥ 2 cm）｜混凝土一灌下去鋼筋再也看不到。',
          '模板與預埋檢核：③ 檢核模板支撐垂直度、斜撐緊固度與底板清潔澆水潤濕；④ 確認水電管線與穿梁套管位置避開柱梁接頭核心區並固定防浮動｜漏埋套管日後打鑿將重創結構。',
          '材料進場檢核：預拌車抵場檢核出廠時間、坍度試驗、氯離子含量並製作標準抗壓圓柱試體｜完整紀錄是品質追溯依據。',
        ],
        '必檢：① 鋼筋號數彎鉤與保護層墊塊、② 模板支撐與清潔、③ 機電預埋套管避開核心區、④ 進場坍度與氯離子試驗。',
      ),
      checks: [],
    },
    'spatial-design': {
      practice: pr(
        '設計一座供輪椅使用者通行的無障礙坡道，高差為 60 cm，依台灣無障礙規範最大坡度 1:12 計算最小水平投影長度，並說明超過 75 cm 高差時應增設什麼設施。',
        [
          '計算最小水平投影長 = 高差 × 12 = 60 × 12 = 720 cm = 7.20 m｜坡度 1:12 表示每上升 1 cm 至少需要 12 cm 水平長度。',
          '平台與淨寬規範：坡道淨寬至少 90 cm（雙向會車宜 150 cm），起點與終點各設 ≥ 150 × 150 cm 平坦緩衝平台，且高差每超過 75 cm 須於中途加設平坦休息平台｜緩衝平台讓輪椅能安全轉向與剎停。',
          '安全附屬設施：兩側設雙層連續扶手（約 75 cm 與 85 cm）及 5 cm 高輪緣防護，鋪面須止滑｜細節決定輪椅族是否敢獨自使用。',
        ],
        '最小水平投影長 7.20 m（720 cm）；高差逾 75 cm 須增設平坦中途休息平台並配雙側扶手與止滑鋪面。',
      ),
      checks: [['60*12/100', 7.2]],
    },
    'cad-bim': {
      practice: pr(
        '在 Revit 建立建築門元件族群（Family）時，要決定「門寬與門高」以及「門扇編號與開啟方向備註」分別設為「類型參數（Type）」還是「實例參數（Instance）」。如何正確區分？',
        [
          '類型參數（Type）：修改一次會讓同型號所有門同步改變，適合用來定義標準規格如「D1 型木門：寬 90 cm × 高 210 cm、防火時效 1 小時」｜避免逐扇修改出錯並直接對應門窗表規格。',
          '實例參數（Instance）：僅影響單獨被選中的那一扇門，適合記錄逐戶不同的「門牌編號、樓層別、鎖具特殊備註」｜保留個別物件的獨立屬性。',
          '設計原則：先用類型參數管住設計標準化，再用實例參數承接個別位置差異｜正確分層讓數量明細表自動保持精準。',
        ],
        '門寬高與防火等級設為類型參數（Type）；單門編號與個別備註設為實例參數（Instance）。',
      ),
      checks: [],
    },
    'parametric-design-and-ai-assisted-competition': {
      practice: pr(
        '競圖團隊先用生成式 AI 快速發想 10 張外牆立面草圖，接著在 Grasshopper 建置日照遮陽百葉參數模型。說明如何守住「揭露、查證、可重現」三界線，避免 AI 圖片成為無法施工的空殼？',
        [
          '查證與轉譯：絕不把 AI 生成圖直接充當最終圖面；須將視覺靈感拆解為真實結構柱網、合理樓層高、法規建蔽容積與可製造幾何｜AI 不懂結構力學與建築法規，人腦與參數模型才是把關者。',
          '可重現驗證：用 Grasshopper 綁定真實太陽軌跡與日射分析數據自動驅動百葉角度，使造型背後具備可量化的節能證據｜每個造型決策都能用圖面與數據說服評審。',
          '誠實揭露：於作品集註記 AI 僅用於前期概念視覺探索，所有平立剖、模型與性能模擬均由團隊獨立建構｜符合學術與競圖倫理規範。',
        ],
        'AI 僅限前期發想並誠實揭露，須經法規與結構查證後，以 Grasshopper 參數與性能數據重建可施工圖面。',
      ),
      checks: [],
    },
    'portfolio-models': {
      practice: pr(
        '製作 1:100 基地與建築剖面實體模型並拍攝作品集照片時，如何選擇板材、打光方向與相機視角，讓模型照具備真實建築空間尺度感而非玩具感？',
        [
          '選材克制統一：全模以 2–3 種低飽和材質對比（例如飛機木／椴木表基地、白卡或灰紙板表牆體、薄壓克力表玻璃），避免五顏六色塑膠感｜低彩度單色系最能凸顯量體光影層次。',
          '單一主光源打光：以一盞低角度聚光燈模擬真實陽光（搭配柔光反光板補暗部），拉出清晰屋簷與中庭投影｜多方向雜光會把空間立體感洗平。',
          '人眼低視角拍攝：將鏡頭壓低至模型 1:100 人眼高度（距模型地面約 1.5–1.8 cm）並縮光圈增加景深，放入正確比例之人物剪影｜人眼視角加尺度人能瞬間建立真實空間感。',
        ],
        '採低飽和統一材質、單一斜角主光拉出清晰陰影，並以 1:100 人眼高度低機位加尺度人拍攝。',
      ),
      checks: [],
    },
    'portfolio-and-design-discourse': {
      practice: pr(
        '甄試評圖簡報僅有 5 分鐘，評審追問「你的中庭在夏天西曬時會不會太熱？」示範如何用「承認限制 → 提出空間／構造對策 → 引用分析依據」三步結構穩健答辯。',
        [
          '第一步坦然承接：簡短肯定問題切中要害（「確實，本基地西南側午後日射強烈，這是我們在環境分析時重點處理的課題」）｜防禦式硬拗最容易扣分，專業設計師敢面對限制。',
          '第二步指圖給對策：直接指著剖面圖說明已配置深出挑遮陽格柵、中庭水池植栽降溫與屋頂高窗熱壓拔風｜讓回應回到實體空間與構造，而非空口說會開冷氣。',
          '第三步謙虛延伸：補充若進入細部設計可進一步導入模擬檢核百葉傾角與開窗率｜展現持續修正的工程設計思維。',
        ],
        '先承認西曬課題，接著指著剖面說明遮陽、植栽與高窗拔風對策，最後補充細設可再以模擬優化。',
      ),
      checks: [],
    },
    certification: {
      practice: pr(
        '準備「建築製圖應用乙級電繪術科（4 小時）」時，考題要求完成多張平立剖與詳圖並依比例出圖。規劃 4 小時黃金分段配速策略，避免最後 10 分鐘來不及出圖而整張零分。',
        [
          '前 20 分鐘打底：詳讀題目條件、建立標準圖層／線寬 CTB／標註與文字樣式，並畫出準確結構軸線網｜前 20 分鐘把骨架與樣式立好，後面速度翻倍且不出圖錯誤。',
          '中段 170 分鐘分圖推進：依配分比重依序完成平面（含門窗表尺寸）→ 立面與剖面（對齊軸線高程投影）→ 樓梯與構造詳圖，每完成一張即刻存檔｜運用圖塊與對齊參考線減少重畫。',
          '最後 50 分鐘留給版面配置與出圖檢查：進入圖紙空間設視埠比例、套標題欄圖框、核對文字比例與線寬預覽、完成列印交卷｜留足 50 分鐘出圖緩衝才能確保所有圖面穩穩入袋。',
        ],
        '20 分建圖層軸網 → 170 分依序完稿平立剖詳圖並勤存檔 → 留最後 50 分專注視埠配置與出圖檢查（合計 240 分鐘）。',
      ),
      checks: [['20+170+50', 240]],
    },
  },
};
