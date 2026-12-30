import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { loadTsModule, repoRoot } from './lib/load-ts-module.mjs';

const [{ allSubjects }, { scenarios }, { topicSearchIndex }, { textbookEditions }] = await Promise.all([
  loadTsModule('apps/web/src/data/subjects.ts'),
  loadTsModule('apps/web/src/data/scenarios/index.ts'),
  loadTsModule('apps/web/src/data/topicSearchIndex.ts'),
  loadTsModule('apps/web/src/data/textbookEditions.ts'),
]);

const routes = allSubjects.flatMap((subject) => subject.topics.map((topic) => `${subject.slug}/${topic.slug}`));
const scenarioRoutes = Object.entries(scenarios).flatMap(([subject, lessons]) => lessons.map(({ topic }) => `${subject}/${topic}`));
const indexedRoutes = topicSearchIndex.map((topic) => `${topic.subjectSlug}/${topic.topicSlug}`);
assert.deepEqual(scenarioRoutes.sort(), [...routes].sort(), 'Every chapter needs exactly one scenario');
assert.deepEqual(indexedRoutes.sort(), [...routes].sort(), 'Every chapter needs a reachable scenario board entry');
assert.deepEqual(Object.keys(textbookEditions).sort(), allSubjects.map(({ slug }) => slug).sort());

const lessons = Object.values(scenarios).flat();
assert.ok(lessons.every(({ variation }) => variation?.title && variation?.text), 'Every scenario needs a variation block');
const blocks = lessons.flatMap(({ principle, application, variation }) => [principle, application, ...(variation ? [variation] : [])]);
const questions = lessons.map(({ question }) => question);
const original = allSubjects.flatMap(({ topics }) => topics.flatMap(({ concepts }) => concepts));
assert.equal(new Set(blocks.map(({ text }) => text)).size, blocks.length, 'Duplicated lesson body');
assert.equal(new Set(questions.map(({ prompt }) => prompt)).size, questions.length, 'Duplicated scenario question');
assert.ok(blocks.every(({ text }) => text.length >= 35), 'Scenario sections must contain a developed explanation');
assert.ok(questions.every(({ options, answer, explanation }) => new Set(options).size === 3 && options[answer] && explanation.length >= 12));
assert.ok(blocks.length >= original.length * 0.2, 'At least 20% as many new teaching blocks as the existing concept count');

for (const [subject, groups] of Object.entries(textbookEditions)) {
  const entries = groups.flatMap((group) => group.volumes.flatMap((volume) => group.books.map((book) => [group.subject, book, volume].join('/'))));
  assert.ok(entries.length && new Set(entries).size === entries.length, `Invalid edition options for ${subject}`);
}

console.log(`${allSubjects.length} subjects, ${routes.length} scenarios, ${blocks.length} original teaching blocks against ${original.length} existing concepts (+${(blocks.length / original.length * 100).toFixed(1)}%), ${questions.length} challenges.`);

if (process.argv.includes('--built')) {
  const read = (route) => readFile(path.join(repoRoot, 'apps', 'web', 'out', route, 'index.html'), 'utf8');
  for (const route of routes) {
    const html = await read(`subjects/${route}`);
    for (const id of ['scenario', 'chapter-start', 'stage-concepts', 'stage-exam-practice', 'exit-check']) {
      assert.ok(html.includes(`id="${id}"`), `Missing section ${id} in ${route}`);
    }
  }
  const [scenarioBoard, textbooks, home] = await Promise.all([read('scenarios'), read('textbooks'), read('')]);
  for (const route of routes) assert.ok(scenarioBoard.includes(`/subjects/${route}/#scenario`), `Missing scenario link for ${route}`);
  assert.ok(textbooks.includes('115 學年度第 1 學期清冊'));
  assert.ok(home.includes('/textbooks/') && home.includes('/scenarios/'));
  console.log('Verified scenario content and navigation in the static export.');
}
