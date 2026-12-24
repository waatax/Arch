import type { FatalTrapItem, PracticeItem } from '../types';

/** 驗算：[JavaScript 算式, 教材中寫出的數值]。validate-topic-deepening.mjs 會重算並確認數值真的出現在內文。 */
export type Check = [expression: string, value: number];

export interface DeepeningPack {
  traps: FatalTrapItem[];
  worked: PracticeItem;
  practices: PracticeItem[];
  checks: Check[];
}

/** topicSlug → 加深包 */
export type DeepeningMap = Record<string, DeepeningPack>;

/** 步驟以「做法｜理由」書寫，輸出成全站共用的「做法｜為什麼：理由」。 */
const withReason = (step: string) => step.replace('｜', '｜為什麼：');

/** 迷思對照：情境、常見的錯誤想法、正確想法 */
export const trap = (trapDescription: string, wrongThinking: string, correctThinking: string): FatalTrapItem => ({
  trapDescription,
  wrongThinking,
  correctThinking,
});

/** 加深示範題：每一步都要有理由，並指出最常錯在哪裡 */
export const ex = (question: string, steps: string[], answer: string, commonMistake: string): PracticeItem => ({
  question,
  difficulty: '加深示範',
  steps: steps.map(withReason),
  answer,
  commonMistake,
});

/** 換條件練習 */
export const pr = (question: string, steps: string[], answer: string): PracticeItem => ({
  question,
  difficulty: '換條件練習',
  steps: steps.map(withReason),
  answer,
});

export const pack = (
  traps: FatalTrapItem[],
  worked: PracticeItem,
  practices: PracticeItem[],
  checks: Check[] = [],
): DeepeningPack => ({ traps, worked, practices, checks });
