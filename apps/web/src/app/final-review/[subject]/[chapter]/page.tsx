import { PaperDrills } from '@/components/finalReview/PaperDrills';
import type { Metadata } from 'next';
import { SiteCheck } from '@/components/SiteCheck';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MathText from '@/components/MathText';
import { DrillSet, ExamQuestions, PrintButton } from '@/components/finalReview/ReviewInteractive';
import { EXAM_YEARS, FINAL_REVIEW_SUBJECTS, getFinalReviewSubject } from '@/data/finalReview';
import { chapterConcepts, chapterQuestions, chapterTopics, chapterWorkedExamples, itemCoverage, yearCounts } from '@/data/finalReview/questions.server';

type Params = Promise<{ subject: string; chapter: string }>;

export const dynamicParams = false;
export const generateStaticParams = () =>
  FINAL_REVIEW_SUBJECTS.flatMap((s) => s.chapters.map((c) => ({ subject: s.slug, chapter: String(c.no) })));

async function resolve(params: Params) {
  const { subject: slug, chapter: no } = await params;
  const subject = getFinalReviewSubject(slug);
  const chapter = subject?.chapters.find((c) => String(c.no) === no);
  return subject && chapter ? { subject, chapter } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  return { title: `${found.chapter.title}｜${found.subject.title}總複習`, description: found.chapter.focus.replace(/[$\\]/g, '') };
}

