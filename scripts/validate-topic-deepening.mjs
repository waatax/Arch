// Validate apps/web/src/data/topicDeepening: every topic has hand-written misconception pairs, a reasoned worked
// example and two practice items; every numeric result is recomputed here and must appear in the text.
import { loadTsModule } from './lib/load-ts-module.mjs';

const { allSubjects } = await loadTsModule('apps/web/src/data/subjects.ts');
const { topicDeepening } = await loadTsModule('apps/web/src/data/topicDeepening/index.ts');

const errors = [];
// The two modules are loaded separately, so compare by content rather than by object identity.
const has = (list, item) => (list ?? []).some((x) => JSON.stringify(x) === JSON.stringify(item));
const routes = new Set(allSubjects.flatMap((s) => s.topics.map((t) => `${s.slug}/${t.slug}`)));
const seen = new Map();
let units = 0;
let recomputed = 0;
let baseline = 0;

for (const [subjectSlug, map] of Object.entries(topicDeepening)) {
  for (const slug of Object.keys(map)) if (!routes.has(`${subjectSlug}/${slug}`)) errors.push(`${subjectSlug}/${slug}: 主題不存在`);
}

for (const subject of allSubjects) {
  for (const topic of subject.topics) {
    const route = `${subject.slug}/${topic.slug}`;
    const pack = topicDeepening[subject.slug]?.[topic.slug];
    const all = topic.concepts.length + (topic.worked_examples?.length ?? 0) + (topic.practices?.length ?? 0)
      + (topic.fatalTraps?.length ?? 0) + (topic.eliteMentalModels?.length ?? 0) + (topic.boostQuiz?.length ?? 0);
    if (!pack) { errors.push(`${route}: 缺加深包`); baseline += all; continue; }
    const own = pack.traps.length + 1 + pack.practices.length;
    units += own;
    baseline += all - own;
    if (pack.traps.length < 2 || pack.practices.length < 2) errors.push(`${route}: 需 2 則迷思與 2 題練習`);
    if (!has(topic.worked_examples, pack.worked) || !pack.practices.every((p) => has(topic.practices, p)) || !pack.traps.every((t) => has(topic.fatalTraps, t))) {
      errors.push(`${route}: 加深包未正確併入頁面資料`);
    }
    for (const t of pack.traps) {
      if (t.wrongThinking.length < 8 || t.correctThinking.length < 20) errors.push(`${route}: 迷思「${t.trapDescription}」說明過短`);
    }
    if (pack.worked.steps.length < 3 || !pack.worked.steps.every((s) => s.split('｜為什麼：')[1]?.trim())) errors.push(`${route}: 示範題每一步都要有理由，且至少 3 步`);
    for (const item of [pack.worked, ...pack.practices]) {
      if (!item.steps.length || !item.answer.trim()) errors.push(`${route}: 題目缺步驟或答案`);
      if (seen.has(item.question)) errors.push(`${route}: 題目與 ${seen.get(item.question)} 重複`);
      seen.set(item.question, route);
      if (/<|\$/.test(JSON.stringify(item))) errors.push(`${route}: 內文請用純文字，不用 < 或 $`);
    }
    const text = JSON.stringify([pack.traps, pack.worked, pack.practices]).replace(/,(?=\d{3}\b)/g, '');
    for (const [expression, value] of pack.checks) {
      recomputed += 1;
      const result = Function('M', `with (Math) { const deg = PI / 180; return (${expression}); }`)(Math);
      const tolerance = Math.max(Math.abs(value) * 0.004, 1e-9);
      if (!Number.isFinite(result) || Math.abs(result - value) > tolerance) errors.push(`${route}: ${expression} = ${result}，教材寫 ${value}`);
      if (!text.includes(String(value).replace('-', '')) ) errors.push(`${route}: 驗算值 ${value} 未出現在內文`);
    }
  }
}

const growth = units / baseline;
if (growth < 0.2) errors.push(`新增 ${units} 個教學單元 / 原有 ${baseline} = ${(growth * 100).toFixed(1)}%，未達 20%`);
console.log(`加深教材：新增 ${units} 個教學單元（原有 ${baseline}，+${(growth * 100).toFixed(1)}%），重算 ${recomputed} 個數值`);
if (errors.length) {
  console.error(`❌ ${errors.length} 項錯誤\n  ${errors.slice(0, 80).join('\n  ')}`);
  process.exit(1);
}
console.log(`✅ ${routes.size} 個主題皆有迷思對照、附理由示範題與換條件練習，數值重算一致`);
