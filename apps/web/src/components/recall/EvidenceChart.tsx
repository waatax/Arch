import type { RecallEvidence } from '@/data/recall/evidence';

export default function EvidenceChart({ chart }: { chart: NonNullable<RecallEvidence['chart']> }) {
  const signed = chart.bars.some(([, value]) => value < 0);
  const scale = Math.max(...chart.bars.map(([, value]) => Math.abs(value)));
  return <figure aria-hidden="true" className="mt-4 space-y-2 rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-950">
    <figcaption className="font-semibold">{chart.caption}</figcaption>
    {chart.bars.map(([label, value]) => {
      const width = Math.abs(value) / scale * (signed ? 50 : 100);
      return <div key={label} className="grid grid-cols-[3.2rem_minmax(0,1fr)_auto] items-center gap-2">
        <span>{label}</span>
        <div className="relative h-3 rounded bg-slate-200 dark:bg-slate-800">
          {signed && <span className="absolute inset-y-0 left-1/2 w-px bg-slate-900 dark:bg-white" />}
          <span className={`absolute inset-y-0 rounded ${value < 0 ? 'bg-amber-700 dark:bg-amber-400' : 'bg-indigo-700 dark:bg-indigo-400'}`} style={{ width: `${width}%`, left: `${!signed ? 0 : value < 0 ? 50 - width : 50}%` }} />
        </div>
        <span className="text-right tabular-nums">{signed && value > 0 ? '+' : ''}{value} {chart.unit}</span>
      </div>;
    })}
  </figure>;
}
