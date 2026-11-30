import Link from 'next/link';
import { ArrowRight, BookOpen, DraftingCompass, Gamepad2, Timer } from 'lucide-react';
import AdaptiveDailyLoop from '@/components/pedagogy/AdaptiveDailyLoop';
import TopicDiscoveryHub from '@/components/discovery/TopicDiscoveryHub';
import PersonalStudyHub from '@/components/discovery/PersonalStudyHub';
import AllSubjectsDirectory from '@/components/discovery/AllSubjectsDirectory';
import CurriculumExamPathwayGuide from '@/components/pedagogy/CurriculumExamPathwayGuide';
import BeamSandbox from '@/components/studyStudio/BeamSandbox';
import './study-studio/studio.css';
import {
  IconTrussBeam,
  IconDraftingTools,
  IconClassicalOrder,
  IconBIMModel,
  IconFieldSafety,
  IconExamLicense,
  IconStudioForge,
  IconConstellationMap,
  IconFastFormula,
  IconDamperTMD,
} from '@/components/ui/ArchitecturalIcons';

const paths = [
  {
    icon: IconClassicalOrder,
    eyebrow: '🏛️ 大學 5 年制完整課綱',
    title: '建築之路：大學課綱與大師養成',
    copy: '10 學期 Studio 進程、8 大核心學術領域（設計、史論、構造、環控EEWH、結構、敷地、法規、BIM）與評圖生存指南。',
    href: '/pathway',
    cta: '探索 5 年制建築之路',
    tone: 'blue',
    primary: true,
  },
  {
    icon: IconBIMModel,
    eyebrow: '🖥️ TAG: 電腦繪圖',
    title: '建築電腦繪圖軟體全鑑',
    copy: '業界學界 8 大主力軟體全鑑（SketchUp, Blender, AutoCAD, Revit, 3ds Max, ArchiCAD, Rhino, 即時光追），含 7 輪 100%+ 深度進化躍遷與新手 10 步起步 SOP。',
    href: '/cad-software',
    cta: '進入電腦繪圖全鑑',
    tone: 'blue',
    primary: true,
  },
  {
    icon: IconFieldSafety,
    eyebrow: '⚔️ 2026 高二開學首發',
    title: '高二開學 60 天冒險戰役',
    copy: '8 大戰役關卡循序推進，結合營造現場工程探案、每日懸賞委託與藍圖碎片收集，無壓力通關。',
    href: '/quest',
    cta: '進入開學冒險戰役',
    tone: 'amber',
    primary: false,
  },
  {
    icon: IconConstellationMap,
    eyebrow: '✨ 跨領域星系網絡',
    title: '建築大師技能星空圖',
    copy: '13 科 120 主題專業技能星空圖，點亮力學、材料、測量、製圖與數學 C 跨領域星系網絡。',
    href: '/constellation',
    cta: '點亮我的技能星空',
    tone: 'blue',
    primary: false,
  },
  {
    icon: IconStudioForge,
    eyebrow: '🏛️ 幾何名築畫布',
    title: '建築大師工坊',
    copy: '親手組裝路思義教堂、台中歌劇院、台北101、淡江大橋與 921 園區 3D/SVG 幾何名築。',
    href: '/studio',
    cta: '打開大師工坊畫布',
    tone: 'blue',
    primary: false,
  },
  {
    icon: IconDraftingTools,
    eyebrow: '👶 給不知從何開始的你',
    title: '跟著課程地圖穩穩學',
    copy: '把 120 個章節依先備知識排好，從生活常識出發，一步步陪你走到統測考題，沒有壓力。',
    href: '/curriculum',
    cta: '展開我的學習地圖',
    tone: 'blue',
    primary: false,
  },
  {
    icon: IconFastFormula,
    eyebrow: '🎯 給想找出手感的你',
    title: '用歷屆試題找弱點',
    copy: '111–115 年共 925 題。寫錯沒關係，系統會溫柔地幫你拆解步驟，並收錄到專屬錯題本。',
    href: '/practice',
    cta: '開始一次無壓力的練習',
    tone: 'coral',
    primary: false,
  },
  {
    icon: IconTrussBeam,
    eyebrow: '動態圖解',
    title: '互動圖解實驗室',
    copy: '簡支梁受力、莫爾圓主應力、第三角投影展開、水準儀與地震振動台模擬。',
    href: '/visualizers',
    cta: '進入圖解實驗室',
    tone: 'slate',
  },
  {
    icon: IconFieldSafety,
    eyebrow: '現場實務',
    title: '營造現場檢驗手冊',
    copy: '連結施工規範綱要、CNS 坍度氯離子試驗、高張力螺栓與梁穿孔防錯。',
    href: '/field-guide',
    cta: '查閱現場手冊',
    tone: 'slate',
  },
  {
    icon: IconFastFormula,
    eyebrow: '高頻速查',
    title: '全科考點速查指南',
    copy: '專一專二高頻公式卡、物理量綱、記憶口訣與一鍵複製 LaTeX 算式。',
    href: '/cheatsheets',
    cta: '開啟考點速查卡',
    tone: 'slate',
  },
  {
    icon: IconExamLicense,
    eyebrow: '官方彙整',
    title: '資格考試資源彙整',
    copy: '考選部高考建築師、結構技師、土木技師大綱、公會權威與歷屆試題庫。',
    href: '/resources',
    cta: '查閱資格考試資源',
    tone: 'slate',
  },
];



