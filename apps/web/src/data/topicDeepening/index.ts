import type { SubjectData } from '../types';
import type { DeepeningMap } from './types';
import { draftingDeepening } from './drafting';
import { extensionsDeepening } from './extensions';
import { chineseDeepening, englishDeepening } from './language';
import { materialsDeepening } from './materials';
import { mathCDeepening } from './mathC';
import { mechanicsDeepening } from './mechanics';
import { chemistryDeepening, physicsDeepening } from './science';
import { civicsDeepening, geographyDeepening, historyDeepening } from './social';
import { surveyingDeepening } from './surveying';

/** subjectSlug → topicSlug → 加深包（2 則迷思對照、1 題附理由示範、2 題換條件練習） */
export const topicDeepening: Record<string, DeepeningMap> = {
  mechanics: mechanicsDeepening,
  materials: materialsDeepening,
  surveying: surveyingDeepening,
  drafting: draftingDeepening,
  'math-c': mathCDeepening,
  physics: physicsDeepening,
  chemistry: chemistryDeepening,
  chinese: chineseDeepening,
  english: englishDeepening,
  history: historyDeepening,
  geography: geographyDeepening,
  civics: civicsDeepening,
  extensions: extensionsDeepening,
};

/**
 * 把加深包接在各主題既有教材之後。
 * 只追加、不改動既有概念的順序，學生以概念序號儲存的進度不受影響。
 */
export function applyTopicDeepening(subjects: SubjectData[]): SubjectData[] {
  return subjects.map((subject) => ({
    ...subject,
    topics: subject.topics.map((topic) => {
      const pack = topicDeepening[subject.slug]?.[topic.slug];
      if (!pack) return topic;
      return {
        ...topic,
        fatalTraps: [...(topic.fatalTraps ?? []), ...pack.traps],
        worked_examples: [...(topic.worked_examples ?? []), pack.worked],
        practices: [...(topic.practices ?? []), ...pack.practices],
      };
    }),
  }));
}
