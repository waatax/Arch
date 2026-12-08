import Link from 'next/link';
import professionalArchive from '../../../../../data/registry/exam-coverage.json';
import commonArchive from '../../../../../data/registry/common-exam-questions.json';
import { canonicalExamQuestions } from '@/lib/pedagogy/canonicalExams';
import { earlierExamYears } from '@/data/examArchive';
const canonicalById = new Map(canonicalExamQuestions.map(q=>[q.id,q]));
const coverage = { ...professionalArchive, questions: professionalArchive.questions.filter(q=>canonicalById.has(q.id)).map(q=>({...q,lessonRoute:canonicalById.get(q.id)!.lessonRoute || q.lessonRoute})) };
const common = { ...commonArchive, questions: commonArchive.questions.filter(q=>canonicalById.has(q.id)).map(q=>({...q,lessonRoute:canonicalById.get(q.id)!.lessonRoute || q.lessonRoute})) };

export const metadata = {
  title: '111–115 五年真題與歷年官方題本索引｜Arch',
  description: '111–115 年 925 道選擇題、國文寫作與英文非選擇題，另提供 90–110 年官方題本索引。',
};

const paperNames: Record<number, string> = {
  1: '專業科目（一）基礎工程力學、材料與試驗',
  2: '專業科目（二）測量實習、製圖實習',
};

const subjectNames: Record<string, string> = {
  mechanics: '工程力學',
  materials: '材料與試驗',
  surveying: '測量實習',
  drafting: '製圖實習',
  chinese: '國文',
  english: '英文',
  'math-c': '數學(C)',
};

const official109Sources = {
  chinese: {
    name: '國文',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTAwLWMucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTAwLWMtc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 34–35 題｜古典敘事與文本對照', route: '/subjects/chinese/classical-literature' },
      { name: '第 36–38 題｜辨析要旨與敘寫手法', route: '/subjects/chinese/reading-comprehension' },
    ],
  },
  english: {
    name: '英文',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTAwLWUucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTAwLWUtc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 1–11 題｜情境字彙與近義詞', route: '/subjects/english/vocabulary-phrases' },
      { name: '第 22–31 題｜克漏字與篇章銜接', route: '/subjects/english/cloze-passage-structure' },
      { name: '第 32–41 題｜閱讀理解與推論', route: '/subjects/english/reading-comprehension' },
    ],
  },
  'math-c': {
    name: '數學(C)',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTAwLW1jLnBkZg==',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTAwLW1jLXN0YW5kYXJkLnBkZg==',
    topics: [
      { name: '第 9 題｜等差數列與每日增量', route: '/subjects/math-c/sequences-series' },
      { name: '第 14 題｜擲骰與事件計數', route: '/subjects/math-c/permutations-combinations' },
      { name: '第 24 題｜平面點位與直線分類', route: '/subjects/math-c/lines-circles' },
    ],
  },
  1: {
    name: '專業科目（一）基礎工程力學、材料與試驗',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTA2LTEucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTA2LTEtc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 2 題｜吊索與懸臂梁平衡', route: '/subjects/mechanics/force-equilibrium' },
      { name: '第 8–9 題｜零力桿與剖面法', route: '/subjects/mechanics/truss' },
      { name: '第 13 題｜桿件的應力與變形', route: '/subjects/mechanics/stress-strain' },
      { name: '第 25–28 題｜混凝土抗彎、材料與篩分析', route: '/subjects/materials/concrete' },
      { name: '第 37 題｜鋼筋規格與加工', route: '/subjects/materials/metals' },
    ],
  },
  2: {
    name: '專業科目（二）測量實習、製圖實習',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTA2LTIucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/109_4y/downloader.php?obj=MTA5LTR5LTA2LTItc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 3–4 題｜水準測量與高程', route: '/subjects/surveying/elevation-and-leveling' },
      { name: '第 8–11 題｜坐標與方位角', route: '/subjects/surveying/coordinate-computation' },
      { name: '第 30 題｜用第三角法推左側視圖', route: '/subjects/drafting/orthographic-projection' },
      { name: '第 36 題｜住宅各層平面圖判讀', route: '/subjects/drafting/architectural-plan' },
      { name: '第 34 題｜尺度標註', route: '/subjects/drafting/dimensioning-and-symbols' },
    ],
  },
};

