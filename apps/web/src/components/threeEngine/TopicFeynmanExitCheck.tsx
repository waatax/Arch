'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  BookPlus,
  Check,
  CheckCircle2,
  MessageSquareText,
} from 'lucide-react';
import {
  evaluateFeynmanExplanation,
  useThreeEngineStore,
} from '@/lib/threeEngine';

interface TopicFeynmanExitCheckProps {
  subjectTitle: string;
  topicTitle: string;
  topicRoute: string;
  recapCue: string;
}

export default function TopicFeynmanExitCheck({
  subjectTitle,
  topicTitle,
  topicRoute,
  recapCue,
}: TopicFeynmanExitCheckProps) {
  const { addFeynmanRecord, addQuestionBookEntry } = useThreeEngineStore();
  const [explanation, setExplanation] = useState('');
  const [example, setExample] = useState('');
  const [result, setResult] = useState<ReturnType<typeof evaluateFeynmanExplanation> | null>(null);
  const [savedToQBook, setSavedToQBook] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!explanation.trim()) return;
    const evaluation = evaluateFeynmanExplanation({
      topicTitle,
      explanation,
      example,
    });
    setResult(evaluation);
    addFeynmanRecord({
      topicRoute,
      topicTitle,
      explanation: explanation.trim(),
      example: example.trim(),
      score: evaluation.score,
      flaggedJargon: evaluation.flaggedJargon,
    });
  };

  const handleSaveToQuestionBook = () => {
    addQuestionBookEntry({
      topicRoute,
      topicTitle,
      subjectTitle,
      question: `請不看課本，用白話說明「${topicTitle}」為什麼成立，並舉 1 個建築或生活例子？`,
      keyCue: recapCue,
      myAttempt: explanation,
    });
    setSavedToQBook(true);
  };

  return (
    <section
      aria-label="費曼直覺驗收站"
      className="print:hidden lesson-deferred-section rounded-3xl border border-emerald-200/90 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/50 via-white to-teal-50/40 dark:from-emerald-950/25 dark:via-slate-900 dark:to-teal-950/20 p-5 sm:p-7 space-y-4 shadow-xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            MODULE 6 · FEYNMAN INTUITION CHECK · 離開前破除解釋深度錯覺
          </span>
          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
            <MessageSquareText className="size-5 text-emerald-600" aria-hidden="true" />
            費曼白板驗收：你能用白話講透「{topicTitle}」嗎？
          </h3>
        </div>
        <button
          type="button"
          onClick={handleSaveToQuestionBook}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
            savedToQBook
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-indigo-200 dark:border-indigo-800 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100'
          }`}
        >
          {savedToQBook ? <Check className="size-3.5" /> : <BookPlus className="size-3.5" />}
          {savedToQBook ? '已存入問題筆記本 (SRS)' : '加入問題筆記本'}
        </button>
      </div>

      <form onSubmit={handleCheck} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            ① 不看上面課文，用一句白話寫出底層因果機制
            <textarea
              rows={2}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="因為…所以…（若提到專業術語請順手翻譯成白話）"
              className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm font-normal text-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            ② 舉一個建築工地或日常生活的具體應用例子
            <textarea
              rows={2}
              value={example}
              onChange={(e) => setExample(e.target.value)}
              placeholder="例如在施工現場、繪圖或生活物件中，哪裡會用到這個原理？"
              className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm font-normal text-slate-900 dark:text-white"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="submit"
            disabled={!explanation.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 px-4 py-2 text-xs font-bold text-white transition cursor-pointer"
          >
            檢驗直覺深度（偵測術語跳躍）
          </button>
          <Link
            href="/workbench?module=feynman"
            className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
          >
            前往完整費曼＆AI 蘇格拉底追問室 →
          </Link>
        </div>
      </form>

      {result && (
        <div
          role="status"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5 text-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              {result.verdict === 'mastered' ? (
                <CheckCircle2 className="size-4 text-emerald-600" />
              ) : (
                <AlertTriangle className="size-4 text-amber-500" />
              )}
              {result.verdictLabel}
            </p>
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
              直覺分數 {result.score}/100
            </span>
          </div>
          <ul className="space-y-1 text-amber-900 dark:text-amber-200 bg-amber-50/70 dark:bg-amber-950/30 rounded-xl p-3">
            {result.socraticQuestions.slice(0, 2).map((q) => (
              <li key={q}>• {q}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
