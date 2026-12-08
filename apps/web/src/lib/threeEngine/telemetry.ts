import type { MistakeCard, MistakeReason } from '@/lib/store/studentStore';
import type { BottleneckDiagnosis, DrillToolId, FlowAssessment } from './types';

export const FAULT_CODE_META: Record<
  MistakeReason,
  {
    code: MistakeReason;
    label: string;
    telemetryTag: string;
    rootCause: string;
    drillTool: DrillToolId;
    drillToolLabel: string;
    drillAction: string;
  }
> = {
  K: {
    code: 'K',
    label: '知識公理盲點',
    telemetryTag: 'FAULT-K · 觀念斷裂',
    rootCause: '對底層物理定律、定義或邊界條件尚未建立直覺模型。',
    drillTool: 'prerequisite_chaining',
    drillToolLabel: '前置知識連鎖 (Prerequisite Chaining)',
    drillAction: '立即回溯最短先備節點（Step-0 或核心公理），用費曼白話重述後馬上重測原題。',
  },
  F: {
    code: 'F',
    label: '公式誤選／套錯',
    telemetryTag: 'FAULT-F · 模型失配',
    rootCause: '未先辨識受力或幾何條件即直接套公式，導致模型與題意不符。',
    drillTool: 'magnifying_glass',
    drillToolLabel: '放大鏡法 (Magnifying Glass)',
    drillAction: '將 100% 專注聚焦於該公式的適用前提與推導，連練 3 組條件微調變式題。',
  },
  U: {
    code: 'U',
    label: '單位／量綱換算錯',
    telemetryTag: 'FAULT-U · 量綱偏移',
    rootCause: 'm/mm、kN/N、MPa/kgf/cm² 未在列式前強制統一，引發 10³ 數量級災難。',
    drillTool: 'cognitive_components',
    drillToolLabel: '認知成分拆解 (Cognitive Components)',
    drillAction: '抽離解題其餘步驟，單獨高密度演練「寫已知 → 單位歸一化」30 秒微切片。',
  },
  G: {
    code: 'G',
    label: '圖面／空間判讀錯',
    telemetryTag: 'FAULT-G · 空間投影偏差',
    rootCause: '三視圖虛實線、支承符號或自由體圖方向看錯，導致後續全盤皆錯。',
    drillTool: 'copycat',
    drillToolLabel: '模仿法 (Copycat)',
    drillAction: '在互動實驗室對照標準投影／自由體圖範例，親手臨摹 3 張標準結構草圖。',
  },
  A: {
    code: 'A',
    label: '代數／正負號計算失誤',
    telemetryTag: 'FAULT-A · 運算雜訊',
    rootCause: '方向約定（逆時針為正）或代數化簡中途掉號，未做常識量級驗算。',
    drillTool: 'cognitive_components',
    drillToolLabel: '認知成分拆解 (Cognitive Components)',
    drillAction: '強制執行「三段驗算切片」：列式前畫座標箭頭、算完反代原平衡式檢查。',
  },
  R: {
    code: 'R',
    label: '審題遺漏條件',
    telemetryTag: 'FAULT-R · 訊號漏讀',
    rootCause: '未圈出「何者錯誤 / 最小保護層 / 簡支或懸臂」等否定或邊界限定詞。',
    drillTool: 'time_slicing',
    drillToolLabel: '時間切片 (Time Slicing)',
    drillAction: '只練每題的「前 15 秒破題切片」：不求算完，只練習 15 秒內圈出題眼與已知/未知。',
  },
  T: {
    code: 'T',
    label: '時間配速失衡',
    telemetryTag: 'FAULT-T · 節奏超時',
    rootCause: '在單一高難題卡死過久（帕金森耗竭），壓縮核心高頻題的驗算時間。',
    drillTool: 'time_slicing',
    drillToolLabel: '時間切片 (Time Slicing)',
    drillAction: '開啟 80% 限時過度挑戰模式，建立「90 秒無破題思路立即標記跳題」的紀律。',
  },
  X: {
    code: 'X',
    label: '法規更新／爭議邊界',
    telemetryTag: 'FAULT-X · 規範邊界',
    rootCause: '新舊 CNS 或考選部更正條文混淆。',
    drillTool: 'magnifying_glass',
    drillToolLabel: '放大鏡法 (Magnifying Glass)',
    drillAction: '回到官方最新考綱與 CNS 條文對照，將正確門檻值轉成 SRS 問題卡片。',
  },
};

