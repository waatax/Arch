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
import { topicDeepeningV103Pro } from './v103Pro';
import { topicDeepeningV103General } from './v103General';

const v103All = { ...topicDeepeningV103Pro, ...topicDeepeningV103General };

function mergeV103(subjectSlug: string, base: DeepeningMap): DeepeningMap {
  const addons = v103All[subjectSlug];
  if (!addons) return base;
  const out: DeepeningMap = {};
  for (const [slug, pack] of Object.entries(base)) {
    const extra = addons[slug];
    out[slug] = extra
      ? {
          ...pack,
          practices: [...pack.practices, extra.practice],
          checks: [...pack.checks, ...extra.checks],
        }
      : pack;
  }
  return out;
}

/** subjectSlug → topicSlug → 加深包（2 則迷思對照、1 題附理由示範、3 題換條件與綜合檢核練習） */
export const topicDeepening: Record<string, DeepeningMap> = {
  mechanics: mergeV103('mechanics', mechanicsDeepening),
  materials: mergeV103('materials', materialsDeepening),
  surveying: mergeV103('surveying', surveyingDeepening),
  drafting: mergeV103('drafting', draftingDeepening),
  'math-c': mergeV103('math-c', mathCDeepening),
  physics: mergeV103('physics', physicsDeepening),
  chemistry: mergeV103('chemistry', chemistryDeepening),
  chinese: mergeV103('chinese', chineseDeepening),
  english: mergeV103('english', englishDeepening),
  history: mergeV103('history', historyDeepening),
  geography: mergeV103('geography', geographyDeepening),
  civics: mergeV103('civics', civicsDeepening),
  extensions: mergeV103('extensions', extensionsDeepening),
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
