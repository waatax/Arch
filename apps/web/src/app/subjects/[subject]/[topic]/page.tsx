import { notFound } from 'next/navigation';
import Link from 'next/link';
import TopicPageLayout, { type MappedExamQuestion } from '@/components/TopicPageLayout';
import { allSubjects } from '@/data/subjects';
import { getChapterPath } from '@/data/chapterPath';
import { getConceptVisuals } from '@/data/conceptVisuals';
import { getTopicExamQuestions, getTopicTeachingCases } from '@/lib/pedagogy/canonicalExams';
import { getScenario } from '@/data/scenarios';
import ScenarioLesson from '@/components/scenarios/ScenarioLesson';
import ScenarioChart from '@/components/scenarios/ScenarioChart';
import RecallPrompt from '@/components/recall/RecallPrompt';
import { getTopicRecall } from '@/data/recall';
import { recallEvidence } from '@/data/recall/evidence';

export function generateStaticParams() {
  return allSubjects.flatMap(s =>
    s.topics.map(t => ({ subject: s.slug, topic: t.slug }))
  );
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string; topic: string }> }) {
  const p = await params;
  const subject = allSubjects.find(s => s.slug === p.subject);
  const topic = subject?.topics.find(t => t.slug === p.topic);
  
  if (!subject || !topic) return { title: 'Not Found' };
  return {
    title: `${topic.title} | ${subject.title} | Arch`,
    description: topic.desc,
  };
}

export default async function TopicPage({ params }: { params: Promise<{ subject: string; topic: string }> }) {
  const p = await params;
  const subject = allSubjects.find(s => s.slug === p.subject);
  const topic = subject?.topics.find(t => t.slug === p.topic);

  if (!subject || !topic) {
    notFound();
  }

  const chapterPath = getChapterPath(subject.slug, topic.slug);
  if (!chapterPath) throw new Error(`Missing chapter path for ${subject.slug}/${topic.slug}`);

  const route = `/subjects/${subject.slug}/${topic.slug}`;
  const questions: MappedExamQuestion[] = getTopicExamQuestions(route);
  const scenario = getScenario(subject.slug, topic.slug);
  const recall = getTopicRecall(subject.slug, topic.slug);

  return (
    <TopicPageLayout
      key={route}
      subject={subject}
      topic={topic}
      mappedExamQuestions={questions}
      teachingEntries={getTopicTeachingCases(route)}
      chapterPath={chapterPath}
      conceptVisuals={getConceptVisuals(subject.slug, topic.slug)}
      scenario={scenario && <ScenarioLesson subject={subject.slug} lesson={scenario} chart={<ScenarioChart subject={subject.slug} topic={topic.slug} />} recall={recall.length > 0 && <section id="recall" aria-labelledby="chapter-recall-title" className="mt-5 scroll-mt-24 space-y-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3 dark:border-indigo-900 dark:bg-indigo-950/40 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-x-3"><h3 id="chapter-recall-title" className="text-xl font-bold">閉卷回想</h3><Link href="/recall" className="inline-flex min-h-11 items-center font-semibold text-indigo-800 underline underline-offset-4 dark:text-indigo-200">開始一回考前挑戰</Link></div>
        {recall.map((card) => <RecallPrompt key={card.id} card={card} evidence={recallEvidence[card.id]} />)}
      </section>} />}
    />
  );
}
