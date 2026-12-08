'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  CheckCircle2,
  Clock,
  Crosshair,
  Link2,
  Microscope,
  RotateCcw,
  Wrench,
  XCircle,
} from 'lucide-react';
import { useStudentStore, type MistakeReason } from '@/lib/store/studentStore';
import {
  BUILTIN_MICRO_DRILLS,
  diagnoseBottleneck,
  EDUCATION_STAGES,
  FAULT_CODE_META,
  useThreeEngineStore,
  type DrillToolId,
} from '@/lib/threeEngine';

const DRILL_TOOLS: { id: DrillToolId; name: string; en: string; desc: string }[] = [
  {
    id: 'time_slicing',
    name: '1. 時間切片',
    en: 'Time Slicing',
    desc: '只截取最容易卡住的前 15 秒破題步驟高密度重複，不浪費時間在已熟步驟。',
  },
  {
    id: 'cognitive_components',
    name: '2. 認知成分拆解',
    en: 'Cognitive Components',
    desc: '把複雜計算拆成獨立子成分（單位歸一、正負號方向、代數轉換），逐一排除雜訊。',
  },
  {
    id: 'copycat',
    name: '3. 模仿法',
    en: 'Copycat',
    desc: '在投影視圖或結構推導卡關時，先結構化臨摹標準工程圖例與解題骨架。',
  },
  {
    id: 'magnifying_glass',
    name: '4. 放大鏡法',
    en: 'Magnifying Glass',
    desc: '對拖垮全局的單一微技能投入不成比例專注，直到它不再是速率決定步驟。',
  },
  {
    id: 'prerequisite_chaining',
    name: '5. 前置知識連鎖',
    en: 'Prerequisite Chaining',
    desc: '發現缺基礎時走最短路徑跳回 Step-0 先備補齊，馬上返回實戰現場驗證。',
  },
];

const REASON_ORDER: MistakeReason[] = ['K', 'F', 'U', 'G', 'A', 'R', 'T', 'X'];

