'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Flame,
  Hammer,
  ShieldCheck,
  Timer,
  Wrench,
} from 'lucide-react';
import { useStudentStore } from '@/lib/store/studentStore';
import {
  computeSafetyMargin,
  EDUCATION_STAGES,
  useThreeEngineStore,
} from '@/lib/threeEngine';

interface DirectnessArenaPanelProps {
  coreHighFreqRoutes: { route: string; title: string; subjectTitle: string; examCount: number }[];
}

export default function DirectnessArenaPanel({ coreHighFreqRoutes }: DirectnessArenaPanelProps) {
  const { completedTopics, mistakeCards } = useStudentStore();
  const { educationStage, prunedTopicRoutes, targetExamDate, setTargetExamDate, togglePruneTopic } =
    useThreeEngineStore();

  const [nowMs] = useState(() => Date.now());
  const stageProfile = EDUCATION_STAGES[educationStage];
  const nowIso = new Date(nowMs).toISOString();
  const dueCount = mistakeCards.filter((c) => c.nextReviewAt <= nowIso).length;

  const safety = computeSafetyMargin({
    completedTopicRoutes: completedTopics,
    prunedTopicRoutes,
    coreRoutes: coreHighFreqRoutes.map((c) => c.route),
    dueReviewCount: dueCount,
  });

  const daysUntilExam = targetExamDate
    ? Math.max(0, Math.ceil((Date.parse(targetExamDate) - nowMs) / 86400000))
    : null;

  return (
    <div className="space-y-6">
      {/* Safety Margin Guardrail #4 Panel */}
      <section
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          safety.status === 'risk'
            ? 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
            : safety.status === 'safe'
              ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/25'
              : 'border-blue-200 bg-blue-50/40 dark:border-blue-900/60 dark:bg-blue-950/20'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              GUARDRAIL #4 · SAFETY MARGIN · 核心高頻安全邊際儀表
            </span>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {safety.status === 'risk' ? (
                <AlertTriangle className="size-5 text-rose-600" aria-hidden="true" />
              ) : (
                <ShieldCheck className="size-5 text-emerald-600" aria-hidden="true" />
              )}
              核心基本盤安全邊際：{safety.marginPct}%（已精熟 {safety.coreMastered}/{safety.coreTotal} 關鍵章）
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {safety.message}
            </p>
          </div>

          {stageProfile.allowBlackHatCountdown && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-xs space-y-1.5">
              <label className="block font-bold text-slate-700 dark:text-slate-200">
                設定目標考期（CD6 適度迫切感）
                <input
                  type="date"
                  value={targetExamDate}
                  onChange={(e) => setTargetExamDate(e.target.value)}
                  className="mt-1 block rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 font-mono text-xs"
                />
              </label>
              {daysUntilExam !== null && (
                <p className="font-mono font-bold text-rose-600 dark:text-rose-400">
                  距離目標日剩餘 {daysUntilExam} 天
                </p>
              )}
            </div>
          )}
        </div>

        <div className="h-2.5 w-full rounded-full bg-white/80 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              safety.status === 'risk'
                ? 'bg-rose-600'
                : safety.status === 'safe'
                  ? 'bg-emerald-600'
                  : 'bg-blue-600'
            }`}
            style={{ width: `${Math.min(100, safety.marginPct)}%` }}
          />
        </div>

        {/* Core High-Frequency Chapters Grid */}
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {coreHighFreqRoutes.slice(0, 9).map((item) => {
            const done = completedTopics.includes(item.route);
            const mistakenlyPruned = prunedTopicRoutes.includes(item.route);
            return (
              <div
                key={item.route}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                  mistakenlyPruned
                    ? 'border-rose-400 bg-rose-100/70 dark:bg-rose-950/60'
                    : done
                      ? 'border-emerald-300 bg-white dark:border-emerald-800 dark:bg-slate-900'
                      : 'border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <Link href={item.route} className="min-w-0 flex-1 hover:text-blue-600">
                  <span className="block truncate font-bold text-slate-900 dark:text-white">
                    {done ? '✓ ' : ''}
                    {item.title}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {item.subjectTitle} · 真題 {item.examCount} 題
                  </span>
                </Link>
                {mistakenlyPruned ? (
                  <button
                    type="button"
                    onClick={() => togglePruneTopic(item.route)}
                    className="shrink-0 rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-bold text-white cursor-pointer"
                  >
                    立即補回
                  </button>
                ) : (
                  <Link
                    href={item.route}
                    className="shrink-0 font-mono text-[11px] font-bold text-blue-600 dark:text-blue-400"
                  >
                    實戰 →
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Three Directness Arena Forms */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Form 1: Flight Simulator */}
        <article className="flex flex-col justify-between rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-lg bg-blue-100 dark:bg-blue-950/60 px-2.5 py-1 text-xs font-mono font-bold text-blue-800 dark:text-blue-300">
              <Timer className="size-3.5" aria-hidden="true" />
              FLIGHT SIMULATOR · 全真飛行模擬器
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              111–115 統測全真考場實戰
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              對標 Roger Craig 直接刷真實題庫的做法：完整還原 925 題官方圖表、題組閱讀與計時交卷壓力，拒絕背誦與考場脫節的二手摘要。
            </p>
          </div>
          <Link
            href="/practice"
            className="inline-flex items-center justify-between rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-3 text-sm font-bold text-white transition"
          >
            <span>啟動全真模擬測驗</span>
            <ArrowRight className="size-4" />
          </Link>
        </article>

        {/* Form 2: Project-Based IKEA Effect Workshop */}
        <article className="flex flex-col justify-between rounded-2xl border border-teal-200 dark:border-teal-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-lg bg-teal-100 dark:bg-teal-950/60 px-2.5 py-1 text-xs font-mono font-bold text-teal-800 dark:text-teal-300">
              <Hammer className="size-3.5" aria-hidden="true" />
              IKEA EFFECT · CD4 專案實作工坊
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              名築幾何組裝 × 8 大工程沙盒
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              親手調平水準儀氣泡、測試簡支梁剪力彎矩、組裝路思義教堂與台北 101 阻尼器。觸發 IKEA 效應，將知識轉化為「親手造出來的資產」。
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/visualizers"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-teal-700 hover:bg-teal-800 px-3 py-2.5 text-xs font-bold text-white transition"
            >
              <Wrench className="size-3.5" /> 8 大工程沙盒
            </Link>
            <Link
              href="/studio"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 px-3 py-2.5 text-xs font-bold text-teal-900 dark:text-teal-200 hover:bg-teal-100 transition"
            >
              <Building2 className="size-3.5" /> 幾何名築工坊
            </Link>
          </div>
        </article>

        {/* Form 3: Overkill Mode (Hard Fun) */}
        <article className="flex flex-col justify-between rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-lg bg-amber-100 dark:bg-amber-950/60 px-2.5 py-1 text-xs font-mono font-bold text-amber-800 dark:text-amber-300">
              <Flame className="size-3.5" aria-hidden="true" />
              OVERKILL MODE · 艱難樂趣（Hard Fun）
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              高於考場標準的過度壓力遷移
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {stageProfile.allowOverkillMode
                ? '結合馬斯克極限思維：以 80% 壓縮時間或進階閉卷遷移題進行超額壓力測試，讓真實考場感覺游刃有餘。'
                : `目前為「${stageProfile.shortLabel}」，已自動停用高壓過度模式，改以低壓情境解題與視覺直覺保護學習熱情。`}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={stageProfile.allowOverkillMode ? '/practice?mode=overkill' : '/scenarios'}
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-amber-600 hover:bg-amber-700 px-3 py-2.5 text-xs font-bold text-white transition"
            >
              {stageProfile.allowOverkillMode ? '80% 限時壓力測' : '溫和情境解題'}
            </Link>
            <Link
              href="/recall"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/40 px-3 py-2.5 text-xs font-bold text-amber-900 dark:text-amber-200 hover:bg-amber-100 transition"
            >
              進階閉卷遷移
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
