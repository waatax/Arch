export interface RecallEvidence {
  title: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  chart?: { caption: string; unit: string; bars: [label: string, value: number][] };
}

export const recallEvidence: Record<string, RecallEvidence> = {
  'materials/concrete/transfer': {
    title: '三組假想試拌的條件與坍度', columns: ['組別與自由水', '外加劑狀態', '坍度'],
    rows: [['A · 基準', '固定量', '75 mm'], ['B · 增加 5 kg', '固定量', '95 mm'], ['C · 增加 5 kg', '增加用量', '110 mm']],
    chart: { caption: '三組坍度比較', unit: 'mm', bars: [['A', 75], ['B', 95], ['C', 110]] },
  },
  'surveying/elevation-and-leveling/transfer': {
    title: '兩站水準測量記錄', columns: ['架站', '後視（m）', '前視（m）'],
    rows: [['第一站', '1.350', '1.420'], ['第二站', '1.350', '1.400']],
  },
  'chinese/reading-comprehension/transfer': {
    title: '短文揭露的人數', columns: ['時段', '經遮雨道', '全體使用者'],
    rows: [['中午', '20 人', '記錄未提'], ['傍晚', '8 人', '記錄未提']],
  },
  'english/reading-infographics/transfer': {
    title: 'Workshop arrival log', columns: ['Workshop', 'Time span', 'Arrivals'],
    rows: [['A', '09:00–10:00', '12'], ['A', '10:00–12:00', '18'], ['B', '3 hours', '27']],
  },
  'math-c/integration/transfer': {
    title: '水槽的分段流率', columns: ['階段', '持續時間', '流率（L/h）'],
    rows: [['進水', '1 小時', '+6'], ['排水', '2 小時', '−2']],
    chart: { caption: '由零點向左是排水，向右是進水', unit: 'L/h', bars: [['進水', 6], ['排水', -2]] },
  },
  'physics/thermodynamics/transfer': {
    title: '牆面由內向外的熱阻', columns: ['層次', '總熱阻的一部分', '熱阻（m²·K/W）'],
    rows: [['第一層', '0.2／1.0', '0.2'], ['第二層', '0.8／1.0', '0.8']],
    chart: { caption: '兩層熱阻比較', unit: 'm²·K/W', bars: [['第一層', 0.2], ['第二層', 0.8]] },
  },
  'extensions/spatial-design/transfer': {
    title: '兩條展示路線的觀測結果', columns: ['路線', '完成人數', '完成者平均'],
    rows: [['舊路', '8／10', '50 秒'], ['新路', '9／10', '49 秒']],
  },
};
