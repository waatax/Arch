import { chineseScenarios, englishScenarios, mathScenarios } from './common';
import { chemistryScenarios, civicsScenarios, extensionScenarios, geographyScenarios, historyScenarios, physicsScenarios } from './enrichment';
import { draftingScenarios, materialsScenarios, mechanicsScenarios, surveyingScenarios } from './professional';
import { scenarioVariations } from './variations';
import type { ScenarioLesson } from './types';

function attachVariations(subject: string, lessons: ScenarioLesson[]): ScenarioLesson[] {
  return lessons.map((lesson) => ({
    ...lesson,
    variation: scenarioVariations[`${subject}/${lesson.topic}`],
  }));
}

export const scenarios: Record<string, ScenarioLesson[]> = {
  mechanics: attachVariations('mechanics', mechanicsScenarios),
  materials: attachVariations('materials', materialsScenarios),
  surveying: attachVariations('surveying', surveyingScenarios),
  drafting: attachVariations('drafting', draftingScenarios),
  'math-c': attachVariations('math-c', mathScenarios),
  chinese: attachVariations('chinese', chineseScenarios),
  english: attachVariations('english', englishScenarios),
  physics: attachVariations('physics', physicsScenarios),
  chemistry: attachVariations('chemistry', chemistryScenarios),
  history: attachVariations('history', historyScenarios),
  geography: attachVariations('geography', geographyScenarios),
  civics: attachVariations('civics', civicsScenarios),
  extensions: attachVariations('extensions', extensionScenarios),
};

export function getScenario(subject: string, topic: string) {
  return scenarios[subject]?.find((lesson) => lesson.topic === topic);
}
