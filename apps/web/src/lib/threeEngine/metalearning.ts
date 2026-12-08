import type { SubjectData, TopicConcept, TopicContent } from '@/data/types';
import type { KnowledgeColumn } from './types';

export interface SubjectAxioms {
  subjectSlug: string;
  axioms: { title: string; law: string; vsConvention: string }[];
  benchmarkTip: string;
}

export const SUBJECT_FIRST_PRINCIPLES: Record<string, SubjectAxioms> = {
  mechanics: {
    subjectSlug: 'mechanics',
    axioms: [
      {
        title: '靜力平衡三公理',
        law: 'ΣFx = 0、ΣFy = 0、ΣM = 0（任何靜止建築構件，內外力與力矩必處處守恆）',
        vsConvention: '破除慣性：不要背數十種支承反力套題，所有桁架、簡支梁與剛架都從「畫自由體圖＋列三條平衡式」出發。',
      },
      {
        title: '剪力—彎矩微積分守恆',
        law: 'dV/dx = -w、dM/dx = V（剪力圖面積即彎矩變化，V = 0 處必現彎矩極值）',
        vsConvention: '破除慣性：別死背均布載重 wL²/8；用面積累加 10 秒畫出任意組合載重的 SFD/BMD。',
      },
      {
        title: '變形相容與虎克定律',
        law: 'σ = P/A、ε = δ/L、σ = Eε（應力是內力密度，幾何相容決定靜不定分配）',
        vsConvention: '破除慣性：單位先統一為 N 與 mm（N/mm² = MPa），90% 計算失誤立刻歸零。',
      },
    ],
    benchmarkTip: '頂尖考生用 10% 時間先打通「向量分解＋自由體圖＋單位 MPa」，再直接練 111–115 靜力平衡與梁圖真題，省下 40% 重複刷題時間。',
  },
  materials: {
    subjectSlug: 'materials',
    axioms: [
      {
        title: '水灰比決定強度與耐久性',
        law: 'W/C 愈低 → 孔隙率愈小 → 抗壓強度愈高、水密性愈佳（前提是工作度足以搗實）',
        vsConvention: '破除慣性：別死記各強度配比數字，先抓住「水灰比—坍度—養護」三角權衡。',
      },
      {
        title: '複合材料互補分工',
        law: '混凝土抗壓不抗拉，鋼筋抗拉補韌性；握裹力與保護層決定共同工作壽命',
        vsConvention: '破除慣性：所有 RC 保護層、氯離子限值與竹節鋼筋規定，本質都是防止鋼筋鏽蝕膨脹。',
      },
      {
        title: 'CNS 規範是現場品質契約',
        law: '試驗尺寸、搗實次數與容許誤差都為確保不同工地量測結果具可重現性',
        vsConvention: '破除慣性：把坍度筒（10/20/30 cm、3 層各 25 下）視為「標準化品質量測程序」來記。',
      },
    ],
    benchmarkTip: '高分策略：將水泥水化（C3S/C2S）、混凝土配比與鋼材試驗列為核心 3 柱，非主考冷門裝飾材以 SRS 事實卡快速掃描。',
  },
  surveying: {
    subjectSlug: 'surveying',
    axioms: [
      {
        title: '幾何閉合檢核公理',
        law: '所有量測皆含誤差；封閉迴圈（水準閉合差、導線角度與坐標閉合差）是現場唯一驗真機制',
        vsConvention: '破除慣性：不要把平差當成背表單，平差本質是「把可容許誤差按距離或測站比例公平分攤」。',
      },
      {
        title: '視線高與相對高差守恆',
        law: 'IH = BM + BS；未知高程 = IH - FS；Δh = ΣBS - ΣFS',
        vsConvention: '破除慣性：先畫一條水平視線草圖，前後視加減永遠不會搞反。',
      },
      {
        title: '誤差傳播與消除對稱性',
        law: '前後視等距消除視準軸誤差與地球曲率；正倒鏡觀測消除儀器偏心與指標差',
        vsConvention: '破除慣性：理解「對稱觀測讓正負系統誤差相消」，不必硬背條文。',
      },
    ],
    benchmarkTip: '測量實習考點高度集中於水準高程平差、角度六十進制換算與導線閉合；集中火力練熟這 3 類程序題可穩拿高分盤。',
  },
  drafting: {
    subjectSlug: 'drafting',
    axioms: [
      {
        title: '第三角投影三鐵律',
        law: '長對正（前／俯）、高平齊（前／側）、寬相等（俯／側 45° 線）',
        vsConvention: '破除慣性：建立透明玻璃箱心理模型，不必死背每個立體展開的特例。',
      },
      {
        title: '圖面是營造工程的法律語言',
        law: '線條粗細（實線／虛線／中心線）、比例尺與 CNS 11567 符號確保建築師與工地零歧義溝通',
        vsConvention: '破除慣性：把每種線型與剖面圖例對應到「看不看得到、剖沒剖到、什麼材質」。',
      },
      {
        title: '尺度標註唯一且無冗餘',
        law: '工程圖尺度不可重複標註亦不可缺漏，且須標註真實建造尺寸而非圖紙量測值',
        vsConvention: '破除慣性：不論比例尺 1/50 或 1/100，標註數字永遠填實際建物尺寸。',
      },
    ],
    benchmarkTip: '製圖實習屬於高「程序＋視覺空間」學科：先用第三角折疊箱沙盒建立空間直覺，再針對 CNS 圖例與比例尺進行事實提取。',
  },
  'math-c': {
    subjectSlug: 'math-c',
    axioms: [
      {
        title: '幾何與代數雙重表徵',
        law: '方程式與圖形是同一物件的兩種語言（斜率＝變化率、極值＝切線斜率為 0）',
        vsConvention: '破除慣性：數 C 與工程力學共用向量、三角與微積分底層，切勿拆開死背。',
      },
      {
        title: '三角與向量投影公理',
        law: '單位圓定義 sin/cos，內積 a·b = |a||b|cosθ 量化投影與垂直（=0）',
        vsConvention: '破除慣性：熟練 3:4:5 與 30°/45°/60° 直覺比例，直接同時打通力學與測量。',
      },
    ],
    benchmarkTip: '數學 C 以三角函數、平面向量、直線圓與微積分應用四章投資報酬率最高，建議優先列為「強調核心」。',
  },
};