export default function BottleneckDrillPanel() {
  const { mistakeCards, updateAccuracy } = useStudentStore();
  const { educationStage } = useThreeEngineStore();
  const stageProfile = EDUCATION_STAGES[educationStage];
  const allowCountdown = stageProfile.allowBlackHatCountdown;
  const diagnosis = diagnoseBottleneck(mistakeCards);

  const [selectedTool, setSelectedTool] = useState<DrillToolId>(diagnosis.drillTool);
  const [drillIdx, setDrillIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(BUILTIN_MICRO_DRILLS[0].timeLimitSec);
  const [timerRunning, setTimerRunning] = useState(false);

  const matchingDrills = BUILTIN_MICRO_DRILLS.filter((d) => d.tool === selectedTool);
  const activePool = matchingDrills.length > 0 ? matchingDrills : BUILTIN_MICRO_DRILLS;
  const activeDrill = activePool[drillIdx % activePool.length];

  useEffect(() => {
    if (!allowCountdown || !timerRunning || picked !== null) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [allowCountdown, timerRunning, picked]);

  const startFreshDrill = (nextIdx: number, toolOverride?: DrillToolId) => {
    const t = toolOverride ?? selectedTool;
    const pool = BUILTIN_MICRO_DRILLS.filter((d) => d.tool === t);
    const chosen = (pool.length ? pool : BUILTIN_MICRO_DRILLS)[
      nextIdx % (pool.length || BUILTIN_MICRO_DRILLS.length)
    ];
    setDrillIdx(nextIdx);
    setPicked(null);
    setSecondsLeft(chosen.timeLimitSec);
    setTimerRunning(allowCountdown);
  };

  const handleChoose = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    setTimerRunning(false);
    updateAccuracy(idx === activeDrill.answerIndex);
  };

  const maxCount = Math.max(1, ...Object.values(diagnosis.reasonCounts));

  return (
    <div className="space-y-6">
      {/* Row 1: Telemetry Rate-Determining Step Diagnosis */}
      <section className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-gradient-to-br from-rose-50/50 via-white to-amber-50/30 dark:from-rose-950/30 dark:via-slate-900 dark:to-amber-950/15 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              <Activity className="size-3" aria-hidden="true" />
              RATE-DETERMINING STEP · 壞消息大聲說遙測診斷
            </span>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              頭號瓶頸：{diagnosis.topReasonLabel}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {diagnosis.rateDeterminingStep}
            </p>
          </div>

          <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-white dark:bg-slate-900 p-3.5 text-xs space-y-1.5 max-w-xs">
            <p className="font-mono font-bold text-rose-700 dark:text-rose-300">
              系統處方：{diagnosis.drillToolLabel}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {diagnosis.drillAction}
            </p>
            {diagnosis.weakestRoute && (
              <Link
                href={diagnosis.weakestRoute}
                className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400 hover:underline pt-1"
              >
                直達最高頻失分章節 →
              </Link>
            )}
          </div>
        </div>

        {/* Fault-Code Distribution Heatmap */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-2 border-t border-rose-200/60 dark:border-rose-900/40">
          {REASON_ORDER.map((code) => {
            const count = diagnosis.reasonCounts[code] ?? 0;
            const meta = FAULT_CODE_META[code];
            const pct = Math.round((count / maxCount) * 100);
            const isTop = diagnosis.topReasonCode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setSelectedTool(meta.drillTool);
                  startFreshDrill(0, meta.drillTool);
                }}
                className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                  isTop
                    ? 'border-rose-500 bg-rose-100/70 dark:bg-rose-950/70'
                    : 'border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900 hover:border-blue-400'
                }`}
                title={`${meta.label}：點擊啟動對應鑽研工具`}
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span className={isTop ? 'text-rose-700 dark:text-rose-300' : 'text-slate-700 dark:text-slate-300'}>
                    {code}
                  </span>
                  <span className="tabular-nums text-slate-900 dark:text-white">{count}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full ${isTop ? 'bg-rose-600' : 'bg-blue-500'}`}
                    style={{ width: `${count > 0 ? Math.max(18, pct) : 0}%` }}
                  />
                </div>
                <p className="mt-1 truncate text-[10px] text-slate-500">{meta.label.slice(0, 4)}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Row 2: 5 Ultralearning Drill Tool Selector + Interactive Micro-Drill Bench */}
      <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Wrench className="size-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
              五種 Ultralearning 專業鑽研工具
            </h3>
          </div>
          <div className="space-y-2">
            {DRILL_TOOLS.map((tool) => {
              const active = selectedTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    setSelectedTool(tool.id);
                    startFreshDrill(0, tool.id);
                  }}
                  className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {tool.name}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{tool.en}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {tool.desc}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
            <Link
              href="/prerequisites"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3 py-2 text-xs font-bold text-amber-800 dark:text-amber-200 hover:bg-amber-100 transition"
            >
              <Link2 className="size-3.5" />
              前置知識連鎖：前往 Step-0 跳板 →
            </Link>
          </div>
        </section>

        {/* Live Timed Micro-Drill Runner */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Crosshair className="size-4 text-rose-600" aria-hidden="true" />
                <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
                  {activeDrill.category}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                {allowCountdown ? (
                  <span
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-bold ${
                      secondsLeft <= 5 && timerRunning
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <Clock className="size-3.5" aria-hidden="true" />
                    {secondsLeft}s
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 font-bold text-emerald-800 dark:text-emerald-200"
                    title="防錯紅線 #2：國小與國中階段關閉倒數壓力，專注理解"
                  >
                    白帽無壓練習
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => startFreshDrill(drillIdx + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="size-3" /> 換一題切片
                </button>
              </div>
            </div>

            <p className="text-base font-bold leading-relaxed text-slate-900 dark:text-white">
              {activeDrill.prompt}
            </p>

            <div className="space-y-2">
              {activeDrill.options.map((opt, idx) => {
                const isPicked = picked === idx;
                const isAnswer = idx === activeDrill.answerIndex;
                const style =
                  picked === null
                    ? 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 hover:border-blue-500'
                    : isAnswer
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-bold'
                      : isPicked
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                        : 'border-slate-200 dark:border-slate-800 opacity-55';
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => handleChoose(idx)}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition cursor-pointer ${style}`}
                  >
                    <span>
                      <strong className="font-mono mr-2">{['A', 'B', 'C', 'D'][idx]}.</strong>
                      {opt}
                    </span>
                    {picked !== null && isAnswer && (
                      <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                    )}
                    {picked !== null && isPicked && !isAnswer && (
                      <XCircle className="size-4 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div
                role="status"
                className={`rounded-xl border p-4 text-xs leading-relaxed space-y-1.5 ${
                  picked === activeDrill.answerIndex
                    ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100'
                    : 'border-rose-300 bg-rose-50/70 text-rose-950 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-100'
                }`}
              >
                <p className="font-mono font-bold flex items-center gap-1.5">
                  <Microscope className="size-4" aria-hidden="true" />
                  {picked === activeDrill.answerIndex
                    ? '[TELEMETRY OK] 切片驗證通過 — 立即回到完整題目驗證遷移'
                    : '[FAULT ISOLATED] 瓶頸位置已標記 — 請記住下方修正機制'}
                </p>
                <p>{activeDrill.telemetryFeedback}</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
            <span className="text-slate-500">
              原則：完成 1 組單點微鑽研後，立刻切回全真題驗證遷移。
            </span>
            <Link
              href="/practice"
              className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              返回全真考場驗證遷移 →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
