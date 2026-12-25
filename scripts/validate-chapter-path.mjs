// Validate apps/web/src/data/chapterPath: every topic has goals, a starting check, a method-choice table, a half-worked
// example and an exit check whose items point at an existing concept; numeric results are recomputed here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTsModule } from './lib/load-ts-module.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { allSubjects } = await loadTsModule('apps/web/src/data/subjects.ts');
const { chapterPaths } = await loadTsModule('apps/web/src/data/chapterPath/index.ts');

const errors = [];
const seen = new Map();
let units = 0;
let baseline = 0;
let recomputed = 0;
const routes = new Set(allSubjects.flatMap((s) => s.topics.map((t) => `${s.slug}/${t.slug}`)));

for (const [subject, map] of Object.entries(chapterPaths)) {
  for (const slug of Object.keys(map)) if (!routes.has(`${subject}/${slug}`)) errors.push(`${subject}/${slug}: 主題不存在`);
}

for (const subject of allSubjects) {
  for (const topic of subject.topics) {
    const route = `${subject.slug}/${topic.slug}`;
    baseline += topic.concepts.length + (topic.worked_examples?.length ?? 0) + (topic.practices?.length ?? 0)
      + (topic.fatalTraps?.length ?? 0) + (topic.eliteMentalModels?.length ?? 0) + (topic.boostQuiz?.length ?? 0);
    const p = chapterPaths[subject.slug]?.[topic.slug];
    if (!p) { errors.push(`${route}: 缺學習流程`); continue; }
    // 起點檢查 1、題型判斷表 1、半成品例題 1、離章檢核每題 1；學習目標不計入
    units += 3 + p.exit.length;
    if (p.goals.length !== 3 || p.choose.length !== 3 || p.exit.length !== 3) errors.push(`${route}: 目標、題型判斷、離章檢核各需 3 則`);
    if (!p.half.given.length || p.half.blanks.length < 2) errors.push(`${route}: 半成品例題需有已完成步驟與 2 個待補步驟`);
    if (!p.start.ifStuck.trim()) errors.push(`${route}: 起點檢查需說明不會時怎麼補`);
    for (const item of p.exit) {
      if (!Number.isInteger(item.concept) || item.concept < 1 || item.concept > topic.concepts.length) {
        errors.push(`${route}: 離章檢核指向不存在的觀念 ${item.concept}（共 ${topic.concepts.length} 則）`);
      }
    }
    for (const question of [p.start.question, p.half.question, ...p.exit.map((x) => x.question)]) {
      if (seen.has(question)) errors.push(`${route}: 題目與 ${seen.get(question)} 重複：${question}`);
      seen.set(question, route);
    }
    const raw = JSON.stringify([p.goals, p.start, p.choose, p.half, p.exit]);
    if (/[<$]/.test(raw)) errors.push(`${route}: 內文請用純文字，不用 < 或 $`);
    const text = raw.replace(/,(?=\d{3}\b)/g, '');
    for (const [expression, value] of p.checks) {
      recomputed += 1;
      const result = Function('M', `with (Math) { const deg = PI / 180; return (${expression}); }`)(Math);
      if (!Number.isFinite(result) || Math.abs(result - value) > Math.max(Math.abs(value) * 0.004, 1e-9)) {
        errors.push(`${route}: ${expression} = ${result}，教材寫 ${value}`);
      }
      if (!text.includes(String(Math.abs(value)))) errors.push(`${route}: 驗算值 ${value} 未出現在內文`);
    }
  }
}

const growth = units / baseline;
if (growth < 0.2) errors.push(`新增 ${units} / 原有 ${baseline} = ${(growth * 100).toFixed(1)}%，未達 20%`);

if (process.argv.includes('--built')) {
  for (const route of routes) {
    const html = fs.readFileSync(path.join(root, 'apps/web/out/subjects', route, 'index.html'), 'utf8');
    for (const id of ['chapter-start', 'choose-method', 'half-worked', 'exit-check']) {
      if (!html.includes(`id="${id}"`)) errors.push(`${route}: 頁面缺少 ${id}`);
    }
    for (const [, target] of html.matchAll(/href="#(concept-\d+)"/g)) {
      if (!html.includes(`id="${target}"`)) errors.push(`${route}: 連結 #${target} 沒有目標`);
    }
  }
}

console.log(`學習流程：新增 ${units} 個教學單元（原有 ${baseline}，+${(growth * 100).toFixed(1)}%），重算 ${recomputed} 個數值`);
if (errors.length) {
  console.error(`❌ ${errors.length} 項錯誤\n  ${errors.slice(0, 80).join('\n  ')}`);
  process.exit(1);
}
console.log(`✅ ${routes.size} 章皆有目標、起點檢查、題型判斷、半成品例題與離章檢核，且檢核題都指向存在的觀念`);
