import { chineseWriting, englishWritten } from '@/data/examWrittenPractice';

function source(year: number, paper: 'c' | 'e', page: number) {
  const filename = btoa(`${year}-4y-00-${paper}.pdf`);
  return `https://web1.tcte.edu.tw/EXAM/${year}_4y/downloader.php?obj=${encodeURIComponent(filename)}#page=${page}`;
}

export default function ExamWrittenPractice({ subject }: { subject: 'chinese' | 'english' }) {
  const isChinese = subject === 'chinese';
  return (
    <section id="written-exam-practice" className="scroll-mt-24 space-y-3 rounded-2xl border border-slate-200 p-5 dark:border-slate-700" aria-labelledby="written-exam-title">
      <h2 id="written-exam-title" className="text-lg font-bold">{isChinese ? '111–115 年國文寫作' : '111–115 年英文非選擇題'}</h2>
      <p className="text-sm leading-7">
        {isChinese ? '先讀當年度原題與圖表，完成提綱後再展開檢核。'
          : '先依當年度原題完成單字填充、重組與中譯英，再比對解法。中譯英提供可行譯法。'}
      </p>
      {isChinese ? chineseWriting.map((row) => (
        <details key={row.year} className="rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
          <summary className="cursor-pointer font-semibold">{row.year} 年｜{row.task}</summary>
          <p className="mt-3 text-sm leading-7">{row.method}</p>
          <p className="text-sm leading-7">{row.check}</p>
          <a href={source(row.year, 'c', row.page)} target="_blank" rel="noreferrer" className="text-sm font-semibold underline">官方國文題本第 {row.page} 頁</a>
        </details>
      )) : englishWritten.map((row) => (
        <details key={row.year} className="rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
          <summary className="cursor-pointer font-semibold">{row.year} 年｜填充、句子重組、中譯英</summary>
          <dl className="my-3 space-y-2 text-sm leading-7">
            <div><dt className="font-semibold">單字填充</dt><dd><span lang="en-US">{row.fill}</span>。{row.fillTip}</dd></div>
            <div><dt className="font-semibold">句子重組</dt><dd>{row.reorder}</dd></div>
            <div><dt className="font-semibold">中譯英</dt><dd><span lang="en-US">{row.translation}</span> {row.translationTip}</dd></div>
          </dl>
          <a href={source(row.year, 'e', row.page)} target="_blank" rel="noreferrer" className="text-sm font-semibold underline">官方英文題本第 {row.page} 頁</a>
        </details>
      ))}
    </section>
  );
}
