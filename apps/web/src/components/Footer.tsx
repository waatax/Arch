import Link from 'next/link';

const groups = [
  {
    title: '學習',
    links: [
      ['/curriculum', '課程地圖（13 科 120 主題）'],
      ['/workbench', '學習中樞'],
      ['/videos', '教學影片'],
      ['/visualizers', '互動圖解'],
      ['/cheatsheets', '統測速查'],
      ['/review', '段考筆記複習'],
      ['/final-review', '統測總複習'],
      ['/practice', '統測模擬測驗'],
    ],
  },
  {
    title: '實務與升學',
    links: [
      ['/cad-software', '電腦繪圖軟體'],
      ['/field-guide', '工程現場手冊'],
      ['/cases', '建築案例'],
      ['/pathway', '大學建築系課程'],
      ['/exam-116', '116 統測指南'],
      ['/goals', '證照地圖'],
      ['/vocation', '為什麼要學建築'],
      ['/resources', '官方資源'],
    ],
  },
  {
    title: '專業科目',
    links: [
      ['/subjects/mechanics', '工程力學'],
      ['/subjects/materials', '材料與試驗'],
      ['/subjects/surveying', '測量實習'],
      ['/subjects/drafting', '製圖實習'],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="safe-bottom mt-auto w-full border-t border-slate-200 bg-slate-50 py-10 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-5">
          <div className="space-y-3 md:col-span-2">
            <p className="font-serif text-2xl font-bold text-slate-900 dark:text-white">Arch</p>
            <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400">
              給台灣高工建築科學生的開放學習網站。內容尚未經學校教師審定；若與課本、老師或現行法規不同，請以後者為準。
            </p>
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">{group.title}</h2>
              <ul className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {group.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-8 items-center underline-offset-4 hover:text-blue-700 hover:underline dark:hover:text-blue-300">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Arch V10.00 · 開放教育資源</p>
      </div>
    </footer>
  );
}
