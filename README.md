# Arch

Arch 是面向台灣高工建築科學生的開放學習平台，將四技二專統測準備、建築專業實作、台灣建築案例與本機優先的個人學習教練整合在同一條學習路徑。

目前版本是 **V10.1 Apex Mastery**（10.1.0），全站收錄 13 門學科與專業實習、120 個知識點主題、966 個核心觀念、925 道統測歷屆真題、8 大互動工程實驗室、34 套全期段考衝刺手冊與 66 幅純向量教學圖解庫；Android 發版、簽章與低記憶體驗收見 [`android/README.md`](./android/README.md)。

2026-12-08 完成 **三引擎跨階段學習架構改版**，融合《Ultralearning》（超速學習）、《馬斯克原理》（第一性原理、五步減法、白痴指數、並行推進）與《遊戲化實戰全書》（Octalysis 八角框架四階段旅程與白帽／黑帽節奏），全面升級架構、UI/UX、章節呈現次序與底層狀態邏輯：
- 新增 **[三引擎智慧學習中樞 (`/workbench`)](https://waatax.github.io/Arch/workbench/)**：整合五大教育階段適配（國小啟蒙至資格考作戰，嚴守國小／國中禁用黑帽倒數護欄）、Octalysis 四階段旅程、Bartle 四類玩家偏好與六大核心模組（後設學習三欄拆解與 ≥10% 課綱減法、5/25/50 分反拖延啟動計時與並行推進看板、直接實戰與核心高頻安全邊際儀表、火箭遙測錯因熱圖與限時微鑽研、問題本 SRS 與間隔複習、費曼白板術語跳躍偵測與即時遙測 AI Prompt 工作室）。
- 重排 **120 章教學頁內容次序**：導入頁頂「10% 後設學習與前向測試（Forward-Testing）」列、觀念卡三欄自動分類（概念／事實／程序）與一鍵轉存問題本、例題與實戰區「適度掙扎保護閥（Struggle Gate）」、無關自尊之火箭遙測真題回饋、文末「費曼直覺檢驗」，並將延伸影片分鏡與法規對照退至漸進式第五階段，且以實證勾選取代空洞點擊加分。
- 精簡首頁為「沙漠綠洲」單一最高槓桿行動駕駛艙（`ThreeEngineHomeCockpit`），導覽列以跨階段白帽膠囊取代焦慮連勝火苗，考場模擬器新增階段受控之「80% 過載壓力模式（Overkill）」。

2026-11-30 第二輪新增 **[考前回想挑戰](https://waatax.github.io/Arch/recall/)**，含 120 章閉卷回想、15 道進階遷移和 135 段原創解法。把上版的 966 則章節觀念、240 段情境教材及 90 段短課觀念作為基準，本輪以解法段落計增加 10.4%。考前建築所可分別保存多份考程，回想挑戰可直接使用目前考程的完整章節。教材範圍頁可輸入土木與建築群 32 筆審定本的技審字號定位版本。設計參考 [Karpicke 與 Bauernschmidt 的間隔回想實驗](https://learninglab.psych.purdue.edu/downloads/2011/2011_Karpicke_Bauernschmidt_JEPLMC.pdf)。

2026-11-30 新增 **[情境解題](https://waatax.github.io/Arch/scenarios/)**。120 章各加入新觀念解說、應用例解與可重練的原創挑戰，共 240 段新教材，相當於原有 966 個觀念的 24.8%。闖關徽章、錯題與到期回想會保存在目前的瀏覽器。**[教材版本與考試範圍](https://waatax.github.io/Arch/textbooks/)** 可核對國教院 115 學年度第 1 學期清冊中的 186 個出版社與冊次選項，按課本及老師公告找本站章節並加入考程。版本清冊用於辨認教材，課本篇目、順序及頁碼仍以實際用書為準。

2026-11-05 新增 **[考前建築所](https://waatax.github.io/Arch/study-studio/)**：30 個可獨立閱讀的觀念短課、90 段觀念、30 個推理圖解例題、30 張比較表、60 題原創檢核，以及段考／期中／期末／統測的範圍自選與固定起日考程。相較原有 120 個主題，教學頁單元數增加 25%（短課與完整章節分開呈現，並非教材字數增幅）。功能、來源與驗收紀錄見 [`docs/study-studio-release.md`](./docs/study-studio-release.md)。

2026-11-10 新增 **頂標加值包**：120 個主題各補上手寫觀念，核心觀念由 800 增為 960（+20%），每個新觀念附比較表與速記卡；教學頁底部的小測改為 272 題手寫「頂標挑戰」，答錯不扣分、可只重練錯題。數字、範圍與未驗證項目見 [`docs/topic-boosts-2026-11.md`](./docs/topic-boosts-2026-11.md)。

2026-11-23 新增 **教學影片課綱**：高工統測 126 集與大學建築系至建築師考證 24 集，共 150 集 1080p 影片的分集大綱與字幕生成腳本（`scripts/video/`）；總綱見 [`docs/architecture-video-curriculum-master.md`](./docs/architecture-video-curriculum-master.md)。影片檔本身不進 Git，也不放在 GitHub Pages。

**YouTube 連結更新流程**（手動上傳，程式只負責確認連結）：

1. 在 YouTube 手動上傳影片，標題以集數代碼開頭（例如 `MECH01 力的基本概念`），並加入公開播放清單 [ARCH 高工課程](https://www.youtube.com/playlist?list=PLOgJHtX1BDaQ)。
2. 執行 `python scripts/video/sync_youtube_links.py` 預覽變更；確認無誤後加上 `--write`，寫入 `apps/web/src/data/youtubeUploadedLinks.json`。
3. 提交並推送，GitHub Pages 重新部署後，`/videos` 與各主題頁即顯示該集播放器與連結。

播放清單中找不到的集數預設保留原連結；確定要移除時才加 `--prune`。

## 目前已有

- Next.js 靜態網站骨架，可部署至 GitHub Pages。
- **建築之路 (`/pathway`)**：大學 5 年制建築學士 (B.Arch) 10 學期完整課綱、8 大核心領域教學、評圖文化生存指南與高工銜接攻略。
- 統測共同科目、專業科目（一／二）與建築科延伸課程入口（13 科 120 主題）。
- **闖關學習 (`/learn`)**：Duolingo 式每日闖關，依 108 課綱《土木與建築群課程手冊》表 2-2／2-3 排好高一上至高三下 61 門課（部定一般、專業、實習、技能領域與校訂示例）、251 個單元、2,000+ 題；含錯題複習、每日任務、休息日卡與只跟自己比的週賽。說明見 [`docs/learn-path.md`](./docs/learn-path.md)。
- 925 道統測真題逐題解析與線上模擬測驗 (`/practice`)。
- 8 大互動工程實驗室 (`/visualizers`) 與台灣經典名築幾何工坊 (`/studio`)。
- 建築大師技能星空圖 (`/constellation`) 與高二開學冒險戰役 (`/quest`)。
- 營造工程現場檢驗手冊 (`/field-guide`) 與考點速查指南 (`/cheatsheets`)。
- 臺中國家歌劇院、路思義教堂、921 地震教育園區等台灣經典案例頁 (`/cases`)。
- Architectural Editorial 視覺 token、深色模式與響應式版面。
- 來源與學校 overlay registry 的初始資料。
- Android 16 WebView App：renderer 終止復原、低 RAM 精簡模式、R8 與 Play AAB 發版鏈。

```bash
pnpm install
pnpm validate:content
pnpm validate:android
pnpm dev
pnpm lint
pnpm build
```

本機開發站預設位於 `http://localhost:3000`。正式建置採靜態匯出；核心學習流程不得依賴伺服器或 LLM。

## 專案結構

```text
apps/web/              公開網站與裝置端介面
packages/domain/       掌握度、排程、推薦與資料契約
packages/ui/           設計 token 與共用元件
content/               經審核的教材、題目與案例（規劃中）
data/registry/         官方來源、事實與學校 overlay 登錄
data/schema/           SQLite 與內容資料格式
docs/                  課程對照、研究依據與執行計畫
```

## 內容原則

- 以當年度官方課綱、統測簡章與招生資訊為準，顯示來源、查核日與適用學年度。
- 課程覆蓋與官方考綱對照見 `docs/course-coverage.md`；資料提交前必須通過 `pnpm validate:content`。
- 每章均配有專屬視覺圖解（Infographics）與建築實例向量圖示。
- 手機支援寬度、觸控與發布前抽測路徑記錄於 `docs/responsive-qa.md`。
- 題庫只收錄可合法使用或自行編寫的內容；外部教材以深連結與索引為主。
- 學生作答、錯題、作品與反思預設只留在裝置端，可匯出也可永久刪除。
- 不使用排行榜、扣點、焦慮式連勝或保證錄取文案。

## 授權與貢獻

正式開放投稿前，仍須補齊內容授權、CLA、審稿與下架流程。
