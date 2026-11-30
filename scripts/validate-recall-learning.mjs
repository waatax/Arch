import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { loadTsModule, repoRoot } from './lib/load-ts-module.mjs';

const [{ allSubjects }, { scenarios }, { studioLessons }, { recallCards }, { recallEvidence }, { textbookEditions }, { textbookLicenses }, engine, plans, recall] = await Promise.all([
  'data/subjects.ts', 'data/scenarios/index.ts', 'data/studyStudio/index.ts', 'data/recall/index.ts', 'data/recall/evidence.ts',
  'data/textbookEditions.ts', 'data/textbookLicenses.ts', 'lib/studyStudio/engine.ts', 'lib/studyStudio/plans.ts', 'lib/studyStudio/recall.ts',
].map((file) => loadTsModule(`apps/web/src/${file}`)));

const topics = allSubjects.flatMap((subject) => subject.topics.map((topic) => `${subject.slug}/${topic.slug}`));
const baseline = allSubjects.flatMap((subject) => subject.topics.flatMap((topic) => topic.concepts)).length
  + Object.values(scenarios).flat().length * 2 + studioLessons.flatMap((lesson) => lesson.concepts).length;
const baseCards = recallCards.filter((card) => !card.transfer);
const extraCards = recallCards.filter((card) => card.transfer);
assert.deepEqual(baseCards.map(({ route }) => route).sort(), topics.sort(), 'Each chapter needs one retrieval case');
assert.ok(extraCards.length >= 15 && extraCards.every((card) => topics.includes(card.route)));
assert.ok(recallCards.length >= baseline * 0.1, 'New worked explanations must meet 10% of the previous teaching-block baseline');
for (const key of ['id', 'prompt', 'explanation']) assert.equal(new Set(recallCards.map((card) => card[key])).size, recallCards.length, `Duplicate ${key}`);
assert.ok(recallCards.every(({ hint, explanation }) => hint.length >= 8 && explanation.length >= 32));

const ids = new Set(recallCards.map(({ id }) => id));
for (const [id, { columns, rows, chart }] of Object.entries(recallEvidence)) {
  assert.ok(ids.has(id) && columns.length === 3 && rows.every((row) => row.length === columns.length));
  if (chart) assert.ok(chart.bars.length === rows.length && chart.bars.every(([, value]) => Number.isFinite(value)) && chart.bars.some(([, value]) => value !== 0));
}
assert.equal(textbookLicenses.length, 32);
assert.equal(new Set(textbookLicenses.map(({ code }) => code)).size, textbookLicenses.length);
for (const { subject, edition, code } of textbookLicenses) {
  const allowed = textbookEditions[subject].flatMap((group) => group.volumes.flatMap((volume) => group.books.map((book) => [group.subject, book, volume].filter(Boolean).join(' · '))));
  assert.ok(/^\d{6}$/.test(code) && allowed.includes(edition), `Unmapped license ${code}`);
}

const today = '2026-11-30';
const [first, second] = baseCards;
const different = baseCards.find(({ route }) => route.startsWith('chinese/'));
const weak = recall.recallAnswerId(second.id);
const history = { [weak]: engine.recordAnswer(undefined, false, today) };
assert.equal(recall.recallStatus(history[weak], today), 'due');
assert.equal(recall.recallStatus(engine.recordAnswer(history[weak], true, today), today), 'ready');
assert.deepEqual(recall.orderRecall([first, second, different], history, today), [second, first, different]);
assert.deepEqual(recall.orderRecall([first, second, different], {}, today), [first, different, second]);

const snapshots = plans.decodeSavedPlans([
  { id: 'first', name: ' 高二上期中 ', selected: ['topic:math-c/calculus'], examDate: '2026-12-10' },
  { id: 'second', name: '期末', selected: ['topic:surveying/elevation-and-leveling'] },
  { id: 'second', name: 'duplicate' },
  { id: '$bad', name: 'discard' },
]);
assert.equal(snapshots.length, 2);
assert.equal(snapshots[0].name, '高二上期中');
assert.equal(snapshots[0].examDate, '2026-12-10');
const edited = plans.updatedActivePlans(snapshots, 'first', { ...snapshots[0], reviewed: ['topic:math-c/calculus'] });
assert.deepEqual(edited[0].reviewed, ['topic:math-c/calculus']);
assert.deepEqual(edited[1], snapshots[1]);
assert.notStrictEqual(edited, snapshots);
assert.equal(Math.round(243000 / (Math.PI * 50 ** 2) * 100) / 100, 30.94);
assert.equal(9 * 2 / 6, 3);
const reviewBanner = await readFile(path.join(repoRoot, 'apps/web/src/components/pedagogy/ExpertCouncilBanner.tsx'), 'utf8');
assert.doesNotMatch(reviewBanner, /\b(?:new\s+Date\s*\(\s*\)|Date\.now\s*\()/, 'Chapter audit text must stay stable across prerender and browser dates');

console.log(`Recall learning: ${baseCards.length} chapters, ${extraCards.length} transfer cases, ${recallCards.length}/${baseline} new teaching explanations (+${(recallCards.length / baseline * 100).toFixed(1)}%), ${textbookLicenses.length} textbook licenses.`);

if (process.argv.includes('--built')) {
  const read = (route) => readFile(path.join(repoRoot, 'apps/web/out', route, 'index.html'), 'utf8');
  for (const topic of topics) assert.ok((await read(`subjects/${topic}`)).includes('id="recall"'), `Missing chapter retrieval section ${topic}`);
  const [index, home, textbooks, sitemap] = await Promise.all([read('recall'), read(''), read('textbooks'), readFile(path.join(repoRoot, 'apps/web/out/sitemap.xml'), 'utf8')]);
  assert.ok(index.includes('考前回想挑戰') && home.includes('/recall/'));
  assert.ok(textbooks.includes('按專業用書執照號找版本') && sitemap.includes('/Arch/recall'));
  console.log('Recall route, site search index and all chapter anchors present in static export.');
}
