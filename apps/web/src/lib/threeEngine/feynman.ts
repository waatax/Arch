export interface FeynmanAnalysis {
  score: number;
  verdict: 'mastered' | 'developing' | 'illusion_alert';
  verdictLabel: string;
  flaggedJargon: string[];
  hasPlainAnalogy: boolean;
  hasCausalMechanism: boolean;
  hasRealExample: boolean;
  socraticQuestions: string[];
  strengths: string[];
}

const ARCHITECTURAL_JARGON = [
  '慣性矩',
  '截面模數',
  '莫爾圓',
  '主應力',
  '剪力中心',
  '靜不定',
  '零力桿',
  '水灰比',
  '水化熱',
  '坍度',
  '氯離子',
  '視準軸',
  '閉合差',
  '導線平差',
  '方位角',
  '第三角法',
  '正投影',
  '消點',
  '撓度',
  '虎克定律',
  '拉密定理',
  '泊松比',
  '保護層',
  '共振',
  '阻尼',
];

const ANALOGY_MARKERS = ['就像', '好比', '如同', '想像', '生活', '例如', '比方', '比如', '工地', '房子', '橋', '桌子', '尺', '水'];
const CAUSAL_MARKERS = ['因為', '所以', '因此', '導致', '使得', '當', '如果', '只要', '就會', '平衡', '守恆', '決定', '代表', '意思是'];

/**
 * Local deterministic Feynman Intuition & Jargon-Jump Analyzer (zero server/LLM needed).
 * Detects "Illusion of Explanatory Depth" and fires Musk-style Socratic drill-down questions.
 */
export function evaluateFeynmanExplanation(params: {
  topicTitle: string;
  explanation: string;
  example: string;
}): FeynmanAnalysis {
  const cleanExp = params.explanation.trim();
  const cleanEx = params.example.trim();
  const combined = `${cleanExp} ${cleanEx}`;

  const wordLen = cleanExp.length;
  const hasPlainAnalogy = ANALOGY_MARKERS.some((m) => combined.includes(m));
  const hasCausalMechanism = CAUSAL_MARKERS.some((m) => cleanExp.includes(m));
  const hasRealExample = cleanEx.length >= 12;

  // Detect jargon terms used without an explanatory cue nearby (e.g., 也就是 / 指的是 / 就是)
  const flaggedJargon = ARCHITECTURAL_JARGON.filter((term) => {
    if (!cleanExp.includes(term)) return false;
    const idx = cleanExp.indexOf(term);
    const windowText = cleanExp.slice(Math.max(0, idx - 12), Math.min(cleanExp.length, idx + term.length + 24));
    const explainedNearby = /(就是|指的是|意思是|也就是|白話|代表|用來衡量|決定了)/.test(windowText);
    return !explainedNearby;
  }).slice(0, 4);

  let score = 0;
  if (wordLen >= 25) score += 25;
  else if (wordLen >= 10) score += 12;
  if (wordLen >= 60) score += 10;
  if (hasCausalMechanism) score += 25;
  if (hasPlainAnalogy) score += 15;
  if (hasRealExample) score += 25;
  score = Math.max(0, Math.min(100, score - flaggedJargon.length * 8));

  const strengths: string[] = [];
  if (hasCausalMechanism) strengths.push('已嘗試說明「因果與成立機制」，不只是抄名詞。');
  if (hasRealExample) strengths.push('已連結具體建築或生活場景，有助長遠遷移。');
  if (hasPlainAnalogy) strengths.push('善用具體意象或類比，降低抽象認知負荷。');
  if (flaggedJargon.length === 0 && wordLen >= 25) strengths.push('沒有未解釋的術語跳躍，表達貼近費曼白話標準。');

  const socraticQuestions: string[] = [];
  if (flaggedJargon.length > 0) {
    socraticQuestions.push(
      `【術語跳躍追問】你提到了「${flaggedJargon.join('、')}」，如果面前是一位剛進建築科的高一新生，不能重複這幾個名詞，你會怎麼用白話解釋它？`
    );
  }
  if (!hasCausalMechanism) {
    socraticQuestions.push(
      `【底層公理追問】針對「${params.topicTitle}」，這個規則「為什麼」必然成立？如果拿掉它的前提條件，會發生什麼事？`
    );
  }
  if (!hasRealExample) {
    socraticQuestions.push(
      `【真實遷移追問】離開考卷後，在真實建築工地、設計事務所或日常生活中，你會在哪一個具體瞬間用到「${params.topicTitle}」？`
    );
  }
  socraticQuestions.push(
    `【邊界極端測試】把你剛才描述的一個關鍵數值（例如載重、跨度、水灰比或比例尺）變成原來的 2 倍，結果會線性變 2 倍，還是平方／反比劇烈改變？`
  );

  let verdict: FeynmanAnalysis['verdict'] = 'illusion_alert';
  let verdictLabel = '偵測到「解釋深度錯覺」：尚停留在表層印象，建議補齊因果與白話例證';
  if (score >= 78 && flaggedJargon.length <= 1) {
    verdict = 'mastered';
    verdictLabel = '費曼直覺驗收通過：你已能用白話講透底層原理並連結實務';
  } else if (score >= 48) {
    verdict = 'developing';
    verdictLabel = '直覺成形中：已掌握主幹，依下方蘇格拉底追問補強最後一哩路';
  }

  return {
    score,
    verdict,
    verdictLabel,
    flaggedJargon,
    hasPlainAnalogy,
    hasCausalMechanism,
    hasRealExample,
    socraticQuestions,
    strengths,
  };
}