/**
 * Evaluates Csikszentmihalyi's Flow Channel from live student telemetry.
 */
export function assessFlowState(params: {
  recentAccuracy: number[];
  dueReviewCount: number;
  mistakeCount: number;
}): FlowAssessment {
  const { recentAccuracy, dueReviewCount, mistakeCount } = params;
  if (recentAccuracy.length < 3) {
    return {
      zone: 'flow',
      label: '校準啟動區 · 準備進入心流',
      accuracyPct: recentAccuracy.length
        ? Math.round((recentAccuracy.reduce((a, b) => a + b, 0) / recentAccuracy.length) * 100)
        : 0,
      summary: '尚在累積遙測樣本：建議先做 5 題直接實戰或 1 回閉卷回想，讓系統鎖定你的能力甜蜜點。',
      adjustment: '啟動 5 分鐘無痛暖身，採「直接實戰 → 暴露弱點」建立基準線。',
      recommendedHref: '/recall',
      recommendedCta: '先測 5 題校準心流',
    };
  }

  const accuracyPct = Math.round(
    (recentAccuracy.reduce((a, b) => a + b, 0) / recentAccuracy.length) * 100
  );

  if (accuracyPct >= 88 && dueReviewCount === 0) {
    return {
      zone: 'boredom',
      label: '舒適區偏簡單 · 建議升階挑戰',
      accuracyPct,
      summary: `近期答對率達 ${accuracyPct}%（高於心流甜蜜點），繼續重複同難度題目會落入低效局部優化。`,
      adjustment: '切換「過度挑戰模式（80% 限時）」或轉往「進階遷移／費曼白板」拉高合意困難。',
      recommendedHref: '/practice',
      recommendedCta: '開啟高壓過度挑戰',
    };
  }

  if (accuracyPct < 55 || dueReviewCount >= 6) {
    return {
      zone: 'anxiety',
      label: '認知負荷偏高 · 啟動單點降載',
      accuracyPct,
      summary: `近期答對率 ${accuracyPct}%（待複習 ${dueReviewCount} 題，錯題 ${mistakeCount} 筆），直接硬刷整份考卷易造成挫敗。`,
      adjustment: '立即停止廣撒網！切入「瓶頸鑽研實驗室」針對最高頻故障碼執行時間切片或前置補鏈。',
      recommendedHref: '/workbench?module=drill',
      recommendedCta: '啟動單點瓶頸鑽研',
    };
  }

  return {
    zone: 'flow',
    label: '心流黃金頻道 (Optimal Flow)',
    accuracyPct,
    summary: `近期答對率 ${accuracyPct}%，正處於「無法輕易預測成敗、每次練習資訊量最大」的甜蜜點。`,
    adjustment: '維持「Direct-Then-Drill」節奏，並穿插跨科交錯練習鞏固長期遷移。',
    recommendedHref: '/workbench?module=sprint',
    recommendedCta: '推進下一個 25 分鐘衝刺',
  };
}

/**
 * Identifies the Rate-Determining Step (速率決定步驟) from real MistakeCards.
 */
