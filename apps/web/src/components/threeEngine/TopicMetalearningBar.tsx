'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  Lightbulb,
  RotateCcw,
  Scissors,
  Sparkles,
  Star,
} from 'lucide-react';
import type { SubjectData, TopicContent } from '@/data/types';
import {
  analyzeTopicColumns,
  EDUCATION_STAGES,
  getSubjectAxioms,
  useThreeEngineStore,
} from '@/lib/threeEngine';

interface TopicMetalearningBarProps {
  subject: SubjectData;
  topic: TopicContent;
  examQuestionCount: number;
}

export default function TopicMetalearningBar({
  subject,
  topic,
  examQuestionCount,
}: TopicMetalearningBarProps) {
  const {
    educationStage,
    prunedTopicRoutes,
    emphasizedTopicRoutes,
    togglePruneTopic,
    toggleEmphasizeTopic,
  } = useThreeEngineStore();

  const [prediction, setPrediction] = useState('');
  const [predictionLocked, setPredictionLocked] = useState(false);

  const route = `/subjects/${subject.slug}/${topic.slug}`;
  const isPruned = prunedTopicRoutes.includes(route);
  const isEmphasized = emphasizedTopicRoutes.includes(route);
  const stageProfile = EDUCATION_STAGES[educationStage];

  const breakdown = useMemo(() => analyzeTopicColumns(topic), [topic]);
  const primaryAxiom = useMemo(() => getSubjectAxioms(subject.slug).axioms[0], [subject.slug]);

  return (
    <section
      aria-label="三引擎後設學習與前向測試"
      className="print:hidden rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-gradient-to-br from-teal-50/50 via-white to-blue-50/40 dark:from-teal-950/30 dark:via-slate-900 dark:to-blue-950/20 p-4 sm:p-5 shadow-2xs space-y-4"
    >
      {/* Top Row: Stage + 3-Column Map + Prune/Emphasize Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 dark:border-teal-900/50 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
            <Compass className="size-3" aria-hidden="true" />
            10% 後設學習地圖
          </span>
          <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
            {stageProfile.shortLabel}模式
          </span>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            概念 {breakdown.concept.length} · 事實 {breakdown.fact.length} · 程序 {breakdown.procedure.length}
            {examQuestionCount > 0 ? ` · 真題 ${examQuestionCount} 題` : ''}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => toggleEmphasizeTopic(route)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-bold transition cursor-pointer ${
              isEmphasized
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500'
            }`}
          >
            <Star className="size-3" aria-hidden="true" />
            {isEmphasized ? '核心必攻' : '強調核心'}
          </button>
          <button
            type="button"
            onClick={() => togglePruneTopic(route)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-bold transition cursor-pointer ${
              isPruned
                ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-rose-400'
            }`}
          >
            {isPruned ? (
              <>
                <RotateCcw className="size-3" aria-hidden="true" />
                已裁剪（點此補回）
              </>
            ) : (
              <>
                <Scissors className="size-3" aria-hidden="true" />
                暫時裁剪
              </>
            )}
          </button>
          <Link
            href="/workbench?module=prune"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-50"
          >
            三引擎中樞 →
          </Link>
        </div>
      </div>

      {/* First-Principles Axiom + Bottleneck Strategy */}
      <div className="grid gap-3 sm:grid-cols-2 text-xs leading-relaxed">
        <div className="rounded-xl border border-blue-200/70 dark:border-blue-900/50 bg-white/90 dark:bg-slate-900/80 p-3 space-y-1">
          <p className="font-mono font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1">
            <Sparkles className="size-3.5" aria-hidden="true" />
            本科第一性原理：{primaryAxiom.title}
          </p>
          <p className="text-slate-700 dark:text-slate-300">{primaryAxiom.law}</p>
        </div>
        <div className="rounded-xl border border-teal-200/70 dark:border-teal-900/50 bg-white/90 dark:bg-slate-900/80 p-3 space-y-1">
          <p className="font-mono font-bold text-teal-700 dark:text-teal-300">
            本章學習策略（避免用錯方法造成高白痴指數）
          </p>
          <p className="text-slate-700 dark:text-slate-300">{breakdown.bottleneckHint}</p>
        </div>
      </div>

      {/* Forward-Testing Activation Gate (Ultralearning Retrieval before Reading) */}
      <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/25 p-3.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
            <Lightbulb className="size-3.5 text-amber-500" aria-hidden="true" />
            前向測試（Forward-Testing）：還沒看課文前，先憑直覺猜猜「{topic.title}」在工地或考題中是在解決什麼問題？
          </p>
          {predictionLocked && (
            <button
              type="button"
              onClick={() => setPredictionLocked(false)}
              className="font-mono text-[11px] text-indigo-600 dark:text-indigo-300 underline cursor-pointer"
            >
              修改預測
            </button>
          )}
        </div>
        {!predictionLocked ? (
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={prediction}
              onChange={(e) => setPrediction(e.target.value)}
              placeholder="即使猜錯也沒關係！先寫下 1 句直覺預測，能大幅提升大腦後續編碼效率…"
              className="flex-1 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
            />
            <button
              type="button"
              onClick={() => setPredictionLocked(true)}
              disabled={!prediction.trim()}
              className="shrink-0 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              鎖定預測並開始驗證
            </button>
          </div>
        ) : (
          <p className="text-xs text-indigo-950 dark:text-indigo-100">
            <strong>你的讀前預測：</strong>「{prediction}」—— 帶著這個假設往下驗證，看看哪裡猜對、哪裡被推翻！
          </p>
        )}
      </div>
    </section>
  );
}
