"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, CalendarDays } from 'lucide-react';
import { updateStudio, useStudio } from '@/lib/studyStudio/store';
import type { textbookLicenses } from '@/data/textbookLicenses';

interface SubjectScope {
  slug: string;
  title: string;
  editions: string[];
  topics: { slug: string; title: string; desc: string; keywords: string; application: string }[];
}

const fieldClass = 'mt-1 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base leading-6 dark:border-slate-700 dark:bg-slate-950';
const planPath = '/study-studio/?view=plan#workspace';

export default function TextbookScope({ subjects, licenses }: { subjects: SubjectScope[]; licenses: typeof textbookLicenses }) {
  const [slug, setSlug] = useState(subjects[0].slug);
  const [query, setQuery] = useState('');
  const [editions, setEditions] = useState<Record<string, string>>({});
  const [selection, setSelection] = useState<string[]>([]);
  const { selected, savedPlans, activePlanId } = useStudio();
  const [licenseQuery, setLicenseQuery] = useState('');
  const router = useRouter();
  const subject = subjects.find((item) => item.slug === slug) ?? subjects[0];
  const clauses = query.normalize('NFKC').toLowerCase().split(/[、,;；\n]+/u)
    .map((clause) => clause.split(/[\s／/]+/u).filter(Boolean)).filter((clause) => clause.length);
  const topics = subject.topics.filter((topic) => {
    const searchable = `${topic.title} ${topic.desc} ${topic.keywords} ${topic.application}`.normalize('NFKC').toLowerCase();
    return !clauses.length || clauses.some((clause) => clause.every((token) => searchable.includes(token)));
  });
  const normalizedLicense = licenseQuery.normalize('NFKC').replace(/\D/g, '');
  const matchingLicenses = licenseQuery.trim() ? licenses.filter((item) => normalizedLicense && item.code.startsWith(normalizedLicense)) : licenses.filter((item) => item.subject === subject.slug);
  const activePlan = savedPlans.find((plan) => plan.id === activePlanId);
  const selectedBooks = subjects.filter((item) => editions[item.slug] && editions[item.slug] !== 'other' && selection.some((id) => id.startsWith(`topic:${item.slug}/`)))
    .map((item) => `${item.title} ${editions[item.slug]}`);

  function addToPlan() {
    if (!selection.length) return;
    updateStudio((previous) => ({
      ...previous,
      selected: [...new Set([...previous.selected, ...selection])],
      version: [...new Set([...previous.version.split('；').filter(Boolean), ...selectedBooks])].join('；').slice(0, 120),
    }));
    router.push(planPath);
  }

  return <section className="mt-6 space-y-4" aria-label="教材版本與範圍選擇">
    <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_1.4fr]">
      <label className="block min-w-0 text-sm font-semibold">學科<select className={fieldClass} value={subject.slug} onChange={(event) => { setSlug(event.target.value); setQuery(''); }}>
        {subjects.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
      </select></label>
      <div className="min-w-0">
        <label className="block text-sm font-semibold">出版社與冊次<select className={fieldClass} value={editions[subject.slug] ?? ''} onChange={(event) => setEditions((previous) => ({ ...previous, [subject.slug]: event.target.value }))}>
          <option value="">暫不指定版本</option>{subject.editions.map((edition) => <option key={edition}>{edition}</option>)}<option value="other">其他版本或老師自編</option>
        </select></label>
        {editions[subject.slug] === 'other' && <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">可在考程的教材欄補上名稱和冊次。</p>}
      </div>
      <label className="block min-w-0 text-sm font-semibold">課本章名或關鍵字<span className="relative block"><Search className="pointer-events-none absolute left-3 top-4 size-4 text-slate-600 dark:text-slate-300" aria-hidden="true" /><input className={`${fieldClass} pl-9`} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="例如平衡、力矩" /></span><span className="mt-1 block font-normal leading-5">要找多章，可用頓號分開。</span></label>
    </div>
    <details className="rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900">
      <summary className="min-h-11 cursor-pointer py-2 font-bold">按專業用書執照號找版本</summary>
      <div className="space-y-2 pb-4">
        <label className="block max-w-md text-sm font-semibold">技審字號<input className={fieldClass} type="search" value={licenseQuery} maxLength={32} onChange={(event) => setLicenseQuery(event.target.value)} placeholder="例如 108426，可跨科查找" /></label>
        <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">按清冊的 32 筆土木與建築群用書核對。未輸入字號時先列出目前學科的資料。</p>
        {matchingLicenses.length ? <table className="w-full table-fixed border-collapse text-sm leading-6 [overflow-wrap:anywhere]">
          <caption className="sr-only">國教院土木與建築群用書執照號</caption><thead><tr className="border-b border-slate-300 dark:border-slate-700"><th scope="col" className="w-[30%] text-left">執照號</th><th scope="col" className="text-left">選用版本</th></tr></thead>
          <tbody>{matchingLicenses.map((item) => <tr key={item.code} className="border-b border-slate-200 dark:border-slate-800"><th scope="row" className="py-1 text-left font-mono">{item.code}</th><td><button type="button" aria-pressed={slug === item.subject && editions[item.subject] === item.edition} onClick={() => { setSlug(item.subject); setQuery(''); setEditions((previous) => ({ ...previous, [item.subject]: item.edition })); }} className="min-h-11 py-1 text-left font-semibold text-teal-800 underline underline-offset-4 dark:text-teal-200">{subjects.find((entry) => entry.slug === item.subject)?.title} · {item.edition}</button></td></tr>)}</tbody>
        </table> : <p role="status" className="text-sm">這個字號在本站專業用書索引中沒有結果，可另查底部的官方清冊。</p>}
      </div>
    </details>
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 p-3 dark:border-teal-900 dark:bg-teal-950 sm:gap-x-4 sm:p-4">
      <button type="button" onClick={addToPlan} disabled={!selection.length} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-4 font-bold text-white hover:bg-teal-900 disabled:bg-slate-200 disabled:text-slate-600 dark:disabled:bg-slate-800 dark:disabled:text-slate-300 sm:w-auto"><CalendarDays className="size-5" aria-hidden="true" /> 加到我的考程</button>
      <p className="text-sm font-semibold" aria-live="polite">這次勾選 {selection.length} 個單元</p>
      {activePlan && <p className="min-w-0 break-all text-sm">加入「{activePlan.name}」</p>}
      {!!selection.length && <button type="button" className="min-h-11 px-2 text-sm font-semibold underline" onClick={() => setSelection([])}>清除這次勾選</button>}
      <Link href={planPath} className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-teal-800 underline dark:text-teal-200">開啟我的考程</Link>
    </div>
    <p role="status" className="text-sm text-slate-700 dark:text-slate-300">找到 {topics.length} 個對應章節。對照老師公告後勾選，換科目時會保留這次勾選。</p>
    {topics.length ? <ul className="grid gap-3 md:grid-cols-2">{topics.map((topic) => {
      const id = `topic:${subject.slug}/${topic.slug}`;
      const href = `/subjects/${subject.slug}/${topic.slug}/`;
      const saved = selected.includes(id);
      return <li key={id} className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900">
        <label className="flex min-h-12 cursor-pointer items-start gap-3 py-3 font-bold leading-snug"><input className="mt-1 size-5 shrink-0 accent-teal-800" type="checkbox" checked={saved || selection.includes(id)} disabled={saved} onChange={(event) => setSelection((previous) => event.target.checked ? [...previous, id] : previous.filter((item) => item !== id))} /><span>{topic.title.replace(/^\d+\.\s*/, '')}{saved && <span className="ml-2 text-sm font-semibold text-teal-800 dark:text-teal-200">已在考程</span>}</span></label>
        <p className="text-base leading-7 text-slate-700 dark:text-slate-300">{topic.desc}</p>
        <div className="flex flex-wrap gap-x-4 text-sm font-bold text-teal-800 underline underline-offset-4 dark:text-teal-200"><Link className="inline-flex min-h-11 items-center" href={href}>完整章節</Link>{topic.application && <Link className="inline-flex min-h-11 items-center" href={`${href}#scenario`}>情境解題</Link>}</div>
      </li>;
    })}</ul> : <p className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">找不到符合的章節。試試課本小節中的一個詞，或使用上方學科篩選逐章核對。</p>}
    {!!selection.length && <button type="button" onClick={addToPlan} className="min-h-12 w-full rounded-lg bg-teal-800 px-4 font-bold text-white hover:bg-teal-900 sm:w-auto">將 {selection.length} 個單元加到考程</button>}
  </section>;
}
