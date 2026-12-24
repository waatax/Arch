import { ex, pack, pr, trap, type DeepeningMap } from './types';

export const chineseDeepening: DeepeningMap = {
  'classical-literature': pack(
    [
      trap('倒裝句照字面順序讀', '「何陋之有」是「為什麼有簡陋」的意思。', '這是賓語前置的倒裝句，還原後是「有何陋」，意思是「有什麼簡陋的呢」。看到「何……之有」，先把後面的動詞搬回前面。'),
      trap('漏看被省略的主詞', '〈桃花源記〉「便要還家，設酒殺雞作食」，都是漁人做的。', '文言常省略主詞。邀請漁人回家、殺雞備酒的是村人。每換一個動作，就問一次「是誰做的」。'),
    ],
    ex(
      '判斷下列三個「焉」的意思：(1)「積土成山，風雨興焉」(2)「不入虎穴，焉得虎子」(3)「三人行，必有我師焉」。',
      [
        '先看位置：(2) 在動詞「得」之前，(1)(3) 在句尾｜虛詞的位置會限制它的用法，先看位置可以刪掉一半的可能。',
        '(2) 代入「怎麼」：怎麼得到虎子，通順，是疑問副詞｜放在動詞前、句意為反問時，多作「怎麼、哪裡」。',
        '(1) 代入「於此」：風雨從這裡興起；(3) 必有我的老師在其中｜句尾的「焉」常兼有「於＋之」的意思，稱為兼詞。',
      ],
      '(1) 於此，從這裡；(2) 怎麼；(3) 於此，在其中。',
      '看到句尾就一律當成沒有意義的語氣詞。先試「於此」能不能代入。',
    ),
    [
      pr('〈赤壁賦〉「侶魚蝦而友麋鹿」的「侶」「友」原本是名詞，在這裡怎麼用？同樣用法的是「漁人甚異之」的哪個字？', ['句意為「以魚蝦為伴侶，以麋鹿為朋友」，名詞當動詞並帶有「把……當作」的意思，屬意動用法', '「異之」是「覺得這件事奇怪」，形容詞同樣作意動用'], '意動用法；「異」字。'),
      pr('把「居則曰：不吾知也」還原成白話語序，並翻譯。', ['否定句中代詞作賓語時，常放在動詞前', '還原為「不知吾也」'], '平常總說：（別人）不了解我啊。'),
    ],
  ),
  'modern-literature': pack(
    [
      trap('小說裡的「我」', '第一人稱小說的「我」就是作者本人。', '「我」是作者創造的敘事者，可能是孩子、罪犯，甚至一棟房子。答題時寫「敘事者認為」，不要寫「作者認為」。'),
      trap('讀詩一定要找出唯一答案', '現代詩每個意象都只有一個標準解釋。', '詩允許多種解讀，但每種解讀都要有詩句作為根據。選擇題選的是「最有文本支持」的一項，不是最有想像力的一項。'),
    ],
    ex(
      '閱讀短文並判斷敘事觀點：「我在這條巷子站了六十年。那個男孩每天放學都把書包掛在我的鐵窗上。後來他拖著行李箱離開，沒有回頭；我想，他是怕我看見他哭。」敘事者是誰？這樣寫有什麼效果？',
      [
        '「站了六十年」「我的鐵窗」指出敘事者是一棟老屋｜先找無法用人類解釋的細節。',
        '老屋只看得到男孩的動作，看不到他的心，所以用「我想」｜這是第一人稱的限制：只能知道自己所見與推測。',
        '房子不能離開，形成「留下的」與「離去的」對比｜觀點的選擇要連到情感，不能只寫出名稱。',
      ],
      '敘事者是老屋（擬人的第一人稱）；以不能移動的房子看人離開，襯出不捨，也讓讀者從旁觀動作體會男孩的情緒。',
      '判斷為「全知觀點」。敘事者用了「我想」，表示他並不確定男孩的心情。',
    ),
    [
      pr('配對題辭與場合：「琴瑟和鳴」「杏林春暖」「春風化雨」「音容宛在」；場合為醫院開業、結婚、老師榮退、喪禮。', ['琴瑟比喻夫妻；杏林代稱醫界', '春風化雨讚美教化；音容宛在用於哀悼'], '琴瑟和鳴配結婚；杏林春暖配醫院；春風化雨配老師；音容宛在配喪禮。'),
      pr('把「請於下週前盡快繳交相關資料」改成明確的通知文字，至少補上兩項資訊。', ['「盡快」「相關」讓讀者無法行動，要改成日期、文件名稱、繳交對象', '例如寫明截止時間與格式'], '參考：「請於 3 月 14 日（五）17:00 前，將施工計畫書紙本 1 份送至總務處。」'),
    ],
  ),
  linguistics: pack(
    [
      trap('轉化只有擬人', '轉化修辭就是把物寫成人。', '轉化包含擬人、擬物與形象化。「把憂愁打包寄走」是把抽象寫成具體物品；「他張牙舞爪地衝過來」是把人寫成動物。'),
      trap('句子長就是有層次', '句子越長、修飾語越多，表達越精確。', '長句容易缺主詞或前後不搭。先畫出「誰、做什麼」，修飾語拿掉後仍通順，才是健全的句子。'),
    ],
    ex(
      '修改病句並說明病因：(1)「由於連日大雨的原因，使工地停工了。」(2)「他的設計能力和經驗都很豐富。」(3)「這棟大樓的高度大約是 100 公尺左右。」',
      [
        '(1)「由於」與「的原因」重複，又有「由於……使……」造成缺少主詞；改為「連日大雨使工地停工」｜保留一個原因詞，並讓主詞清楚。',
        '(2)「經驗豐富」可以，「能力豐富」不搭配；改為「他的設計能力很強，經驗也很豐富」｜並列的兩個主詞，要分別與述語配對檢查。',
        '(3)「大約」與「左右」重複；改為「大約是 100 公尺」｜表示約略的詞只留一個。',
      ],
      '(1) 冗贅並缺主詞；(2) 搭配不當；(3) 冗贅。',
      '只憑語感說「怪怪的」，沒有指出是哪兩個詞重複或不搭。',
    ),
    [
      pr('判斷六書：山、刃、明、江。', ['「山」描繪外形，為象形；「刃」在刀上加一點標出位置，為指事', '「明」結合日與月，為會意；「江」由水表意、工表聲，為形聲'], '象形、指事、會意、形聲。'),
      pr('分辨詞的結構：葡萄、火車、開關、地震。', ['「葡萄」拆開沒有意義，為單純詞；「火車」前字修飾後字，為偏正', '「開關」兩字意義並列；「地震」前為主、後為述'], '單純詞、偏正、並列、主謂。'),
    ],
  ),
  'reading-comprehension': pack(
    [
      trap('把相關當成因果', '兩件事同時變多，所以一定是其中一件造成另一件。', '可能有共同原因，或只是巧合。冰淇淋銷量與溺水人數同時上升，是因為天氣熱。看到圖表，先問「有沒有第三個因素」。'),
      trap('用自己的常識代替文本', '選項內容符合事實，所以應該是答案。', '閱讀測驗問的是「根據本文」。即使敘述正確，文章沒有提到，仍不能選。每個選項都要能指出文中的依據。'),
    ],
    ex(
      '閱讀短文：「有人說，老街掛滿紅燈籠才有古早味。然而查閱舊照片會發現，這條街當年的夜晚幾乎一片漆黑。我們懷念的，往往不是過去的樣子，而是我們希望過去有的樣子。」作者的主張是什麼？下列何者最能反駁作者：(甲) 舊照片在白天拍攝 (乙) 紅燈籠價格便宜 (丙) 遊客很喜歡燈籠。',
      [
        '「有人說」引出要質疑的看法，「然而」之後才是作者的證據｜轉折詞後面通常是重點。',
        '最後一句由個案推到普遍：懷舊常是美化後的想像｜主旨在結論句，不在燈籠本身。',
        '作者的論據是「舊照片顯示夜晚漆黑」，(甲) 直接動搖這項證據｜有效的反駁要攻擊論據或推論，不是提出另一個話題。',
      ],
      '主張：懷舊常是對過去的美化想像；最能反駁的是 (甲)。',
      '選 (丙)。遊客喜歡燈籠與「過去是否真有燈籠」無關。',
    ),
    [
      pr('某校宣稱：「新圖書館啟用後，學生平均成績進步 5 分，可見圖書館提升成績。」提出兩個需要追問的問題。', ['考題難度是否相同？同一年是否還有其他措施？', '沒有新圖書館的學校是否也進步？'], '參考：追問試題難度是否相同，以及同期其他學校有沒有同樣進步。'),
      pr('文章依序寫：現在的空地、二十年前的菜市場、最後又回到空地上。這是哪一種敘述方式？', ['由現在開始，中間回到過去，再回到現在', '以較大篇幅回溯過去，屬倒敘；若只短暫插入片段再繼續主線，則為插敘'], '倒敘。'),
    ],
  ),
  'writing-expression': pack(
    [
      trap('名言越多越好', '作文引用越多名人的話，分數越高。', '引用只是配角。引完要說明它與你的經驗或論點有什麼關係；記不清出處時，用自己的話寫比亂引好。'),
      trap('形容詞堆出感情', '寫「非常非常感動」就能讓讀者感動。', '感動要靠細節。寫出看得見、聽得見的動作，讓讀者自己得出結論，例如「他把安全帽轉了兩圈，才開口說話」。'),
    ],
    ex(
      '把「實習很辛苦，但我學到很多」改寫成 80 字左右、有畫面的段落。',
      [
        '選一個瞬間，不寫整個學期｜篇幅有限，一個場景比十個事件有力。',
        '寫出動作與數字：「第三次放樣，墨線還是差了兩公分」｜具體的失敗讓「辛苦」不必明說。',
        '寫出轉變：「師傅沒有罵人，只把捲尺翻過來，指著尺頭磨掉的那一小段」｜「學到很多」要落在一件能說清楚的事上。',
        '最後一句點出領悟，不喊口號｜讓讀者看到想法怎麼改變。',
      ],
      '參考：「第三次放樣，墨線還是差了兩公分。師傅沒有罵人，只把捲尺翻過來，指著尺頭磨掉的那一小段。那天我才知道，量錯的不一定是手，也可能是我從來沒懷疑過的工具。」',
      '在原句前後加上「真的」「非常」「一輩子難忘」，字數變多，內容沒有增加。',
    ),
    [
      pr('題目「慢」，以建築或工地經驗寫一句能帶出論點的開頭。', ['先給一個具體現象，再點出題旨', '避免用字典解釋「慢就是速度不快」開頭'], '參考：「混凝土要等二十八天才願意說出自己真正的強度，趕工的人聽不見。」'),
      pr('論點為「校園應保留老樹」。寫出一個反方理由，以及一句回應。', ['反方理由要合理，例如根系可能破壞步道', '回應要處理問題，而不是否定對方'], '參考：「老樹的根確實會頂起步道，但架高木棧道就能同時保住行走安全與樹蔭。」'),
    ],
  ),
  'cultural-knowledge': pack(
    [
      trap('二十四節氣依農曆而定', '清明、冬至每年國曆日期差很多，因為它們是農曆節日。', '節氣依太陽在黃道上的位置而定，所以每年國曆日期幾乎固定，前後只差一兩天。端午、中秋才是依農曆日期。'),
      trap('一個時辰是一小時', '古人說「等了兩個時辰」，就是等了兩小時。', '一天分十二時辰，一個時辰是現在的 2 小時，兩個時辰就是 4 小時。子時由晚上 11 點開始，跨過午夜。'),
    ],
    ex(
      '不查表，推算西元 2026 年與 2030 年的干支。',
      [
        '西元 4 年為甲子年，所以先減 4：2026 − 4 = 2022｜把起點對齊到「甲子」，餘數就能從 0 數起。',
        '天干看除以 10 的餘數：2022 ÷ 10 餘 2，甲、乙、丙，得「丙」｜餘 0 是甲，餘 1 是乙，依此類推。',
        '地支看除以 12 的餘數：2022 ÷ 12 餘 6，由子數到第 7 個，得「午」｜2026 為丙午年，生肖屬馬，可以驗算。',
        '2030 − 4 = 2026，餘 6 與餘 10，得庚戌｜往後推 4 年，天干、地支也各往後 4 位，結果一致。',
      ],
      '2026 年丙午；2030 年庚戌。',
      '餘數 2 當成第 2 個「乙」。餘數由 0 開始算，要再往後一位。',
    ),
    [
      pr('古文說「戌時抵家」，大約是現在幾點？', ['子時由 23 點起，每個時辰 2 小時', '戌是第 11 個：19 點到 21 點'], '晚上 7 點到 9 點。'),
      pr('農曆每月十五與初一，古人分別稱作什麼？「既望」是哪一天？', ['初一為朔，十五為望', '「既」是已經過了，既望就是十六'], '望、朔；既望為十六日。'),
    ],
    [['(2026-4)%10', 2], ['(2026-4)%12', 6], ['(2030-4)%12', 10]],
  ),
};

