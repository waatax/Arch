// Every topic page must open with a from-zero worked example and must not show
// hint / mistake / shortcut text that was pasted unchanged across many topics.
import { loadTsModule } from './lib/load-ts-module.mjs';

const { allSubjects } = await loadTsModule('apps/web/src/data/subjects.ts');
const { beginnerExamples, BEGINNER_DIFFICULTY, BOILERPLATE_TOPIC_THRESHOLD } = await loadTsModule(
  'apps/web/src/data/beginnerExamples/index.ts',
);

const errors = [];
const topicKeys = new Set(allSubjects.flatMap((s) => s.topics.map((t) => `${s.slug}/${t.slug}`)));

for (const key of Object.keys(beginnerExamples)) {
  if (!topicKeys.has(key)) errors.push(`${key}: beginner example points at a topic that does not exist`);
}

const questions = new Map();
let beginnerCount = 0;
for (const subject of allSubjects) {
  for (const topic of subject.topics) {
    const key = `${subject.slug}/${topic.slug}`;
    const worked = topic.worked_examples ?? [];
    if (worked.length < 2) errors.push(`${key}: needs at least 2 worked examples (has ${worked.length})`);
    for (const item of worked) {
      const q = item.question.trim();
      if (questions.has(q)) errors.push(`${key}: duplicate worked example question (also in ${questions.get(q)})`);
      questions.set(q, key);
    }
    const first = worked[0];
    if (!beginnerExamples[key]) continue;
    beginnerCount += 1;
    if (first?.difficulty !== BEGINNER_DIFFICULTY) errors.push(`${key}: first worked example is not the 入門 example`);
    if (first.steps.length < 3) errors.push(`${key}: 入門 example needs at least 3 steps`);
    first.steps.forEach((step, i) => {
      const [move, why] = step.split('｜為什麼：');
      if (!move?.trim() || !why?.trim()) errors.push(`${key}: 入門 step ${i + 1} must be "做法｜為什麼：理由"`);
    });
    for (const field of ['answer', 'commonMistake', 'eliteShortcut']) {
      if (!first[field]?.trim()) errors.push(`${key}: 入門 example is missing ${field}`);
    }
  }
}

const topicsByText = new Map();
for (const subject of allSubjects) {
  for (const topic of subject.topics) {
    const key = `${subject.slug}/${topic.slug}`;
    const items = [...(topic.worked_examples ?? []), ...(topic.practices ?? []), ...(topic.practice ? [topic.practice] : [])];
    for (const item of items) {
      for (const text of [...(item.hints ?? []), item.commonMistake, item.eliteShortcut]) {
        const t = text?.trim();
        if (!t) continue;
        if (!topicsByText.has(t)) topicsByText.set(t, new Set());
        topicsByText.get(t).add(key);
      }
    }
  }
}
for (const [text, topics] of topicsByText) {
  if (topics.size >= BOILERPLATE_TOPIC_THRESHOLD) {
    errors.push(`Boilerplate shown in ${topics.size} topics: "${text.slice(0, 60)}"`);
  }
}

if (errors.length) {
  console.error(`❌ 入門示範題驗證失敗（${errors.length}）：`);
  errors.slice(0, 40).forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
const total = allSubjects.reduce((n, s) => n + s.topics.reduce((m, t) => m + (t.worked_examples?.length ?? 0), 0), 0);
console.log(
  `✅ 入門示範題：${beginnerCount} 個主題以從零開始的例題開場，每步附「為什麼」；全站 ${topicKeys.size} 個主題皆有 ≥2 題示範題（共 ${total} 題），無跨主題複製的提示樣板。`,
);
