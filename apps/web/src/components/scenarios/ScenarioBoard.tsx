"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, DraftingCompass } from 'lucide-react';
import type { TopicSearchItem } from '@/data/topicSearchIndex';
import { dayKey } from '@/lib/studyStudio/engine';
import { scenarioAnswerId } from '@/lib/studyStudio/scenarios';
import { useStudio } from '@/lib/studyStudio/store';

const controlClass = 'min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base dark:border-slate-700 dark:bg-slate-900';

export default function ScenarioBoard({ topics }: { topics: (TopicSearchItem & { application: string })[] }) {
  const { answers, storageError } = useStudio();
  const [subject, setSubject] = useState('');
  const [view, setView] = useState('all');
  const [search, setSearch] = useState('');
  const today = dayKey();
  const subjects = new Map(topics.map((topic) => [topic.subjectSlug, topic.subjectTitle]));
  const entries = topics.map((topic) => ({ ...topic, record: answers[scenarioAnswerId(topic.subjectSlug, topic.topicSlug)] }));
  const isDue = (record: (typeof entries)[number]['record'] | undefined) => record && (!record.correct || record.due <= today);
  const earned = entries.filter(({ record }) => record?.earned).length;
  const due = entries.filter(({ record }) => isDue(record)).length;
  const shown = entries.filter((topic) => (!subject || topic.subjectSlug === subject)
    && (view === 'all' || (view === 'due' ? isDue(topic.record) : !topic.record))
    && `${topic.topicTitle} ${topic.application} ${topic.unitTitle ?? ''}`.toLowerCase().includes(search.trim().toLowerCase()));

  return <div className="mt-6 space-y-5">
    <div className="grid gap-3 sm:grid-cols-2" aria-label="情境解題進度">
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 dark:border-teal-900 dark:bg-teal-950/50">
        <p className="font-bold">知識徽章 {earned}／{topics.length}</p>
        <progress className="mt-2 h-3 w-full accent-teal-700" max={topics.length} value={earned} aria-label="知識徽章進度" />
      </div>
      <button type="button" className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-slate-300 bg-white px-4 text-left font-bold hover:border-teal-700 dark:border-slate-700 dark:bg-slate-900" onClick={() => { setSubject(''); setSearch(''); setView(view === 'due' ? 'all' : 'due'); }} aria-pressed={view === 'due'}>
        <span>待複習 {due} 題</span><span className="text-sm font-semibold text-teal-800 dark:text-teal-200">{view === 'due' ? '顯示全部' : '查看待複習'}</span>
      </button>
    </div>
    {storageError && <p role="status">本機儲存暫時無法使用。</p>}
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr]">
      <label className="block min-w-0 text-sm font-semibold">學科<select className={`mt-1 ${controlClass}`} value={subject} onChange={(e) => setSubject(e.target.value)}><option value="">全部學科</option>{Array.from(subjects, ([id, title]) => <option key={id} value={id}>{title}</option>)}</select></label>
      <label className="block min-w-0 text-sm font-semibold">練習狀態<select className={`mt-1 ${controlClass}`} value={view} onChange={(e) => setView(e.target.value)}><option value="all">全部挑戰</option><option value="fresh">未挑戰</option><option value="due">待複習</option></select></label>
      <label className="block min-w-0 text-sm font-semibold">章節或案例<input className={`mt-1 ${controlClass}`} type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="例如水準、倒裝、摩擦" /></label>
    </div>
    <p className="text-sm text-slate-700 dark:text-slate-300" role="status">{shown.length} 項挑戰。進度保存在目前的瀏覽器。</p>
    {shown.length ? <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{shown.map((topic) => <li key={`${topic.subjectSlug}/${topic.topicSlug}`} className="min-w-0">
      <Link className="block h-full rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-400" href={`/subjects/${topic.subjectSlug}/${topic.topicSlug}/#scenario`}>
        <p className="flex items-center justify-between gap-2 text-sm text-slate-700 dark:text-slate-300"><span>{topic.subjectTitle}</span>{isDue(topic.record) ? <span className="shrink-0 font-bold text-amber-800 dark:text-amber-200">待複習</span> : topic.record?.earned ? <CheckCircle2 className="size-5 shrink-0 text-teal-700 dark:text-teal-300" aria-label="已取得徽章" /> : <DraftingCompass className="size-5 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />}</p>
        <h2 className="mt-2 text-lg font-bold leading-snug">{topic.topicTitle.replace(/^\d+\.\s*/, '')}</h2>
        <p className="mt-1 text-base leading-6 text-slate-700 dark:text-slate-300">{topic.application}</p>
      </Link>
    </li>)}</ul> : <p className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">{view === 'due' && !due ? '目前沒有到期或待修正的題目。' : '沒有符合條件的挑戰，試著調整學科或關鍵字。'}</p>}
  </div>;
}
