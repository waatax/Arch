'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  CheckCircle2,
  Flame,
  Layers,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Trash2,
  Zap,
} from 'lucide-react';
import { usePomodoroStore, type FocusPreset } from '@/lib/store/pomodoroStore';
import { useStudentStore } from '@/lib/store/studentStore';
import {
  assessFlowState,
  EDUCATION_STAGES,
  useThreeEngineStore,
  type FocusDurationMin,
  type SprintLaneId,
} from '@/lib/threeEngine';

const LANES: { id: SprintLaneId; label: string; desc: string; tone: string }[] = [
  {
    id: 'direct_practice',
    label: '軌道 A · 直接實戰',
    desc: '真實題庫／情境解題，暴露能力缺口',
    tone: 'border-blue-200 bg-blue-50/40 dark:border-blue-900/50 dark:bg-blue-950/20',
  },
  {
    id: 'drill',
    label: '軌道 B · 瓶頸鑽研',
    desc: '時間切片與單點微技能突破',
    tone: 'border-rose-200 bg-rose-50/40 dark:border-rose-900/50 dark:bg-rose-950/20',
  },
  {
    id: 'srs_retrieval',
    label: '軌道 C · 交錯提取',
    desc: '穿插 SRS 錯題與問題筆記本閉卷回想',
    tone: 'border-amber-200 bg-amber-50/40 dark:border-amber-900/50 dark:bg-amber-950/20',
  },
  {
    id: 'feynman_create',
    label: '軌道 D · 費曼與創造',
    desc: '白帽黃金角落：白話講解、實驗或作品',
    tone: 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20',
  },
];