const DEFAULT_AXIOMS: SubjectAxioms = {
  subjectSlug: 'default',
  axioms: [
    {
      title: '先辨識底層因果，再記專有名詞',
      law: '任何章節都由少數核心原理推導出表層變體；先抓住「為什麼成立」，再練「怎麼解題」。',
      vsConvention: '破除慣性：不要從第 1 頁逐字畫線抄到最後 1 頁，先看目標題型再反推關鍵概念。',
    },
    {
      title: '概念 × 事實 × 程序三分法',
      law: '概念靠費曼直覺、事實靠 SRS 間隔提取、程序靠直接實戰與單點鑽研。',
      vsConvention: '破除慣性：用錯方法（例如靠死背練計算程序）是學習白痴指數暴漲的主因。',
    },
  ],
  benchmarkTip: '先用 10% 時間瀏覽本章「概念／事實／程序」三欄分布，挑出最容易卡住的瓶頸點單點突破。',
};

export function getSubjectAxioms(subjectSlug: string): SubjectAxioms {
  return SUBJECT_FIRST_PRINCIPLES[subjectSlug] ?? DEFAULT_AXIOMS;
}

/**
 * Ultralearning 3-Column Auto-Classifier:
 * Classifies every concept into Concept (理解), Fact (記憶), or Procedure (演練).
 */
export function classifyConceptColumn(concept: TopicConcept): KnowledgeColumn {
  const hasProcedureSignal =
    Boolean(concept.steps && concept.steps.length >= 2) ||
    Boolean(concept.formula) ||
    /(步驟|計算|求解|繪製|測設|操作|換算|演練|作圖|推導|平差|方法)/.test(concept.heading);

  const hasFactSignal =
    Boolean(concept.table && !concept.formula) ||
    Boolean(concept.keyCards?.length && !concept.formula && !concept.steps?.length) ||
    /(CNS|規範|標準|分類|定義|詞彙|字彙|年代|類型|符號|圖例|法規|單位|特性表)/.test(concept.heading);

  if (hasProcedureSignal) return 'procedure';
  if (hasFactSignal) return 'fact';
  return 'concept';
}

export interface TopicColumnBreakdown {
  concept: { index: number; heading: string }[];
  fact: { index: number; heading: string }[];
  procedure: { index: number; heading: string }[];
  dominant: KnowledgeColumn;
  bottleneckHint: string;
}

export function analyzeTopicColumns(topic: TopicContent): TopicColumnBreakdown {
  const result: TopicColumnBreakdown = {
    concept: [],
    fact: [],
    procedure: [],
    dominant: 'concept',
    bottleneckHint: '',
  };

  topic.concepts.forEach((c, index) => {
    const col = classifyConceptColumn(c);
    result[col].push({ index, heading: c.heading });
  });

  const counts: [KnowledgeColumn, number][] = [
    ['procedure', result.procedure.length],
    ['concept', result.concept.length],
    ['fact', result.fact.length],
  ];
  counts.sort((a, b) => b[1] - a[1]);
  result.dominant = counts[0][0];

  if (result.dominant === 'procedure') {
    result.bottleneckHint = '本章以「程序演練」為主：切勿只看不動手，直接遮住步驟解例題並檢查單位與符號。';
  } else if (result.dominant === 'fact') {
    result.bottleneckHint = '本章以「事實規格」為主：別重複畫線，改用問題筆記本與 SRS 間隔提取鎖住規範數字。';
  } else {
    result.bottleneckHint = '本章以「底層概念」為主：用費曼白板講出物理／空間因果，再驗算條件變化。';
  }

  return result;
}