export const englishDeepening: DeepeningMap = {
  'vocabulary-phrases': pack(
    [
      trap('borrow 與 lend', '"Can you borrow me a ruler?" 是「你可以借我尺嗎」。', 'borrow 是「借入」，lend 是「借出」。要別人把東西借給你，應說 "Can you lend me a ruler?" 或 "Can I borrow your ruler?"'),
      trap('片語動詞的代名詞位置', '"Turn off it." 是正確的。', '代名詞必須放在中間："Turn it off." 若受詞是名詞，兩種都可以："Turn off the light." / "Turn the light off."'),
    ],
    ex(
      'Choose the best word: The meeting has been put _____ until Friday because the manager is ill. (A) on (B) off (C) out (D) up',
      [
        '先看意思：經理生病，會議延到週五｜until Friday 是關鍵線索，表示時間往後移。',
        'put off 表示「延後」｜片語動詞的意思不等於兩個字相加，要整組記。',
        '排除其他選項：put on 穿上、put out 撲滅、put up 搭建或張貼｜逐一代入，確認只有一個說得通。',
      ],
      '(B) off',
      '看到「開會」就想到 put on（舉辦），忽略了 until Friday。',
    ),
    [
      pr('用字首字尾推測：unpredictable 是什麼意思？拆成幾個部分？', ['un-（不）＋ predict（預測）＋ -able（能夠……的）', '字尾 -able 說明它是形容詞'], '「無法預測的」；三部分。'),
      pr('選字：We need to (rise / raise) the ceiling by 20 cm.', ['raise 是及物動詞，後面接受詞；rise 是不及物，主詞自己上升', '後面有受詞 the ceiling'], 'raise'),
    ],
  ),
  'grammar-patterns': pack(
    [
      trap('過去式與現在完成式', '"I have finished the drawing yesterday." 是正確的。', '有明確的過去時間點（yesterday、in 2020）就用過去式：I finished the drawing yesterday. 現在完成式說的是「到現在為止」，搭配 already、since、for。'),
      trap('stop 後面的動詞', 'stop to check 和 stop checking 意思一樣。', 'stop to check 是「停下來，去檢查」；stop checking 是「停止檢查」，意思正好相反。remember、forget 也有類似差別。'),
    ],
    ex(
      'Fill in the blanks: The workers _____ (work) on the roof since 8 a.m. When it _____ (start) to rain an hour ago, they _____ (cover) the materials at once.',
      [
        '第一格有 since 8 a.m.，而且動作持續到現在：have been working｜since 是現在完成（進行）式的訊號。',
        '第二格有 an hour ago，是明確的過去時間：started｜ago 永遠搭配過去式。',
        '第三格與下雨接連發生，都在過去：covered｜敘述過去依序發生的事，都用過去式。',
      ],
      'have been working; started; covered',
      '三格都用同一種時態。每一格都要各自找時間線索。',
    ),
    [
      pr('改錯：The information about the materials are on the desk.', ['主詞是 The information，不可數，視為單數', 'about the materials 只是修飾語'], 'are 改為 is。'),
      pr('改成被動語態：They will install the windows next week.', ['受詞 the windows 移到主詞', '未來式被動：will be ＋ 過去分詞'], 'The windows will be installed next week.'),
    ],
  ),
  'conversation-daily-use': pack(
    [
      trap('Would you mind 的回答', '"Would you mind closing the door?" 回答 "Yes" 表示願意。', 'mind 是「介意」，回答 Yes 等於「我介意」。願意幫忙時說 "Not at all." 或 "No problem."'),
      trap('把寒暄當成問卷', '別人說 "How\'s it going?" 就要詳細報告近況。', '這多半只是打招呼，簡短回 "Pretty good, and you?" 即可。對話題要選「符合情境功能」的回應，不是逐字回答。'),
    ],
    ex(
      'A: I\'m afraid the elevator is out of order. B: _____ A: They are at the end of the hall, next to the restrooms. 選出 B 的話：(A) How long will it take? (B) Where are the stairs, then? (C) Who fixed it? (D) What floor are you on?',
      [
        '先看空格後的回答：They are at the end of the hall，是在說地點｜對話題要同時看前後，後一句的線索通常最強。',
        '回答用 They，問的東西是複數：stairs｜代名詞的單複數可以刪去錯誤選項。',
        '電梯壞了，改問樓梯在哪裡，情境合理｜最後把整段唸一遍確認。',
      ],
      '(B)',
      '只看到電梯故障就選 (A) 要多久，但後一句回答的是地點。',
    ),
    [
      pr('店員說 "Will that be for here or to go?" 你想外帶，怎麼回答？', ['for here 是內用，to go 是外帶', '加上 please 較有禮貌'], '"To go, please."'),
      pr('朋友邀你週六看展，但你要打工。用英文有禮貌地婉拒並提議改天。', ['先表達感謝或遺憾，再說原因，最後提替代方案', '避免只說 "No, I can\'t."'], '參考："I\'d love to, but I have to work this Saturday. How about Sunday?"'),
    ],
  ),
  'reading-comprehension': pack(
    [
      trap('絕對字眼', '選項寫 "All buildings must…"，文章提到建築，所以正確。', '選項出現 all、never、only、must 時，要回文章找是否真的這麼絕對。原文若寫 most 或 often，選項就錯了。'),
      trap('每個字都查懂才能答題', '有不認識的單字，就讀不懂整段。', '先看它在句中的角色。很多生字後面會有解釋、舉例或對比，如 "which means"、"such as"、"but"，不影響答題就跳過。'),
    ],
    ex(
      'Read: "Rooftop farms are becoming common in crowded cities. They keep buildings cooler and give residents fresh vegetables. However, soil is heavy, so an engineer should check the roof before any farm is built." What does the writer suggest people do first? (A) Buy vegetables (B) Have the roof checked (C) Move to a bigger city (D) Remove the soil',
      [
        '題目問 first，找表示先後的字：before any farm is built｜細節題先圈關鍵字，再回文章定位。',
        '原句是 an engineer should check the roof，選項改寫成 have the roof checked｜正確答案常是同義改寫，不是原字照抄。',
        '原因在前面：soil is heavy｜能說出理由，表示真的讀懂了句子的關係。',
      ],
      '(B)',
      '看到 soil 就選 (D)。文章說土很重，沒有說要移走。',
    ),
    [
      pr('Same passage. What does "They" in the second sentence refer to?', ['代名詞通常指前一句的複數名詞', '代入檢查：Rooftop farms keep buildings cooler，通順'], 'Rooftop farms'),
      pr('Same passage. Choose the best title: (A) How to Cook Vegetables (B) Rooftop Farms: Benefits and a Safety Check (C) Why Cities Are Crowded', ['標題要涵蓋全文：前半為好處，後半為注意事項', '(A)(C) 只碰到個別單字'], '(B)'),
    ],
  ),
  'vocabulary-professional': pack(
    [
      trap('cement 與 concrete', 'cement 和 concrete 都是「水泥」，可以互換。', 'cement 是水泥粉；concrete 是水泥、水、砂、石混合成的混凝土。"a cement truck" 是口語，正式文件應寫 "ready-mixed concrete truck"。'),
      trap('story 與 floor', '"The building has ten floors, and I live on the tenth story."', '說「共幾層」常用 story（a ten-story building，連字號時不加 s）；說「在第幾樓」用 floor（on the tenth floor）。'),
    ],
    ex(
      '依定義寫出單字：(1) a vertical member that carries loads down to the foundation (2) steel bars placed inside concrete (3) a temporary structure that workers stand on (4) a drawing that shows a vertical cut through a building',
      [
        '(1) vertical（垂直）＋ carries loads｜抓住方向：水平是 beam，垂直是 column。',
        '(2) steel bars inside concrete 是 rebar（reinforcing bar）｜定義中的位置與材料就是線索。',
        '(3) temporary、stand on 指 scaffold；(4) vertical cut 指 section｜cut 是關鍵：水平切是 plan，垂直切是 section，不切只看外觀是 elevation。',
      ],
      'column, rebar, scaffold, section',
      '(4) 寫成 elevation。立面圖看的是外觀，沒有切開。',
    ),
    [
      pr('選字：The (insulation / installation) in the wall keeps the room cool.', ['insulation 是隔熱材料；installation 是安裝', '句子說的是牆內使房間涼爽的東西'], 'insulation'),
      pr('把下列依「施工先後」排列：pour concrete, tie the rebar, excavate the site, remove the formwork', ['先開挖，再綁鋼筋、組模，然後澆置，最後拆模', 'formwork 是模板，混凝土硬化後才 remove'], 'excavate the site → tie the rebar → pour concrete → remove the formwork'),
    ],
  ),
  'grammar-clauses': pack(
    [
      trap('because 與 so 一起用', '"Because it rained, so we stopped working."', '英文的連接詞一個就夠：Because it rained, we stopped working. 或 It rained, so we stopped working. although 與 but 也不能同時使用。'),
      trap('whose 只能指人', '"a building whose roof is green" 是錯的，因為建築不是人。', 'whose 表示「……的」，人與物都能用。a building whose roof is green 完全正確，等於 a building with a green roof。'),
    ],
    ex(
      '合併句子：(1) The architect won a prize. (2) I talked to her yesterday. 用關係子句寫成一句；再把 "The house which was built in 1920 is now a museum." 減化。',
      [
        '兩句的共同對象是 the architect 與 her｜先找重複的人或物，才能用關係代名詞取代。',
        'her 是 talked to 的受詞：The architect whom I talked to yesterday won a prize.｜受格關係代名詞可省略；主要動詞仍是 won。',
        '減化：刪去 which was，保留過去分詞：The house built in 1920 is now a museum.｜房子是「被蓋」的，所以用過去分詞 built。',
      ],
      'The architect (whom) I talked to yesterday won a prize. / The house built in 1920 is now a museum.',
      '寫成 The architect whom I talked to her yesterday…，her 已被 whom 取代，不能再出現。',
    ),
    [
      pr('改錯：I don\'t know where is the emergency exit.', ['名詞子句用直述句語序：主詞在動詞前', 'where the emergency exit is'], 'I don\'t know where the emergency exit is.'),
      pr('選字：(Although / Despite) the heavy rain, the crew finished the work.', ['the heavy rain 是名詞片語，不是完整子句', 'Despite 接名詞；Although 接主詞加動詞'], 'Despite'),
    ],
  ),
  'reading-infographics': pack(
    [
      trap('倍數與增加多少', '"Sales increased by 50%" 等於變成原來的 50%。', 'increased by 50% 是「增加了 50%」，變成原來的 1.5 倍。increased to 50% 才是「增加到 50%」。介系詞決定答案。'),
      trap('折扣條件的小字', '海報寫 "Buy 2, get 1 free"，買兩件就付兩件的錢，拿到兩件。', '付 2 件的錢，總共拿到 3 件。看表單時還要找星號後面的條件，例如 "not valid on weekends"。'),
    ],
    ex(
      'Notice: "Tool Rental — Drill: 300 dollars/day; Ladder: 150 dollars/day. Rent for 3 days or more: 10% off. Deposit: 500 dollars (returned when tools come back undamaged)." Ken rents one drill and one ladder for 4 days and returns them in good condition. How much does he pay in the end?',
      [
        'One day: 300 + 150 = 450｜先把同一天的費用加總，減少計算次數。',
        'Four days: 450 × 4 = 1800; 10% off gives 1620｜4 days 符合 3 days or more 的條件。',
        'The deposit of 500 dollars is returned, so it is not a cost｜題目問 in the end，押金退還後不計入。',
      ],
      '1620 dollars',
      '把押金也算進去，得到 2120。那是他「一開始」要準備的金額。',
    ),
    [
      pr('Bus timetable: departs 08:10, 08:40, 09:10; the trip takes 35 minutes. The meeting starts at 09:20. Which is the latest bus Amy can take?', ['08:40 出發，09:15 抵達，來得及', '09:10 出發則 09:45 才到'], 'The 08:40 bus'),
      pr('Label: "Store below 25°C. Keep dry. Use within 6 months of opening." The can was opened on March 1. By when should it be used?', ['within 6 months of opening：開封後六個月內', '由 3 月 1 日起算到 9 月 1 日前後'], 'By about September 1'),
    ],
    [['(300+150)*4*0.9', 1620], ['1620+500', 2120]],
  ),
  'cloze-passage-structure': pack(
    [
      trap('however 前後的標點', '"The road was closed, however, we arrived on time."', 'however 是副詞，不能連接兩個句子。應寫成 "The road was closed. However, we arrived on time." 或用分號。能連接句子的是 but。'),
      trap('look forward to 的 to', 'to 後面一定接原形動詞。', 'look forward to、be used to、object to 的 to 是介系詞，後面要接名詞或 V-ing：look forward to seeing you。'),
    ],
    ex(
      'Fill in the blanks: Bamboo grows quickly and is easy to cut. ___1___, it is surprisingly strong. ___2___, it must be treated before use, ___3___ insects can damage it. 選項：because / However / In addition',
      [
        '第 1 格前後都是優點，用遞進：In addition｜先判斷前後兩句是同方向還是反方向。',
        '第 2 格由優點轉到限制：However｜「必須先處理」是缺點，方向相反。',
        '第 3 格後面是原因，且在句中連接兩個子句：because｜空格前是逗號、後面小寫，表示需要連接詞。',
      ],
      'In addition; However; because',
      '第 1 格填 However。strong 仍是優點，沒有轉折。',
    ),
    [
      pr('詞性判斷：The _____ of the bridge took three years. (construct / construction / constructive)', ['The 與 of 之間需要名詞', '-tion 為名詞字尾'], 'construction'),
      pr('選字：Not only the walls but also the roof _____ (need / needs) painting.', ['not only A but also B 的動詞與較近的 B 一致', 'the roof 為單數'], 'needs'),
    ],
  ),
  'grammar-mastery': pack(
    [
      trap('建議動詞後面的時態', '"The engineer suggested that he checks the beam."', 'suggest、recommend、insist（表要求）後面的 that 子句用原形動詞，省略了 should：suggested that he check the beam。'),
      trap('should have 的意思', '"You should have worn a helmet." 表示你有戴安全帽。', 'should have ＋ 過去分詞表示「當時應該做，但沒有做」，帶有責備或後悔。must have ＋ 過去分詞才是「當時一定……」。'),
    ],
    ex(
      '改寫：We didn\'t check the weather, so the concrete got wet. 用假設語氣寫成一句，再改成省略 if 的倒裝句。',
      [
        '這是過去的事實，要寫「與過去事實相反」｜先判斷時間，才能決定動詞形式。',
        'If 子句用 had ＋ 過去分詞，主要子句用 would have ＋ 過去分詞｜事實是「沒檢查、溼了」，假設要全部反過來。',
        'If we had checked the weather, the concrete would not have gotten wet.｜把否定變肯定、肯定變否定。',
        '倒裝：去掉 If，把 had 移到句首｜只有 had、were、should 可以這樣倒裝。',
      ],
      'If we had checked the weather, the concrete would not have gotten wet. / Had we checked the weather, the concrete would not have gotten wet.',
      '寫成 If we checked…, the concrete would not get wet，那是與「現在」事實相反。',
    ),
    [
      pr('用倒裝改寫：I have never seen such a tall crane.', ['否定副詞 Never 放句首', '助動詞 have 移到主詞前'], 'Never have I seen such a tall crane.'),
      pr('分詞構句：Because she was tired, she stopped drawing. 如何簡化？', ['兩子句主詞相同，刪去連接詞與主詞', 'was 改為 being，通常可省略'], '(Being) tired, she stopped drawing.'),
    ],
  ),
  'workplace-communication': pack(
    [
      trap('ASAP 與期限', 'Email 寫 "Please reply ASAP" 就夠清楚了。', '對方不知道你真正的期限，也可能覺得被催促。寫出日期與原因："Could you reply by Thursday noon? We need to order on Friday."'),
      trap('Dear 後面的稱呼', '寫給 David Chen，稱呼用 "Dear Mr. David,"。', 'Mr.、Ms. 後面接姓氏："Dear Mr. Chen,"。不知道對方偏好的稱謂時，用全名 "Dear David Chen," 最安全。'),
    ],
    ex(
      '你收到的磁磚有 20 箱破損（訂單 A-105，共 100 箱，今天送達）。寫一封簡短的英文信要求供應商在週五前補貨。',
      [
        '主旨寫明事件與編號："Damaged tiles – Order A-105"｜收件人不用打開信就知道要處理什麼。',
        '第一段說事實：時間、數量、狀況｜只寫可查證的事，附照片，不先指責。',
        '第二段說要求與期限："Could you send 20 replacement boxes by Friday?"｜一封信只有一個明確請求，最容易得到回覆。',
        '結尾提供聯絡方式並道謝｜保持專業語氣，有利於後續合作。',
      ],
      '參考："Dear Ms. Lin, We received Order A-105 today. Of the 100 boxes, 20 were damaged (photos attached). Could you please send 20 replacement boxes by Friday? Please call me if you have any questions. Thank you. Best regards, Kevin Wu"',
      '只寫 "Your tiles are bad!"，沒有訂單編號、數量與期限，對方無法處理。',
    ),
    [
      pr('電話中聽不清楚對方報的尺寸，用英文請他重複並確認。', ['先請對方重複，再複述一次數字', '數字最容易聽錯，如 fifteen 與 fifty'], '參考："Sorry, could you repeat the size? Is that fifteen, one-five, millimeters?"'),
      pr('把 "You made a mistake in the drawing." 改得更專業。', ['把焦點放在圖面，不放在人', '指出位置並提出請求'], '參考："There seems to be an error on page 3 of the drawing. Could you please check it?"'),
    ],
  ),
  'reading-advanced': pack(
    [
      trap('引用不等於贊成', '文章引用了某人的話，所以作者同意他。', '作者常先引用反方意見再反駁。看引用後面接的是 "indeed" 還是 "but this ignores…"，才能判斷立場。'),
      trap('推論題選最戲劇化的', '推論題的答案文章沒寫，所以可以大膽想像。', '推論必須由文中資訊「一步」得到。選項若要加上兩三個假設才成立，就太遠了。'),
    ],
    ex(
      'Read: "Supporters say the new stadium will create 2,000 jobs. They rarely mention that most of these jobs will disappear once construction ends. A city that builds for a single month of games may be paying for it for thirty years." What is the writer\'s attitude toward the stadium? (A) Enthusiastic (B) Doubtful (C) Neutral (D) Amused',
      [
        '第一句是支持者的說法，不是作者的｜Supporters say 是在轉述他人意見。',
        'rarely mention 暗示支持者隱瞞缺點｜用字帶有批評，不是中立的敘述。',
        '最後一句以 a single month 對比 thirty years，強調代價｜對比是表達立場的常見手法。',
      ],
      '(B) Doubtful',
      '因為有數字 2,000 就選 (C) 中立。數字出現在被質疑的說法裡。',
    ),
    [
      pr('Same passage. Which can be inferred? (A) Most of the jobs are temporary. (B) The city has no money. (C) The games will be canceled.', ['文中說大部分工作在施工結束後消失', '(B)(C) 都沒有依據'], '(A)'),
      pr('Fact or opinion? (1) The bridge is 320 meters long. (2) The bridge is the most beautiful in Asia.', ['(1) 可以測量查證', '(2) 「最美」是主觀評價'], '(1) fact; (2) opinion'),
    ],
  ),
  'translation-writing': pack(
    [
      trap('「有」一律翻成 have', '「工地有三台吊車」翻成 "The site has three cranes have there."', '表示「某處存在某物」用 There is / are："There are three cranes at the site." 不能再加 have。'),
      trap('「雖然……但是」', '"Although the plan is expensive, but it is safe."', '英文只留一個連接詞："Although the plan is expensive, it is safe." 中文成對出現的詞，翻譯時先刪掉一個。'),
    ],
    ex(
      '中譯英：「這棟去年完工的圖書館，是由一位年輕建築師設計的。」',
      [
        '找主要主詞與動詞：圖書館……被設計。The library was designed by a young architect.｜先寫出骨架，修飾語之後再加。',
        '「去年完工的」修飾圖書館，放在名詞後：which was completed last year｜中文修飾語在前，英文的子句在後。',
        '減化為 completed last year｜圖書館是「被完成」的，用過去分詞。',
        '檢查時態：last year 與設計都在過去，用 was｜最後檢查單複數、冠詞與時態。',
      ],
      'The library completed last year was designed by a young architect.',
      '寫成 "The library completed last year, it was designed by…"，同一句有兩個主詞，又沒有連接詞。',
    ),
    [
      pr('句子重組：so / the box / was / that / heavy / it / no one / lift / could / .', ['句型 so ＋ 形容詞 ＋ that ＋ 子句', '主詞 The box was so heavy，接 that no one could lift it'], 'The box was so heavy that no one could lift it.'),
      pr('中譯英：「你越早開始，就越不需要趕工。」', ['the ＋ 比較級……, the ＋ 比較級……', '不需要趕工可寫 the less you need to rush'], 'The earlier you start, the less you need to rush.'),
    ],
  ),
};
