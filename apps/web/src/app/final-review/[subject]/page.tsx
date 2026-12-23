import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProgressLabel } from '@/components/finalReview/ReviewInteractive';
import { EXAM_YEARS, FINAL_REVIEW_SUBJECTS, getFinalReviewSubject, importance } from '@/data/finalReview';
import { chapterQuestions, subjectQuestionTotal, yearCounts } from '@/data/finalReview/questions.server';

type Params = Promise<{ subject: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => FINAL_REVIEW_SUBJECTS.map((s) => ({ subject: s.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const subject = getFinalReviewSubject((await params).subject);
  if (!subject) return {};
  return { title: `${subject.title}總複習講義`, description: `${subject.title}統測總複習：${subject.chapters.map((c) => c.title).join('、')}。` };
}

export default async function FinalReviewSubjectPage({ params }: { params: Params }) {
  const subject = getFinalReviewSubject((await params).subject);
  if (!subject) notFound();
  const total = subjectQuestionTotal(subject.slug);
  const drills = subject.chapters.reduce((n, c) => n + c.drills.length, 0);

  return (
    <div className="fr-page">
      <nav className="fr-crumb" aria-label="位置"><Link href="/final-review">統測總複習</Link><span>／</span><span>{subject.title}</span></nav>
      <header className="fr-hero">
        <p className="fr-kicker">{subject.paper}</p>
        <h1 className="fr-title">{subject.title}</h1>
        <p className="fr-lede">{subject.lede}</p>
        <div className="fr-hero-actions">
          <Link className="fr-btn" href={`/final-review/${subject.slug}/1`}>從第一{subject.outlinePrefix ? '章' : '單元'}開始</Link>
          <Link className="fr-btn fr-btn-quiet" href={`/final-review/${subject.slug}/book`}>整科講義（可列印）</Link>
          <Link className="fr-btn fr-btn-quiet" href={`/subjects/${subject.slug}`}>回完整課程</Link>
        </div>
        <div className="fr-stats">
          <div className="fr-stat"><b>{subject.chapters.length}</b><span>{subject.outlinePrefix ? '章' : '單元'}</span></div>
          <div className="fr-stat"><b>{total}</b><span>題歷屆真題</span></div>
          <div className="fr-stat"><b>{drills}</b><span>題演練</span></div>
          <div className="fr-stat"><b><ProgressLabel prefix={`${subject.slug}/`} total={drills} /></b><span>題你已答對</span></div>
        </div>
      </header>

      <section aria-labelledby="fr-chapters">
        <div className="fr-section-head">
          <h2 id="fr-chapters">章節與出題分布</h2>
          <p>A 為題數明顯高於平均，B 接近平均，C 較少。長條為 111 到 115 年各年題數。</p>
        </div>
        <div className="fr-chapter-table">
          {subject.chapters.map((c) => {
            const counts = yearCounts(subject.slug, c.no);
            const n = chapterQuestions(subject.slug, c.no).length;
            const grade = importance(n, subject.chapters.length, total);
            const max = Math.max(...counts, 1);
            return (
              <Link key={c.no} href={`/final-review/${subject.slug}/${c.no}`} className="fr-chapter-row">
                <span className="fr-chapter-no">{String(c.no).padStart(2, '0')}</span>
                <span className="fr-chapter-title">{c.title}</span>
                <span className="fr-chapter-side">
                  <span className="fr-spark" role="img" aria-label={EXAM_YEARS.map((y, i) => `${y} 年 ${counts[i]} 題`).join('、')}>
                    {counts.map((v, i) => <i key={EXAM_YEARS[i]} style={{ height: `${(v / max) * 100}%` }} />)}
                  </span>
                  <span className="fr-spark-label">{n} 題</span>
                  <span className={`fr-grade fr-grade-${grade}`}>{grade}</span>
                </span>
                <span className="fr-chapter-focus">{c.focus}</span>
              </Link>
            );
          })}
        </div>
        <p className="fr-note">題數少不代表不用讀：前面幾章常是後面章節的工具，C 級章節至少要把重點與演練題做完。</p>
      </section>
    </div>
  );
}
