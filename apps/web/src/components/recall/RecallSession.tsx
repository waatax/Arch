'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BookOpen, CheckCircle2, Layers3, RotateCcw } from 'lucide-react';
import type { RecallCard } from '@/data/recall';
import type { RecallEvidence } from '@/data/recall/evidence';
import { EXAM_SUBJECTS } from '@/data/studyStudio/types';
import { dayKey } from '@/lib/studyStudio/engine';
import { orderRecall, recallAnswerId, recallStatus } from '@/lib/studyStudio/recall';
import { useStudio } from '@/lib/studyStudio/store';
import RecallPrompt from './RecallPrompt';

export type SessionCard = RecallCard & { subject: string; subjectTitle: string; title: string; evidence?: RecallEvidence };
type Result = { card: SessionCard; independent: boolean };
type Mode = 'mixed' | 'plan' | 'exam' | 'transfer' | 'due';

const modes: { id: Mode; label: string }[] = [
  { id: 'mixed', label: '全科混合' }, { id: 'plan', label: '目前考程' }, { id: 'exam', label: '統測五科' },
  { id: 'transfer', label: '進階遷移' }, { id: 'due', label: '待複習' },
];
const primary = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-700 px-4 py-2 font-bold text-white hover:bg-indigo-800 disabled:bg-slate-200 disabled:text-slate-600 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-400';
const outline = 'inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:border-indigo-600 dark:border-slate-700 dark:hover:border-indigo-400';

