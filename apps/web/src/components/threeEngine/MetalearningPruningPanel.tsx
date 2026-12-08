'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CalendarClock,
  CheckCircle2,
  Compass,
  Filter,
  RotateCcw,
  Scissors,
  Sparkles,
  Star,
  AlertTriangle,
} from 'lucide-react';
import {
  getSubjectAxioms,
  useThreeEngineStore,
  type TopicIdiotIndexRow,
} from '@/lib/threeEngine';

export interface SubjectWorkbenchSummary {
  slug: string;
  title: string;
  category: string;
  rows: TopicIdiotIndexRow[];
  totalMinutes: number;
  columnCounts: { concept: number; fact: number; procedure: number };
}

interface MetalearningPruningPanelProps {
  subjects: SubjectWorkbenchSummary[];
  selectedSubjectSlug: string;
  onSelectSubject: (slug: string) => void;
}

export default function MetalearningPruningPanel({
  subjects,
  selectedSubjectSlug,
  onSelectSubject,
}: MetalearningPruningPanelProps) {
  const {
    prunedTopicRoutes,
    reinstatedTopicRoutes,
    emphasizedTopicRoutes,
    missionStatement,
    setMissionStatement,
    togglePruneTopic,
    toggleEmphasizeTopic,
    applyAutoPruning,
    addSprintTask,
  } = useThreeEngineStore();

  const [filterMode, setFilterMode] = useState<'all' | 'core' | 'prunable' | 'pruned'>('all');
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [pilotSeededMsg, setPilotSeededMsg] = useState<string | null>(null);

  const activeSubject = useMemo(
    () => subjects.find((s) => s.slug === selectedSubjectSlug) ?? subjects[0],
    [subjects, selectedSubjectSlug]
  );

  const axioms = useMemo(
    () => getSubjectAxioms(activeSubject.slug),
    [activeSubject.slug]
  );

  const allRows = useMemo(() => subjects.flatMap((s) => s.rows), [subjects]);
  const totalTopicsCount = allRows.length;
  const prunedCount = prunedTopicRoutes.length;
  const prunedPct = totalTopicsCount > 0 ? Math.round((prunedCount / totalTopicsCount) * 100) : 0;

  const savedMinutes = useMemo(() => {
    const prunedSet = new Set(prunedTopicRoutes);
    return allRows
      .filter((r) => prunedSet.has(r.route))
      .reduce((sum, r) => sum + r.estimatedMinutes, 0);
  }, [allRows, prunedTopicRoutes]);

  const filteredRows = useMemo(() => {
    const prunedSet = new Set(prunedTopicRoutes);
    return activeSubject.rows.filter((row) => {
      if (filterMode === 'core') return row.recommendation === 'core';
      if (filterMode === 'prunable') return row.recommendation === 'prunable';
      if (filterMode === 'pruned') return prunedSet.has(row.route);
      return true;
    });
  }, [activeSubject.rows, filterMode, prunedTopicRoutes]);

  const handleAutoPruneSubject = () => {
    const prunable = activeSubject.rows
      .filter((r) => r.recommendation === 'prunable')
      .map((r) => r.route);
    const core = activeSubject.rows
      .filter((r) => r.recommendation === 'core')
      .map((r) => r.route);
    applyAutoPruning(prunable, core);
  };

  const pilotSplit = useMemo(() => {
    const totalMin = Math.max(120, weeklyHours * 60);
    const metaMin = Math.round(totalMin * 0.1);
    const directMin = Math.round(totalMin * 0.45);
    const drillMin = Math.round(totalMin * 0.25);
    const retrievalMin = totalMin - metaMin - directMin - drillMin;
    return { totalMin, metaMin, directMin, drillMin, retrievalMin };
  }, [weeklyHours]);

  const handleSeedPilotWeek = () => {
    const topCore =
      activeSubject.rows.find((r) => r.recommendation === 'core') ?? activeSubject.rows[0];
    const secondCore =
      activeSubject.rows.filter((r) => r.route !== topCore?.route)[0] ?? topCore;
    if (!topCore) return;

    addSprintTask({
      title: `【試跑週 · 10% 地圖】${activeSubject.title}：拆解 ${axioms.axioms[0]?.title ?? '底層公理'} 與三欄分類`,
      lane: 'feynman_create',
      durationMin: 25,
      subjectSlug: activeSubject.slug,
      route: topCore.route,
    });
    addSprintTask({
      title: `【試跑週 · 直接實戰】${topCore.topicTitle} 閉卷例題＋真題暴露弱點`,
      lane: 'direct_practice',
      durationMin: 25,
      subjectSlug: activeSubject.slug,
      route: topCore.route,
    });
    addSprintTask({
      title: `【試跑週 · 5分提取】${secondCore.topicTitle} 問題筆記本閉卷抽測`,
      lane: 'srs_retrieval',
      durationMin: 5,
      subjectSlug: activeSubject.slug,
      route: secondCore.route,
    });
    setPilotSeededMsg(
      `已將「${activeSubject.title}」試跑週 3 項負荷校準任務寫入 M02 心流並行看板！`
    );
  };

  return (
    <div className="space-y-6">
      {/* Mission Anchor (CD1 Discovery -> Onboarding) */}
      <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-teal-50/40 dark:bg-teal-950/20 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="size-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
              步驟零 · 先追究目的，再動手裁剪（第一性原理 × CD1 使命）
            </h3>
          </div>
          <span className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-300">
            10% 課前研究法則
          </span>
        </div>
        <label className="block">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            你這次學習的真實目標是什麼？（例如：看懂工地結構圖並穩拿統測專一頂標、或準備 11 月結構技師申論）
          </span>
          <input
            type="text"
            value={missionStatement}
            onChange={(e) => setMissionStatement(e.target.value)}
            placeholder="寫下一句超越分數的真實動機，作為你裁剪課綱與抗挫敗的北極星…"
            className="mt-1.5 w-full rounded-xl border border-teal-300/80 dark:border-teal-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-hidden"
          />
        </label>
      </div>

      {/* Subject Switcher */}
      <div className="space-y-2">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          選擇學科執行第一性原理拆解與五步減法
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1 mobile-scroll">
          {subjects.map((sub) => {
            const active = sub.slug === activeSubject.slug;
            return (
              <button
                key={sub.slug}
                type="button"
                onClick={() => onSelectSubject(sub.slug)}
                className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                }`}
              >
                {sub.title} ({sub.rows.length})
              </button>
            );
          })}
        </div>
      </div>

      {/* First-Principles Axioms + 3-Column Classifier Summary */}
      <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                FIRST PRINCIPLES · 物理定律 vs. 傳統建議
              </span>
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                {activeSubject.title} 不可妥協底層公理
              </h3>
            </div>
            <Sparkles className="size-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
          </div>

          <div className="space-y-3">
            {axioms.axioms.map((ax, i) => (
              <div
                key={ax.title}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 space-y-1.5"
              >
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  <span className="mr-1.5 inline-flex size-5 items-center justify-center rounded-md bg-blue-600 font-mono text-[10px] text-white">
                    {i + 1}
                  </span>
                  {ax.title}
                </p>
                <p className="text-xs font-medium text-blue-900 dark:text-blue-200 leading-relaxed">
                  底層公理：{ax.law}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ax.vsConvention}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 p-3.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
            <strong>專家路徑對標（Benchmarking）：</strong>
            {axioms.benchmarkTip}
          </div>
        </section>

        {/* 3-Column Metalearning Breakdown + Musk 10% Pruning Gauge */}
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              ULTRALEARNING 3-COLUMN MAP
            </span>
            <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
              {activeSubject.title} 知識三欄自動分類
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/30 p-3">
                <p className="font-mono text-xl font-bold text-blue-700 dark:text-blue-300">
                  {activeSubject.columnCounts.concept}
                </p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">概念</p>
                <p className="text-[10px] text-slate-500">費曼直覺理解</p>
              </div>
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/30 p-3">
                <p className="font-mono text-xl font-bold text-amber-700 dark:text-amber-300">
                  {activeSubject.columnCounts.fact}
                </p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">事實</p>
                <p className="text-[10px] text-slate-500">SRS 主動提取</p>
              </div>
              <div className="rounded-xl border border-teal-200 dark:border-teal-900/60 bg-teal-50/60 dark:bg-teal-950/30 p-3">
                <p className="font-mono text-xl font-bold text-teal-700 dark:text-teal-300">
                  {activeSubject.columnCounts.procedure}
                </p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">程序</p>
                <p className="text-[10px] text-slate-500">實戰單點鑽研</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                MUSK 5-STEP SUBTRACTION
              </span>
              <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                已裁剪 {prunedCount}/{totalTopicsCount} 章（{prunedPct}%）
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  prunedPct >= 10 ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                style={{ width: `${Math.min(100, prunedPct * 3)}%` }}
              />
            </div>
            <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {prunedPct < 10 ? (
                <>
                  <AlertTriangle className="size-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    馬斯克減法標準：目前全站裁剪率未達 10%。敢先砍掉低投報冷門章，事後因實戰需求再補回（目前已補回 {reinstatedTopicRoutes.length} 章），才算真正降噪。
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    已達馬斯克減法門檻！共釋放 <strong>{savedMinutes} 分鐘</strong> 集中火力於高頻核心（實戰補回 {reinstatedTopicRoutes.length} 章）。
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={handleAutoPruneSubject}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-blue-700 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-100 px-4 py-2.5 text-xs font-bold text-white transition cursor-pointer"
            >
              <Scissors className="size-3.5" aria-hidden="true" />
              一鍵對「{activeSubject.title}」執行強調／排除裁剪
            </button>
          </section>
        </div>
      </div>

      {/* Pilot Week & 10% Metalearning Time Budget Calibrator */}
      <section className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
              <CalendarClock className="size-3.5" aria-hidden="true" />
              ULTRALEARNING STEP 2 · PILOT WEEK &amp; 10% BUDGET CALIBRATOR
            </span>
            <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white mt-0.5">
              一週試跑負荷校準（先測出能長期維持的節奏，再正式展開專案）
            </h3>
          </div>
          <label className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-200">
            <span>每週可投入</span>
            <input
              type="range"
              min={4}
              max={30}
              step={2}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
              aria-label="每週可投入學習小時數"
              className="w-28 accent-indigo-600 cursor-pointer"
            />
            <span className="rounded-lg bg-indigo-600 px-2 py-0.5 text-white tabular-nums">
              {weeklyHours} 小時
            </span>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
          <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-3">
            <span className="text-[10px] text-slate-500 block">10% 後設研究與減法</span>
            <strong className="text-base text-indigo-700 dark:text-indigo-300">{pilotSplit.metaMin} 分</strong>
          </div>
          <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-white dark:bg-slate-900 p-3">
            <span className="text-[10px] text-slate-500 block">45% 直接實戰與解題</span>
            <strong className="text-base text-blue-700 dark:text-blue-300">{pilotSplit.directMin} 分</strong>
          </div>
          <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-3">
            <span className="text-[10px] text-slate-500 block">25% 瓶頸單點鑽研</span>
            <strong className="text-base text-rose-700 dark:text-rose-300">{pilotSplit.drillMin} 分</strong>
          </div>
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-3">
            <span className="text-[10px] text-slate-500 block">20% SRS 提取＋費曼</span>
            <strong className="text-base text-emerald-700 dark:text-emerald-300">{pilotSplit.retrievalMin} 分</strong>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSeedPilotWeek}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition cursor-pointer"
          >
            <CalendarClock className="size-3.5" aria-hidden="true" />
            將「{activeSubject.title}」試跑週排程寫入 M02 並行看板
          </button>
          {pilotSeededMsg ? (
            <Link
              href="/workbench?module=sprint#workbench-panel"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
            >
              ✓ {pilotSeededMsg} 前往執行 →
            </Link>
          ) : (
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              依據 Ultralearning 步驟二：第一週先驗證時間表是否超出負荷，避免第三週動機崩跌。
            </span>
          )}
        </div>
      </section>

      {/* Idiot Index Pruning Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <div>
            <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
              章節白痴指數（Idiot Index = 投入分鐘 ÷ 考點與地基產出）
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              數值愈低代表單位時間槓桿愈高；點擊「強調核心」或「先裁剪」動態重組你的路徑（隨時可一鍵補回）。
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <Filter className="size-3.5 text-slate-400" aria-hidden="true" />
            {(
              [
                ['all', '全部'],
                ['core', '高頻核心'],
                ['prunable', '建議可裁'],
                ['pruned', '已裁剪'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilterMode(key)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  filterMode === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredRows.map((row) => {
            const isPruned = prunedTopicRoutes.includes(row.route);
            const isEmphasized = emphasizedTopicRoutes.includes(row.route);
            const colLabel =
              row.dominantColumn === 'procedure'
                ? '程序演練'
                : row.dominantColumn === 'fact'
                  ? '事實提取'
                  : '概念理解';

            return (
              <div
                key={row.route}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 transition ${
                  isPruned
                    ? 'bg-slate-50/90 dark:bg-slate-950/60 opacity-75'
                    : isEmphasized
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                      : ''
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={row.route}
                      className={`font-bold text-sm hover:text-blue-600 dark:hover:text-blue-400 ${
                        isPruned
                          ? 'line-through text-slate-500'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {row.topicTitle}
                    </Link>
                    <span className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      {colLabel}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        row.idiotIndex <= 6.5
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : row.idiotIndex >= 11
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      }`}
                    >
                      白痴指數 {row.idiotIndex}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {row.estimatedMinutes} 分鐘 · 真題 {row.examQuestionCount} 題
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {row.recommendationReason}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleEmphasizeTopic(row.route)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      isEmphasized
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500'
                    }`}
                  >
                    <Star className="size-3" aria-hidden="true" />
                    {isEmphasized ? '已強調核心' : '強調'}
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePruneTopic(row.route)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      isPruned
                        ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-600'
                    }`}
                  >
                    {isPruned ? (
                      <>
                        <RotateCcw className="size-3" aria-hidden="true" />
                        實戰補回
                      </>
                    ) : (
                      <>
                        <Scissors className="size-3" aria-hidden="true" />
                        先裁剪
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
          {filteredRows.length === 0 && (
            <p className="p-8 text-center text-sm text-slate-500">此篩選條件目前沒有章節。</p>
          )}
        </div>
      </section>
    </div>
  );
}
