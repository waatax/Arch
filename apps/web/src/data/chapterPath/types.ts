/** 驗算：[JavaScript 算式, 教材中寫出的數值]。validate-chapter-path.mjs 會重算並確認數值出現在內文。 */
export type PathCheck = [expression: string, value: number];

/** 每章的學習流程：目標 → 起點檢查 → 題型判斷 → 半成品例題 → 離章檢核 */
export interface ChapterPath {
  /** 學完能做到的事，可以當場驗證 */
  goals: string[];
  /** 起點檢查：不會時先補什麼 */
  start: { question: string; answer: string; ifStuck: string };
  /** 看到什麼 → 用什麼方法 */
  choose: { cue: string; method: string }[];
  /** 半成品例題：前半已完成，後半由學生補上 */
  half: { question: string; given: string[]; blanks: { prompt: string; answer: string }[] };
  /** 離章檢核：concept 為答錯時要回去重讀的觀念編號（從 1 起算） */
  exit: { question: string; answer: string; concept: number }[];
  checks: PathCheck[];
}

export type ChapterPathMap = Record<string, ChapterPath>;

type Pair = [string, string];

/** 緊湊寫法，讓各科檔案一眼看得到內容 */
export const path = (
  goals: string[],
  start: [question: string, answer: string, ifStuck: string],
  choose: Pair[],
  half: [question: string, given: string[], blanks: Pair[]],
  exit: [question: string, answer: string, concept: number][],
  checks: PathCheck[] = [],
): ChapterPath => ({
  goals,
  start: { question: start[0], answer: start[1], ifStuck: start[2] },
  choose: choose.map(([cue, method]) => ({ cue, method })),
  half: { question: half[0], given: half[1], blanks: half[2].map(([prompt, answer]) => ({ prompt, answer })) },
  exit: exit.map(([question, answer, concept]) => ({ question, answer, concept })),
  checks,
});
