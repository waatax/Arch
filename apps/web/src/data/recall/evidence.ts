import { recallEvidenceV103 } from './evidenceV103';
import { recallEvidenceV104 } from './evidenceV104';

export interface RecallEvidence {
  title: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  chart?: { caption: string; unit: string; bars: [label: string, value: number][] };
}

export const recallEvidence: Record<string, RecallEvidence> = {
  'mechanics/centroid/transfer': {
    title: '同一 10×20 cm 矩形梁立放與平放斷面效率對比',
    columns: ['擺放方向', '斷面模數 S (cm³)', '慣性矩 I (cm⁴)'],
    rows: [
      ['立放（寬 10 × 高 20）', '666.7', '6666.7'],
      ['平放（寬 20 × 高 10）', '333.3', '1666.7'],
    ],
    chart: { caption: '慣性矩隨高度三次方成長：立放為平放 4 倍', unit: 'cm⁴', bars: [['立放', 6666.7], ['平放', 1666.7]] },
  },
  'mechanics/structural-failures/transfer': {
    title: '尤拉長柱四種支承條件臨界載重倍率（以兩端鉸接為 1）',
    columns: ['支承條件', '有效長度係數 K', '臨界載重相對倍率'],
    rows: [
      ['兩端固定', '0.5', '4.00×'],
      ['一固一鉸', '0.7', '2.04×'],
      ['兩端鉸接', '1.0', '1.00×'],
      ['懸臂自由', '2.0', '0.25×'],
    ],
    chart: { caption: '端點束制越強，臨界挫屈載重以 1/K² 倍數躍升', unit: '倍', bars: [['兩端固定', 4], ['一固一鉸', 2.04], ['兩端鉸接', 1], ['懸臂柱', 0.25]] },
  },
  'mechanics/friction/transfer': {
    title: '頂端推箱臨界力比較（重 300 N、寬 40、高 60 cm、μs = 0.5）',
    columns: ['失效模式', '計算依據', '臨界推力 (N)'],
    rows: [
      ['即將傾倒', 'P × 60 = 300 × 20', '100 N（先發生）'],
      ['即將滑動', 'μs × N = 0.5 × 300', '150 N'],
    ],
    chart: { caption: '取兩臨界推力較小者：100 N 先傾倒', unit: 'N', bars: [['傾倒臨界', 100], ['滑動臨界', 150]] },
  },
  'mechanics/shear-properties/transfer': {
    title: '常見實心斷面中性軸最大剪應力放大倍率（對平均剪應力 V/A）',
    columns: ['斷面形狀', 'τ_max 公式', '放大倍率'],
    rows: [
      ['矩形斷面', '3V / (2A)', '1.50 倍'],
      ['實心圓形', '4V / (3A)', '1.33 倍'],
      ['平均剪應力基準', 'V / A', '1.00 倍'],
    ],
    chart: { caption: '實心矩形與圓形斷面中性軸最大剪應力倍率比較', unit: '倍', bars: [['矩形 3/2', 1.5], ['圓形 4/3', 1.33], ['平均 V/A', 1.0]] },
  },
  'mechanics/plane-stress/transfer': {
    title: '莫爾圓應力狀態檢核（σx = 80, σy = 20, τxy = 40 MPa）',
    columns: ['關鍵指標', '公式推算', '數值 (MPa)'],
    rows: [
      ['最大主應力 σ₁', 'C + R = 50 + 50', '100 MPa'],
      ['圓心／最大剪 τ_max', 'C = 50, R = √(30²+40²)', '50 MPa'],
      ['最小主應力 σ₂', 'C − R = 50 − 50', '0 MPa'],
    ],
    chart: { caption: '應力不變量檢核：σ₁ + σ₂ = 100 = σx + σy', unit: 'MPa', bars: [['σ₁', 100], ['τ_max', 50], ['σ₂', 0]] },
  },
  'mechanics/beam/transfer': {
    title: '跨長 6 m 簡支梁偏心 9 kN 載重（距左 2 m）關鍵內力',
    columns: ['截面位置', '剪力 V (kN)', '彎矩 M (kN·m)'],
    rows: [
      ['左支承 A (x = 0)', '+6', '0'],
      ['載重點 (x = 2 m)', '+6 → −3', '+12（最大）'],
      ['右支承 B (x = 6 m)', '−3', '0'],
    ],
    chart: { caption: '剪力在 x = 2 m 過零變號，對應最大彎矩 12 kN·m', unit: 'kN·m', bars: [['左支承', 0], ['載重點', 12], ['右支承', 0]] },
  },
  'materials/concrete/transfer': {
    title: '三組假想試拌的條件與坍度',
    columns: ['組別與自由水', '外加劑狀態', '坍度'],
    rows: [['A · 基準', '固定量', '75 mm'], ['B · 增加 5 kg', '固定量', '95 mm'], ['C · 增加 5 kg', '增加用量', '110 mm']],
    chart: { caption: '三組坍度比較', unit: 'mm', bars: [['A', 75], ['B', 95], ['C', 110]] },
  },
  'materials/basic-properties/transfer': {
    title: '濕潤細粒料重量拆解（OD = 1000 g、吸水率 3%、總濕重 1100 g）',
    columns: ['組成狀態', '質量 (g)', '在配比中之角色'],
    rows: [
      ['烘乾固體 OD', '1000 g', '吸水率分母基準'],
      ['內部吸收水', '30 g', '填滿孔隙不影響拌合水'],
      ['表面自由水', '70 g', '拌合時須扣除之多餘水量'],
    ],
    chart: { caption: '總濕重 1100 g 拆解：OD 1000 g + 內部水 30 g + 表面水 70 g', unit: 'g', bars: [['OD固體', 1000], ['內部吸水', 30], ['表面自由水', 70]] },
  },
  'materials/wood/transfer': {
    title: '木材低於纖維飽和點（30%）後三主方向典型全乾縮率',
    columns: ['木材方向', '典型乾縮率範圍', '代表值 (%)'],
    rows: [
      ['弦向（沿年輪切線）', '6% ～ 10%', '8.0%'],
      ['徑向（通過髓心）', '3% ～ 5%', '4.0%'],
      ['縱向（順纖維長軸）', '0.1% ～ 0.3%', '0.2%'],
    ],
    chart: { caption: '各向異性乾縮比約 弦向 : 徑向 : 縱向 ≈ 20 : 10 : 1', unit: '%', bars: [['弦向', 8.0], ['徑向', 4.0], ['縱向', 0.2]] },
  },
  'materials/polymers-asphalt/transfer': {
    title: '鋪面石油瀝青針入度等級比較（25°C, 100 g, 5 秒）',
    columns: ['瀝青等級', '中值針入度 (0.1mm)', '適用氣候與交通'],
    rows: [
      ['40–50 號', '45', '極熱／重載特殊路基'],
      ['60–70 號', '65', '台灣炎熱重交通（常用）'],
      ['85–100 號', '92.5', '涼爽寒帶抗低溫開裂'],
    ],
    chart: { caption: '針入度越小質地越硬，耐熱抗車轍越佳', unit: '度', bars: [['40-50', 45], ['60-70', 65], ['85-100', 92.5]] },
  },
  'materials/green-materials/transfer': {
    title: '《建築技術規則》法定綠建材最低使用面積比例',
    columns: ['建築適用部位', '法定下限比例', '主要管控標的'],
    rows: [
      ['室內裝修／樓板／窗', '≥ 60%', '健康低甲醛、高性能隔音節能'],
      ['戶外地面（扣車道）', '≥ 20%', '透水鋪面與再生綠建材'],
    ],
    chart: { caption: '室內綠建材門檻 60%、戶外地面門檻 20%', unit: '%', bars: [['室內 ≥60%', 60], ['戶外 ≥20%', 20]] },
  },
  'materials/cement-vicat/transfer': {
    title: '維卡儀兩階段試驗關鍵數值對照',
    columns: ['試驗項目', '配件直徑 (mm)', '目標貫入深度 (mm)'],
    rows: [
      ['標準稠度試驗', '10 mm 圓柱桿', '10 ± 1 mm'],
      ['初凝時間判定', '1 mm 細針', '25 mm（≥ 45 分）'],
      ['終凝時間判定', '1 mm 細針環', '0 mm（≤ 375 分）'],
    ],
    chart: { caption: '兩階段貫入深度門檻完全不同，切勿混記', unit: 'mm', bars: [['稠度貫入', 10], ['初凝貫入', 25], ['終凝貫入', 0]] },
  },
  'surveying/elevation-and-leveling/transfer': {
    title: '兩站水準測量記錄',
    columns: ['架站', '後視（m）', '前視（m）'],
    rows: [['第一站', '1.350', '1.420'], ['第二站', '1.350', '1.400']],
  },
  'surveying/indirect-distance-elevation/transfer': {
    title: '視距測量在仰俯角 30° 下斜距與水平距差異（Ks = 50 m）',
    columns: ['計算距離', '公式（C = 0）', '結果 (m)'],
    rows: [
      ['水平基準 Ks', '100 × 0.500', '50.00 m'],
      ['斜距 S', 'Ks cos 30°', '43.30 m'],
      ['水平距 D', 'Ks cos²30°', '37.50 m'],
    ],
    chart: { caption: '傾斜角 30° 時平距須乘二次 cos，比斜距再短 5.8 m', unit: 'm', bars: [['Ks', 50], ['斜距 S', 43.3], ['水平距 D', 37.5]] },
  },
  'surveying/area-and-error/transfer': {
    title: '四次等精度量距殘差檢核（最或是值 30.005 m）',
    columns: ['觀測序號', '讀數 (m)', '殘差 v (mm)'],
    rows: [
      ['第 1 次', '30.002', '−3 mm'],
      ['第 2 次', '30.004', '−1 mm'],
      ['第 3 次', '30.006', '+1 mm'],
      ['第 4 次', '30.008', '+3 mm'],
    ],
    chart: { caption: '殘差正負對稱總和 Σv = 0，單次 s = 2.58 mm、均值 m = 1.29 mm', unit: 'mm', bars: [['測1', -3], ['測2', -1], ['測3', 1], ['測4', 3]] },
  },
  'drafting/drafting-fundamentals/transfer': {
    title: 'CNS A 系列圖紙相對 A4 張數倍率',
    columns: ['圖紙規格', '長 × 寬 (mm)', '相當 A4 張數'],
    rows: [
      ['A0（1.0 m²）', '841 × 1189', '16 張'],
      ['A1', '594 × 841', '8 張'],
      ['A2', '420 × 594', '4 張'],
      ['A3', '297 × 420', '2 張'],
      ['A4', '210 × 297', '1 張'],
    ],
    chart: { caption: '每降一級面積減半，長寬比恆守 √2 : 1', unit: '張 A4', bars: [['A0', 16], ['A1', 8], ['A2', 4], ['A3', 2], ['A4', 1]] },
  },
  'drafting/scale/transfer': {
    title: '比例尺 1:200 原圖與 80% 縮印後之圖上面積對照',
    columns: ['圖紙版本', '圖上長 × 寬 (cm)', '圖上面積 (cm²)'],
    rows: [
      ['1:200 原圖', '6.0 × 4.0', '24.00 cm²'],
      ['80% 縮印本', '4.8 × 3.2', '15.36 cm²'],
    ],
    chart: { caption: '長度縮為 0.8 倍，面積縮為 0.8² = 0.64 倍', unit: 'cm²', bars: [['1:200原圖', 24], ['80%縮印', 15.36]] },
  },
  'drafting/building-codes-far/transfer': {
    title: '基地 400 m² 建蔽與容積樓層檢核（中心線單層 180 m²）',
    columns: ['檢核項目', '計算值', '法規判定'],
    rows: [
      ['實際建蔽率', '180 / 400 = 45%', '≤ 50% 合格'],
      ['4 層總樓地板', '180 × 4 = 720 m²', '≤ 880 m² 合格'],
      ['5 層總樓地板', '180 × 5 = 900 m²', '> 880 m² 超容積違規'],
    ],
    chart: { caption: '法定容積上限 880 m²：4 層合規、5 層超標（向下取整）', unit: 'm²', bars: [['4層(720)', 720], ['上限(880)', 880], ['5層(900)', 900]] },
  },
  'chinese/reading-comprehension/transfer': {
    title: '短文揭露的人數',
    columns: ['時段', '經遮雨道', '全體使用者'],
    rows: [['中午', '20 人', '記錄未提'], ['傍晚', '8 人', '記錄未提']],
  },
  'english/reading-infographics/transfer': {
    title: 'Workshop arrival log',
    columns: ['Workshop', 'Time span', 'Arrivals'],
    rows: [['A', '09:00–10:00', '12'], ['A', '10:00–12:00', '18'], ['B', '3 hours', '27']],
  },
  'math-c/linear-programming/transfer': {
    title: '線性規劃可行解區域全部頂點目標值比較（P = 5x + 3y）',
    columns: ['候選頂點', '代入 5x + 3y', '極值判定'],
    rows: [
      ['(3, 4)', '15 + 12 = 27', '最大值'],
      ['(5, 0)', '25 + 0 = 25', '次高'],
      ['(0, 7)', '0 + 21 = 21', '軸截點'],
      ['(0, 0)', '0', '最小值'],
    ],
    chart: { caption: '比較所有角點與坐標軸截點：頂點 (3, 4) 得最大值 27', unit: '分', bars: [['(3,4)', 27], ['(5,0)', 25], ['(0,7)', 21], ['(0,0)', 0]] },
  },
  'math-c/integration/transfer': {
    title: '水槽的分段流率',
    columns: ['階段', '持續時間', '流率（L/h）'],
    rows: [['進水', '1 小時', '+6'], ['排水', '2 小時', '−2']],
    chart: { caption: '由零點向左是排水，向右是進水', unit: 'L/h', bars: [['進水', 6], ['排水', -2]] },
  },
  'math-c/matrices/transfer': {
    title: '矩陣數乘與反方陣之行列式變化（基準 det(A) = 4）',
    columns: ['目標矩陣', '性質公式', '行列式值'],
    rows: [
      ['2A（二階方陣）', '2² · det(A)', '16'],
      ['原方陣 A', '基準', '4'],
      ['反方陣 A⁻¹', '1 / det(A)', '0.25'],
    ],
    chart: { caption: '二階方陣數乘 2 倍使行列式變 4 倍（2²）', unit: '值', bars: [['det(2A)', 16], ['det(A)', 4], ['det(A⁻¹)', 0.25]] },
  },
  'physics/thermodynamics/transfer': {
    title: '牆面由內向外的熱阻',
    columns: ['層次', '總熱阻的一部分', '熱阻（m²·K/W）'],
    rows: [['第一層', '0.2／1.0', '0.2'], ['第二層', '0.8／1.0', '0.8']],
    chart: { caption: '兩層熱阻比較', unit: 'm²·K/W', bars: [['第一層', 0.2], ['第二層', 0.8]] },
  },
  'physics/waves-acoustics/transfer': {
    title: '60 dB 點聲源疊加與距離加倍之分貝變化對照',
    columns: ['聲學情境', '對數公式增量', '測得音壓級 (dB)'],
    rows: [
      ['雙同型主機疊加', '+10 log 2 ≈ +3 dB', '63 dB'],
      ['單一主機原距', '基準', '60 dB'],
      ['單機距離拉遠 2 倍', '−20 log 2 ≈ −6 dB', '54 dB'],
    ],
    chart: { caption: '雙機並開 +3 dB；距離拉遠為 2 倍降 6 dB', unit: 'dB', bars: [['雙機', 63], ['單機基準', 60], ['距×2', 54]] },
  },
  'extensions/spatial-design/transfer': {
    title: '兩條展示路線的觀測結果',
    columns: ['路線', '完成人數', '完成者平均'],
    rows: [['舊路', '8／10', '50 秒'], ['新路', '9／10', '49 秒']],
  },
  ...recallEvidenceV103,
  ...recallEvidenceV104,
};
