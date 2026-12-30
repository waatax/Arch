import type { ConceptVisual, TopicVisualMap } from './types';
import { chemistryVisuals } from './chemistry';
import { chineseVisuals } from './chinese';
import { civicsVisuals } from './civics';
import { draftingVisuals } from './drafting';
import { englishVisuals } from './english';
import { extensionsVisuals } from './extensions';
import { geographyVisuals } from './geography';
import { historyVisuals } from './history';
import { materialsVisuals } from './materials';
import { mathCVisuals } from './math-c';
import { mechanicsVisuals } from './mechanics';
import { physicsVisuals } from './physics';
import { surveyingVisuals } from './surveying';
import { mechanicsVisualsV102 } from './v102/mechanics';
import { materialsVisualsV102 } from './v102/materials';
import { surveyingVisualsV102 } from './v102/surveying';
import { draftingVisualsV102 } from './v102/drafting';
import { mathCVisualsV102 } from './v102/mathC';
import {
  chineseVisualsV102,
  englishVisualsV102,
  extensionsVisualsV102,
  physicsVisualsV102,
  chemistryVisualsV102,
  socialVisualsV102,
} from './v102/languageScienceSocial';
import {
  mechanicsVisualsV103,
  materialsVisualsV103,
  surveyingVisualsV103,
} from './v103/proOne';
import {
  draftingVisualsV103,
  mathCVisualsV103,
} from './v103/proTwo';
import {
  chineseVisualsV103,
  englishVisualsV103,
  physicsVisualsV103,
  chemistryVisualsV103,
} from './v103/general';
import {
  historyVisualsV103,
  geographyVisualsV103,
  civicsVisualsV103,
  extensionsVisualsV103,
} from './v103/socialExt';

export type { ConceptVisual, ConceptVisualKind, ConceptVisualTable, TopicVisualMap } from './types';

function mergeVisualMaps(base: TopicVisualMap, ...extras: (TopicVisualMap | undefined)[]): TopicVisualMap {
  const out: TopicVisualMap = { ...base };
  for (const extra of extras) {
    if (!extra) continue;
    for (const [slug, visuals] of Object.entries(extra)) {
      out[slug] = [...(out[slug] ?? []), ...visuals];
    }
  }
  return out;
}

/** subjectSlug → topicSlug → visuals（整合 V10.1、V10.2 與 V10.3 統測建築向量圖解庫） */
export const conceptVisualRegistry: Record<string, TopicVisualMap> = {
  mechanics: mergeVisualMaps(mechanicsVisuals, mechanicsVisualsV102, mechanicsVisualsV103),
  materials: mergeVisualMaps(materialsVisuals, materialsVisualsV102, materialsVisualsV103),
  surveying: mergeVisualMaps(surveyingVisuals, surveyingVisualsV102, surveyingVisualsV103),
  drafting: mergeVisualMaps(draftingVisuals, draftingVisualsV102, draftingVisualsV103),
  chinese: mergeVisualMaps(chineseVisuals, chineseVisualsV102, chineseVisualsV103),
  english: mergeVisualMaps(englishVisuals, englishVisualsV102, englishVisualsV103),
  'math-c': mergeVisualMaps(mathCVisuals, mathCVisualsV102, mathCVisualsV103),
  physics: mergeVisualMaps(physicsVisuals, physicsVisualsV102, physicsVisualsV103),
  chemistry: mergeVisualMaps(chemistryVisuals, chemistryVisualsV102, chemistryVisualsV103),
  history: mergeVisualMaps(historyVisuals, socialVisualsV102.history, historyVisualsV103),
  geography: mergeVisualMaps(geographyVisuals, socialVisualsV102.geography, geographyVisualsV103),
  civics: mergeVisualMaps(civicsVisuals, socialVisualsV102.civics, civicsVisualsV103),
  extensions: mergeVisualMaps(extensionsVisuals, extensionsVisualsV102, extensionsVisualsV103),
};

/** 去除 HTML／Markdown 標記後的觀念標題，用於比對 ConceptVisual.concept */
export function normalizeHeading(heading: string): string {
  return heading
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getConceptVisuals(subjectSlug: string, topicSlug: string): ConceptVisual[] {
  return conceptVisualRegistry[subjectSlug]?.[topicSlug] ?? [];
}

/** 依觀念順序分組；找不到對應觀念的圖像不會被顯示（驗證腳本會在 build 前攔截） */
export function groupVisualsByConcept(headings: string[], visuals: ConceptVisual[]): ConceptVisual[][] {
  const normalized = headings.map(normalizeHeading);
  const groups: ConceptVisual[][] = headings.map(() => []);
  for (const visual of visuals) {
    const key = normalizeHeading(visual.concept);
    const index = normalized.findIndex((heading) => heading.startsWith(key));
    if (index >= 0) groups[index].push(visual);
  }
  return groups;
}