export interface TopicIdiotIndexRow {
  subjectSlug: string;
  subjectTitle: string;
  topicSlug: string;
  topicTitle: string;
  route: string;
  gradeLevel?: number;
  estimatedMinutes: number;
  examQuestionCount: number;
  conceptCount: number;
  dominantColumn: KnowledgeColumn;
  yieldScore: number;
  /** Musk Learning Idiot Index = estimatedMinutes / yieldScore (lower = higher leverage!) */
  idiotIndex: number;
  recommendation: 'core' | 'emphasize' | 'prunable';
  recommendationReason: string;
}

const EXAM_CORE_SUBJECTS = new Set([
  'mechanics',
  'materials',
  'surveying',
  'drafting',
  'math-c',
  'chinese',
  'english',
]);

export function computeSubjectPruningAnalysis(subject: SubjectData): {
  rows: TopicIdiotIndexRow[];
  recommendedPruneCount: number;
  totalMinutes: number;
} {
  const isExamCore = EXAM_CORE_SUBJECTS.has(subject.slug);
  const rows: TopicIdiotIndexRow[] = subject.topics.map((topic, idx) => {
    const estimatedMinutes = topic.estimatedMinutes ?? Math.max(15, topic.concepts.length * 4);
    const examQuestionCount = topic.covered_question_ids?.length ?? 0;
    const breakdown = analyzeTopicColumns(topic);
    const hasOutlineRefs = topic.concepts.some((c) => c.outlineRefs && c.outlineRefs.length > 0);
    const isFoundation = idx < 2 || Boolean(topic.step0Prerequisites?.length);

    // Yield score reflects real exam density + structural foundation value
    const yieldScore = Number(
      (
        1.0 +
        examQuestionCount * 0.75 +
        (isExamCore ? 1.2 : 0.4) +
        (hasOutlineRefs ? 0.8 : 0) +
        (isFoundation ? 0.7 : 0) +
        (topic.examHitRate ? topic.examHitRate * 0.35 : 0)
      ).toFixed(2)
    );

    const idiotIndex = Number((estimatedMinutes / Math.max(1, yieldScore)).toFixed(1));

    let recommendation: 'core' | 'emphasize' | 'prunable' = 'emphasize';
    let recommendationReason = '具課綱與實務橋接價值，依個人弱點精讀。';

    if (examQuestionCount >= 5 || (isExamCore && idiotIndex <= 6.5) || (isExamCore && isFoundation)) {
      recommendation = 'core';
      recommendationReason =
        examQuestionCount >= 5
          ? `111–115 真題高頻核心（${examQuestionCount} 題），屬不可妥協安全邊際。`
          : '後續章節底層公理底座，優先建立直覺。';
    } else if (idiotIndex >= 11 || (!isExamCore && examQuestionCount === 0 && idx >= 3)) {
      recommendation = 'prunable';
      recommendationReason =
        examQuestionCount === 0
          ? '近五年統測真題未直接覆蓋，考前衝刺可先裁剪延後，實戰遇到再補回。'
          : '單位時間投報率較低（白痴指數偏高），建議先濃縮重點或延後。';
    }

    return {
      subjectSlug: subject.slug,
      subjectTitle: subject.title,
      topicSlug: topic.slug,
      topicTitle: topic.title,
      route: `/subjects/${subject.slug}/${topic.slug}`,
      gradeLevel: topic.gradeLevel,
      estimatedMinutes,
      examQuestionCount,
      conceptCount: topic.concepts.length,
      dominantColumn: breakdown.dominant,
      yieldScore,
      idiotIndex,
      recommendation,
      recommendationReason,
    };
  });

  // Ensure Musk's 10% pruning benchmark always surfaces at least 1 candidate per subject for deliberate evaluation
  if (rows.length >= 4 && rows.filter((r) => r.recommendation === 'prunable').length === 0) {
    const highestIndex = [...rows].sort((a, b) => b.idiotIndex - a.idiotIndex)[0];
    if (highestIndex) {
      highestIndex.recommendation = 'prunable';
      highestIndex.recommendationReason =
        '本科相對白痴指數最高章節：可評估是否先略過枝節、集中火力攻克高頻核心。';
    }
  }

  return {
    rows,
    recommendedPruneCount: rows.filter((r) => r.recommendation === 'prunable').length,
    totalMinutes: rows.reduce((sum, r) => sum + r.estimatedMinutes, 0),
  };
}
