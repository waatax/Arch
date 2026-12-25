export default function TopicExamCoverage({ counts }: { counts: { year: number; count: number }[] }) {
  return (
    <aside className="print:hidden rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/70 sm:p-5">
      <h2 className="text-sm font-bold">111–115 年真題覆蓋</h2>
      <ul className="mt-3 flex flex-wrap gap-2 text-sm">
        {counts.map(({ year, count }) => (
          <li key={year} className="rounded-lg bg-slate-100 px-3 py-1.5 tabular-nums dark:bg-slate-800">
            {year} 年 <strong>{count}</strong> 題
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        含跨章題。
      </p>
      <a href="#exam-teaching" className="mt-2 inline-block text-sm font-semibold text-indigo-800 underline dark:text-indigo-300">
        看逐題教學
      </a>
    </aside>
  );
}