export default function Home() {
  return (
    <div className="v7-home pb-20 sm:pb-28 bg-[#fafaf9] dark:bg-slate-950">
      <section className="v7-hero relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-teal-50/90 to-white dark:border-slate-800 dark:from-teal-950/50 dark:to-slate-950">
        <div className="v7-measure" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-9 pt-8 sm:gap-8 sm:px-6 sm:pb-14 sm:pt-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8">
          <div className="relative z-10 min-w-0">
            <p className="mb-3 text-sm font-bold text-teal-900 dark:text-teal-200">台灣高工建築科學習基地</p>
            <h1 className="max-w-3xl text-balance font-serif text-[clamp(2.25rem,5.9vw,4.75rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-slate-100">
              把建築學懂，<br /><span className="text-teal-800 dark:text-teal-300">考試就有方向。</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-700 dark:text-slate-300 sm:text-lg">
              依老師公告找好段考範圍。看圖解、解情境題，再用歷屆卷練到能獨立作答。
            </p>
            <nav aria-label="開始學習" className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              {[
                { href: '/textbooks', icon: BookOpen, title: '排這次考試', desc: '課本版本、段考範圍', primary: true },
                { href: '/recall', icon: DraftingCompass, title: '考前回想挑戰', desc: '從考程組題，找出弱點' },
                { href: '/learn', icon: Gamepad2, title: '今天闖一關', desc: '依高一到高三進度' },
                { href: '/practice', icon: Timer, title: '做歷屆統測', desc: '完整練習與錯題解析' },
              ].map(({ href, icon: Icon, title, desc, primary }) => <Link key={href} href={href} className={`flex min-h-[76px] min-w-0 flex-col justify-center gap-1 rounded-xl border px-3 py-2.5 sm:px-4 ${primary ? 'border-teal-800 bg-teal-800 text-white hover:bg-teal-900' : 'border-slate-300 bg-white text-slate-900 hover:border-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400'}`}>
                <span className="flex items-center gap-2 font-bold leading-tight"><Icon className="size-[18px] shrink-0" aria-hidden="true" />{title}</span>
                <span className={`text-sm leading-tight ${primary ? 'text-teal-100' : 'text-slate-700 dark:text-slate-300'}`}>{desc}</span>
              </Link>)}
            </nav>
            <Link href="/scenarios" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-teal-800 underline underline-offset-4 dark:text-teal-200">先看章節的圖解與情境例題</Link>
          </div>

          <div className="study-studio relative mx-auto w-full min-w-0 max-w-lg !bg-transparent !pb-0 lg:max-w-none" aria-label="可操作的簡支梁學習實驗">
            <BeamSandbox />
          </div>
        </div>
      </section>

      {/* ── 個人化今日學習儀表板 (Personal Study Hub) ── */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <PersonalStudyHub />
      </section>

      {/* ── 自適應每日微循環 ── */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <AdaptiveDailyLoop />
      </section>

      {/* ── 108 課綱大考預備導覽：學測 GSAT x 統測 TCTE 雙軌全景與 7 年大考對齊 ── */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <CurriculumExamPathwayGuide />
      </section>

      {/* ── 核心焦點：主題探索與興趣導航盤 (TopicDiscoveryHub) ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TopicDiscoveryHub />
      </div>

      {/* ── 溫和入門路徑 (Start Here) ── */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">START HERE</p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100 sm:text-4xl">如果你不知道從哪裡開始...</h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">別擔心，我們幫你整理了最適合新手的兩條溫和路徑，隨時可以停下來休息。</p>
        </div>
        
        {/* Primary Paths */}
        <div className="grid gap-6 sm:grid-cols-2 mb-12">
          {paths.filter(p => p.primary).map(({ icon: Icon, ...path }) => (
            <Link key={path.title} href={path.href} className="group relative flex flex-col rounded-[2rem] border border-blue-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-2xl ${path.tone === 'blue' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'}`}>
                  <Icon size={32} strokeWidth={1.75} />
                </div>
                <span className="font-bold text-sm text-slate-500 dark:text-slate-400">{path.eyebrow}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">{path.title}</h3>
              <p className="flex-1 text-base leading-relaxed text-slate-600 dark:text-slate-400 mb-8">{path.copy}</p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                {path.cta} 
                <span className={`flex size-8 items-center justify-center rounded-full transition-colors ${path.tone === 'blue' ? 'bg-blue-50 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-900/40' : 'bg-rose-50 group-hover:bg-rose-600 group-hover:text-white dark:bg-rose-900/40'}`}>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Secondary Paths */}
        <div className="mt-16 pt-16 border-t border-slate-200/60 dark:border-slate-800/60">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">進階探索區</h3>
            <p className="text-sm text-slate-500 mt-1">當你覺得準備好時，再來看看這些進階工具。</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paths.filter(p => !p.primary).map(({ icon: Icon, ...path }) => (
              <Link key={path.title} href={path.href} className="group flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 transition duration-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900">
                <div className="mb-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Icon size={24} strokeWidth={1.75} />
                </div>
                <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">{path.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 flex-1">{path.copy}</p>
                <span className="text-[11px] font-bold text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-1">探索 <ArrowRight className="size-3" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 全站 13 科知識分類體系矩陣 ── */}
      <section className="border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <AllSubjectsDirectory />
        </div>
      </section>

      {/* ── 終極目標與三大證照 ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
          <div>
            <p className="v7-kicker">終極目標 · ULTIMATE GOAL</p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">現在學的，<br />會通往哪裡？</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-300">從高工建築科一路看見建築師、結構工程技師與土木工程技師。一次讀懂資格、考科、領證、執業與三者真正的工作差異。</p>
            <Link href="/goals" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-blue-800 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100">打開完整證照地圖 <ArrowRight className="size-4" /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: IconClassicalOrder, title: '建築師', copy: '空間、法規、構造與環境的整合者', tone: 'text-blue-700 dark:text-blue-300' },
              { icon: IconDamperTMD, title: '結構技師', copy: '結構安全、耐震與力流的守門人', tone: 'text-teal-700 dark:text-teal-300' },
              { icon: IconFieldSafety, title: '土木技師', copy: '工程、地盤、施工與城市基礎的實踐者', tone: 'text-amber-700 dark:text-amber-300' },
            ].map(({ icon: Icon, title, copy, tone }) => (
              <Link key={title} href="/goals" className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600">
                <Icon size={28} className={tone} strokeWidth={1.75} />
                <h3 className="mt-5 font-serif text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">{copy}</p>
                <ArrowRight className="mt-5 size-4 text-slate-400 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 呼籲行動 ── */}
      <section className="border-t border-slate-200 px-4 py-16 dark:border-slate-800 sm:px-6 sm:py-24 lg:px-8">
        <div className="v7-cta relative overflow-hidden rounded-[2rem] px-6 py-12 text-white sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between">
          <div className="absolute -right-12 -top-12 size-52 rounded-full border-[32px] border-white/10" />
          <div className="relative max-w-2xl"><p className="text-xs font-bold tracking-[.2em] text-white/75">NEXT ACTION</p><h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">別等準備好，先做五題。</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/85">系統會依你的作答調整難度；錯題只存於裝置，不需帳號，也不追蹤你。</p></div>
          <Link href="/practice" className="relative mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-7 font-bold text-slate-950 transition hover:scale-[1.02] lg:mt-0">開始診斷 <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </div>
  );
}
