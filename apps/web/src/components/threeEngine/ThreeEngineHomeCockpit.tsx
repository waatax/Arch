'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Compass,
  Crosshair,
  Flame,
  Layers,
  MessageSquareText,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Target,
  Zap,
} from 'lucide-react';
import { useStudentStore } from '@/lib/store/studentStore';
import { topicSearchIndex } from '@/data/topicSearchIndex';
import {
  assessFlowState,
  diagnoseBottleneck,
  EDUCATION_STAGE_LIST,
  EDUCATION_STAGES,
  inferJourneyPhase,
  JOURNEY_PHASES,
  useThreeEngineStore,
  type EducationStageId,
} from '@/lib/threeEngine';
import MistakeNotebookModal from '@/components/pedagogy/MistakeNotebookModal';

const SIX_MODULES = [
  {
    href: '/workbench?module=prune',
    num: 'M01',
    title: '課綱減法與地圖',
    desc: '第一性原理公理、知識三欄分類與白痴指數裁剪',
    icon: Scissors,
    tone: 'text-teal-700 bg-teal-50 border-teal-200 dark:text-teal-300 dark:bg-teal-950/40 dark:border-teal-900/60',
  },
  {
    href: '/workbench?module=sprint',
    num: 'M02',
    title: '心流並行工作台',
    desc: '5/25/50m 抗拖延計時、交錯排程與心流頻道校準',
    icon: Layers,
    tone: 'text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-300 dark:bg-blue-950/40 dark:border-blue-900/60',
  },
  {
    href: '/workbench?module=arena',
    num: 'M03',
    title: '高擬真實戰場',
    desc: '統測飛行模擬、名築 IKEA 實作與核心安全邊際',
    icon: Target,
    tone: 'text-indigo-700 bg-indigo-50 border-indigo-200 dark:text-indigo-300 dark:bg-indigo-950/40 dark:border-indigo-900/60',
  },
  {
    href: '/workbench?module=drill',
    num: 'M04',
    title: '瓶頸鑽研實驗室',
    desc: '故障碼熱力圖鎖定速率決定步驟 × 5 大鑽研工具',
    icon: Crosshair,
    tone: 'text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-300 dark:bg-rose-950/40 dark:border-rose-900/60',
  },
  {
    href: '/workbench?module=retrieval',
    num: 'M05',
    title: '主動提取與遙測',
    desc: '問題筆記本取代抄寫、無自尊遙測與 1/7/21 SRS',
    icon: BrainCircuit,
    tone: 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950/40 dark:border-amber-900/60',
  },
  {
    href: '/workbench?module=feynman',
    num: 'M06',
    title: '費曼實驗與 Prompt',
    desc: '術語跳躍測謊儀、A/B 學法實測與 4 套 AI Prompt',
    icon: MessageSquareText,
    tone: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-900/60',
  },
];