export default function FocusSprintPanel() {
  const {
    isActive,
    timeLeft,
    mode,
    presetMinutes,
    completedSessions,
    awaitingWhiteHatReturn,
    start,
    pause,
    reset,
    setPreset,
    acknowledgeWhiteHatReturn,
  } = usePomodoroStore();

  const {
    educationStage,
    hatMode,
    setHatMode,
    parallelSprints,
    addSprintTask,
    cycleSprintStatus,
    removeSprintTask,
    seedInterleavedSprints,
    lastWhiteHatReflection,
    recordWhiteHatReturn,
  } = useThreeEngineStore();

  const { recentAccuracy, mistakeCards } = useStudentStore();
  const stageProfile = EDUCATION_STAGES[educationStage];

  const [newTitle, setNewTitle] = useState('');
  const [newLane, setNewLane] = useState<SprintLaneId>('direct_practice');
  const [newDuration, setNewDuration] = useState<FocusDurationMin>(stageProfile.defaultSprintMin);
  const [reflectionInput, setReflectionInput] = useState('');

  const [nowIso] = useState(() => new Date().toISOString());
  const dueCount = mistakeCards.filter((c) => c.nextReviewAt <= nowIso).length;
  const flow = assessFlowState({
    recentAccuracy,
    dueReviewCount: dueCount,
    mistakeCount: mistakeCards.length,
  });

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const formattedClock = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addSprintTask({
      title: newTitle,
      lane: newLane,
      durationMin: newDuration,
    });
    setNewTitle('');
  };

  const handleSaveWhiteHatReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionInput.trim()) return;
    recordWhiteHatReturn(reflectionInput);
    acknowledgeWhiteHatReturn();
    setReflectionInput('');
  };

  return (
    <div className="space-y-6">
      {/* Row 1: Tiered Anti-Procrastination Timer + Live Csikszentmihalyi Flow Channel */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                ANTI-PARKINSON SPRINT TIMER · 反帕金森階梯計時器
              </span>
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                {mode === 'focus'
                  ? presetMinutes === 5
                    ? '5 分鐘啟動法則（零阻力開工）'
                    : presetMinutes === 25
                      ? '25 分鐘單點衝刺塊'
                      : '50 分鐘深度心流塊'
                  : '5 分鐘大腦鞏固休息'}
              </h3>
            </div>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
              已完成 {completedSessions} 回
            </span>
          </div>

          {/* Preset Selector */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { min: 5 as FocusPreset, title: '5 分啟動', sub: '克服拖延' },
                { min: 25 as FocusPreset, title: '25 分衝刺', sub: '番茄單點' },
                { min: 50 as FocusPreset, title: '50 分深度', sub: '整合遷移' },
              ] as const
            ).map((p) => (
              <button
                key={p.min}
                type="button"
                onClick={() => setPreset(p.min)}
                className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                  presetMinutes === p.min && mode === 'focus'
                    ? 'border-teal-600 bg-teal-50 dark:border-teal-400 dark:bg-teal-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:border-teal-400'
                }`}
              >
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">{p.title}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{p.sub}</p>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4">
            <div>
              <p className="font-mono text-4xl font-bold tracking-wider text-slate-900 dark:text-white tabular-nums">
                {formattedClock}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {stageProfile.allowBlackHatCountdown
                  ? '啟動衝刺可短暫切換黑帽急迫感，結束即自動回歸白帽意義盤點。'
                  : '目前處於純白帽保護模式（防錯紅線 #2）：純專注陪伴，不施加焦慮倒數。'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isActive) {
                    pause();
                  } else {
                    if (stageProfile.allowBlackHatCountdown) setHatMode('black_hat_sprint');
                    start();
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition cursor-pointer ${
                  isActive ? 'bg-amber-600 hover:bg-amber-700' : 'bg-teal-700 hover:bg-teal-800'
                }`}
              >
                {isActive ? <Pause className="size-4" /> : <Play className="size-4 fill-current" />}
                {isActive ? '暫停' : '開始衝刺'}
              </button>
              <button
                type="button"
                onClick={reset}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 text-slate-600 dark:text-slate-300 hover:bg-slate-100 cursor-pointer"
                aria-label="重置計時器"
              >
                <RotateCcw className="size-4" />
              </button>
            </div>
          </div>

          {/* White-Hat -> Black-Hat -> White-Hat Return Protocol */}
          {(awaitingWhiteHatReturn || hatMode === 'white_hat_return' || lastWhiteHatReflection) && (
            <form
              onSubmit={handleSaveWhiteHatReturn}
              className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2.5"
            >
              <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <ShieldCheck className="size-4" aria-hidden="true" />
                白帽安全回歸儀式（避免沉沒成本監獄）：寫下剛剛這輪你真正釐清的 1 個洞察
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={reflectionInput}
                  onChange={(e) => setReflectionInput(e.target.value)}
                  placeholder="例如：我終於分清楚剪力為零對應彎矩極值，不再背死公式！"
                  className="flex-1 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  存入資產
                </button>
              </div>
              {lastWhiteHatReflection && (
                <p className="text-[11px] text-emerald-900/80 dark:text-emerald-200/80">
                  上次回歸記錄：「{lastWhiteHatReflection}」
                </p>
              )}
            </form>
          )}
        </section>

        {/* Flow Channel Live Assessment */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                CSIKSZENTMIHALYI FLOW CHANNEL · 心流動態校準
              </span>
              <Activity className="size-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            </div>

            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              {flow.label}
            </h3>

            {/* Visual 3-Zone Flow Bar */}
            <div className="space-y-1.5">
              <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[11px] font-bold">
                <div
                  className={`rounded-lg py-2 border ${
                    flow.zone === 'anxiety'
                      ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                      : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  焦慮超載 (&lt;55%)
                </div>
                <div
                  className={`rounded-lg py-2 border ${
                    flow.zone === 'flow'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  心流甜蜜點 (55–87%)
                </div>
                <div
                  className={`rounded-lg py-2 border ${
                    flow.zone === 'boredom'
                      ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                      : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  無聊過易 (≥88%)
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {flow.summary}
            </p>
            <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/60 p-3.5 text-xs leading-relaxed text-blue-950 dark:text-blue-100">
              <strong>系統動態校準建議：</strong>
              {flow.adjustment}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <span className="font-mono text-xs text-slate-500">
              近 {recentAccuracy.length} 題答對率：{flow.accuracyPct}% · 待複習 {dueCount} 題
            </span>
            <Link
              href={flow.recommendedHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-bold text-white transition"
            >
              <Zap className="size-3.5" aria-hidden="true" />
              {flow.recommendedCta}
            </Link>
          </div>
        </section>
      </div>

      {/* Row 2: Musk Parallel Progression + Interleaving Task Board */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              PARALLEL PROGRESSION & INTERLEAVING · 並行推進與跨科交錯看板
            </span>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              破除線性等待：四軌並行微型衝刺（交錯學習防疲乏）
            </h3>
          </div>
          <button
            type="button"
            onClick={seedInterleavedSprints}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 px-3.5 py-2 text-xs font-bold text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 transition cursor-pointer"
          >
            <Shuffle className="size-3.5" aria-hidden="true" />
            自動產生跨科交錯衝刺列
          </button>
        </div>

        {/* Add New Parallel Task */}
        <form onSubmit={handleAddTask} className="grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="新增具體可驗收的微型任務（拒絕模糊的「讀書 1 小時」）…"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
          />
          <select
            value={newLane}
            onChange={(e) => setNewLane(e.target.value as SprintLaneId)}
            aria-label="選擇並行軌道"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            {LANES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
          <select
            value={newDuration}
            onChange={(e) => setNewDuration(Number(e.target.value) as FocusDurationMin)}
            aria-label="選擇衝刺時長"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <option value={5}>5 分鐘啟動</option>
            <option value={25}>25 分鐘單點</option>
            <option value={50}>50 分鐘深度</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 text-xs font-bold hover:bg-blue-700 dark:hover:bg-blue-100 transition cursor-pointer"
          >
            <Plus className="size-4" aria-hidden="true" />
            加入並行軌
          </button>
        </form>

        {/* 4 Parallel Lanes */}
        <div className="grid gap-4 md:grid-cols-2">
          {LANES.map((lane) => {
            const items = parallelSprints.filter((t) => t.lane === lane.id);
            return (
              <div key={lane.id} className={`rounded-2xl border p-4 space-y-3 ${lane.tone}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Layers className="size-3.5" aria-hidden="true" />
                      {lane.label}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{lane.desc}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-500">{items.length} 項</span>
                </div>

                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-3 shadow-2xs"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <p
                          className={`text-xs font-bold leading-snug ${
                            item.status === 'done'
                              ? 'line-through text-slate-400'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {item.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                          <span className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-slate-600 dark:text-slate-300">
                            {item.durationMin}m
                          </span>
                          {item.route && (
                            <Link
                              href={item.route}
                              className="text-blue-600 dark:text-blue-400 hover:underline font-bold"
                            >
                              直達頁面 →
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            if (item.status === 'queued') setPreset(item.durationMin);
                            cycleSprintStatus(item.id);
                          }}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                            item.status === 'done'
                              ? 'bg-emerald-600 text-white'
                              : item.status === 'running'
                                ? 'bg-amber-500 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white'
                          }`}
                        >
                          {item.status === 'done' ? (
                            <>
                              <CheckCircle2 className="size-3" /> 完成
                            </>
                          ) : item.status === 'running' ? (
                            <>
                              <Flame className="size-3" /> 進行中
                            </>
                          ) : (
                            '啟動'
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSprintTask(item.id)}
                          aria-label="刪除此任務"
                          className="rounded-lg p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <p className="rounded-xl border border-dashed border-slate-300/80 dark:border-slate-700 p-3 text-center text-xs text-slate-400">
                      此軌道暫無任務
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
