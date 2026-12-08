'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  BrainCircuit,
  Compass,
  Crosshair,
  Flame,
  Layers,
  MessageSquareText,
  Scissors,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
} from 'lucide-react';
import { useStudentStore } from '@/lib/store/studentStore';
import {
  BARTLE_PROFILES,
  EDUCATION_STAGE_LIST,
  EDUCATION_STAGES,
  inferJourneyPhase,
  JOURNEY_PHASES,
  useThreeEngineStore,
  type BartlePlayerType,
  type EducationStageId,
} from '@/lib/threeEngine';
import MetalearningPruningPanel, {
  type SubjectWorkbenchSummary,
} from './MetalearningPruningPanel';
import FocusSprintPanel from './FocusSprintPanel';
import DirectnessArenaPanel from './DirectnessArenaPanel';
import BottleneckDrillPanel from './BottleneckDrillPanel';
import RetrievalTelemetryPanel from './RetrievalTelemetryPanel';
import FeynmanPromptStudioPanel from './FeynmanPromptStudioPanel';

type ModuleTabId = 'prune' | 'sprint' | 'arena' | 'drill' | 'retrieval' | 'feynman';

const MODULE_TABS: {
  id: ModuleTabId;
  num: string;
  label: string;
  shortDesc: string;
  icon: typeof Scissors;
}[] = [
  { id: 'prune', num: '01', label: '課綱減法與地圖', shortDesc: '第一性原理×白痴指數', icon: Scissors },
  { id: 'sprint', num: '02', label: '心流並行工作台', shortDesc: '5/25/50m×交錯學習', icon: Layers },
  { id: 'arena', num: '03', label: '高擬真實戰場', shortDesc: '飛行模擬×安全邊際', icon: Target },
  { id: 'drill', num: '04', label: '瓶頸鑽研實驗室', shortDesc: '速率決定步驟×5工具', icon: Crosshair },
  { id: 'retrieval', num: '05', label: '主動提取與遙測', shortDesc: '問題筆記本×SRS', icon: BrainCircuit },
  { id: 'feynman', num: '06', label: '費曼實驗與 Prompt', shortDesc: '直覺驗收×A/B×AI', icon: MessageSquareText },
];

interface ThreeEngineWorkbenchClientProps {
  subjects: SubjectWorkbenchSummary[];
  coreHighFreqRoutes: { route: string; title: string; subjectTitle: string; examCount: number }[];
  sampleTopics: { route: string; subjectTitle: string; topicTitle: string }[];
}

