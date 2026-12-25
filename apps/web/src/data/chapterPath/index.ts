import type { ChapterPath, ChapterPathMap } from './types';
import { draftingPath } from './drafting';
import { extensionsPath } from './extensions';
import { chinesePath, englishPath } from './language';
import { materialsPath } from './materials';
import { mathCPath } from './mathC';
import { mechanicsPath } from './mechanics';
import { chemistryPath, physicsPath } from './science';
import { civicsPath, geographyPath, historyPath } from './social';
import { surveyingPath } from './surveying';

export type { ChapterPath } from './types';

/** subjectSlug → topicSlug → 學習流程（目標、起點檢查、題型判斷、半成品例題、離章檢核） */
export const chapterPaths: Record<string, ChapterPathMap> = {
  mechanics: mechanicsPath,
  materials: materialsPath,
  surveying: surveyingPath,
  drafting: draftingPath,
  'math-c': mathCPath,
  physics: physicsPath,
  chemistry: chemistryPath,
  chinese: chinesePath,
  english: englishPath,
  history: historyPath,
  geography: geographyPath,
  civics: civicsPath,
  extensions: extensionsPath,
};

export const getChapterPath = (subjectSlug: string, topicSlug: string): ChapterPath | undefined =>
  chapterPaths[subjectSlug]?.[topicSlug];
