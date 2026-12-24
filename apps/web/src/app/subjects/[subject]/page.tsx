import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allSubjects } from '@/data/subjects';
import SubjectConstellationCanvas from '@/components/gamification/SubjectConstellationCanvas';
import { getSubjectSemesters } from '@/data/semesterReviews';
import { ArchitecturalSubjectIcon } from '@/components/ui/ArchitecturalIcons';
import SubjectTopicExplorer from '@/components/discovery/SubjectTopicExplorer';
import SubjectQuickSwitcher from '@/components/discovery/SubjectQuickSwitcher';
import SubjectContinueBanner from '@/components/discovery/SubjectContinueBanner';
import SubjectCurriculumMap from '@/components/discovery/SubjectCurriculumMap';
import { getVideosForSubject } from '@/data/youtubeVideos';
import { getFinalReviewSubject } from '@/data/finalReview';

export function generateStaticParams() {
  return allSubjects.map((subject) => ({ subject: subject.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: slug } = await params;
  const subject = allSubjects.find((item) => item.slug === slug);
  if (!subject) return { title: 'Not Found' };
  return {
    title: `${subject.title} 完整課程與考點導覽 | Arch V10.00`,
    description: `從生活直覺、圖像拆解到統測解題，深入掌握 108 課綱技術型高中建築科 ${subject.title} 核心觀念。`,
  };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: slug } = await params;
  const subject = allSubjects.find((item) => item.slug === slug);
  if (!subject) notFound();

  const doneCount = subject.topics.filter((topic) => topic.status === 'done').length;
  const totalConcepts = subject.topics.reduce((acc, t) => acc + t.concepts.length, 0);
  const totalWorked = subject.topics.reduce((acc, t) => acc + (t.worked_examples?.length ?? 0), 0);
  const subjectVideos = getVideosForSubject(subject.slug);
  const uploadedSubjectVideos = subjectVideos.filter((v) => Boolean(v.youtubeUrl));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-8">
      {/* 13 科學群快速切換導覽列 */}
      <SubjectQuickSwitcher currentSubjectSlug={subject.slug} />

      {/* Subject Hero Header */}
      <header className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-sm">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-600/10 px-3 py-1 text-xs font-mono font-bold text-blue-700 dark:text-blue-300 border border-blue-600/20">
              {subject.category}
            </span>
            <span className="rounded-full bg-emerald-600/10 px-2.5 py-1 text-xs font-mono font-medium text-emerald-700 dark:text-emerald-300 border border-emerald-600/20">
              108 課綱技術高中建築科
            </span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-mono text-slate-600 dark:text-slate-400">
              {doneCount} / {subject.topics.length} 章全上線
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40 shrink-0">
              <ArchitecturalSubjectIcon slug={subject.slug} size={36} strokeWidth={1.75} />
            </div>
            <h1 className="font-serif text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-5xl">
              {subject.title}
            </h1>
          </div>

          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
            每一章都依循「生活直覺 → 概念圖解 → 白話定義 → 公式速查 → 步驟化例題 → 統測驗證」六步架構。建立扎實的專業底子，不靠死背也能融會貫通。
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 pt-2 max-w-md font-mono text-xs">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block text-[10px]">核心章節</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">{subject.topics.length} 章</span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block text-[10px]">知識點精講</span>
              <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{totalConcepts} 個</span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block text-[10px]">步驟化例題</span>
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{totalWorked} 題</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={`/study-studio?view=library&subject=${subject.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 text-xs font-bold text-white hover:bg-emerald-800">
              圖解短課與考前計畫 →
            </Link>
            <Link
              href={`/subjects/${subject.slug}/${subject.topics[0]?.slug}`}
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-3 transition-colors shadow-sm"
            >
              🚀 從第 1 章開始學習 →
            </Link>
            <Link
              href={`/videos?subject=${subject.slug}`}
              className="inline-flex items-center justify-center rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-3 transition-colors shadow-sm"
            >
              {uploadedSubjectVideos.length > 0
                ? `🎬 本科 YouTube 教學影片（已上架 ${uploadedSubjectVideos.length}/${subjectVideos.length} 集）`
                : `🎬 本科 YouTube 教學影片 (${subjectVideos.length} 集)`}
            </Link>
            <Link
              href={`/workbench?module=prune&subject=${subject.slug}`}
              className="inline-flex items-center justify-center rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-5 py-3 transition-colors shadow-sm"
            >
              ✂️ 第一性原理與課綱減法
            </Link>
            {getFinalReviewSubject(subject.slug) ? (
              <Link
                href={`/final-review/${subject.slug}`}
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                本科統測總複習講義
              </Link>
            ) : null}
            <Link
              href="/practice"
              className="inline-flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold px-5 py-3 transition-colors border border-slate-200 dark:border-slate-700"
            >
              🎯 進入本科統測模擬題庫
            </Link>
          </div>
        </div>
      </header>

      {/* 個人接續學習導航橫幅 */}
      <SubjectContinueBanner subject={subject} />

      {/* 本科已上架 YouTube 影音課程快速通道 */}
      {uploadedSubjectVideos.length > 0 && (
        <section className="rounded-3xl border border-red-200/80 dark:border-red-900/50 bg-gradient-to-br from-red-50/70 via-white to-amber-50/40 dark:from-red-950/25 dark:via-slate-900 dark:to-slate-900 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-red-200/60 dark:border-red-900/40 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-mono font-bold text-white">
                  YouTube 已上架
                </span>
                <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {uploadedSubjectVideos.length} / {subjectVideos.length} 集可直接觀看
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mt-1.5">
                🎬 {subject.title} 同步 YouTube 影音課程
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                點擊影片可直接前往 YouTube 觀看，或進入對應教學講義同步開啟站內播放器與統測練習。
              </p>
            </div>
            <Link
              href={`/videos?subject=${subject.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 text-xs font-bold transition-colors shrink-0 shadow-2xs"
            >
              <span>開啟本科影片總覽 →</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {uploadedSubjectVideos.map((vid) => (
              <div
                key={vid.episodeCode}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs hover:border-red-300 dark:hover:border-red-700 transition-all"
              >
                <a
                  href={vid.youtubeUrl ?? vid.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-video w-full overflow-hidden bg-slate-950"
                >
                  {vid.youtubeVideoId && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={`https://i.ytimg.com/vi/${vid.youtubeVideoId}/hqdefault.jpg`}
                      alt={`${vid.episodeCode} ${vid.topicTitle}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100"
                    />
                  )}
                  <span className="absolute left-2.5 top-2.5 rounded-md bg-slate-950/90 px-2 py-0.5 font-mono text-[11px] font-bold text-white backdrop-blur-xs">
                    {vid.sequenceLabel}
                  </span>
                  {vid.isExtraTcteChapter && (
                    <span className="absolute right-2.5 top-2.5 rounded-md bg-amber-500/95 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950 shadow-xs">
                      統測獨立專章
                    </span>
                  )}
                  <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/80 px-2 py-0.5 font-mono text-[11px] font-bold text-white backdrop-blur-xs">
                    {vid.durationLabel}
                  </span>
                </a>
                <div className="flex flex-1 flex-col justify-between p-4 gap-3">
                  <h3 className="font-serif text-sm font-bold leading-snug text-slate-900 dark:text-white line-clamp-2">
                    {vid.topicTitle}
                  </h3>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-bold">
                    <a
                      href={vid.youtubeUrl ?? vid.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 dark:text-red-400 hover:underline"
                    >
                      ▶ YouTube 觀看
                    </a>
                    <Link
                      href={vid.topicHref}
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      對應講義 →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Semester Comprehensive Review Handout Banner */}
      {(() => {
        const subjectSemesters = getSubjectSemesters(subject.slug);
        if (!subjectSemesters || subjectSemesters.semesters.length === 0) return null;
        return (
          <section className="rounded-3xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/40 dark:bg-blue-950/20 p-6 sm:p-8 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-blue-200/60 dark:border-blue-900/40 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                  Pre-Exam Comprehensive Revision
                </span>
                <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                  📚 {subject.title} 考前學期筆記大複習手冊
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  教科書級系統歸納、統測命題趨勢、高頻比較表與歷屆真題五步 SOP 詳解，支援一鍵轉存 A4 向量 PDF 列印！
                </p>
              </div>

              <Link
                href="/review"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
              >
                <span>瀏覽全站各科總複習 →</span>
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {subjectSemesters.semesters.map((sem) => (
                <Link
                  key={sem.code}
                  href={`/review/${subject.slug}/${sem.code}`}
                  className="group flex flex-col justify-between p-4 rounded-2xl border border-blue-100 dark:border-blue-900/50 bg-white dark:bg-slate-900 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all space-y-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs text-blue-600 dark:text-blue-400">
                        {sem.title} (高{sem.gradeLevel === 10 ? '一' : sem.gradeLevel === 11 ? '二' : '三'})
                      </span>
                      <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                        {sem.examWeight}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {sem.scope}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                    <span>🖨️ 進入學期講義 (可另存 PDF)</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })()}

      {/* Interactive Subject Constellation Star Map Section */}
      <section className="space-y-4">
        <SubjectConstellationCanvas subjectSlug={subject.slug} showTitleHeader={true} />
      </section>

      {/* 官方課綱／統測大綱單元 × 本科主題對照 */}
      <SubjectCurriculumMap subject={subject} />

      {/* Topics Syllabus Section with Explorer */}
      <section className="space-y-6">
        <SubjectTopicExplorer subject={subject} />
      </section>
    </div>
  );
}
