import { chineseScenarios, englishScenarios, mathScenarios } from './common';
import { chemistryScenarios, civicsScenarios, extensionScenarios, geographyScenarios, historyScenarios, physicsScenarios } from './enrichment';
import { draftingScenarios, materialsScenarios, mechanicsScenarios, surveyingScenarios } from './professional';
import type { ScenarioLesson } from './types';

export const scenarios: Record<string, ScenarioLesson[]> = {
  mechanics: mechanicsScenarios,
  materials: materialsScenarios,
  surveying: surveyingScenarios,
  drafting: draftingScenarios,
  'math-c': mathScenarios,
  chinese: chineseScenarios,
  english: englishScenarios,
  physics: physicsScenarios,
  chemistry: chemistryScenarios,
  history: historyScenarios,
  geography: geographyScenarios,
  civics: civicsScenarios,
  extensions: extensionScenarios,
};

export function getScenario(subject: string, topic: string) {
  return scenarios[subject]?.find((lesson) => lesson.topic === topic);
}
