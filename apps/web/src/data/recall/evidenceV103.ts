import type { RecallEvidence } from './evidence';

export const recallEvidenceV103: Record<string, RecallEvidence> = {
  'surveying/coordinate-computation/transfer': {
    title: '閉合導線雙軸分量閉合差觀測記錄（總邊長 300 m）',
    columns: ['導線分量', '閉合差 (m)', '偏移方向意義'],
    rows: [
      ['東距差 ΔE', '+0.09', '正值偏東'],
      ['北距差 ΔN', '−0.12', '負值偏南'],
    ],
    chart: { caption: '總長 300 m 導線之東、北分量閉合差（方向正負）', unit: 'm', bars: [['東差ΔE', 0.09], ['北差ΔN', -0.12]] },
  },
  'surveying/distance-and-angle/transfer': {
    title: '三點共線法 EDM 稜鏡加常數檢定原始讀數',
    columns: ['測線區段', '觀測距離 (m)', '誤差含括項'],
    rows: [
      ['前段 AB', '50.030', '含 1 次加常數 K'],
      ['後段 BC', '50.025', '含 1 次加常數 K'],
      ['全段 AC', '100.025', '含 1 次加常數 K'],
    ],
    chart: { caption: '共線三段 EDM 原始量測距離（未改正前）', unit: 'm', bars: [['AB段', 50.03], ['BC段', 50.025], ['AC全段', 100.025]] },
  },
  'drafting/architectural-plan/transfer': {
    title: '單跑直梯固定級高（R = 16 cm）搭配不同級深 T 舒適度驗算',
    columns: ['梯階組合', '級高 R × 級深 T', '2R ＋ T 檢核'],
    rows: [
      ['方案甲（偏窄）', '16 cm × 22 cm', '54 cm（偏窄）'],
      ['方案乙（標準）', '16 cm × 28 cm', '60 cm（適中）'],
      ['方案丙（寬裕）', '16 cm × 32 cm', '64 cm（寬裕）'],
    ],
    chart: { caption: '建築樓梯步幅經驗式 2R ＋ T（建議區間 60–65 cm）', unit: 'cm', bars: [['方案甲', 54], ['方案乙', 60], ['方案丙', 64]] },
  },
  'drafting/architectural-elevation/transfer': {
    title: '三種立面屋頂坡度標示對照（每 10 m 水平距抬升高度）',
    columns: ['坡度方案', '立面標示法', '每 10 m 抬升'],
    rows: [
      ['甲案 3/10', '比例比值法', '3.0 m'],
      ['乙案 50%', '百分比法', '5.0 m'],
      ['丙案 45°', '角度標示法', '10.0 m'],
    ],
    chart: { caption: '相同水平跨距下，三種屋頂坡度之每 10 m 垂直抬升比較', unit: 'm', bars: [['3/10', 3], ['50%', 5], ['45°', 10]] },
  },
  'math-c/sequences-series/transfer': {
    title: '兩社區年度用電量前三年紀錄（單位：萬度）',
    columns: ['年度', '甲社區（等差遞減）', '乙社區（等比遞減）'],
    rows: [
      ['第 1 年', '100', '100'],
      ['第 2 年', '90', '80'],
      ['第 3 年', '80', '64'],
    ],
    chart: { caption: '乙社區前三年按固定公比 0.8 逐年遞減趨勢', unit: '萬度', bars: [['第1年', 100], ['第2年', 80], ['第3年', 64]] },
  },
  'math-c/exponents-logarithms/transfer': {
    title: '地震芮氏規模 M 與釋放能量對數模型（log₁₀ E ＝ 11.8 ＋ 1.5 M）',
    columns: ['地震規模等級', '規模值 M', '指數項 1.5 M'],
    rows: [
      ['規模 5.0 地震', '5.0', '7.5'],
      ['規模 6.0 地震', '6.0', '9.0'],
      ['規模 7.0 地震', '7.0', '10.5'],
    ],
    chart: { caption: '規模每增 1 級，log₁₀ E 線性上升 1.5（對應指數級躍升）', unit: '指數', bars: [['M5.0', 7.5], ['M6.0', 9.0], ['M7.0', 10.5]] },
  },
  'math-c/permutations-combinations/transfer': {
    title: '建築成果展 5 件相異展板分類結構',
    columns: ['展板類別', '件數', '布展限制條件'],
    rows: [
      ['住宅設計組（A、B、C）', '3 件', '三件彼此相異'],
      ['公共建築組（D、E）', '2 件', '成對比較相鄰與不相鄰'],
    ],
    chart: { caption: '參與單排陳列之兩組展板件數分布', unit: '件', bars: [['住宅組', 3], ['公建組', 2]] },
  },
  'physics/work-energy/transfer': {
    title: '屋頂水塔抽水泵浦三款機型效率規格（揚程 H = 30 m）',
    columns: ['泵浦方案', '綜合機械效率 η', '額定抽水流量'],
    rows: [
      ['舊型 A 機', '50%', '1200 kg/min'],
      ['標準 B 機', '60%', '1200 kg/min'],
      ['高效率 C 機', '80%', '1200 kg/min'],
    ],
    chart: { caption: '三款泵浦之機械效率 η 比較（目標揚程均為 30 m）', unit: '%', bars: [['A機', 50], ['B機', 60], ['C機', 80]] },
  },
  'physics/optics/transfer': {
    title: '單一垂直向下點光源（發光強度 I = 1800 cd）三種吊裝高度方案',
    columns: ['燈具配置', '燈具至桌面距 d', '參考照度基準'],
    rows: [
      ['低吊方案', '1.5 m', '精細製圖桌（≥ 750 lx）'],
      ['標準方案', '2.0 m', '一般辦公室（≥ 500 lx）'],
      ['高挑方案', '3.0 m', '走道廳堂（≥ 150 lx）'],
    ],
    chart: { caption: '三組吊裝距離 d 比較（距離加倍時照度降為四分之一）', unit: 'm', bars: [['低吊', 1.5], ['標準', 2.0], ['高挑', 3.0]] },
  },
  'physics/electricity/transfer': {
    title: '工地事務所同一 110 V 單相分路（配 20 A NFB）並聯負載清單',
    columns: ['並聯電器', '額定功率 (W)', '每日使用時數'],
    rows: [
      ['電熱水壺', '1100 W', '0.5 h'],
      ['移動式冷氣', '880 W', '4.0 h'],
      ['雷射繪圖機', '440 W', '2.0 h'],
    ],
    chart: { caption: '同一 110 V 分路三台並聯設備額定功率', unit: 'W', bars: [['熱水壺', 1100], ['冷氣', 880], ['繪圖機', 440]] },
  },
  'chemistry/chemical-reactions/transfer': {
    title: '水泥窯石灰石煅燒反應物與產物莫耳質量基準（CaCO₃ → CaO ＋ CO₂）',
    columns: ['化學物質', '分子式', '莫耳質量 (g/mol)'],
    rows: [
      ['碳酸鈣（石灰石）', 'CaCO₃', '100'],
      ['氧化鈣（生石灰）', 'CaO', '56'],
      ['二氧化碳（製程碳排）', 'CO₂', '44'],
    ],
    chart: { caption: '每 1 莫耳石灰石完全煅燒之質量守恆分布（56 ＋ 44 = 100 g）', unit: 'g/mol', bars: [['CaCO₃', 100], ['CaO', 56], ['CO₂', 44]] },
  },
  'chemistry/acids-bases-salts/transfer': {
    title: '建築水環境與混凝土孔隙液典型 pH 值對照',
    columns: ['環境／材料狀態', '典型 pH 值', '化學與腐蝕意義'],
    rows: [
      ['健康 RC 孔隙液', '12.5', '鋼筋具緻密鈍化保護膜'],
      ['中性化臨界區', '9.5', '鈍化膜破壞、鋼筋易鏽蝕'],
      ['潔淨自然雨水', '5.6', '溶有大氣 CO₂ 呈弱酸性'],
      ['都會酸雨實測', '4.6', '溶蝕碳酸鈣石材與加速劣化'],
    ],
    chart: { caption: '由強鹼混凝土孔隙液到都會酸雨之 pH 尺度對比', unit: 'pH', bars: [['健康RC', 12.5], ['中性化', 9.5], ['自然雨', 5.6], ['酸雨', 4.6]] },
  },
  'chemistry/environmental-chemistry/transfer': {
    title: '空調系統三代冷媒 100 年全球暖化潛勢（GWP₁₀₀，以 CO₂ = 1 計）',
    columns: ['冷媒型號', '主要化學特性', 'GWP₁₀₀ 數值'],
    rows: [
      ['R-410A（HFCs）', '不含氯（ODP = 0）但高溫室效應', '2088'],
      ['R-32（HFCs）', '單一組分、低填充量微可燃', '675'],
      ['R-290（丙烷）', '天然碳氫冷媒、極低暖化潛勢', '3'],
    ],
    chart: { caption: '每洩漏 1 kg 冷媒相當於排放之溫室氣體當量（kg CO₂e）', unit: 'kg', bars: [['R-410A', 2088], ['R-32', 675], ['R-290', 3]] },
  },
  'geography/environment-terrain/transfer': {
    title: '兩處山坡地候選基地等高線測繪與岩層傾向調查',
    columns: ['候選基地', '高差 ÷ 水平距 (m)', '地層傾斜與坡面關係'],
    rows: [
      ['東側基地 A', '18 m ÷ 90 m', '岩層傾角與坡面相反（逆向坡）'],
      ['西側基地 B', '28 m ÷ 80 m', '岩層傾角與坡面同向（順向坡）'],
    ],
    chart: { caption: '兩處山坡基地之垂直高差對照（A 水平 90 m；B 水平 80 m）', unit: 'm', bars: [['基地A', 18], ['基地B', 28]] },
  },
  'geography/climate-environment/transfer': {
    title: '北回歸線（23.5°N，如嘉義）三大節氣太陽直射緯度 δ',
    columns: ['節氣日期', '太陽直射緯度 δ', '建築熱環境目標'],
    rows: [
      ['夏至（6/21）', '+23.5°（北回歸線）', '阻擋高仰角烈日入室'],
      ['春秋分（3/21、9/23）', '0°（赤道）', '兼顧採光與適度遮陽'],
      ['冬至（12/22）', '−23.5°（南回歸線）', '引入低仰角暖陽入室'],
    ],
    chart: { caption: '三大節氣太陽直射緯度 δ（正值為北緯、負值為南緯）', unit: '°', bars: [['夏至', 23.5], ['春秋分', 0], ['冬至', -23.5]] },
  },
  'geography/environmental-issues/transfer': {
    title: '1000 m² 廣場三種鋪面材料之典型逕流係數 C 對照',
    columns: ['鋪面類型', '逕流係數 C', '雨水入滲與保水特性'],
    rows: [
      ['傳統不透水瀝青', '0.85', '絕大多數雨水直接形成地表逕流'],
      ['高透水連鎖磚', '0.35', '約 65% 雨水可經縫隙與碎石層入滲'],
      ['下凹式雨水花園', '0.15', '兼具入滲、過濾與滯洪調蓄功能'],
    ],
    chart: { caption: '三種鋪面之逕流係數 C（越低代表越能留住雨水入滲）', unit: 'C值', bars: [['瀝青', 0.85], ['透水磚', 0.35], ['綠地', 0.15]] },
  },
  'civics/economy-sustainability/transfer': {
    title: '三套外牆節能方案 20 年成本結構比較（單位：萬元）',
    columns: ['外牆方案', '初期建造成本', '20 年電費＋碳費'],
    rows: [
      ['A 一般單層窗', '120 萬元', '176 萬元'],
      ['B 節能複層窗', '150 萬元', '110 萬元'],
      ['C 外遮陽＋複層', '170 萬元', '80 萬元'],
    ],
    chart: { caption: '三套方案 20 年營運階段電費與碳費合計（外部成本內部化後）', unit: '萬元', bars: [['A方案', 176], ['B方案', 110], ['C方案', 80]] },
  },
  'civics/environment-policy/transfer': {
    title: '台灣內政部「淨零建築路徑」近零碳（能效 1+ 級）分期推動時程',
    columns: ['推動階段', '目標年份', '法定達成對象與比例'],
    rows: [
      ['公有示範期', '2030 年', '公有新建建築 100% 達能效 1+ 級'],
      ['民間擴大期', '2040 年', '50% 既有建築更新為能效 1+ 級'],
      ['淨零達標期', '2050 年', '100% 新建與 85% 以上既有建築近零碳'],
    ],
    chart: { caption: '台灣淨零建築路徑三階段目標比例（公有新建→既有建築更新）', unit: '%', bars: [['2030公建', 100], ['2040既有', 50], ['2050既有', 85]] },
  },
  'english/workplace-communication/transfer': {
    title: 'Project Submittal Schedule Comparison (Before May 24 Handover)',
    columns: ['Deliverable', 'Planned Due', 'Buffer Before Handover'],
    rows: [
      ['Permit Drawings', 'May 10', '14 days'],
      ['MEP Clash Report', 'May 18', '6 days'],
      ['Final Cost Sheet', 'May 22', '2 days'],
    ],
    chart: { caption: 'Scheduled buffer days remaining before May 24 handover', unit: 'days', bars: [['Permit', 14], ['MEP', 6], ['Cost', 2]] },
  },
  'english/reading-advanced/transfer': {
    title: 'Noon Surface Temperature Survey Across Three Campus Zones (July 15)',
    columns: ['Surface Type', 'Peak Surface Temp', 'Shade Coverage'],
    rows: [
      ['Dark Asphalt Lot', '58 °C', '0%'],
      ['Permeable Pavers', '44 °C', '25%'],
      ['Tree-Shaded Lawn', '31 °C', '80%'],
    ],
    chart: { caption: 'Measured noon surface temperatures on a clear summer day', unit: '°C', bars: [['Asphalt', 58], ['Pavers', 44], ['Lawn', 31]] },
  },
  'extensions/construction-methods/transfer': {
    title: '台灣混凝土結構設計規範常見部位鋼筋最小保護層厚度基準',
    columns: ['結構接觸環境與部位', '最小保護層 (cm)', '環境腐蝕與防火風險'],
    rows: [
      ['室內非觸土樓板／牆', '2.0 cm', '乾燥低侵蝕環境'],
      ['室內一般梁與柱主筋', '4.0 cm', '主要抗彎承重、須耐火防鏽'],
      ['直接澆置於土壤之基礎', '7.5 cm', '地下水與土中鹽酸長期侵蝕'],
    ],
    chart: { caption: '環境越嚴苛或構件越關鍵，法定最小保護層越厚', unit: 'cm', bars: [['室內樓板', 2.0], ['室內梁柱', 4.0], ['觸土基礎', 7.5]] },
  },
  'extensions/certification/transfer': {
    title: '範例模擬加權試算：甲、乙兩生五科原始分（實際依當年度簡章為準）',
    columns: ['考科（範例加權倍率）', '甲生原始分', '乙生原始分'],
    rows: [
      ['國文（×1）', '86', '72'],
      ['英文（×1）', '84', '70'],
      ['數學 C（×2）', '80', '78'],
      ['專業一：力學材料（×3）', '72', '82'],
      ['專業二：測量製圖（×3）', '74', '84'],
    ],
    chart: { caption: '乙生減甲生各科原始分差（正值為乙生領先，專業科權重最高）', unit: '分', bars: [['國文', -14], ['英文', -14], ['數學C', -2], ['專業一', 10], ['專業二', 10]] },
  },
  'history/taiwan-history/transfer': {
    title: '台灣近代四時期代表性建築語彙與典型屋齡跨度（以 2026 年推估）',
    columns: ['建築語彙時期', '典型年代（距今約）', '關鍵立面與構造線索'],
    rows: [
      ['清領傳統合院', '1860s（約 166 年）', '磚木承重、馬背或燕尾屋脊'],
      ['日治辰野式紅磚', '1910s（約 116 年）', '紅磚白灰飾帶、圓拱與對稱量體'],
      ['日治後期溝面磚', '1935s（約 91 年）', 'RC 構造、十三溝國防色面磚與水平窗'],
      ['戰後地域現代主義', '1965s（約 61 年）', '清水混凝土、深遮陽出簷與自由平面'],
    ],
    chart: { caption: '四時期台灣歷史建築之典型屋齡跨度對照（以 2026 年推估）', unit: '年', bars: [['傳統合院', 166], ['辰野紅磚', 116], ['溝面磚', 91], ['戰後現代', 61]] },
  },
  'chinese/cultural-knowledge/transfer': {
    title: '干支紀年與六十甲子循環週期基準對照（以 2024 甲辰年為起點）',
    columns: ['曆法項目', '循環週期', '基準起點／範例'],
    rows: [
      ['天干（甲至癸）', '10 年一循環', '2024 年為甲（第 1 位）'],
      ['地支（子至亥）', '12 年一循環', '2024 年為辰（第 5 位）'],
      ['干支合紀（六十甲子）', '60 年一循環', '最小公倍數 lcm(10, 12)'],
    ],
    chart: { caption: '天干、地支與一甲子循環週期長度對照', unit: '年', bars: [['天干', 10], ['地支', 12], ['一甲子', 60]] },
  },
};
