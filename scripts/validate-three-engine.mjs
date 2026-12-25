import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const webSrc = path.join(root, 'apps/web/src');
const outDir = path.join(root, 'apps/web/out');
const checkBuilt = process.argv.includes('--built');

let passed = 0;
const failures = [];

function check(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log(`  ✓ [PASS] ${name}`);
  } else {
    failures.push(`${name}${detail ? `: ${detail}` : ''}`);
    console.error(`  ✗ [FAIL] ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

console.log('============================================================');
console.log('🚀 啟動 Arch 三引擎跨階段學習架構自動化品質閘門');
console.log('============================================================');

// 1. Validate 5-stage matrix & Guardrail #2
const stagesSrc = read('apps/web/src/lib/threeEngine/stages.ts');
for (const stageId of ['elementary', 'junior_high', 'senior_high', 'university', 'certification']) {
  check(`存在教育階段設定: ${stageId}`, stagesSrc.includes(`${stageId}: {`));
}

function extractStageBlock(id) {
  const start = stagesSrc.indexOf(`${id}: {`);
  if (start === -1) return '';
  const next = stagesSrc.indexOf('\n  },', start);
  return next === -1 ? stagesSrc.slice(start) : stagesSrc.slice(start, next + 5);
}

for (const protectedStage of ['elementary', 'junior_high']) {
  const block = extractStageBlock(protectedStage);
  check(
    `防錯紅線 #2 (${protectedStage}): 停用黑帽倒數`,
    block.includes('allowBlackHatCountdown: false')
  );
  check(
    `防錯紅線 #2 (${protectedStage}): 停用過載壓力模式`,
    block.includes('allowOverkillMode: false')
  );
  const ratioMatch = block.match(/whiteHatRatio:\s*(\d+)/);
  const ratio = ratioMatch ? Number(ratioMatch[1]) : 0;
  check(
    `防錯紅線 #2 (${protectedStage}): 白帽比例 >= 80%`,
    ratio >= 80,
    `實際 whiteHatRatio=${ratio}`
  );
}

// 2. Validate 4 Guardrails & 4 Ignition Prompt Patterns
const promptsSrc = read('apps/web/src/lib/threeEngine/prompts.ts');
const guardrailIds = (promptsSrc.match(/\bno:\s*[1-4],/g) ?? []).length;
check('具備 4 條架構防錯紅線 (G1–G4)', guardrailIds === 4, `找到 ${guardrailIds} 條`);
const patternCount = (promptsSrc.match(/buildPrompt:\s*\(/g) ?? []).length;
check('具備 4 套遙測注入 AI Ignition Prompt 範本', patternCount >= 4, `找到 ${patternCount} 套`);

// 3. Validate all 6 Workbench modules & BottleneckDrillPanel Guardrail #2
const requiredModules = [
  'apps/web/src/components/threeEngine/MetalearningPruningPanel.tsx',
  'apps/web/src/components/threeEngine/FocusSprintPanel.tsx',
  'apps/web/src/components/threeEngine/DirectnessArenaPanel.tsx',
  'apps/web/src/components/threeEngine/BottleneckDrillPanel.tsx',
  'apps/web/src/components/threeEngine/RetrievalTelemetryPanel.tsx',
  'apps/web/src/components/threeEngine/FeynmanPromptStudioPanel.tsx',
  'apps/web/src/components/threeEngine/ThreeEngineWorkbenchClient.tsx',
  'apps/web/src/app/workbench/page.tsx',
];
for (const modPath of requiredModules) {
  check(`存在模組檔案: ${path.basename(modPath)}`, fs.existsSync(path.join(root, modPath)));
}
const drillSrc = read('apps/web/src/components/threeEngine/BottleneckDrillPanel.tsx');
check(
  'M04 瓶頸鑽研實驗室同步遵守防錯紅線 #2 (allowBlackHatCountdown)',
  drillSrc.includes('allowBlackHatCountdown')
);
const pruneSrc = read('apps/web/src/components/threeEngine/MetalearningPruningPanel.tsx');
check(
  'M01 課綱減法模組具備試跑週負荷校準器 (Pilot Week)',
  pruneSrc.includes('PILOT WEEK') && pruneSrc.includes('handleSeedPilotWeek')
);

// 4. Validate ZERO broken hardcoded /subjects/<subject>/<topic> links in threeEngine
const searchIndexSrc = read('apps/web/src/data/topicSearchIndex.ts');
const validTopicRoutes = new Set();
const pairRegex = /"subjectSlug":\s*"([^"]+)"[\s\S]{0,200}?"topicSlug":\s*"([^"]+)"/g;
let m;
while ((m = pairRegex.exec(searchIndexSrc)) !== null) {
  validTopicRoutes.add(`/subjects/${m[1]}/${m[2]}`);
}
check(
  '載入有效章節路由索引 (120 筆)',
  validTopicRoutes.size === 120,
  `載入 ${validTopicRoutes.size} 筆`
);

const threeEngineFiles = [
  ...fs.readdirSync(path.join(webSrc, 'lib/threeEngine')).map((f) => path.join('apps/web/src/lib/threeEngine', f)),
  ...fs.readdirSync(path.join(webSrc, 'components/threeEngine')).map((f) => path.join('apps/web/src/components/threeEngine', f)),
];
const brokenRoutes = [];
const routeRegex = /['"](\/subjects\/[a-z0-9-]+\/[a-z0-9-]+)['"]/g;
for (const rel of threeEngineFiles) {
  const content = read(rel);
  let rm;
  while ((rm = routeRegex.exec(content)) !== null) {
    if (!validTopicRoutes.has(rm[1])) {
      brokenRoutes.push(`${rel} -> ${rm[1]}`);
    }
  }
}
check(
  '三引擎模組內所有硬編碼章節連結皆對應真實章節',
  brokenRoutes.length === 0,
  brokenRoutes.join(', ')
);

// 5. Validate TopicPageLayout Three-Engine cognitive order & Anti-Hollow-EXP Guardrail #1
const topicLayoutSrc = read('apps/web/src/components/TopicPageLayout.tsx');
const posMetalearning = topicLayoutSrc.indexOf('<ChapterStart');
const posIntuition = topicLayoutSrc.indexOf('id="stage-intuition"');
const posConcepts = topicLayoutSrc.indexOf('id="stage-concepts"');
const posWorked = topicLayoutSrc.indexOf('id="stage-worked-traps"');
const posPractice = topicLayoutSrc.indexOf('id="stage-exam-practice"');
const posFeynman = topicLayoutSrc.indexOf('<TopicFeynmanExitCheck');
const posAdvanced = topicLayoutSrc.indexOf('id="stage-advanced"');
const posExitCheck = topicLayoutSrc.indexOf('<ChapterExitCheck');

check(
  '章節頁順序：目標與起點檢查 → 現象 → 觀念 → 選方法與示範 → 練習與真題 → 離章檢核 → 自己講一遍 → 補充',
  posMetalearning > 0 &&
    posMetalearning < posIntuition &&
    posIntuition < posConcepts &&
    posConcepts < posWorked &&
    posWorked < posPractice &&
    posPractice < posExitCheck &&
    posExitCheck < posFeynman &&
    posFeynman < posAdvanced
);
check(
  '章節頁具備適度掙扎保護閥 (StruggleGateButton)',
  topicLayoutSrc.includes('<StruggleGateButton')
);
check(
  '防錯紅線 #1: 章節頁與快速導覽列移除空洞點按 +20/+80 EXP 刷分機制',
  !topicLayoutSrc.includes('+20 EXP') &&
    !read('apps/web/src/components/pedagogy/TopicQuickNavigator.tsx').includes('+80 EXP')
);

// 6. Validate SubjectTopicExplorer site-wide subtraction integration
const explorerSrc = read('apps/web/src/components/discovery/SubjectTopicExplorer.tsx');
check(
  '全站 13 科總覽頁已串聯三引擎課綱裁剪與強調狀態',
  explorerSrc.includes('useThreeEngineStore') &&
    explorerSrc.includes('prunedTopicRoutes') &&
    explorerSrc.includes('/workbench?module=prune&subject=')
);

// 7. Optional static export verification (--built)
if (checkBuilt) {
  const wbHtmlPath = path.join(outDir, 'workbench/index.html');
  check('靜態匯出包含 /workbench/index.html', fs.existsSync(wbHtmlPath));
  if (fs.existsSync(wbHtmlPath)) {
    const html = fs.readFileSync(wbHtmlPath, 'utf8');
    check(
      '/workbench 靜態頁面包含三引擎標題與足夠內容',
      html.includes('三引擎智慧學習中樞') && html.length > 20000
    );
  }
}

console.log('============================================================');
if (failures.length > 0) {
  console.error(`❌ 三引擎品質閘門未通過 (${failures.length} 項失敗，${passed} 項通過)`);
  process.exit(1);
}
console.log(`✅ 三引擎跨階段學習架構驗證全數通過！(${passed} / ${passed} 項)`);
