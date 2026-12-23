import type { PracticeItem, SubjectData } from '../types';
import { professionalBeginnerExamples } from './professional';
import { sciencesLanguageBeginnerExamples } from './sciencesLanguage';
import { socialExtensionsBeginnerExamples } from './socialExtensions';
import { mechanicsMathEnglishBeginnerExamples } from './mechanicsMathEnglish';
import type { BeginnerExampleMap } from './types';

export { BEGINNER_DIFFICULTY } from './types';

/** Keyed by "subject/topic". */
export const beginnerExamples: BeginnerExampleMap = {
  ...professionalBeginnerExamples,
  ...sciencesLanguageBeginnerExamples,
  ...socialExtensionsBeginnerExamples,
  ...mechanicsMathEnglishBeginnerExamples,
};

/**
 * A hint, common mistake or shortcut copied word for word into this many
 * different topics is boilerplate, not advice about the question in front of
 * the student, so it is dropped (the page then shows nothing, or derives hints
 * from the question's own steps).
 */
export const BOILERPLATE_TOPIC_THRESHOLD = 4;

type Field = 'hint' | 'commonMistake' | 'eliteShortcut';

function teachingItems(subject: SubjectData) {
  return subject.topics.flatMap((topic) => [
    ...(topic.worked_examples ?? []).map((item) => ({ topic, item })),
    ...(topic.practices ?? []).map((item) => ({ topic, item })),
    ...(topic.practice ? [{ topic, item: topic.practice }] : []),
  ]);
}

export function findBoilerplate(subjects: SubjectData[]): Set<string> {
  const topicsByText = new Map<string, Set<string>>();
  const note = (field: Field, text: string | undefined, topicKey: string) => {
    const t = text?.trim();
    if (!t) return;
    const key = `${field}|${t}`;
    if (!topicsByText.has(key)) topicsByText.set(key, new Set());
    topicsByText.get(key)!.add(topicKey);
  };
  for (const subject of subjects) {
    for (const { topic, item } of teachingItems(subject)) {
      const topicKey = `${subject.slug}/${topic.slug}`;
      (item.hints ?? []).forEach((h) => note('hint', h, topicKey));
      note('commonMistake', item.commonMistake, topicKey);
      note('eliteShortcut', item.eliteShortcut, topicKey);
    }
  }
  return new Set(
    [...topicsByText].filter(([, topics]) => topics.size >= BOILERPLATE_TOPIC_THRESHOLD).map(([key]) => key),
  );
}

function stripBoilerplate(item: PracticeItem, boilerplate: Set<string>): PracticeItem {
  const keep = (field: Field, text?: string) => !text || !boilerplate.has(`${field}|${text.trim()}`);
  const hints = item.hints?.filter((h) => keep('hint', h));
  return {
    ...item,
    hints: hints && hints.length ? hints : undefined,
    commonMistake: keep('commonMistake', item.commonMistake) ? item.commonMistake : undefined,
    eliteShortcut: keep('eliteShortcut', item.eliteShortcut) ? item.eliteShortcut : undefined,
  };
}

/**
 * Put a from-zero worked example first on every topic that has one, and drop
 * hint / mistake / shortcut text that was pasted unchanged across many topics.
 */
export function applyBeginnerExamples(subjects: SubjectData[]): SubjectData[] {
  const boilerplate = findBoilerplate(subjects);
  return subjects.map((subject) => ({
    ...subject,
    topics: subject.topics.map((topic) => {
      const beginner = beginnerExamples[`${subject.slug}/${topic.slug}`];
      const clean = (item: PracticeItem) => stripBoilerplate(item, boilerplate);
      const worked = (topic.worked_examples ?? []).map(clean);
      return {
        ...topic,
        worked_examples: beginner ? [beginner, ...worked] : worked,
        practices: topic.practices?.map(clean),
        practice: topic.practice ? clean(topic.practice) : topic.practice,
      };
    }),
  }));
}
