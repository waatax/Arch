"use client";

import { useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { CheckCircle2, DraftingCompass, RotateCcw, ScanLine, ShieldCheck } from 'lucide-react';
import type { ScenarioLesson as Lesson } from '@/data/scenarios/types';
import { dayKey, recordAnswer } from '@/lib/studyStudio/engine';
import { scenarioAnswerId } from '@/lib/studyStudio/scenarios';
import { updateStudio, useStudio } from '@/lib/studyStudio/store';

export default function ScenarioLesson({ subject, lesson, chart, recall }: { subject: string; lesson: Lesson; chart?: ReactNode; recall?: ReactNode }) {
  const { question } = lesson;
  const id = scenarioAnswerId(subject, lesson.topic);
  const state = useStudio();
  const record = state.answers[id];
  const [choice, setChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const firstOption = useRef<HTMLInputElement>(null);
  const correct = choice === question.answer;
  const nextReview = record?.correct ? `下次回想 ${record.due.replaceAll('-', '/')}。` : '';

  function retry() {
    setSubmitted(false);
    setChoice(null);
    requestAnimationFrame(() => firstOption.current?.focus());
  }

  return <section id="scenario" aria-labelledby="scenario-title" className="scroll-mt-24 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-base leading-7 text-slate-900 dark:border-teal-900 dark:bg-teal-950/35 dark:text-slate-100 sm:p-6">
    <header className="flex flex-wrap items-center justify-between gap-2">
      <h2 id="scenario-title" className="font-serif text-2xl font-bold sm:text-3xl">情境解題</h2>
      <div className="flex flex-wrap gap-x-3 font-semibold text-teal-800 underline underline-offset-4 dark:text-teal-200">{recall && <a href="#recall" className="inline-flex min-h-11 items-center">跳到閉卷回想</a>}<Link className="inline-flex min-h-11 items-center" href="/scenarios">全部挑戰與複習</Link></div>
    </header>
    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {[
        { ...lesson.principle, label: '觀念', Icon: DraftingCompass },
        { ...lesson.application, label: '應用', Icon: ScanLine },
        ...(lesson.variation ? [{ ...lesson.variation, label: '變形與檢核', Icon: ShieldCheck }] : []),
      ].map(({ title, text, label, Icon }) => <section key={label} className="min-w-0 rounded-xl border border-teal-200 bg-white p-4 dark:border-teal-900 dark:bg-slate-900">
        <span className="flex items-center gap-2 text-sm font-bold text-teal-800 dark:text-teal-200"><Icon className="size-4" aria-hidden="true" />{label}</span>
        <h3 className="mt-1 text-lg font-bold leading-snug [overflow-wrap:anywhere]">{title}</h3>
        <p className="mt-2 [overflow-wrap:anywhere]">{text}</p>
      </section>)}
    </div>
    {chart}
    <form className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900" onSubmit={(event) => {
      event.preventDefault();
      if (choice === null || submitted) return;
      updateStudio((previous) => ({ ...previous, answers: { ...previous.answers, [id]: recordAnswer(previous.answers[id], correct, dayKey()) } }));
      setSubmitted(true);
    }}>
      <fieldset className="min-w-0" disabled={submitted}>
        <legend className="font-bold leading-snug [overflow-wrap:anywhere]">{question.prompt}</legend>
        <div className="mt-3 grid gap-2 lg:grid-cols-3">
          {question.options.map((option, index) => <label key={option} className={`flex min-h-12 min-w-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm leading-6 [overflow-wrap:anywhere] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-teal-600 ${choice === index ? 'border-teal-700 bg-teal-50 dark:border-teal-400 dark:bg-teal-950' : 'border-slate-300 dark:border-slate-700'}`}>
            <input ref={index === 0 ? firstOption : undefined} className="size-4 shrink-0 accent-teal-700" name="scenario-choice" type="radio" checked={choice === index} onChange={() => setChoice(index)} />
            <span>{option}</span>
          </label>)}
        </div>
      </fieldset>
      <div className="mt-3" aria-live="polite">{submitted && <div className={`rounded-lg p-3 ${correct ? 'bg-teal-100 text-teal-950 dark:bg-teal-950 dark:text-teal-100' : 'bg-amber-50 text-amber-950 dark:bg-amber-950 dark:text-amber-100'}`}>
        <strong className="flex items-center gap-2">{correct ? <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" /> : <RotateCcw className="size-4 shrink-0" aria-hidden="true" />}{correct ? '通過挑戰' : '加入待複習，可以再試一次'}</strong>
        <p className="mt-1">{question.explanation}</p>
      </div>}</div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        {submitted ? <button type="button" onClick={retry} className="min-h-11 rounded-lg border border-teal-700 px-4 font-bold text-teal-900 dark:border-teal-400 dark:text-teal-100">遮住解析再試</button> : <button type="submit" disabled={choice === null} className="min-h-11 rounded-lg bg-teal-800 px-4 font-bold text-white hover:bg-teal-900 disabled:bg-slate-200 disabled:text-slate-600 dark:disabled:bg-slate-800 dark:disabled:text-slate-300">確認答案</button>}
        {record && <p className="text-sm text-slate-700 dark:text-slate-300">{record.earned ? '已獲得 1 枚知識徽章。' : '這題在待複習清單。'} {nextReview}</p>}
      </div>
      {state.storageError && <p role="status" className="mt-2 text-sm">本機儲存暫時無法使用，重新開啟頁面後可能需要再作答。</p>}
    </form>
    {recall}
  </section>;
}
