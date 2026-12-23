import { MetadataRoute } from 'next';
import { topicSearchIndex } from '@/data/topicSearchIndex';
import { COURSE_CATALOG } from '@/data/learnPath/catalog';
import { studioLessons } from '@/data/studyStudio';
import { FINAL_REVIEW_SUBJECTS } from '@/data/finalReview';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://waatax.github.io/Arch';

  // 1. Static Hubs and Major Pages
  const staticRoutes = [
    '',
    '/workbench',
    '/study-studio',
    '/scenarios',
    '/textbooks',
    '/recall',
    '/exam-evidence',
    '/learn',
    '/learn/review',
    '/pathway',
    '/quest',
    '/studio',
    '/curriculum',
    '/constellation',
    '/visualizers',
    '/field-guide',
    '/cheatsheets',
    '/review',
    '/vocation',
    '/final-review',
    ...FINAL_REVIEW_SUBJECTS.flatMap((s) => [
      `/final-review/${s.slug}`,
      `/final-review/${s.slug}/book`,
      ...s.chapters.map((c) => `/final-review/${s.slug}/${c.no}`),
    ]),
    '/practice',
    '/cases',
    '/goals',
    '/exam-116',
    '/exams',
    '/resources',
    '/prerequisites',
    '/prerequisites/english/vocab-1200',
    '/prerequisites/english/basic-tenses-passive',
    '/prerequisites/english/complex-sentences',
    '/prerequisites/english/parts-of-speech',
    '/prerequisites/english/phonetics-dictionary',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.85,
  }));

  // 2. Case Study Pages
  const caseRoutes = [
    '/cases/taichung-national-theater',
    '/cases/luce-memorial-chapel',
    '/cases/921-earthquake-museum',
    '/cases/taipei-101',
    '/cases/beitou-library',
    '/cases/kaohsiung-main-station',
    '/cases/national-library-public-information',
    '/cases/tpac',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // 3. Subject Hub Pages
  const subjectSlugs = [
    'mechanics',
    'materials',
    'surveying',
    'drafting',
    'chinese',
    'english',
    'math-c',
    'physics',
    'chemistry',
    'history',
    'geography',
    'civics',
    'extensions',
  ];

  const subjectRoutes = subjectSlugs.map((slug) => ({
    url: `${baseUrl}/subjects/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 4. Topic Lessons (99 topics)
  const topicRoutes = topicSearchIndex.map((topic) => ({
    url: `${baseUrl}/subjects/${topic.subjectSlug}/${topic.topicSlug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  // 5. 闖關學習：三年六學期各科路徑
  const learnRoutes = COURSE_CATALOG.map((c) => ({
    url: `${baseUrl}/learn/${c.semester}/${c.key}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const studioRoutes = studioLessons.map((lesson) => ({ url: `${baseUrl}/study-studio/${lesson.slug}/`, lastModified: new Date('2026-11-05'), changeFrequency: 'monthly' as const, priority: 0.8 }));
  return [...staticRoutes, ...caseRoutes, ...subjectRoutes, ...topicRoutes, ...learnRoutes, ...studioRoutes];
}
