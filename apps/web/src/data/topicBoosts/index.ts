import type { SubjectData } from '../types';
import type { SubjectBoostMap, TopicBoost } from './types';
import { mechanicsBoosts } from './mechanics';
import { materialsBoosts } from './materials';
import { surveyingBoosts } from './surveying';
import { draftingBoosts } from './drafting';
import { mathCBoosts } from './math-c';
import { physicsBoosts, chemistryBoosts } from './science';
import { chineseBoosts, englishBoosts } from './language';
import { historyBoosts, geographyBoosts, civicsBoosts } from './social';
import { extensionsBoosts } from './extensions';
import { mechanicsV102 } from './v102/mechanics';
import { materialsV102 } from './v102/materials';
import { surveyingV102 } from './v102/surveying';
import { draftingV102 } from './v102/drafting';
import { mathCV102 } from './v102/math-c';
import { chineseV102, englishV102 } from './v102/language';
import { extensionsV102 } from './v102/extensions';
import { physicsV102, chemistryV102, historyV102, geographyV102, civicsV102 } from './v102/scienceSocial';

export type { BoostConcept, BoostQuizItem, SubjectBoostMap, TopicBoost } from './types';

function mergeBoostMaps(base: SubjectBoostMap, extra: SubjectBoostMap): SubjectBoostMap {
  const out: SubjectBoostMap = {};
  const slugs = new Set([...Object.keys(base), ...Object.keys(extra)]);
  for (const slug of slugs) {
    const a: TopicBoost | undefined = base[slug];
    const b: TopicBoost | undefined = extra[slug];
    out[slug] = {
      concepts: [...(a?.concepts ?? []), ...(b?.concepts ?? [])],
      quiz: [...(a?.quiz ?? []), ...(b?.quiz ?? [])],
    };
  }
  return out;
}

/** subjectSlug → topicSlug → 加值包（整合 V10.1 頂標加值與 V10.2 統測建築深耕包） */
export const topicBoostRegistry: Record<string, SubjectBoostMap> = {
  mechanics: mergeBoostMaps(mechanicsBoosts, mechanicsV102),
  materials: mergeBoostMaps(materialsBoosts, materialsV102),
  surveying: mergeBoostMaps(surveyingBoosts, surveyingV102),
  drafting: mergeBoostMaps(draftingBoosts, draftingV102),
  'math-c': mergeBoostMaps(mathCBoosts, mathCV102),
  physics: mergeBoostMaps(physicsBoosts, physicsV102),
  chemistry: mergeBoostMaps(chemistryBoosts, chemistryV102),
  chinese: mergeBoostMaps(chineseBoosts, chineseV102),
  english: mergeBoostMaps(englishBoosts, englishV102),
  history: mergeBoostMaps(historyBoosts, historyV102),
  geography: mergeBoostMaps(geographyBoosts, geographyV102),
  civics: mergeBoostMaps(civicsBoosts, civicsV102),
  extensions: mergeBoostMaps(extensionsBoosts, extensionsV102),
};

/** 把加值包併入主題資料（就地修改，重複呼叫不會重複加入）。 */
export function applyTopicBoosts(subjects: SubjectData[]): SubjectData[] {
  for (const subject of subjects) {
    const map = topicBoostRegistry[subject.slug];
    if (!map) continue;
    for (const topic of subject.topics) {
      const boost = map[topic.slug];
      if (!boost || topic.boostQuiz) continue;
      for (const concept of boost.concepts) {
        topic.concepts.push({
          heading: concept.heading,
          outlineRefs: concept.outlineRefs,
          body: concept.body,
          ...(concept.steps ? { steps: concept.steps } : {}),
          ...(concept.formula ? { formula: concept.formula } : {}),
          table: concept.table,
          keyCards: concept.cards.map(([label, value]) => ({ label, value })),
          boost: true,
        });
      }
      topic.boostQuiz = boost.quiz;
    }
  }
  return subjects;
}
