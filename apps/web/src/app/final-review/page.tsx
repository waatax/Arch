import type { Metadata } from 'next';
import Link from 'next/link';
import { ProgressLabel } from '@/components/finalReview/ReviewInteractive';
import { FINAL_REVIEW_SUBJECTS } from '@/data/finalReview';
import { chapterQuestions, subjectQuestionTotal } from '@/data/finalReview/questions.server';

export const metadata: Metadata = {
  title: '統測總複習講義：7 科 65 章',
  description: '依 116 學年度統測考試大綱編排的建築科總複習：每章的重點、公式、解題步驟、易錯處、演練題與 111–115 年真題，可列印成冊。',
};

const PAPERS = ['專業科目（一）', '專業科目（二）', '共同科目'] as const;

const PHASES = [
  { title: '讀懂', copy: '一次讀一章。先看「在工地怎麼用」，再讀重點與解題步驟，看不懂的觀念點開補讀。' },
  { title: '練熟', copy: '做本章演練題。答錯就把解析用自己的話說一次，隔天重做。' },
  { title: '對真題', copy: '做這一章的 111–115 年真題，看考題用什麼情境包裝同一個觀念。' },
  { title: '收斂', copy: '列印整科講義，只看還會錯的章節，最後用模擬測驗檢查時間分配。' },
];

export default function FinalReviewIndexPage() {
  const chapters = FINAL_REVIEW_SUBJECTS.reduce((n, s) => n + s.chapters.length, 0);
  const drills = FINAL_REVIEW_SUBJECTS.reduce((n, s) => n + s.chapters.reduce((m, c) => m + c.drills.length, 0), 0);
  const exams = FINAL_REVIEW_SUBJECTS.reduce((n, s) => n + subjectQuestionTotal(s.slug), 0);
  const hot = FINAL_REVIEW_SUBJECTS.filter((s) => s.paper !== '共同科目')
    .flatMap((s) => s.chapters.map((c) => ({ s, c, n: chapterQuestions(s.slug, c.no).length })))
    .sort((a, b) => b.n - a.n)
    .slice(0, 6);

  return (
    <div className="fr-page">
      <header className="fr-hero">
        <h1 className="fr-title">統測總複習講義</h1>
        <p className="fr-lede">
          依考試大綱的章次編排。每一章都從它在真實建築中的用途開始，再整理重點、公式、解題步驟與易錯處，接著用演練題和歷屆真題確認自己真的會。
        </p>
        <div className="fr-hero-actions">
          <Link className="fr-btn" href="/final-review/mechanics">從工程力學開始</Link>
          <Link className="fr-btn fr-btn-quiet" href="/practice">做模擬測驗</Link>
          <Link className="fr-btn fr-btn-quiet" href="/vocation">為什麼要學建築</Link>
        </div>
        <div className="fr-stats">
          <div className="fr-stat"><b>{chapters}</b><span>章講義</span></div>
          <div className="fr-stat"><b>{drills}</b><span>題演練，附解析</span></div>
          <div className="fr-stat"><b>{exams}</b><span>題 111–115 年真題</span></div>
          <div className="fr-stat"><b><ProgressLabel prefix="" total={drills} /></b><span>題你已答對</span></div>
        </div>
      </header>

      <section className="fr-section" aria-labelledby="fr-how">
        <div className="fr-section-head"><h2 id="fr-how">四輪複習</h2></div>
        <div className="fr-phases">
          {PHASES.map((p) => (
            <div key={p.title} className="fr-phase"><h3>{p.title}</h3><p>{p.copy}</p></div>
          ))}
        </div>
      </section>

      <section className="fr-section" aria-labelledby="fr-subjects">
        <div className="fr-section-head"><h2 id="fr-subjects">選一科</h2></div>
        {PAPERS.map((paper) => (
          <div key={paper} className="fr-subject-group">
            <h3>{paper}</h3>
            {FINAL_REVIEW_SUBJECTS.filter((s) => s.paper === paper).map((s) => {
              const total = s.chapters.reduce((n, c) => n + c.drills.length, 0);
              return (
                <Link key={s.slug} href={`/final-review/${s.slug}`} className="fr-subject-row">
                  <strong>{s.title}</strong>
                  <em>{s.lede}</em>
                  <span className="fr-subject-meta">
                    {s.chapters.length} 章<br />答對 <ProgressLabel prefix={`${s.slug}/`} total={total} />
                  </span>
                </Link>
              );
            })}
          </div>
        ))}
      </section>

      <section className="fr-section" aria-labelledby="fr-hot">
        <div className="fr-section-head">
          <h2 id="fr-hot">專業科目出題最多的六章</h2>
          <p>依 111–115 年實際題數排序</p>
        </div>
        <div className="fr-chapter-table">
          {hot.map(({ s, c, n }) => (
            <Link key={`${s.slug}-${c.no}`} href={`/final-review/${s.slug}/${c.no}`} className="fr-chapter-row">
              <span className="fr-chapter-no">{n}</span>
              <span className="fr-chapter-title">{c.title}</span>
              <span className="fr-chapter-side"><span className="fr-spark-label">{s.title}</span></span>
              <span className="fr-chapter-focus">{c.focus}</span>
            </Link>
          ))}
        </div>
      </section>

      <p className="fr-note">
        真題由人工依題幹歸入主要考點，跨章題只算一次，與各出版社的歸類可能略有不同。作答紀錄只存在這台裝置。
        考科、採計方式與日期請以<Link href="/exam-116">116 學年度考試說明</Link>列出的官方公告為準。
      </p>
    </div>
  );
}
