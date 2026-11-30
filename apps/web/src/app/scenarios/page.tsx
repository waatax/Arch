import Link from 'next/link';
import type { Metadata } from 'next';
import ScenarioBoard from '@/components/scenarios/ScenarioBoard';
import { topicSearchIndex } from '@/data/topicSearchIndex';
import { getScenario } from '@/data/scenarios';

export const metadata: Metadata = {
  title: '情境解題｜13 科觀念、挑戰與錯題複習',
  description: '每章先讀觀念、看應用，再做一題新情境。收藏答對徽章，安排隔天回想。',
};

export default function ScenariosPage() {
  const topics = topicSearchIndex.flatMap((topic) => {
    const lesson = getScenario(topic.subjectSlug, topic.topicSlug);
    return lesson ? [{ ...topic, application: lesson.application.title }] : [];
  });

  return <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
    <header className="rounded-2xl bg-slate-950 px-5 py-7 text-white sm:px-8 sm:py-10">
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">情境解題</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200">看懂原理、跟著案例想一遍，再試一題新情境。首次答對可收集知識徽章，答錯的題目會留在這裡給你複習。</p>
      <div className="mt-2 flex flex-wrap gap-x-5"><Link href="/textbooks" className="inline-flex min-h-11 items-center font-semibold text-teal-200 underline underline-offset-4">依課本找本次考試範圍</Link><Link href="/recall" className="inline-flex min-h-11 items-center font-semibold text-teal-200 underline underline-offset-4">做一回閉卷回想</Link></div>
    </header>
    <ScenarioBoard topics={topics} />
  </div>;
}