const official110Sources = {
  chinese: {
    name: '國文',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTAwLWMucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTAwLWMtc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 34–35 題｜跨文本比較與引文作用', route: '/subjects/chinese/classical-literature' },
      { name: '第 36–38 題｜文本證據、推論與語氣', route: '/subjects/chinese/reading-comprehension' },
    ],
  },
  english: {
    name: '英文',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTAwLWUucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTAwLWUtc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 12–21 題｜對話的回應與語境', route: '/subjects/english/conversation-daily-use' },
      { name: '第 22–31 題｜篇章中的文法與文意', route: '/subjects/english/cloze-passage-structure' },
      { name: '第 32–41 題｜跨題組閱讀', route: '/subjects/english/reading-comprehension' },
    ],
  },
  'math-c': {
    name: '數學(C)',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTAwLW1jLnBkZg==',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTAwLW1jLXN0YW5kYXJkLnBkZg==',
    topics: [
      { name: '第 3 題｜和差角公式', route: '/subjects/math-c/trig-applications' },
      { name: '第 8 題｜圓的解析式', route: '/subjects/math-c/lines-circles' },
      { name: '第 12 題｜分組與場地安排', route: '/subjects/math-c/permutations-combinations' },
      { name: '第 16 題｜平面向量', route: '/subjects/math-c/vectors' },
    ],
  },
  1: {
    name: '專業科目（一）基礎工程力學、材料與試驗',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTA2LTEucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTA2LTEtc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 5、7 題｜理想桁架假設與求桿力', route: '/subjects/mechanics/truss' },
      { name: '第 11、15、19 題｜不同載重與梁型的內力', route: '/subjects/mechanics/beam' },
      { name: '第 21、29 題｜塗料組成與瀝青混凝土', route: '/subjects/materials/polymers-asphalt' },
      { name: '第 25–26 題｜粒料試驗與混凝土坍度', route: '/subjects/materials/concrete' },
    ],
  },
  2: {
    name: '專業科目（二）測量實習、製圖實習',
    sourceUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTA2LTIucGRm',
    answerUrl: 'https://web1.tcte.edu.tw/EXAM/110_4y/downloader.php?obj=MTEwLTR5LTA2LTItc3RhbmRhcmQucGRm',
    topics: [
      { name: '第 3、10 題｜水準測量誤差與觀測條件', route: '/subjects/surveying/elevation-and-leveling' },
      { name: '第 14–15 題｜天頂距、正倒鏡與水平角', route: '/subjects/surveying/distance-and-angle' },
      { name: '第 25、32 題｜比例尺與實地長度', route: '/subjects/drafting/scale' },
      { name: '第 31 題｜等角圖轉正投影', route: '/subjects/drafting/orthographic-projection' },
    ],
  },
};

