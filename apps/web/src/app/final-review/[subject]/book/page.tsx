import type { Metadata } from 'next';
import { SiteCheck } from '@/components/SiteCheck';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MathText from '@/components/MathText';
import { PrintButton } from '@/components/finalReview/ReviewInteractive';
import { EXAM_YEARS, FINAL_REVIEW_SUBJECTS, getFinalReviewSubject } from '@/data/finalReview';
import { chapterQuestions } from '@/data/finalReview/questions.server';

type Params = Promise<{ subject: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => FINAL_REVIEW_SUBJECTS.map((s) => ({ subject: s.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const subject = getFinalReviewSubject((await params).subject);
  return subject ? { title: `${subject.title}整科講義（可列印）`, description: `${subject.title}統測總複習整科講義，含重點、解題步驟、演練題與解析。` } : {};
}

const LABELS = ['A', 'B', 'C', 'D'];

export default async function FinalReviewBookPage({ params }: { params: Params }) {
  const subject = getFinalReviewSubject((await params).subject);
  if (!subject) notFound();
  const unit = subject.outlinePrefix ? '章' : '單元';

  return (
    <div className="fr-page">
      <div className="fr-book-toolbar">
        <Link href={`/final-review/${subject.slug}`}>← 回{subject.title}目錄</Link>
        <PrintButton label="列印整科，或另存 PDF" />
      </div>
      <article className="fr-book">
        <header className="fr-book-cover">
          <p className="fr-kicker">{subject.paper}　統測總複習</p>
          <h1>{subject.title}</h1>
          <p>{subject.lede}</p>
          <ol className="fr-book-toc">
            {subject.chapters.map((c) => <li key={c.no}>{c.no}　<a href={`#ch-${c.no}`}>{c.title}</a></li>)}
          </ol>
        </header>

        {subject.chapters.map((c) => {
          const questions = chapterQuestions(subject.slug, c.no);
          return (
            <section key={c.no} id={`ch-${c.no}`} className="fr-book-chapter">
              <h2>第 {c.no} {unit}　{c.title}</h2>
              <p className="fr-book-meta"><MathText content={c.focus} /></p>
              <h3>在真實建築中</h3>
              <p>{c.onSite}</p>
              <h3>重點</h3>
              <ol className="fr-essentials">{c.essentials.map((e) => <li key={e}><MathText content={e} /></li>)}</ol>
              {c.formulas?.map((f) => (
                <div key={f.latex} className="fr-formula" style={{ marginTop: '.6rem' }}><MathText content={`$${f.latex}$`} /><small>{f.note}</small></div>
              ))}
              <h3>解題步驟</h3>
            <ol className="fr-essentials">{c.steps?.map((s) => <li key={s}><MathText content={s} /></li>)}</ol>
            <SiteCheck subject={subject.slug} chapter={c.no} />
              <h3>容易錯的地方</h3>
              <ul className="fr-traps">{c.traps.map((t) => <li key={t}><MathText content={t} /></li>)}</ul>
              <h3>演練題</h3>
              {c.drills.map((q, i) => (
                <div key={q.stem} className="fr-book-q">
                  {q.context ? <p className="fr-drill-context"><MathText content={q.context} /></p> : null}
                  <div>{i + 1}.　<MathText content={q.stem} /></div>
                  <ol>{q.options.map((o, k) => <li key={o}>({LABELS[k]}) <MathText content={o} /></li>)}</ol>
                </div>
              ))}
              {questions.length ? (
                <>
                  <h3>對應真題</h3>
                  <p className="fr-book-meta">
                    {EXAM_YEARS.map((y) => {
                      const nos = questions.filter((q) => q.year === y).map((q) => q.questionNo).sort((a, b) => a - b);
                      return nos.length ? <span key={y}>{y} 年第 {nos.join('、')} 題　</span> : null;
                    })}
                  </p>
                </>
              ) : null}
            </section>
          );
        })}

        <section className="fr-book-answers" aria-labelledby="book-answers">
          <h2 id="book-answers" className="fr-title" style={{ fontSize: '1.6rem' }}>解答與解析</h2>
          {subject.chapters.map((c) => (
            <div key={c.no}>
              <h3 className="fr-side-title">第 {c.no} {unit}　{c.title}</h3>
              {c.drills.map((q, i) => (
                <p key={q.stem}>{i + 1}. <strong>({LABELS[q.answer]})</strong>　<MathText content={q.why} /></p>
              ))}
            </div>
          ))}
        </section>
      </article>
    </div>
  );
}
