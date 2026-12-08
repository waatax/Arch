import type { PracticeItem } from '../types';

/** Difficulty label shown on the page for every from-zero example. */
export const BEGINNER_DIFFICULTY = '入門';

/**
 * One from-zero worked example: written for a student meeting the topic for the
 * first time. Each step is "what we do｜為什麼：why we do it" so the page can show
 * the reasoning, not just the move.
 */
export function b(
  question: string,
  steps: string[],
  answer: string,
  commonMistake: string,
  eliteShortcut: string,
): PracticeItem {
  return {
    question: `【入門示範】${question}`,
    difficulty: BEGINNER_DIFFICULTY,
    steps,
    answer,
    commonMistake,
    eliteShortcut,
  };
}

export type BeginnerExampleMap = Record<string, PracticeItem>;