export function diagnoseBottleneck(mistakeCards: MistakeCard[]): BottleneckDiagnosis {
  const reasonCounts: Record<string, number> = { K: 0, F: 0, U: 0, G: 0, A: 0, R: 0, T: 0, X: 0 };
  const subjectCounts: Record<string, number> = {};
  const routeCounts: Record<string, number> = {};

  for (const card of mistakeCards) {
    reasonCounts[card.reason] = (reasonCounts[card.reason] ?? 0) + 1;
    if (card.subject) subjectCounts[card.subject] = (subjectCounts[card.subject] ?? 0) + 1;
    if (card.lessonRoute) routeCounts[card.lessonRoute] = (routeCounts[card.lessonRoute] ?? 0) + 1;
  }

  const sortedReasons = (Object.entries(reasonCounts) as [MistakeReason, number][])
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);

  const topEntry = sortedReasons[0];
  const weakestSubject =
    Object.entries(subjectCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const weakestRoute =
    Object.entries(routeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  if (!topEntry) {
    return {
      topReasonCode: null,
      topReasonLabel: '尚未偵測到故障碼',
      rateDeterminingStep: '請先在章節真題或全真模擬中作答並標記錯因（K/F/U/G/A/R），遙測系統會自動鎖定你的速率決定步驟。',
      drillTool: 'time_slicing',
      drillToolLabel: '時間切片（破題預熱）',
      drillAction: '先完成 5 題歷屆統測診斷，讓真實錯誤數據暴露系統瓶頸。',
      reasonCounts,
      weakestSubject: null,
      weakestRoute: null,
      totalFaults: 0,
    };
  }

  const meta = FAULT_CODE_META[topEntry[0]];
  return {
    topReasonCode: topEntry[0],
    topReasonLabel: `${meta.telemetryTag}（累計 ${topEntry[1]} 次）`,
    rateDeterminingStep: `拖垮整體得分的最大瓶頸為「${meta.label}」${weakestSubject ? `（最集中於 ${weakestSubject}）` : ''}：${meta.rootCause}`,
    drillTool: meta.drillTool,
    drillToolLabel: meta.drillToolLabel,
    drillAction: meta.drillAction,
    reasonCounts,
    weakestSubject,
    weakestRoute,
    totalFaults: mistakeCards.length,
  };
}

/**
 * Computes Safety Margin for Guardrail #4 (avoiding catastrophic failure on core high-frequency topics).
 */
export function computeSafetyMargin(params: {
  completedTopicRoutes: string[];
  prunedTopicRoutes: string[];
  coreRoutes: string[];
  dueReviewCount: number;
}): {
  coreTotal: number;
  coreMastered: number;
  corePrunedWarningCount: number;
  marginPct: number;
  status: 'safe' | 'building' | 'risk';
  message: string;
} {
  const completedSet = new Set(params.completedTopicRoutes);
  const prunedSet = new Set(params.prunedTopicRoutes);
  const coreTotal = Math.max(1, params.coreRoutes.length);
  const coreMastered = params.coreRoutes.filter((r) => completedSet.has(r)).length;
  const corePrunedWarningCount = params.coreRoutes.filter((r) => prunedSet.has(r)).length;
  const rawPct = Math.round((coreMastered / coreTotal) * 100);
  const penalty = Math.min(20, params.dueReviewCount * 2 + corePrunedWarningCount * 5);
  const marginPct = Math.max(0, rawPct - penalty);

  if (corePrunedWarningCount > 0) {
    return {
      coreTotal,
      coreMastered,
      corePrunedWarningCount,
      marginPct,
      status: 'risk',
      message: `安全邊際警報（防錯紅線 #4）：有 ${corePrunedWarningCount} 個高頻核心章節被誤裁！核心基礎盤不可放棄，請立即補回。`,
    };
  }
  if (marginPct >= 75) {
    return {
      coreTotal,
      coreMastered,
      corePrunedWarningCount: 0,
      marginPct,
      status: 'safe',
      message: `核心高頻安全邊際穩固（${marginPct}%），即使考場出現 1–2 題冷門變形亦能守住基本盤。`,
    };
  }
  return {
    coreTotal,
    coreMastered,
    corePrunedWarningCount: 0,
    marginPct,
    status: 'building',
    message: `核心安全邊際建置中（已掌握 ${coreMastered}/${coreTotal} 個高頻核心章）；請優先鎖定這些核心章節至過度學習。`,
  };
}

export interface MicroDrillChallenge {
  id: string;
  tool: DrillToolId;
  category: string;
  prompt: string;
  timeLimitSec: number;
  options: string[];
  answerIndex: number;
  telemetryFeedback: string;
}

export const BUILTIN_MICRO_DRILLS: MicroDrillChallenge[] = [
  {
    id: 'drill-u-mpa',
    tool: 'cognitive_components',
    category: 'FAULT-U 單位量綱切片',
    prompt: '軸力 P = 60 kN 作用於斷面積 A = 300 mm² 的鋼桿，直接求應力 σ（MPa）時，第一步的單位歸一化何者正確？',
    timeLimitSec: 20,
    options: [
      '轉為 60,000 N ÷ 300 mm² = 200 MPa（因 1 N/mm² = 1 MPa）',
      '直接 60 ÷ 300 = 0.2 MPa',
      '轉為 60 kN ÷ 0.3 m² = 200 MPa',
      '轉為 6,000 N ÷ 300 mm² = 20 MPa',
    ],
    answerIndex: 0,
    telemetryFeedback: '【量綱鐵律】1 kN = 1,000 N，且 1 N/mm² = 1 MPa。計算前強制把 kN 換成 N、cm² 換成 mm²，可根除 10³ 倍數錯。',
  },
  {
    id: 'drill-ts-beam',
    tool: 'time_slicing',
    category: 'FAULT-R/T 前 15 秒破題切片',
    prompt: '看到「簡支梁跨度 6 m、左端鉸支承 A、右端滾支承 B、距 A 端 2 m 處受向下集中力 12 kN」，前 10 秒應先寫哪條方程式最快解出 RB？',
    timeLimitSec: 15,
    options: [
      '直接對 A 點取力矩平衡 ΣMA = 0（一次消去未知反力 RA）',
      '先列 ΣFx = 0 再聯立 ΣFy = 0',
      '直接套最大彎矩公式 wL²/8',
      '先切開跨中斷面求內力',
    ],
    answerIndex: 0,
    telemetryFeedback: '【破題切片】對含較多未知力的鉸支承 A 取 ΣMA = 0，一條式子 6·RB - 12×2 = 0 即秒解 RB = 4 kN，避免聯立方程耗時。',
  },
  {
    id: 'drill-cc-level',
    tool: 'cognitive_components',
    category: 'FAULT-A 水準高程符號切片',
    prompt: '已知 BM 高程 20.000 m，後視讀數 BS = 1.800 m，前視讀數 FS = 2.300 m。未知點高程與視覺直覺驗證為何？',
    timeLimitSec: 20,
    options: [
      '19.500 m（前視尺讀數較大 → 地面較低 → 高程必小於 BM）',
      '20.500 m（前視減後視加回 BM）',
      '24.100 m（三數相加）',
      '15.900 m（BM 減去 BS 與 FS）',
    ],
    answerIndex: 0,
    telemetryFeedback: '【符號直覺】IH = 20 + 1.8 = 21.8 m；未知點 = 21.8 - 2.3 = 19.5 m。尺讀數愈大代表地面愈低，永遠用這個物理常識驗算正負號！',
  },
  {
    id: 'drill-mg-wc',
    tool: 'magnifying_glass',
    category: 'FAULT-F 水灰比前提放大鏡',
    prompt: '工地嫌預拌混凝土不好澆置而私自加水，最直接的底層物理連鎖後果為何？',
    timeLimitSec: 20,
    options: [
      '水灰比 W/C 升高 → 蒸發後毛細孔隙增加 → 28 天抗壓強度下降且易收縮裂縫',
      '水灰比降低 → 水化更快 → 強度上升',
      '僅增加坍度，對最終強度與水密性無影響',
      '會使水泥用量增加而提高早期強度',
    ],
    answerIndex: 0,
    telemetryFeedback: '【放大鏡公理】在水泥量固定下加水必拉高 W/C，多餘自由水蒸發留下孔隙，直接削弱強度與保護層耐久性。現場改工作度須用減水劑，不可私加水。',
  },
  {
    id: 'drill-copycat-ortho',
    tool: 'copycat',
    category: 'FAULT-G 第三角投影結構臨摹',
    prompt: '繪製 CNS 第三角法三視圖時，若俯視圖位於前視圖正上方、右側視圖位於前視圖右側，檢核三視圖對齊的九字鐵律為何？',
    timeLimitSec: 20,
    options: [
      '長對正（前/俯）、高平齊（前/右）、寬相等（俯/右以 45° 線投影）',
      '長平齊、高相等、寬對正',
      '俯視圖放前視圖下方，右側視圖放左側',
      '只要比例相同即可，視圖位置可自由擺放',
    ],
    answerIndex: 0,
    telemetryFeedback: '【結構臨摹】第三角法「人—投影面—物體」：前/俯共用寬度水平對正（長對正）、前/側共用高度對齊（高平齊）、俯/側透過 45° 斜線確保深度一致（寬相等）。',
  },
];
