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

/** 練習題提示：優先用作者寫的提示；沒有時取該題解法的前兩步（至少保留最後一步不透露）。 */
export function buildPracticeHints(item: PracticeItem): string[] {
  const written = (item.hints ?? [])
    .map((hint) => hint.trim())
    .filter((hint) => hint && !/分析題目核心條件與|先判斷空格所需之詞性或句型語法功能|將已知數值代入公式並注意單位換算/.test(hint));
  if (written.length) return written;
  const moves = (item.steps ?? []).map((step) => step.split('｜為什麼：')[0].trim()).filter(Boolean);
  return moves.slice(0, Math.min(2, Math.max(0, moves.length - 1))).map((move) => compact(move, 84));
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
