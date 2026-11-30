'use client';

import { useId, useRef, useState } from 'react';
import { Lightbulb, RotateCcw, Check } from 'lucide-react';
import type { RecallCard } from '@/data/recall';
import type { RecallEvidence } from '@/data/recall/evidence';
import { dayKey, recordAnswer } from '@/lib/studyStudio/engine';
import { recallAnswerId } from '@/lib/studyStudio/recall';
import { updateStudio, useStudio } from '@/lib/studyStudio/store';
import EvidenceChart from './EvidenceChart';

const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600';
const primary = `${button} bg-indigo-700 text-white hover:bg-indigo-800 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400`;
const outlined = `${button} border border-slate-300 bg-white text-slate-800 hover:border-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100`;

export default function RecallPrompt({ card, evidence, onGrade }: { card: RecallCard; evidence?: RecallEvidence; onGrade?: (independent: boolean) => void }) {
  const id = useId();
  const [hint, setHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const resultRef = useRef(false);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const explanationRef = useRef<HTMLHeadingElement>(null);
  const revealRef = useRef<HTMLButtonElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const { answers, storageError } = useStudio();
  const key = recallAnswerId(card.id);
  const alreadyEarned = answers[key]?.earned;

  function grade(independent: boolean) {
    if (!revealed || resultRef.current) return;
    resultRef.current = true;
    updateStudio((previous) => ({ ...previous, answers: { ...previous.answers, [key]: recordAnswer(previous.answers[key], independent, dayKey()) } }));
    setResult(independent);
    if (onGrade) onGrade(independent);
    else requestAnimationFrame(() => statusRef.current?.focus());
  }

  return <article className="min-w-0 rounded-xl border border-indigo-200 bg-white p-4 text-base leading-7 dark:border-indigo-900 dark:bg-slate-900 sm:p-5" aria-labelledby={`${id}-prompt`}>
    <p className="mb-1 text-sm font-bold text-indigo-800 dark:text-indigo-200">{card.transfer ? '進階遷移' : '不看答案先回想'}</p>
    <h3 id={`${id}-prompt`} ref={promptRef} tabIndex={-1} className="text-lg font-bold leading-snug [overflow-wrap:anywhere]">{card.prompt}</h3>
    {evidence?.chart && <EvidenceChart chart={evidence.chart} />}
    {evidence && <table className="my-4 w-full table-fixed border-collapse text-sm leading-6 [overflow-wrap:anywhere]">
      <caption className="pb-1 text-left font-semibold text-slate-700 dark:text-slate-300">{evidence.title}</caption>
      <thead className="bg-indigo-50 dark:bg-indigo-950"><tr>{evidence.columns.map((column) => <th key={column} className="border-b border-indigo-200 px-2 py-1.5 text-left dark:border-indigo-900" scope="col">{column}</th>)}</tr></thead>
      <tbody>{evidence.rows.map(([label, ...cells]) => <tr key={label}><th className="border-b border-slate-200 px-2 py-1.5 text-left font-medium dark:border-slate-700" scope="row">{label}</th>{cells.map((cell, index) => <td key={index} className="border-b border-slate-200 px-2 py-1.5 dark:border-slate-700">{cell}</td>)}</tr>)}</tbody>
    </table>}
    {hint && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-amber-950 dark:bg-amber-950 dark:text-amber-100" role="status"><strong>提示</strong> {card.hint}</p>}
    {!revealed && <div className="mt-4 grid gap-2 sm:flex sm:flex-wrap">
      {!hint && <button type="button" className={outlined} onClick={() => { setHint(true); requestAnimationFrame(() => revealRef.current?.focus()); }}><Lightbulb className="size-4" aria-hidden="true" />給我提示</button>}
      <button type="button" ref={revealRef} className={primary} onClick={() => { setRevealed(true); requestAnimationFrame(() => explanationRef.current?.focus()); }}>看解法並自評</button>
    </div>}
    {revealed && <div className="mt-4 rounded-lg bg-indigo-50 px-3 py-2 dark:bg-indigo-950">
      <h4 ref={explanationRef} tabIndex={-1} className="font-bold text-indigo-900 dark:text-indigo-100">解法與判讀</h4>
      <p className="[overflow-wrap:anywhere]">{card.explanation}</p>
    </div>}
    {revealed && result === null && <div className="mt-4 grid gap-2 sm:flex sm:flex-wrap">
      {!hint && <button type="button" className={primary} onClick={() => grade(true)}><Check className="size-4" aria-hidden="true" />我能獨立答出</button>}
      <button type="button" className={hint ? primary : outlined} onClick={() => grade(false)}><RotateCcw className="size-4" aria-hidden="true" />{hint ? '用過提示，安排複習' : '還需要練習'}</button>
    </div>}
    {result !== null && <div className="mt-3" role="status">
      <p ref={statusRef} tabIndex={-1} className="font-bold">{result ? '已記錄獨立答出，回想徽章已保留。' : '已加入待複習。下回先試著寫出第一步。'}</p>
      {!onGrade && <button type="button" className={`${outlined} mt-2`} onClick={() => { resultRef.current = false; setHint(false); setResult(null); setRevealed(false); promptRef.current?.focus(); }}>遮住解法再練</button>}
    </div>}
    {!revealed && alreadyEarned && <p className="mt-2 text-sm text-indigo-800 dark:text-indigo-200">已取得回想徽章</p>}
    {storageError && <p className="mt-2 text-sm" role="status">本機儲存目前無法使用，本次結果留在目前頁面。</p>}
  </article>;
}
