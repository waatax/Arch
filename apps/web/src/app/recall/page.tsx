import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import RecallSession from '@/components/recall/RecallSession';
import { recallCards } from '@/data/recall';
import { recallEvidence } from '@/data/recall/evidence';
import { topicSearchIndex } from '@/data/topicSearchIndex';

export const metadata: Metadata = {
  title: '考前回想挑戰｜段考範圍、混科與統測練習',
  description: '用 135 題開放式回想與遷移練習檢查觀念，依目前考程、統測考科或待複習題開始短回合。',
};

export default function RecallPage() {
  const index = new Map(topicSearchIndex.map((topic) => [`${topic.subjectSlug}/${topic.topicSlug}`, topic]));
  const cards = recallCards.flatMap((card) => {
    const topic = index.get(card.route);
    return topic ? [{ ...card, subject: topic.subjectSlug, subjectTitle: topic.subjectTitle, title: topic.topicTitle.replace(/^\d+\.\s*/, ''), evidence: recallEvidence[card.id] }] : [];
  });

  return <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
    <header className="rounded-2xl border border-indigo-800 bg-indigo-950 p-5 text-white sm:p-8">
      <BrainCircuit className="mb-2 size-7 text-indigo-200" aria-hidden="true" />
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">考前回想挑戰</h1>
      <p className="mt-3 max-w-2xl leading-7 text-indigo-100">先說出第一步，或在紙上寫出算式，再打開解法。答得不穩的題目可回原章補讀，下回再試。</p>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-indigo-100 underline underline-offset-4"><Link href="/textbooks" className="inline-flex min-h-11 items-center">從課本選考試範圍</Link><Link href="/study-studio/?view=plan#workspace" className="inline-flex min-h-11 items-center">開啟我的考程</Link></div>
    </header>
    <Suspense fallback={<p role="status" className="mt-6">正在載入回想範圍。</p>}><RecallSession cards={cards} /></Suspense>
  </div>;
}
