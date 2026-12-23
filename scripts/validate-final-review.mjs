// 統測總複習驗證：章次、補強內容、選項、連鎖題順序、KaTeX 語法，並重算每一題的 calc。
// 加 --built 時改為檢查 out/ 內的靜態頁面是否齊全。
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { loadTsModule, repoRoot } from './lib/load-ts-module.mjs';

const require = createRequire(path.join(repoRoot, 'apps', 'web', 'package.json'));
const katex = require('katex');
// 樣式取自 katex，算式由 react-katex 產生；兩者版本不同時，全站上下標會失去縮小
const katexVersion = require('katex/package.json').version;
const rendererVersion = createRequire(require.resolve('react-katex'))('katex/package.json').version;
const { FINAL_REVIEW_SUBJECTS, EXAM_CHAPTER_MAP } = await loadTsModule('apps/web/src/data/finalReview/index.ts');

const errors = [];
if (katexVersion !== rendererVersion) errors.push(`KaTeX 版本不一致：樣式 ${katexVersion}、渲染 ${rendererVersion}`);
const EXPECTED = { mechanics: 13, materials: 8, surveying: 6, drafting: 11, 'math-c': 15, english: 6, chinese: 6 };
const slots = [0, 0, 0, 0];
const levels = { 1: 0, 2: 0, 3: 0 };
let drillCount = 0;
let recalculated = 0;

function checkMath(where, text) {
  if ((text.match(/\$/g) ?? []).length % 2) errors.push(`${where}: $ 不成對「${text.slice(0, 40)}」`);
  for (const [, tex] of text.matchAll(/\$([^$]+)\$/g)) {
    try {
      katex.renderToString(tex, { throwOnError: true, strict: 'ignore' });
    } catch (error) {
      errors.push(`${where}: KaTeX「${tex}」${error.message.slice(0, 80)}`);
    }
  }
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)) errors.push(`${where}: 含控制字元，多半是少寫一個反斜線`);
}

/** 正解選項的第一個數值；分數會先算成小數。找不到數值時回傳 null。 */
function firstNumber(option) {
  const text = option.replace(/[$\\,]/g, '').replace(/−/g, '-');
  const match = text.match(/-?\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?/);
  if (!match) return null;
  const [a, b] = match[0].split('/').map(Number);
  return { value: b ? a / b : a, decimals: b ? 6 : (match[0].split('.')[1]?.length ?? 0), raw: match[0] };
}

for (const subject of FINAL_REVIEW_SUBJECTS) {
  if (subject.chapters.length !== EXPECTED[subject.slug]) errors.push(`${subject.slug}: 章數 ${subject.chapters.length}`);
  const stems = new Set();
  subject.chapters.forEach((chapter, index) => {
    const where = `${subject.slug}/${chapter.no}`;
    if (chapter.no !== index + 1) errors.push(`${where}: 章次不連續`);
    if (!chapter.onSite || !chapter.steps?.length) errors.push(`${where}: 缺少實務連結或解題步驟`);
    if (chapter.drills.length < 5) errors.push(`${where}: 演練題只有 ${chapter.drills.length} 題`);
    for (const text of [chapter.focus, chapter.onSite ?? '', ...chapter.essentials, ...chapter.traps, ...(chapter.steps ?? [])]) checkMath(where, text);
    for (const f of chapter.formulas ?? []) checkMath(where, `$${f.latex}$`);
    chapter.drills.forEach((drill, i) => {
      const at = `${where}#${i + 1}`;
      drillCount++;
      slots[drill.answer]++;
      levels[drill.level]++;
      if (drill.options.length !== 4 || new Set(drill.options).size !== 4) errors.push(`${at}: 選項數量或內容重複`);
      if (stems.has(drill.stem)) errors.push(`${at}: 題幹重複`);
      stems.add(drill.stem);
      if (drill.chained && !(chapter.drills[i - 1]?.context || chapter.drills[i - 1]?.chained)) errors.push(`${at}: 連鎖題前面沒有情境`);
      for (const text of [drill.stem, drill.why, drill.context ?? '', ...drill.options]) checkMath(at, text);
      if (!drill.calc) return;
      const expected = firstNumber(drill.options[drill.answer]);
      const actual = Number(new Function(`return (${drill.calc});`)());
      recalculated++;
      if (!expected || !Number.isFinite(actual)) {
        errors.push(`${at}: calc 無法比對（${drill.options[drill.answer]}）`);
        return;
      }
      // 容許四捨五入到選項顯示位數，另給 0.6% 的有效位數誤差
      const tolerance = Math.max(0.5 * 10 ** -expected.decimals, Math.abs(expected.value) * 0.006) + 1e-9;
      const target = Math.abs(Math.abs(actual) - Math.abs(expected.value));
      const signed = Math.abs(actual - expected.value);
      if (Math.min(signed, expected.raw.startsWith('-') || actual < 0 ? signed : target) > tolerance) errors.push(`${at}: 選項 ${expected.raw}，重算 ${actual}`);
    });
  });
}

for (const [id, { subject, chapter }] of Object.entries(EXAM_CHAPTER_MAP)) {
  if (!FINAL_REVIEW_SUBJECTS.find((s) => s.slug === subject)?.chapters[chapter - 1]) errors.push(`${id}: 對應章次不存在 ${subject}/${chapter}`);
}

if (process.argv.includes('--built')) {
  const out = path.join(repoRoot, 'apps', 'web', 'out');
  const routes = ['vocation', 'final-review'];
  for (const s of FINAL_REVIEW_SUBJECTS) {
    routes.push(`final-review/${s.slug}`, `final-review/${s.slug}/book`, ...s.chapters.map((c) => `final-review/${s.slug}/${c.no}`));
  }
  for (const route of routes) {
    const file = path.join(out, ...route.split('/'), 'index.html');
    if (!fs.existsSync(file)) {
      errors.push(`缺少靜態頁面 /${route}`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8').split('<script>self.__next_f')[0];
    if (html.includes('katex-error')) errors.push(`/${route}: 頁面有公式錯誤`);
    for (const [, href] of html.matchAll(/href="\/Arch\/([^"#?]*)/g)) {
      if (href.startsWith('_next')) continue;
      const target = path.join(out, ...decodeURIComponent(href).split('/').filter(Boolean));
      if (!fs.existsSync(target)) errors.push(`/${route}: 連結不存在 /${href}`);
    }
  }
  console.log(`   靜態頁面 ${routes.length} 頁`);
}

console.log(`📐 統測總複習：7 科 65 章、${drillCount} 題（基礎 ${levels[1]}／進階 ${levels[2]}／鑑別 ${levels[3]}），重算 ${recalculated} 題，正解位置 A/B/C/D = ${slots.join('/')}`);
if (errors.length) {
  console.error(`❌ ${errors.length} 項錯誤\n  ${[...new Set(errors)].slice(0, 60).join('\n  ')}`);
  process.exit(1);
}
console.log('✅ 章次、選項、公式與數值全部通過');
