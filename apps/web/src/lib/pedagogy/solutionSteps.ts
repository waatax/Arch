import type { PracticeItem } from '@/data/types';

// Strip inline HTML / bold markers before truncating: cutting inside a tag ("<span class='…") leaves an unclosed
// attribute that swallows the following list items when the HTML is parsed, and breaks hydration.
function compact(text: string, max = 88) {
  const value = text
    .replace(/<[^>]*>/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    // Drop a leading label such as 【入門示範】 so quoted questions start with the question itself.
    .replace(/^【[^】]{1,12}】\s*/, '');
  if (value.length <= max) return value;
  let cut = value.slice(0, max);
  // Never leave an unpaired $ that would open KaTeX math mid-sentence.
  if ((cut.match(/\$/g) ?? []).length % 2) cut = cut.slice(0, cut.lastIndexOf('$'));
  return `${cut.trimEnd()}…`;
}

/** 只有平衡與單位換算這兩類步驟有固定、具體的檢核動作；其他步驟沒有作者理由時就不補話。 */
function specificCheck(step: string) {
  if (/單位.{0,12}(換算|統一)|(換算|統一).{0,12}單位/i.test(step)) return '先確認換算倍率；面積與體積須分別使用長度倍率的平方與立方。';
  if (/∑\s*F|Σ\s*F|力平衡|垂直平衡|水平平衡/i.test(step)) return '檢查所選方向的合力是否為零，並確認自由體圖沒有漏掉反力或把力的方向畫反。';
  if (/∑\s*M|Σ\s*M|力矩平衡|對.{0,8}取矩|對.{0,8}取力矩/i.test(step)) return '檢查每個力對所選取矩點的垂直力臂；通過該點的力不產生力矩。';
  return '';
}

/**
 * 為自我練習題生成具針對性的三階破題提示；若原始 hints 含通用樣板句則自動升級為題目專屬提示。
 */
export function buildPracticeHints(item: PracticeItem, topicTitle?: string): string[] {
  const existing = (item.hints ?? []).map((h) => h.trim()).filter(Boolean);
  const hasGeneric = existing.some((h) =>
    /分析題目核心條件與|先判斷空格所需之詞性或句型語法功能|將已知數值代入公式並注意單位換算/.test(h),
  );
  if (existing.length >= 2 && !hasGeneric) {
    return existing;
  }

  const rawSteps = (item.steps ?? []).map((s) => s.split('｜為什麼：')[0].trim()).filter(Boolean);
  const firstStep = compact(rawSteps[0] ?? '', 84);
  const secondStep = compact(rawSteps[1] ?? rawSteps[0] ?? '', 84);
  const qSnippet = compact(item.question, 64);

  return [
    `第 1 步（審題與條件定位）：先從「${qSnippet}」圈出已知數據、關鍵專有名詞與提問方向（注意單位與正負號）。`,
    firstStep
      ? `第 2 步（核心公式／定律切入）：本題破題關鍵為「${firstStep}」。`
      : `第 2 步（核心公式／定律切入）：對照《${topicTitle ?? '本章'}》核心公式或規範定義列出關係式。`,
    rawSteps.length > 1
      ? `第 3 步（推導與驗算收斂）：接著依「${secondStep}」完成計算或選項排除，並檢核答案量綱。`
      : `第 3 步（推導與驗算收斂）：將條件代入關係式求得結果，並反推檢查是否完全符合題幹限制。`,
  ];
}

/** 把塞了好幾個動作的長步驟拆開，一行只做一件事（不拆含 HTML 或 LaTeX 的步驟）。 */
function splitPackedSteps(rawSteps: string[]): string[] {
  if (rawSteps.length >= 3) return rawSteps;
  return rawSteps.flatMap((step) => {
    if (/<[^>]*>|\$/.test(step) || step.includes('｜為什麼：')) return [step];
    const clauses = step
      .split(/[；。]/)
      .map((c) => c.trim())
      .filter(Boolean);
    return clauses.length >= 2 && clauses.every((c) => c.length >= 6) ? clauses.map((c) => `${c}。`) : [step];
  });
}

/**
 * 回傳作者寫的解題步驟，格式為「做法」或「做法｜為什麼：理由」。
 * 不加任何每題都相同的開場、收尾或檢核句；易錯點、捷徑與答案由頁面另外呈現，這裡不重複。
 */
export function buildDetailedSolution(item: PracticeItem): string[] {
  const steps = splitPackedSteps(item.steps.map((step) => step.trim()).filter(Boolean)).map((step) => {
    // The page numbers the list itself, so drop a hand-written "步驟 1：" prefix.
    const [move, why] = step.replace(/^(?:步驟|Step)\s*\d+\s*[：:.、]\s*/i, '').split('｜為什麼：');
    const reason = why?.trim() || specificCheck(move);
    return reason ? `${move.trim()}｜為什麼：${reason}` : move.trim();
  });
  return [...new Set(steps)];
}