export default function RecallSession({ cards }: { cards: SessionCard[] }) {
  const { answers, selected } = useStudio();
  const params = useSearchParams();
  const [modeOverride, setMode] = useState<Mode | null>(null);
  const mode = modeOverride ?? (params.get('scope') === 'plan' ? 'plan' : 'mixed');
  const [limit, setLimit] = useState(5);
  const [subject, setSubject] = useState('');
  const [queue, setQueue] = useState<SessionCard[]>([]);
  const [at, setAt] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [round, setRound] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const focusWhenNext = useRef(false);
  const today = dayKey();
  const subjects = new Map(cards.map((card) => [card.subject, card.subjectTitle]));
  const dueCards = new Set(cards.filter((card) => recallStatus(answers[recallAnswerId(card.id)], today) === 'due').map((card) => card.id));
  const eligible = cards.filter((card) => (!subject || card.subject === subject)
    && (mode === 'mixed' || (mode === 'plan' && selected.includes(`topic:${card.route}`))
      || (mode === 'exam' && EXAM_SUBJECTS.includes(card.subject)) || (mode === 'transfer' && card.transfer)
      || (mode === 'due' && dueCards.has(card.id))));
  const earned = cards.filter((card) => answers[recallAnswerId(card.id)]?.earned).length;
  const current = queue[at];
  const completed = queue.length > 0 && !current;
  const independent = results.filter((result) => result.independent).length;

  useEffect(() => {
    if (focusWhenNext.current) { heading.current?.focus(); focusWhenNext.current = false; }
  }, [at, round]);

  function start(next: SessionCard[]) {
    focusWhenNext.current = true;
    setQueue(next);
    setResults([]);
    setAt(0);
    setRound((value) => value + 1);
  }

  return <div className="mt-6 space-y-5">
    <div className="grid gap-3 md:grid-cols-3" aria-label="回想練習紀錄">
      {[{ Icon: Layers3, title: '可練習的回想題', value: cards.length }, { Icon: CheckCircle2, title: '已取得的回想徽章', value: earned }, { Icon: RotateCcw, title: '今天待複習', value: dueCards.size }].map(({ Icon, title, value }) => <div key={title} className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"><Icon className="size-5 shrink-0 text-indigo-700 dark:text-indigo-300" aria-hidden="true" /><p><span className="font-bold tabular-nums">{value}</span> <span className="text-sm text-slate-700 dark:text-slate-300">{title}</span></p></div>)}
    </div>
    {!queue.length && <section className="space-y-4 rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-900 dark:bg-slate-900 sm:p-6" aria-label="選擇練習範圍">
      <h2 className="text-xl font-bold">這一回要練什麼？</h2>
      <fieldset className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <legend className="mb-2 text-sm font-semibold">題目來源</legend>
        {modes.map((item) => <label key={item.id} className={`${outline} justify-start gap-2 ${mode === item.id ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950' : ''}`}><input className="accent-indigo-700" name="recall-mode" type="radio" checked={mode === item.id} onChange={() => { setMode(item.id); setSubject(''); }} />{item.label}</label>)}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold">學科<select value={subject} onChange={(event) => setSubject(event.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base dark:border-slate-700 dark:bg-slate-950"><option value="">範圍內全部學科</option>{Array.from(subjects).filter(([id]) => mode !== 'exam' || EXAM_SUBJECTS.includes(id)).map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label>
        <label className="text-sm font-semibold">本回題數<select value={limit} onChange={(event) => setLimit(Number(event.target.value))} className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base dark:border-slate-700 dark:bg-slate-950">{[3, 5, 10, 15].map((n) => <option value={n} key={n}>{n} 題</option>)}</select></label>
      </div>
      <p role="status" className="text-sm text-slate-700 dark:text-slate-300">{eligible.length ? `這個範圍有 ${eligible.length} 題，本回練 ${Math.min(eligible.length, limit)} 題。優先排待複習，再排還沒練過的題。` : '目前沒有符合的題目。'} {mode === 'plan' && '考程中的完整章節可直接帶入回想。'}</p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" disabled={!eligible.length} className={primary} onClick={() => start(orderRecall(eligible, answers, today).slice(0, limit))}>開始這一回</button>
        {mode === 'plan' && <Link href="/textbooks" className={outline}>選課本章節</Link>}
      </div>
    </section>}
    {current && <section className="space-y-3" aria-labelledby="recall-round-title">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="recall-round-title" ref={heading} tabIndex={-1} className="text-lg font-bold">第 {at + 1}／{queue.length} 題 · {current.subjectTitle}</h2>
        <Link href={`/subjects/${current.route}/#recall`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-800 underline underline-offset-4 dark:text-indigo-200"><BookOpen className="size-4" aria-hidden="true" />{current.title}</Link>
      </div>
      <progress max={queue.length} value={results.length} aria-label="本回完成題數" className="h-2 w-full accent-indigo-700" />
      <RecallPrompt key={`${round}/${current.id}`} card={current} evidence={current.evidence} onGrade={(correct) => {
        setResults((previous) => [...previous, { card: current, independent: correct }]);
        requestAnimationFrame(() => nextButton.current?.focus());
      }} />
      {results.length > at && <button type="button" ref={nextButton} className={`${primary} w-full sm:w-auto`} onClick={() => { focusWhenNext.current = true; setAt(at + 1); }}>{at + 1 === queue.length ? '查看本回紀錄' : '下一題'}</button>}
    </section>}
    {completed && <section className="space-y-4 rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-900 dark:bg-slate-900 sm:p-6" aria-labelledby="recall-result-title">
      <h2 id="recall-result-title" ref={heading} tabIndex={-1} className="text-xl font-bold">本回回想紀錄</h2>
      <p className="leading-7">{independent} 題獨立答出，{results.length - independent} 題安排回想。自評用於挑選接下來的複習內容。</p>
      <div aria-hidden="true" className="flex h-3 overflow-hidden rounded-full bg-amber-200 dark:bg-amber-600"><div className="bg-indigo-700 dark:bg-indigo-400" style={{ width: `${independent / results.length * 100}%` }} /></div>
      <ul className="divide-y divide-slate-200 dark:divide-slate-700">{results.map(({ card, independent }) => <li key={card.id} className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 py-2"><Link className="font-semibold text-indigo-800 underline underline-offset-4 dark:text-indigo-200" href={`/subjects/${card.route}/#recall`}>{card.title}{card.transfer ? ' · 進階' : ''}</Link><span className="text-sm">{independent ? '獨立答出' : '待複習'}</span></li>)}</ul>
      <div className="flex flex-wrap gap-2">{independent < results.length && <button type="button" className={primary} onClick={() => start(results.filter((item) => !item.independent).map((item) => item.card))}>再練待複習題</button>}<button type="button" className={outline} onClick={() => start([])}>選新範圍</button><Link href="/practice" className={outline}>用統測真題檢查</Link></div>
    </section>}
  </div>;
}
