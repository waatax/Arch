import MathText from '@/components/MathText';
import type { ChapterContent } from '@/data/finalReview';

export function PaperDrills({ chapter: c }: { chapter: ChapterContent }) {
  const LABELS = 'ABCD';
  return <>
  <h3>演練題</h3>
  {c.drills.map((q, i) => (
    <div key={q.stem} className="fr-book-q">
      {q.context ? <p className="fr-drill-context"><MathText content={q.context} /></p> : null}
      <div><b className="fr-tag">{i + 1} · {q.kind}／{["基礎","進階","鑑別"][q.level-1]}{q.chained && " · 承上題"}</b> <MathText content={q.stem} /></div>
      <ol className={q.options.some(o => o.length > 20) ? "fr-long" : undefined}>{q.options.map((o, k) => <li key={o}>({LABELS[k]}) <MathText content={o} /></li>)}</ol>
    </div>
  ))}
  </>;
}
