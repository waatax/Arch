import Link from 'next/link';
import type { Metadata } from 'next';
import TextbookScope from '@/components/scenarios/TextbookScope';
import { allSubjects } from '@/data/subjects';
import { OFFICIAL_OUTLINES } from '@/data/curriculum/officialOutlines';
import { getScenario } from '@/data/scenarios';
import { NAER_TEXTBOOK_LIST, textbookEditions } from '@/data/textbookEditions';
import { SUBJECT_LABELS } from '@/data/studyStudio/types';
import { textbookLicenses } from '@/data/textbookLicenses';

export const metadata: Metadata = {
  title: '教材版本與考試範圍｜108 課綱土木與建築群',
  description: '核對國教院審定本的出版社與冊次，依老師公告的課本範圍找章節、看情境解題，排定段考、期中、期末與統測考程。',
};

export default function TextbooksPage() {
  const subjects = allSubjects.map(({ slug, topics }) => {
    const title = SUBJECT_LABELS[slug];
    const unitLabels = new Map(OFFICIAL_OUTLINES[slug].units.flatMap((unit) => unit.items.map((item) => [item.code, `${unit.title} ${item.label}`])));
    return {
      slug,
      title,
      editions: textbookEditions[slug].flatMap((group) => group.volumes.flatMap((volume) => group.books.map((book) => `${group.subject ? `${group.subject} · ` : ''}${book} · ${volume}`))),
      topics: topics.map((topic) => ({
        slug: topic.slug,
        title: topic.title,
        desc: topic.desc,
        keywords: [...new Set(topic.concepts.flatMap((concept) => (concept.outlineRefs ?? []).map((ref) => unitLabels.get(ref)).filter(Boolean)))].join(' '),
        application: getScenario(slug, topic.slug)?.application.title ?? '',
      })),
    };
  });
  const editions = subjects.reduce((count, subject) => count + subject.editions.length, 0);
  return <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
    <header className="rounded-2xl bg-slate-950 px-5 py-7 text-white sm:px-8 sm:py-10">
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">從課本找到考試範圍</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200">帶著老師公告和課本目錄來。先核對版本、冊次，再用章名或課綱關鍵字找對應教學，勾選這次要讀的單元。</p>
      <p className="mt-3 text-sm leading-6 text-teal-100">{subjects.length} 科 · {editions} 筆審定用書選項 · 115 學年度第 1 學期清冊</p>
    </header>
    <TextbookScope subjects={subjects} licenses={textbookLicenses} />
    <aside className="mt-8 space-y-2 rounded-xl border border-slate-300 p-4 dark:border-slate-700" aria-label="課程與教材來源">
      <h2 className="text-lg font-bold">查核來源</h2>
      <p className="leading-7">冊次與出版社依 115 年 7 月 1 日公告。章節搜尋以本站教材、課綱知識點與老師公告比對。各版本的篇目、章序與頁碼請以手上的課本為準。</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-teal-800 underline underline-offset-4 dark:text-teal-200">
        <li><a href={NAER_TEXTBOOK_LIST} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center">國教院審定本清冊</a></li>
        <li><a href="https://edu.law.moe.gov.tw/LawContentSearch.aspx?id=GL002105" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center">教育部群科課綱</a></li>
        <li><a href="https://www.tcte.edu.tw/doc/116Range_4y/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center">116 統測大綱</a></li>
        <li><Link href="/review" className="inline-flex min-h-11 items-center">學期複習講義</Link></li>
      </ul>
    </aside>
  </div>;
}