export default function ThreeEngineHomeCockpit() {
  const {
    questionsCompleted,
    mistakeCards,
    recentAccuracy,
    completedTopics,
    recentTopics,
    bookmarkedTopics,
    resetDailyIfNewDay,
  } = useStudentStore();

  const {
    educationStage,
    setEducationStage,
    missionStatement,
    prunedTopicRoutes,
    emphasizedTopicRoutes,
    completedSprintsCount,
    questionBook,
    feynmanLogs,
  } = useThreeEngineStore();

  const [mounted, setMounted] = useState(false);
  const [isMistakeOpen, setIsMistakeOpen] = useState(false);

  useEffect(() => {
    resetDailyIfNewDay();
    const id = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, [resetDailyIfNewDay]);

  const stageProfile = EDUCATION_STAGES[educationStage];

  const nowIso = mounted ? new Date().toISOString() : '';
  const dueMistakes = mounted
    ? mistakeCards.filter((c) => c.nextReviewAt <= nowIso)
    : [];
  const dueQBook = mounted
    ? questionBook.filter((q) => q.nextReviewAt <= nowIso)
    : [];
  const totalDue = dueMistakes.length + dueQBook.length;

  const flow = useMemo(
    () =>
      assessFlowState({
        recentAccuracy: mounted ? recentAccuracy : [],
        dueReviewCount: totalDue,
        mistakeCount: mounted ? mistakeCards.length : 0,
      }),
    [mounted, recentAccuracy, totalDue, mistakeCards.length]
  );

  const bottleneck = useMemo(
    () => diagnoseBottleneck(mounted ? mistakeCards : []),
    [mounted, mistakeCards]
  );

  const journeyPhase = inferJourneyPhase({
    hasMission: Boolean(mounted && missionStatement.trim()),
    prunedOrEmphasizedCount: mounted ? prunedTopicRoutes.length + emphasizedTopicRoutes.length : 0,
    completedSprints: mounted ? completedSprintsCount : 0,
    completedTopicsCount: mounted ? completedTopics.length : 0,
    questionsCompleted: mounted ? questionsCompleted : 0,
    feynmanCount: mounted ? feynmanLogs.length : 0,
  });

  const activePhase = JOURNEY_PHASES.find((p) => p.id === journeyPhase) ?? JOURNEY_PHASES[0];

  // Alfred-Effect Continue Last Chapter (real visit history -> bookmark -> default)
  const continueRoute = mounted
    ? recentTopics?.[0]?.route ?? bookmarkedTopics?.[bookmarkedTopics.length - 1] ?? null
    : null;
  const continueMeta = useMemo(() => {
    if (!continueRoute) return null;
    const parts = continueRoute.replace('/subjects/', '').split('/');
    return topicSearchIndex.find(
      (i) => i.subjectSlug === parts[0] && i.topicSlug === parts[1]
    );
  }, [continueRoute]);

  // Desert Oasis Single Highest-Leverage Action
  const desertOasisAction =
    totalDue > 0
      ? {
          eyebrow: `SRS 到期搶救 · ${totalDue} 題待提取`,
          title: '先清掉即將遺忘的錯題與問題卡',
          desc: bottleneck.topReasonCode
            ? `頭號瓶頸為 ${bottleneck.topReasonLabel}，先完成 5 分鐘提取再推進新章。`
            : '趁遺忘臨界點閉卷回想一次，把短期記憶鎖入長期反射。',
          href: '/workbench?module=retrieval',
          cta: '立即閉卷搶救',
          accent: 'bg-rose-600 hover:bg-rose-700 text-white',
        }
      : {
          eyebrow: `沙漠綠洲推薦 · ${stageProfile.shortLabel} · ${activePhase.label}`,
          title: stageProfile.tagline,
          desc: activePhase.desiredAction,
          href: stageProfile.recommendedEntryHref,
          cta: stageProfile.recommendedEntryLabel,
          accent: 'bg-teal-700 hover:bg-teal-800 text-white',
        };

  return (
    <>
      <section
        aria-label="三引擎動態學習指揮艙"
        className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-sm space-y-6"
      >
        {/* Top Bar: 5-Stage Cross-Education Adapter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-700/10 dark:bg-teal-400/10 px-3 py-0.5 font-mono text-[11px] font-bold text-teal-800 dark:text-teal-300 border border-teal-700/20">
                <Compass className="size-3.5" aria-hidden="true" />
                三引擎人本學習架構
              </span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300">
                白帽 {stageProfile.whiteHatRatio}% / 黑帽 {stageProfile.blackHatRatio}% · {stageProfile.gamificationStyleLabel}
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              選擇你的教育階段，系統即時重組認知負荷與動機節奏
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="切換五大教育階段">
            {EDUCATION_STAGE_LIST.map((stage) => {
              const active = stage.id === educationStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setEducationStage(stage.id as EducationStageId)}
                  aria-pressed={active}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                  }`}
                >
                  {stage.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Desert Oasis Next Action + Alfred-Effect Continue + Live Flow Telemetry */}
        <div className="grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
          <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-gradient-to-br from-teal-50/60 via-white to-blue-50/40 dark:from-teal-950/30 dark:via-slate-900 dark:to-blue-950/20 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                {desertOasisAction.eyebrow}
              </span>
              <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                {desertOasisAction.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {desertOasisAction.desc}
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pt-1">
                <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>{stageProfile.guardrailNote}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href={desertOasisAction.href}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shadow-xs transition ${desertOasisAction.accent}`}
              >
                {totalDue > 0 ? <RotateCcw className="size-4" /> : <Zap className="size-4" />}
                <span>{desertOasisAction.cta}</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/workbench"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-teal-600 transition"
              >
                打開六大模組工作台 →
              </Link>
              <button
                type="button"
                onClick={() => setIsMistakeOpen(true)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 px-3.5 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 transition cursor-pointer"
              >
                <Flame className="size-3.5" />
                遙測錯題 ({mounted ? mistakeCards.length : 0})
              </button>
            </div>
          </div>

          {/* Right Column: Alfred-Effect Continue + Live Flow & Journey Status */}
          <div className="grid gap-3">
            <Link
              href={continueRoute ?? '/subjects/mechanics/units-vectors'}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 hover:border-blue-500 transition"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-blue-700 dark:text-blue-300 font-bold">
                <span className="flex items-center gap-1">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  {continueMeta ? '艾佛烈記憶 · 繼續上次章節' : '零阻力啟程 · 第 1 章'}
                </span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <div className="mt-2">
                <p className="font-bold text-sm text-slate-900 dark:text-white truncate">
                  {continueMeta ? continueMeta.topicTitle : '工程力學 · 單位系統與向量力系'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 truncate">
                  {continueMeta ? continueMeta.subjectTitle : '建立所有結構與測量計算的底層公理底座'}
                </p>
              </div>
            </Link>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                  <Activity className="size-3.5 text-teal-600" aria-hidden="true" />
                  心流與旅程遙測
                </span>
                <span className="text-teal-700 dark:text-teal-300 font-bold">
                  階段 {activePhase.stepNo}/4 · {activePhase.label}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {flow.label} · 已精熟 <strong>{mounted ? completedTopics.length : 0}</strong>/120 章 · 裁剪 <strong>{mounted ? prunedTopicRoutes.length : 0}</strong> 章 · 問題本 <strong>{mounted ? questionBook.length : 0}</strong> 卡
              </p>
              <div className="grid grid-cols-4 gap-1 pt-1">
                {JOURNEY_PHASES.map((p) => (
                  <div
                    key={p.id}
                    className={`h-1.5 rounded-full ${
                      p.stepNo <= activePhase.stepNo
                        ? 'bg-teal-600 dark:bg-teal-400'
                        : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                    title={p.label}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Six Core Modules Quick Architecture Grid */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.num}
                href={mod.href}
                className="group flex items-start gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/40 p-3.5 hover:bg-white dark:hover:bg-slate-900 hover:border-teal-500 transition"
              >
                <div className={`p-2 rounded-xl border shrink-0 ${mod.tone}`}>
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300">
                      {mod.title}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{mod.num}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                    {mod.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <MistakeNotebookModal isOpen={isMistakeOpen} onClose={() => setIsMistakeOpen(false)} />
    </>
  );
}