export default async function FinalReviewChapterPage({ params }: { params: Params }) {
  const found = await resolve(params);
  if (!found) notFound();
  const { subject, chapter } = found;
  const base = `/final-review/${subject.slug}`;
  const unit = subject.outlinePrefix ? '章' : '單元';
  const questions = chapterQuestions(subject.slug, chapter.no);
  const counts = yearCounts(subject.slug, chapter.no);
  const max = Math.max(...counts, 1);
  const outline = itemCoverage(subject, chapter);
  const concepts = chapterConcepts(subject, chapter);
  const topics = chapterTopics(subject, chapter);
  const worked = chapterWorkedExamples(subject, chapter);
  const previous = subject.chapters.find((c) => c.no === chapter.no - 1);
  const next = subject.chapters.find((c) => c.no === chapter.no + 1);
  const toc = [
    ['essentials', '重點'],
    ['steps', '解題步驟'],
    ['drills', '演練題'],
    ['exams', '歷屆真題'],
    ['worked', '例題'],
    ['concepts', '觀念補讀'],
  ];

  return (
    <div className="fr-page">
      <nav className="fr-crumb" aria-label="位置">
        <Link href="/final-review">統測總複習</Link><span>／</span><Link href={base}>{subject.title}</Link><span>／</span><span>第 {chapter.no} {unit}</span>
      </nav>
      <header className="fr-hero">
        <p className="fr-kicker">{subject.title}　第 {chapter.no} {unit}</p>
        <h1 className="fr-title">{chapter.title}</h1>
        <p className="fr-lede"><MathText content={chapter.focus} /></p>
        <div className="fr-hero-actions">
          <a className="fr-btn" href="#drills">直接做 {chapter.drills.length} 題演練</a>
          <PrintButton label="列印本章" />
        </div>
      </header>

      <div className="fr-layout">
        <nav className="fr-toc" aria-label="本章目錄">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="fr-main">
          <section id="essentials" className="fr-section" aria-labelledby="h-essentials">
            <p className="fr-focus">{chapter.onSite}</p>
            <div className="fr-section-head"><h2 id="h-essentials">重點</h2></div>
            <div className="fr-two">
              <ol className="fr-essentials">{chapter.essentials.map((e) => <li key={e}><MathText content={e} /></li>)}</ol>
              <div>
                {chapter.formulas?.map((f) => (
                  <div key={f.latex} className="fr-formula"><MathText content={`$${f.latex}$`} /><small>{f.note}</small></div>
                ))}
                <h3 className="fr-side-title">容易錯的地方</h3>
                <ul className="fr-traps">{chapter.traps.map((t) => <li key={t}><MathText content={t} /></li>)}</ul>
              </div>
            </div>
            {outline.length ? (
              <details className="fr-concept">
                <summary>考試大綱列出的 {outline.length} 項</summary>
                <ul className="fr-outline">
                  {outline.map((item) => <li key={item.code}><code>{item.code}</code><span>{item.label}</span></li>)}
                </ul>
              </details>
            ) : null}
          </section>

          <section id="steps" className="fr-section" aria-labelledby="h-steps">
            <div className="fr-section-head"><h2 id="h-steps">解題步驟</h2><p>這一{unit}的題目都可以照這個順序想</p></div>
            <ol className="fr-essentials">{chapter.steps?.map((s) => <li key={s}><MathText content={s} /></li>)}</ol>
            <SiteCheck subject={subject.slug} chapter={chapter.no} />
          </section>

          <div className="hidden print:block">
            <PaperDrills chapter={chapter} />
            <h3>核對與訂正</h3>
            {chapter.drills.map((q,i) => <p key={i}>{i+1}. ({'ABCD'[q.answer]})　<MathText content={q.why} /></p>)}
          </div>
          <section id="drills" className="fr-section fr-no-print" aria-labelledby="h-drills">
            <div className="fr-section-head"><h2 id="h-drills">演練題</h2><p>由基礎到鑑別，答完立刻看解析</p></div>
            <DrillSet drills={chapter.drills} storageKey={`${subject.slug}/${chapter.no}`} />
          </section>

          <section id="exams" className="fr-section" aria-labelledby="h-exams">
            <div className="fr-section-head"><h2 id="h-exams">歷屆真題</h2><p>111–115 年共 {questions.length} 題</p></div>
            <div className="fr-years" role="img" aria-label={EXAM_YEARS.map((y, i) => `${y} 年 ${counts[i]} 題`).join('、')}>
              {EXAM_YEARS.map((y, i) => (
                <div key={y} className="fr-year"><b>{counts[i]}</b><i style={{ height: `${(counts[i] / max) * 60}%` }} />{y}</div>
              ))}
            </div>
            <ExamQuestions questions={questions} years={[...EXAM_YEARS]} basePath={process.env.NEXT_PUBLIC_BASE_PATH ?? ''} />
          </section>

          {worked.examples.length ? (
            <section id="worked" className="fr-section" aria-labelledby="h-worked">
              <div className="fr-section-head"><h2 id="h-worked">例題</h2><p>選自「{worked.topicTitle}」</p></div>
              {[...worked.examples, ...worked.practices].map((ex, i) => (
                <div key={`${i}-${ex.question.slice(0, 20)}`} className="fr-worked">
                  <h3>{i < worked.examples.length ? `例題 ${i + 1}` : `練習 ${i + 1 - worked.examples.length}`}</h3>
                  <MathText content={ex.question} />
                  <details>
                    <summary>看解法</summary>
                    <ol>{ex.steps.map((s, k) => <li key={k}><MathText content={s} /></li>)}</ol>
                    <div className="fr-worked-answer"><MathText content={ex.answer} /></div>
                  </details>
                </div>
              ))}
            </section>
          ) : null}

          <section id="concepts" className="fr-section" aria-labelledby="h-concepts">
            <div className="fr-section-head"><h2 id="h-concepts">觀念補讀</h2><p>{concepts.length} 則，點開看完整說明</p></div>
            {concepts.map(({ topicSlug, topicTitle, concept }) => (
              <details key={`${topicSlug}-${concept.heading}`} className="fr-concept">
                <summary><span>{concept.heading.replace(/<[^>]+>/g, '')}<small>{topicTitle}</small></span></summary>
                <div className="fr-concept-body">
                  <MathText content={concept.body} />
                  {concept.steps?.length ? <ol>{concept.steps.map((s, k) => <li key={k}><MathText content={s} /></li>)}</ol> : null}
                  {concept.formula ? <div className="fr-formula"><MathText content={concept.formula} /></div> : null}
                  {concept.table ? (
                    <div className="fr-table-wrap" tabIndex={0} role="region" aria-label={`${concept.heading.replace(/<[^>]+>/g, '')}整理表`}>
                      <table className="fr-table">
                        <thead><tr>{concept.table.headers.map((h, k) => <th key={k} scope="col"><MathText content={h} /></th>)}</tr></thead>
                        <tbody>{concept.table.rows.map((row, k) => <tr key={k}>{row.map((cell, j) => <td key={j}><MathText content={cell} /></td>)}</tr>)}</tbody>
                      </table>
                    </div>
                  ) : null}
                </div>
              </details>
            ))}
            <div className="fr-links" style={{ marginTop: '1.25rem' }}>
              {topics.slice(0, 5).map((t) => <Link key={t.slug} href={`/subjects/${subject.slug}/${t.slug}`}>到課程頁看圖解：{t.title}</Link>)}
            </div>
          </section>

          <nav className="fr-pager" aria-label="上下章">
            {previous ? <Link href={`${base}/${previous.no}`}><small>上一{unit}</small>{previous.title}</Link> : <Link href={base}><small>回到</small>{subject.title}目錄</Link>}
            {next ? <Link href={`${base}/${next.no}`}><small>下一{unit}</small>{next.title}</Link> : <Link href={`${base}/book`}><small>讀完了</small>整科講義</Link>}
          </nav>
        </div>
      </div>
    </div>
  );
}