export default function ThreeEngineWorkbenchClient({
  subjects,
  coreHighFreqRoutes,
  sampleTopics,
}: ThreeEngineWorkbenchClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { completedTopics, questionsCompleted, mistakeCards } = useStudentStore();
  const {
    educationStage,
    setEducationStage,
    playerType,
    setPlayerType,
    hatMode,
    missionStatement,
    prunedTopicRoutes,
    emphasizedTopicRoutes,
    completedSprintsCount,
    feynmanLogs,
    struggleTimerEnabled,
    toggleStruggleTimer,
  } = useThreeEngineStore();

  const querySubject = searchParams.get('subject');
  const [selectedSubjectSlug, setSelectedSubjectSlug] = useState(() =>
    subjects.some((s) => s.slug === querySubject)
      ? (querySubject as string)
      : (subjects[0]?.slug ?? 'mechanics')
  );
  const [hydrated, setHydrated] = useState(false);

  const effectiveSubjectSlug =
    querySubject && subjects.some((s) => s.slug === querySubject)
      ? querySubject
      : selectedSubjectSlug;

  const handleSelectSubject = (slug: string) => {
    setSelectedSubjectSlug(slug);
    if (querySubject && querySubject !== slug) {
      router.replace(`/workbench?module=${activeModule}&subject=${slug}#workbench-panel`, {
        scroll: false,
      });
    }
  };

  useEffect(() => {
    const id = setTimeout(() => setHydrated(true), 0);
    return () => clearTimeout(id);
  }, []);

  const queryModule = searchParams.get('module');
  const activeModule: ModuleTabId = MODULE_TABS.some((t) => t.id === queryModule)
    ? (queryModule as ModuleTabId)
    : 'prune';

  const stageProfile = EDUCATION_STAGES[educationStage];
  const bartleProfile = BARTLE_PROFILES[playerType];

  const journeyPhase = useMemo(
    () =>
      inferJourneyPhase({
        hasMission: Boolean(missionStatement.trim()),
        prunedOrEmphasizedCount: prunedTopicRoutes.length + emphasizedTopicRoutes.length,
        completedSprints: completedSprintsCount,
        completedTopicsCount: completedTopics.length,
        questionsCompleted,
        feynmanCount: feynmanLogs.length,
      }),
    [
      missionStatement,
      prunedTopicRoutes.length,
      emphasizedTopicRoutes.length,
      completedSprintsCount,
      completedTopics.length,
      questionsCompleted,
      feynmanLogs.length,
    ]
  );

  const activeJourneySpec =
    JOURNEY_PHASES.find((p) => p.id === journeyPhase) ?? JOURNEY_PHASES[0];

  const handleTabSwitch = (tabId: ModuleTabId) => {
    router.replace(`/workbench?module=${tabId}#workbench-panel`, { scroll: false });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-8">
      {/* Hero Header */}
      <header className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white p-6 sm:p-9 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
              <span className="rounded-full bg-teal-500/20 border border-teal-400/40 px-3 py-0.5 text-teal-200">
                THREE-ENGINE ARCHITECTURE
              </span>
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-slate-200">
                Ultralearning × 馬斯克第一性原理 × 八角人本動機
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
              三引擎智慧學習中樞
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              拒絕被動看影片與表淺點數刷分。先執行 10% 課綱減法與公理拆解，再以「直接實戰 → 遙測診斷 → 單點鑽研 → 費曼驗收」閉環驅動真實能力遷移。
            </p>
          </div>

          {/* White-Hat <-> Black-Hat Live Rhythm Badge */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-4 text-xs space-y-2 min-w-[260px]">
            <div className="flex items-center justify-between font-mono">
              <span className="text-slate-400">人本動機節奏</span>
              <span
                className={`rounded-full px-2 py-0.5 font-bold ${
                  hatMode === 'black_hat_sprint'
                    ? 'bg-amber-500/25 text-amber-200 border border-amber-400/40'
                    : hatMode === 'white_hat_return'
                      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                      : 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                }`}
              >
                {hatMode === 'black_hat_sprint'
                  ? '黑帽限時催化中'
                  : hatMode === 'white_hat_return'
                    ? '建議執行白帽回歸'
                    : '白帽安全主場'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-300">白帽 {stageProfile.whiteHatRatio}%</span>
              <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden flex">
                <div
                  className="bg-teal-400 h-full transition-all"
                  style={{ width: `${stageProfile.whiteHatRatio}%` }}
                />
                <div
                  className="bg-amber-400 h-full transition-all"
                  style={{ width: `${stageProfile.blackHatRatio}%` }}
                />
              </div>
              <span className="text-[11px] text-amber-200">黑帽 {stageProfile.blackHatRatio}%</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {stageProfile.guardrailNote}
            </p>
          </div>
        </div>

        {/* 5-Stage Cross-Education Adapter Bar */}
        <div className="space-y-2.5 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-bold text-teal-300 flex items-center gap-1.5">
              <Compass className="size-3.5" aria-hidden="true" />
              五大教育階段差異化適配引擎（切換立即重組認知負荷、掙扎保護與遊戲化顯隱性）
            </span>
            <label className="inline-flex items-center gap-2 cursor-pointer text-[11px] text-slate-300">
              <input
                type="checkbox"
                checked={hydrated ? struggleTimerEnabled : true}
                disabled={stageProfile.struggleLockSeconds === 0}
                onChange={toggleStruggleTimer}
                className="accent-teal-400"
              />
              <span>
                詳解掙扎保護（{stageProfile.struggleLockSeconds === 0
                  ? '國小自動關閉'
                  : `${Math.round(stageProfile.struggleLockSeconds / 60)} 分鐘第一性原理推導保護`}）
              </span>
            </label>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {EDUCATION_STAGE_LIST.map((stage) => {
              const active = stage.id === educationStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setEducationStage(stage.id as EducationStageId)}
                  className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                    active
                      ? 'border-teal-400 bg-teal-500/20 text-white shadow-sm'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">{stage.shortLabel}</span>
                    <span className="font-mono text-[10px] opacity-75">
                      {stage.whiteHatRatio}/{stage.blackHatRatio}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-300 line-clamp-1">
                    {stage.gamificationStyleLabel}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="grid gap-3 sm:grid-cols-3 rounded-2xl bg-white/5 border border-white/10 p-3.5 text-xs">
            <div>
              <span className="font-mono text-[10px] text-teal-300 block">核心動機組合</span>
              <p className="mt-0.5 text-slate-200">{stageProfile.coreDrives.join(' · ')}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] text-teal-300 block">減法與課綱策略</span>
              <p className="mt-0.5 text-slate-200">{stageProfile.pruningStrategy}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] text-teal-300 block">實戰與容錯規則</span>
              <p className="mt-0.5 text-slate-200">{stageProfile.practiceTolerance}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Octalysis 4-Phase Journey + Bartle 4-Player Style Row */}
      <section className="grid gap-5 lg:grid-cols-[1.35fr_.65fr]" aria-label="八角四階段旅程與玩家分流">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                OCTALYSIS LEVEL 2 × ULTRALEARNING 5-STEP LIFECYCLE
              </span>
              <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                動態動機四階段旅程：目前位於「{activeJourneySpec.label}」
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500">
              錯題 {mistakeCards.length} · 已精熟 {completedTopics.length} 章 · 費曼 {feynmanLogs.length} 次
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-4">
            {JOURNEY_PHASES.map((phase) => {
              const isCurrent = phase.id === journeyPhase;
              const isPast = phase.stepNo < activeJourneySpec.stepNo;
              return (
                <div
                  key={phase.id}
                  className={`rounded-xl border p-3 text-xs space-y-1 transition ${
                    isCurrent
                      ? 'border-blue-600 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40'
                      : isPast
                        ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-900/50 dark:bg-emerald-950/15'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                    <span className={isCurrent ? 'text-blue-700 dark:text-blue-300' : 'text-slate-400'}>
                      0{phase.stepNo} · {phase.enLabel}
                    </span>
                    {isPast && <ShieldCheck className="size-3.5 text-emerald-600" />}
                    {isCurrent && <Flame className="size-3.5 text-blue-600" />}
                  </div>
                  <p className="font-bold text-slate-900 dark:text-white">{phase.label}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {phase.ultralearningSteps}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 px-4 py-3 text-xs">
            <p className="text-slate-700 dark:text-slate-300">
              <strong>現階段期望行動：</strong>
              {activeJourneySpec.desiredAction}
            </p>
            <Link
              href={activeJourneySpec.nextHref}
              className="shrink-0 font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {activeJourneySpec.nextCta} →
            </Link>
          </div>

          {/* Endgame 3-Way Branching Bar (Section 2.1 Step 5: Maintain / Relearn / Mastery) */}
          <div className="grid gap-2 sm:grid-cols-3 pt-1 text-[11px]">
            <Link
              href="/workbench?module=prune#workbench-panel"
              className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 px-3 py-2 hover:border-amber-400 transition"
            >
              <span className="font-mono font-bold text-amber-700 dark:text-amber-300 block">
                達標分流 A · 封存待重學
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                低頻冷門章節減法封存，考前或實務需要時再快速喚回。
              </span>
            </Link>
            <Link
              href="/workbench?module=retrieval#workbench-panel"
              className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 px-3 py-2 hover:border-blue-400 transition"
            >
              <span className="font-mono font-bold text-blue-700 dark:text-blue-300 block">
                達標分流 B · 低頻維護
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                核心公式與錯題轉入 21 天問題本 SRS，用極低成本保鮮。
              </span>
            </Link>
            <Link
              href="/workbench?module=feynman#workbench-panel"
              className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 px-3 py-2 hover:border-emerald-400 transition"
            >
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 block">
                達標分流 C · 邁向精通
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                以費曼教學講解、A/B 實驗與名築工坊產出轉化為導師級直覺。
              </span>
            </Link>
          </div>
        </div>

        {/* Bartle 4-Player Personalization */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <UserCheck className="size-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                BARTLE 4-PLAYER STYLE · 互動偏好分流
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(BARTLE_PROFILES) as BartlePlayerType[]).map((key) => {
                const p = BARTLE_PROFILES[key];
                const active = playerType === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPlayerType(key)}
                    className={`rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-400 dark:bg-teal-950/40 dark:text-teal-100'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-teal-400'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {bartleProfile.focus}
            </p>
            <p className="text-[11px] font-mono text-slate-500">
              推薦迴路：{bartleProfile.mechanism}
            </p>
          </div>
          <Link
            href={bartleProfile.recommendedHref}
            className="inline-flex items-center justify-between rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 px-3.5 py-2 text-xs font-bold text-teal-900 dark:text-teal-200 hover:bg-teal-100 transition"
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {bartleProfile.recommendedLabel}
            </span>
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* 6 Core Modules Tab Strip (Desert Oasis: 1 module focused at a time) */}
      <section id="workbench-panel" className="scroll-mt-24 space-y-6">
        <nav
          aria-label="三引擎六大核心模組切換"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {MODULE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleTabSwitch(tab.id)}
                className={`flex flex-col items-start gap-1.5 rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-600 text-white shadow-md'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-400'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon className="size-4" aria-hidden="true" />
                  <span
                    className={`font-mono text-[10px] font-bold ${
                      active ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    M{tab.num}
                  </span>
                </div>
                <span className="text-xs font-bold leading-snug">{tab.label}</span>
                <span
                  className={`text-[10px] leading-tight ${
                    active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {tab.shortDesc}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Active Module Viewport */}
        <div>
          {activeModule === 'prune' && (
            <MetalearningPruningPanel
              subjects={subjects}
              selectedSubjectSlug={effectiveSubjectSlug}
              onSelectSubject={handleSelectSubject}
            />
          )}
          {activeModule === 'sprint' && <FocusSprintPanel />}
          {activeModule === 'arena' && (
            <DirectnessArenaPanel coreHighFreqRoutes={coreHighFreqRoutes} />
          )}
          {activeModule === 'drill' && <BottleneckDrillPanel />}
          {activeModule === 'retrieval' && <RetrievalTelemetryPanel />}
          {activeModule === 'feynman' && (
            <FeynmanPromptStudioPanel sampleTopics={sampleTopics} />
          )}
        </div>
      </section>
    </div>
  );
}
