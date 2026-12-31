import type { SubjectData } from '../types';
import type { SubjectBoostMap } from './types';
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
import {
  mechanicsQuizV104,
  materialsQuizV104,
  surveyingQuizV104,
  draftingQuizV104,
  mathCQuizV104,
} from './v104/proQuiz';
import {
  chineseQuizV104,
  englishQuizV104,
  physicsQuizV104,
  chemistryQuizV104,
  historyQuizV104,
  geographyQuizV104,
  civicsQuizV104,
  extensionsQuizV104,
} from './v104/generalQuiz';

export type { BoostConcept, BoostQuizItem, SubjectBoostMap, TopicBoost } from './types';

function mergeBoostMaps(...maps: SubjectBoostMap[]): SubjectBoostMap {
  const out: SubjectBoostMap = {};
  const slugs = new Set(maps.flatMap((m) => Object.keys(m)));
  for (const slug of slugs) {
    out[slug] = {
      concepts: maps.flatMap((m) => m[slug]?.concepts ?? []),
      quiz: maps.flatMap((m) => m[slug]?.quiz ?? []),
    };
  }
  return out;
}

/** subjectSlug → topicSlug → 加值包（整合 V10.1 頂標加值、V10.2 深耕包與 V10.4 均衡高鑑別挑戰題庫） */
export const topicBoostRegistry: Record<string, SubjectBoostMap> = {
  mechanics: mergeBoostMaps(mechanicsBoosts, mechanicsV102, mechanicsQuizV104),
  materials: mergeBoostMaps(materialsBoosts, materialsV102, materialsQuizV104),
  surveying: mergeBoostMaps(surveyingBoosts, surveyingV102, surveyingQuizV104),
  drafting: mergeBoostMaps(draftingBoosts, draftingV102, draftingQuizV104),
  'math-c': mergeBoostMaps(mathCBoosts, mathCV102, mathCQuizV104),
  physics: mergeBoostMaps(physicsBoosts, physicsV102, physicsQuizV104),
  chemistry: mergeBoostMaps(chemistryBoosts, chemistryV102, chemistryQuizV104),
  chinese: mergeBoostMaps(chineseBoosts, chineseV102, chineseQuizV104),
  english: mergeBoostMaps(englishBoosts, englishV102, englishQuizV104),
  history: mergeBoostMaps(historyBoosts, historyV102, historyQuizV104),
  geography: mergeBoostMaps(geographyBoosts, geographyV102, geographyQuizV104),
  civics: mergeBoostMaps(civicsBoosts, civicsV102, civicsQuizV104),
  extensions: mergeBoostMaps(extensionsBoosts, extensionsV102, extensionsQuizV104),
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
