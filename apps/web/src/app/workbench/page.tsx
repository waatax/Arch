import { Suspense } from 'react';
import type { Metadata } from 'next';
import { allSubjects } from '@/data/subjects';
import {
  classifyConceptColumn,
  computeSubjectPruningAnalysis,
} from '@/lib/threeEngine/metalearning';
import ThreeEngineWorkbenchClient from '@/components/threeEngine/ThreeEngineWorkbenchClient';
import type { SubjectWorkbenchSummary } from '@/components/threeEngine/MetalearningPruningPanel';

export const metadata: Metadata = {
  title: '三引擎智慧學習中樞｜課綱減法、心流並行、瓶頸鑽研與費曼驗收',
  description:
    '融合 Ultralearning 超速學習、第一性原理五步減法與八角框架人本動機的六大核心模組工作台，支援國小至資格考五大教育階段差異化適配與遙測注入 Prompt 工程。',
};

export default function WorkbenchPage() {
  const subjects: SubjectWorkbenchSummary[] = allSubjects.map((subject) => {
    const analysis = computeSubjectPruningAnalysis(subject);
    const columnCounts = { concept: 0, fact: 0, procedure: 0 };
    for (const topic of subject.topics) {
      for (const concept of topic.concepts) {
        columnCounts[classifyConceptColumn(concept)] += 1;
      }
    }
    return {
      slug: subject.slug,
      title: subject.title,
      category: subject.category,
      rows: analysis.rows,
      totalMinutes: analysis.totalMinutes,
      columnCounts,
    };
  });

  const coreHighFreqRoutes = subjects
    .flatMap((s) => s.rows)
    .filter((r) => r.recommendation === 'core')
    .sort((a, b) => b.examQuestionCount - a.examQuestionCount || a.idiotIndex - b.idiotIndex)
    .slice(0, 18)
    .map((r) => ({
      route: r.route,
      title: r.topicTitle,
      subjectTitle: r.subjectTitle,
      examCount: r.examQuestionCount,
    }));

  const sampleTopics = subjects.flatMap((s) =>
    s.rows.map((r) => ({
      route: r.route,
      subjectTitle: s.title,
      topicTitle: r.topicTitle,
    }))
  );

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
          正在初始化三引擎智慧學習中樞…
        </div>
      }
    >
      <ThreeEngineWorkbenchClient
        subjects={subjects}
        coreHighFreqRoutes={coreHighFreqRoutes}
        sampleTopics={sampleTopics}
      />
    </Suspense>
  );
}
