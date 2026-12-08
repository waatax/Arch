export const officialExamArchiveUrl = 'https://www.tcte.edu.tw/index.php?mod=TVETest/down_exam4y';

export const chineseWriting = [
  { year: 115, page: 12, task: '物品價值如何隨時間改變', method: '以同一物品串起兩個階段，寫出變化的原因、經過與看法。讀原題雷達圖，至少採用一個向度，並依題本題名寫作。', check: '檢查取材是否為物品，以及段落是否寫出真正的變化。' },
  { year: 114, page: 12, task: '人際邊界', method: '以一次界線受挑戰的經驗或見聞為例，交代雙方如何理解界線，再寫出自己的感受與調整。', check: '檢查反思能否回扣事件中的具體行為。' },
  { year: 113, page: 12, task: '親手投入與 IKEA 效應', method: '先讀與第 37–38 題共用的引文。用一段親手設計、製作或執行的事例，說明投入如何影響評價，寫出可能的正面或負面效果與反思。', check: '檢查是否交代「投入」與「評價改變」之間的關係。' },
  { year: 112, page: 12, task: '選項多帶來的自由或負擔', method: '依題本題名寫作。可採單一立場或討論兩面，選一項熟悉的決策，說明選項數目如何影響比較與最後選擇。', check: '檢查案例是否支持所選立場，以及結尾有無回應問題。' },
  { year: 111, page: 12, task: '心眼與待人處事', method: '從經驗或見聞中挑一件事，說清自己的判準，例如留心風險與刻意算計的差別，交代後果和反思。', check: '檢查事件、判斷與反思是否連在一起。' },
] as const;

export const englishWritten = [
  { year: 115, page: 11, fill: 'reach / minutes', fillTip: 'managed to 後接原形。91 大於一，時間單位用複數。', reorder: '先找 The police officer 和 reported that，再讓 who 子句緊跟 expert。確認 was made by AI 是 that 子句的述語。', translation: 'All forms of life should be respected and must have basic rights.', translationTip: '保留 should 和 must 的強度差異。前半用被動語態，後半用 have basic rights。' },
  { year: 114, page: 11, fill: 'concerts / sold', fillTip: 'three 對應複數。were 後接 sold，構成被動的 sold out。', reorder: '用 Knives or scissors 當主詞，接 are。as 子句補原因，the cutting of 後接被切斷的對象。', translation: 'If you get a call from an unknown number, do not answer it until you know who is calling.', translationTip: 'If 子句交代來電條件，祈使句用 do not。until 交代何時才可接聽。' },
  { year: 113, page: 11, fill: 'prefer / wallet', fillTip: 'Would you 後用原形，an electronic 後找單數可數名詞。', reorder: '先合併 It is good 與 to see that，再組出 that 子句的主詞、動詞及 work on 後的動名詞片語。', translation: 'Some experts say that this year will be hotter and more humid than last year.', translationTip: 'hotter 與 more humid 並列，兩者共用後面的比較基準。' },
  { year: 112, page: 10, fill: 'laundry / separate', fillTip: 'do the laundry 是固定搭配。should 後接原形 separate。', reorder: '先組成 The research team was formed。to find out 說明成立目的，how to deal with 再接要處理的問題。', translation: 'Many clubs encourage their members to recycle plastic bags.', translationTip: '使用 encourage + 人 + to + 原形動詞。用 their 指回 clubs。' },
  { year: 111, page: 9, fill: 'mission / positive', fillTip: 'This 與 is 搭配單數名詞。attitude 前要形容詞。', reorder: 'Many scientists 是主詞，are conducting research 為述語。用 to stop 說明目的，the spread of 後接擴散的事物。', translation: 'Hiking and camping are two very popular outdoor activities.', translationTip: '兩項活動並列用 are。two 後的名詞也要用複數。' },
] as const;