function ExamsContent({ embedded = false }: { embedded?: boolean }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const learningHref = (route: string) => `${basePath}${route.replace(/\/$/, '')}/`;
  const topicCount = new Set(coverage.questions.map((question) => question.lessonRoute)).size;
  const Wrapper = embedded ? 'section' : 'main';

  const years = [115, 114, 113, 112, 111, 110, 109];

  return (
    <Wrapper
      id={embedded ? 'question-bank' : undefined}
      className={
        embedded
          ? 'space-y-12 border-t border-slate-200 pt-12 dark:border-slate-800'
          : 'mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14'
      }
    >
      <header className="grid gap-8 lg:grid-cols-[1fr_23rem] lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 font-bold">
              Arch V10.00 · 108 Curriculum
            </p>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
              五年逐題收錄 · 90–115 年官方索引
            </span>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-5xl">
            五年統測真題<br />與章節知識對照
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-400">
            收錄 111–115 年國文、英文、數學 C、專一與專二共 925 道選擇題，並提供 90–110 年官方題本。國文寫作與英文非選擇題另有作答練習。
          </p>
          <Link href="/exam-evidence" className="mt-3 inline-flex min-h-11 items-center font-bold text-teal-700 underline dark:text-teal-300">查看逐章題型、精講與待補缺口 →</Link>
          {!embedded && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/practice"
                className="inline-flex min-h-12 items-center rounded-xl bg-blue-600 px-6 font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"
              >
                進入全科目全真模考考場 →
              </Link>
              <Link
                href="/curriculum"
                className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors"
              >
                查看 13 科 120 主題課綱地圖
              </Link>
            </div>
          )}
        </div>
        <aside className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 text-center shadow-xs">
          <div>
            <strong className="block font-serif text-3xl font-bold text-slate-900 dark:text-white">26</strong>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">歷屆學年度</span>
          </div>
          <div>
            <strong className="block font-serif text-3xl font-bold text-slate-900 dark:text-white">5</strong>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">完整大考科目</span>
          </div>
          <div>
            <strong className="block font-serif text-3xl font-bold text-blue-600 dark:text-blue-400">925</strong>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">五年選擇題</span>
          </div>
        </aside>
      </header>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="題庫特色說明">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-5 shadow-xs">
          <strong className="text-slate-900 dark:text-white text-base font-serif">五年逐題 · 舊年度題本索引</strong>
          <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">
            111–115 年每年含國文 38 題、英文 42 題、數學 C 25 題，以及專一、專二各 40 題。109–110 年另有代表題型的複習連結。
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-5 shadow-xs">
          <strong className="text-slate-900 dark:text-white text-base font-serif">108 課綱命題演進</strong>
          <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">
            清晰洞察從 109 舊制銜接到 111 課綱首屆、再到 115 最新前瞻試題的素養情境題型與題組變化。
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-5 shadow-xs">
          <strong className="text-slate-900 dark:text-white text-base font-serif">雙向導學直達</strong>
          <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">
            歷屆試題逐題對應 {topicCount} 個 Arch 課綱學習單元，作答或檢討後點擊即可直達教學專頁強化弱點。
          </p>
        </div>
      </section>

      <section id="earlier-official-papers" className="scroll-mt-24 space-y-4" aria-labelledby="earlier-official-title">
        <h2 id="earlier-official-title" className="text-xl font-bold">非選擇題與較早的官方原卷</h2>
        <nav aria-label="非選擇題練習" className="flex flex-wrap gap-4 text-sm">
          <Link className="font-semibold underline" href="/subjects/chinese/writing-expression#written-exam-practice">111–115 年國文寫作</Link>
          <Link className="font-semibold underline" href="/subjects/english/translation-writing#written-exam-practice">111–115 年英文非選擇題</Link>
        </nav>
        <details className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          <summary className="cursor-pointer font-semibold">90–108 年官方題本與答案</summary>
          <ul className="mt-3 grid grid-cols-3 gap-2 text-sm sm:grid-cols-6">
            {earlierExamYears.map(({ year, url }) => (
              <li key={year}><a href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center underline">{year} 學年度</a></li>
            ))}
          </ul>
        </details>
      </section>

      <section className="space-y-8" aria-labelledby="archive-title">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
            Official All-Subject Archive
          </p>
          <h2 id="archive-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            109–115 學年度全科目題庫與解答
          </h2>
        </div>

        {years.map((year) => {
          const is109 = year === 109;
          const is110 = year === 110;

          return (
            <article
              id={`year-${year}`}
              key={year}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-blue-600 font-mono text-sm font-bold text-white">
                    {year}
                  </span>
                  <div>
                    <p className="text-xs font-mono text-slate-500">{year + 1911} 年</p>
                    <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                      {year} 學年度 · 全科目大考試題
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://web1.tcte.edu.tw/EXAM/${year}_4y/`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-blue-600 dark:bg-blue-500 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition-colors"
                  >
                    官方年度入口 ↗
                  </a>
                </div>
              </div>

              <div className="space-y-8 p-5 sm:p-7">
                {/* 共同科目 */}
                <section>
                  <div className="mb-4">
                    <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
                      Common Subjects
                    </p>
                    <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                      共同科目（國文、英文、數學 C）
                    </h4>
                  </div>
                  <div className="grid gap-4 lg:grid-cols-3">
                    {(['chinese', 'english', 'math-c'] as const).map((exam) => {
                      if (is109 || is110) {
                        const info = (is109 ? official109Sources : official110Sources)[exam];
                        return (
                          <section
                            key={exam}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4"
                          >
                            <h5 className="font-bold text-slate-900 dark:text-white">{info.name}</h5>
                            <div className="mt-2 flex gap-3 text-xs font-bold">
                              <a
                                href={info.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 dark:text-blue-400 hover:underline"
                              >
                                官方題本 PDF ↗
                              </a>
                              <a
                                href={info.answerUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 dark:text-blue-400 hover:underline"
                              >
                                標準答案 ↗
                              </a>
                            </div>
                            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                              <p className="text-[11px] font-bold text-slate-500">代表題型與現行複習章節</p>
                              <ul className="mt-1 space-y-1 text-xs">
                                {info.topics.map((t) => (
                                  <li key={t.name}>
                                    <a
                                      href={learningHref(t.route)}
                                      className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                                    >
                                      • {t.name} →
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </section>
                        );
                      }

                      const questions = common.questions.filter(
                        (question) => question.year === year && question.exam === exam
                      );
                      const source = common.sources.find((item) => item.year === year && item.exam === exam);

                      return (
                        <section
                          key={exam}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4"
                        >
                          <h5 className="font-bold text-slate-900 dark:text-white">{source?.name ?? exam}</h5>
                          <div className="mt-2 flex gap-3 text-xs font-bold">
                            <a
                              href={source?.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              官方題本 ↗
                            </a>
                            <a
                              href={source?.answerUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              標準答案 ↗
                            </a>
                          </div>
                          {questions.length > 0 && (
                            <details className="mt-3 rounded-lg border border-slate-200 dark:border-slate-800">
                              <summary className="cursor-pointer list-none px-3 py-2 text-xs font-bold text-slate-900 dark:text-white">
                                展開 {questions.length} 題標準答案
                              </summary>
                              <ol className="grid max-h-72 grid-cols-2 gap-px overflow-y-auto border-t border-slate-200 dark:border-slate-800 bg-(--color-concrete-300)">
                                {questions.map((question) => (
                                  <li
                                    key={question.id}
                                    className="flex justify-between bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                                  >
                                    <span>第 {question.questionNo} 題</span>
                                    <strong>{question.answer}</strong>
                                  </li>
                                ))}
                              </ol>
                            </details>
                          )}
                        </section>
                      );
                    })}
                  </div>
                </section>

                {/* 專業科目 */}
                <section>
                  <div className="mb-4">
                    <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
                      Professional Subjects
                    </p>
                    <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                      專業科目（專一：力學與材料 · 專二：測量與製圖）
                    </h4>
                  </div>
                  <div className="grid gap-6 lg:grid-cols-2">
                    {[1, 2].map((paper) => {
                      if (is109 || is110) {
                        const info = (is109 ? official109Sources : official110Sources)[paper as 1 | 2];
                        return (
                          <section
                            key={paper}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4"
                          >
                            <p className="text-xs font-mono text-blue-600 dark:text-blue-400">Paper {paper}</p>
                            <h5 className="font-bold leading-6 text-slate-900 dark:text-white">{info.name}</h5>
                            <div className="mt-2 flex gap-3 text-xs font-bold">
                              <a
                                href={info.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 dark:text-blue-400 hover:underline"
                              >
                                官方題本 PDF ↗
                              </a>
                              <a
                                href={info.answerUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 dark:text-blue-400 hover:underline"
                              >
                                標準答案 ↗
                              </a>
                            </div>
                            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                              <p className="text-[11px] font-bold text-slate-500">代表題型與現行複習章節</p>
                              <ul className="mt-1 space-y-1 text-xs">
                                {info.topics.map((t) => (
                                  <li key={t.name}>
                                    <a
                                      href={learningHref(t.route)}
                                      className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                                    >
                                      • {t.name} →
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </section>
                        );
                      }

                      const questions = coverage.questions.filter(
                        (question) => question.year === year && question.paper === paper
                      );
                      const source = coverage.sources.find((item) => item.year === year && item.paper === paper);

                      return (
                        <section
                          key={paper}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4"
                        >
                          <p className="text-xs font-mono text-blue-600 dark:text-blue-400">Paper {paper}</p>
                          <h5 className="font-bold leading-6 text-slate-900 dark:text-white">
                            {paperNames[paper]}
                          </h5>
                          <div className="mt-2 flex gap-3 text-xs font-bold">
                            <a
                              href={source?.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              官方題本 ↗
                            </a>
                            <a
                              href={source?.answerUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              標準答案 ↗
                            </a>
                          </div>
                          {questions.length > 0 && (
                            <details className="mt-3 rounded-lg border border-slate-200 dark:border-slate-800">
                              <summary className="cursor-pointer list-none px-3 py-2 text-xs font-bold text-slate-900 dark:text-white">
                                展開 {questions.length} 題教學對照
                              </summary>
                              <ol className="max-h-96 divide-y divide-(--color-concrete-300) overflow-y-auto border-t border-slate-200 dark:border-slate-800">
                                {questions.map((question) => (
                                  <li
                                    key={question.id}
                                    className="grid grid-cols-[3.5rem_2rem_1fr_auto] items-center gap-2 px-3 py-2 text-xs"
                                  >
                                    <span>第 {question.questionNo} 題</span>
                                    <strong>{question.answer}</strong>
                                    <span className="truncate text-slate-600 dark:text-slate-400">
                                      {subjectNames[question.subject]} · {question.topic}
                                    </span>
                                    <a
                                      href={learningHref(question.lessonRoute)}
                                      className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                      去複習 →
                                    </a>
                                  </li>
                                ))}
                              </ol>
                            </details>
                          )}
                        </section>
                      );
                    })}
                  </div>
                </section>
              </div>
            </article>
          );
        })}
      </section>
    </Wrapper>
  );
}

export default function ExamsPage() {
  return <ExamsContent />;
}
