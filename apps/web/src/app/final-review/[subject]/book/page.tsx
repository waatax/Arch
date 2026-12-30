import { PaperDrills } from '@/components/finalReview/PaperDrills';
import type { Metadata } from 'next';
import { SiteCheck } from '@/components/SiteCheck';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MathText from '@/components/MathText';
import { PrintButton } from '@/components/finalReview/ReviewInteractive';
import { EXAM_YEARS, FINAL_REVIEW_SUBJECTS, getFinalReviewSubject } from '@/data/finalReview';
import { chapterQuestions, chapterWorkedExamples, outlineItems } from '@/data/finalReview/questions.server';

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
  const usedExamples = new Set<string>();
  const unit = subject.outlinePrefix ? '章' : '單元';

  return (
    <div className="fr-page">
      <div className="fr-book-toolbar">
        <Link href={`/final-review/${subject.slug}`}>← 回{subject.title}目錄</Link>
        <a href="./handout.pdf" download>下載整科 PDF</a>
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
          const { examples: candidates, topicTitle } = chapterWorkedExamples(subject, c);
          const examples = candidates.filter(ex => {
            if (usedExamples.has(ex.question)) return false;
            usedExamples.add(ex.question);
            return true;
          });
          const items = outlineItems(subject, c);
          return (
            <section key={c.no} id={`ch-${c.no}`} className="fr-book-chapter">
              <h2>第 {c.no} {unit}　{c.title}</h2>
              <p className="fr-book-meta"><MathText content={c.focus} /></p>
              {items.length > 0 && <p className="fr-scope"><strong>範圍自查</strong>　{items.map(item => <span key={item.code}>□ {item.label}　</span>)}</p>}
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
              {examples.map((ex,i) => <div className="fr-demo" key={i}>
                <h3>延伸示範 {i+1} · {topicTitle}</h3>
                <MathText content={ex.question} />
                <ol>{ex.steps.map((step,k) => <li key={k}><MathText content={step} /></li>)}</ol>
                <strong>核對　</strong><MathText content={ex.answer} />
              </div>)}
              <PaperDrills chapter={c} />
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
