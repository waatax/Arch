/**
 * Three-Engine Adaptive Flow Algorithm (Lightweight IRT × Csikszentmihalyi Flow Channel)
 * Calculates optimal difficulty, scaffolding needs, and flow zone based on live performance.
 */

export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type FlowZone = 'boredom' | 'flow' | 'anxiety';

export interface StudentState {
  streak: number;
  recentAccuracy: number[]; // 1 for correct, 0 for incorrect (last 5-10 questions)
  averageTimePerQuestionMs: number;
}

/**
 * Calculates the next recommended difficulty based on the student's state.
 */
export function calculateNextDifficulty(state: StudentState): DifficultyLevel {
  const correctCount = state.recentAccuracy.reduce((a, b) => a + b, 0);
  const accuracyRate = state.recentAccuracy.length > 0 ? correctCount / state.recentAccuracy.length : 1;

  if (accuracyRate >= 0.8 && state.streak >= 3) {
    return 'hard';
  } else if (accuracyRate <= 0.4) {
    return 'easy';
  } else {
    return 'medium';
  }
}

/**
 * Maps current accuracy & pace onto Csikszentmihalyi's Flow Channel.
 */
export function evaluateFlowZone(state: StudentState): FlowZone {
  if (state.recentAccuracy.length < 2) return 'flow';
  const rate = state.recentAccuracy.reduce((a, b) => a + b, 0) / state.recentAccuracy.length;
  if (rate >= 0.88 && state.averageTimePerQuestionMs < 45000) return 'boredom';
  if (rate <= 0.45) return 'anxiety';
  return 'flow';
}

/**
 * Determines if the student needs scaffolding (step-by-step hints / prerequisite chaining)
 * for the next question. Triggered if the student gets 2 consecutive incorrect answers.
 */
export function needsScaffolding(state: StudentState): boolean {
  if (state.recentAccuracy.length < 2) return false;
  const lastTwo = state.recentAccuracy.slice(-2);
  return lastTwo[0] === 0 && lastTwo[1] === 0;
}
