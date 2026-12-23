import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, DraftingCompass, Gamepad2, Timer } from 'lucide-react';
import ThreeEngineHomeCockpit from '@/components/threeEngine/ThreeEngineHomeCockpit';
import TopicDiscoveryHub from '@/components/discovery/TopicDiscoveryHub';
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

const advancedTools = [
  {
    icon: IconClassicalOrder,
    eyebrow: '大學 5 年制課綱',
    title: '建築之路：B.Arch 與大師養成',
    copy: '10 學期 Studio 進程、8 大核心學術領域與評圖生存指南。',
    href: '/pathway',
  },
  {
    icon: IconBIMModel,
    eyebrow: 'CAD / BIM',
    title: '建築電腦繪圖軟體全鑑',
    copy: 'AutoCAD、Revit、SketchUp、Blender、Rhino 與光追 8 大軟體 SOP。',
    href: '/cad-software',
  },
  {
    icon: IconTrussBeam,
    eyebrow: '動手直覺',
    title: '8 大互動工程實驗室',
    copy: '簡支梁受力、莫爾圓主應力、第三角折疊箱、水準調平與地震台。',
    href: '/visualizers',
  },
  {
    icon: IconStudioForge,
    eyebrow: 'IKEA 實作',
    title: '幾何名築大師工坊',
    copy: '親手組裝路思義教堂、台中歌劇院、台北 101 與 921 園區。',
    href: '/studio',
  },
  {
    icon: IconConstellationMap,
    eyebrow: '能力地圖',
    title: '建築大師技能星空圖',
    copy: '13 科 120 主題跨領域星系網絡，追蹤已驗證的知識資產。',
    href: '/constellation',
  },
  {
    icon: IconFieldSafety,
    eyebrow: '現場實務',
    title: '營造現場檢驗手冊',
    copy: '施工規範綱要、CNS 坍度氯離子試驗、高張力螺栓與梁穿孔防錯。',
    href: '/field-guide',
  },
  {
    icon: IconFastFormula,
    eyebrow: '考前速查',
    title: '全科考點速查指南',
    copy: '專一專二高頻公式卡、物理量綱、記憶口訣與一鍵複製 LaTeX。',
    href: '/cheatsheets',
  },
  {
    icon: IconDraftingTools,
    eyebrow: 'Step-0 補鏈',
    title: '10 大先備微技能跳板',
    copy: '向量三角、正投影玻璃箱、水準視線高與英文基礎無痛回補。',
    href: '/prerequisites',
  },
  {
    icon: IconExamLicense,
    eyebrow: '官方彙整',
    title: '資格考試與法規資源',
    copy: '考選部高考建築師、結構技師、土木技師大綱與歷屆試題庫。',
    href: '/resources',
  },
];

export default function Home() {
  return (
    <div className="v7-home pb-20 sm:pb-28 bg-[#fafaf9] dark:bg-slate-950">
      {/* ── Desert Oasis Hero: Play-First Intuition + Focused Primary Paths ── */}
      <section className="v7-hero relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-teal-50/90 to-white dark:border-slate-800 dark:from-teal-950/50 dark:to-slate-950">
        <div className="v7-measure" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-9 pt-8 sm:gap-8 sm:px-6 sm:pb-14 sm:pt-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8">
          <div className="relative z-10 min-w-0">
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-teal-900 dark:text-teal-200">
              <span>台灣高工建築科 · 三引擎跨階段學習基地</span>
            </p>
            <h1 className="max-w-3xl text-balance font-serif text-[clamp(2.25rem,5.9vw,4.5rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-slate-100">
              把建築學懂，<br />
              <span className="text-teal-800 dark:text-teal-300">用第一性原理遷移。</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-700 dark:text-slate-300 sm:text-lg">
              先用 10% 時間拆解公理與裁剪課綱，再透過直接實戰、瓶頸單點鑽研、閉卷回想與費曼驗收，讓每一分鐘都轉化為真實考場與工地能力。
            </p>

            {/* Desert Oasis: Clear Primary + 3 High-Leverage Paths */}
            <nav aria-label="開始學習" className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              {[
                {
                  href: '/workbench',
                  icon: Compass,
                  title: '三引擎中樞',
                  desc: '課綱減法、並行衝刺與鑽研',
                  primary: true,
                },
                {
                  href: '/textbooks',
                  icon: BookOpen,
                  title: '排這次考試',
                  desc: '核對課本版本與段考範圍',
                },
                {
                  href: '/recall',
                  icon: DraftingCompass,
                  title: '考前回想挑戰',
                  desc: '135 題閉卷提取與遷移',
                },
                {
                  href: '/practice',
                  icon: Timer,
                  title: '做歷屆統測',
                  desc: '925 題全真模擬與遙測錯題',
                },
              ].map(({ href, icon: Icon, title, desc, primary }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex min-h-[76px] min-w-0 flex-col justify-center gap-1 rounded-xl border px-3 py-2.5 sm:px-4 transition ${
                    primary
                      ? 'border-teal-800 bg-teal-800 text-white hover:bg-teal-900 shadow-sm'
                      : 'border-slate-300 bg-white text-slate-900 hover:border-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400'
                  }`}
                >
                  <span className="flex items-center gap-2 font-bold leading-tight">
                    <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                    {title}
                  </span>
                  <span
                    className={`text-xs sm:text-sm leading-tight ${
                      primary ? 'text-teal-100' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {desc}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
              <Link
                href="/vocation"
                className="inline-flex min-h-11 items-center text-teal-800 underline underline-offset-4 dark:text-teal-200"
              >
                為什麼要學建築
              </Link>
              <Link
                href="/final-review"
                className="inline-flex min-h-11 items-center text-teal-800 underline underline-offset-4 dark:text-teal-200"
              >
                統測總複習講義
              </Link>
              <Link
                href="/scenarios"
                className="inline-flex min-h-11 items-center text-teal-800 underline underline-offset-4 dark:text-teal-200"
              >
                先看章節的情境解題
              </Link>
              <Link
                href="/learn"
                className="inline-flex min-h-11 items-center gap-1.5 text-slate-700 hover:text-teal-800 dark:text-slate-300 dark:hover:text-teal-200"
              >
                <Gamepad2 className="size-4" aria-hidden="true" />
                每日 5 分鐘學期闖關
              </Link>
            </div>
          </div>

          <div
            className="study-studio relative mx-auto w-full min-w-0 max-w-lg !bg-transparent !pb-0 lg:max-w-none"
            aria-label="可操作的簡支梁學習實驗"
          >
            <BeamSandbox />
          </div>
        </div>
      </section>

      {/* ── Unified Three-Engine Dynamic Cockpit (Replaces duplicate PersonalStudyHub + AdaptiveDailyLoop) ── */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <ThreeEngineHomeCockpit />
      </section>

      {/* ── 核心焦點：主題探索與興趣導航盤 ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TopicDiscoveryHub />
      </div>

      {/* ── 全站 13 科知識分類體系矩陣 ── */}
      <section className="border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <AllSubjectsDirectory />
        </div>
      </section>

      {/* ── 進階工坊、實務手冊與先備跳板（精簡去冗餘） ── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-bold tracking-widest text-teal-700 dark:text-teal-300 uppercase">
              DIRECTNESS WORKSHOPS & FIELD TOOLS
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              實作工坊、先備補鏈與專業工具箱
            </h2>
          </div>
          <Link
            href="/curriculum"
            className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            查看三年三階完整課程地圖 →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {advancedTools.map(({ icon: Icon, eyebrow, title, copy, href }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-teal-600 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-teal-50 group-hover:text-teal-700 dark:group-hover:bg-teal-950/60 dark:group-hover:text-teal-300 transition-colors">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                    {eyebrow}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5 group-hover:text-teal-700 dark:group-hover:text-teal-300">
                  {title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{copy}</p>
              </div>
              <span className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-500 group-hover:text-teal-700 dark:group-hover:text-teal-300 flex items-center gap-1">
                進入專區 <ArrowRight className="size-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 108 課綱雙軌升學導覽 (GSAT × TCTE) ── */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <CurriculumExamPathwayGuide />
      </section>

      {/* ── 終極目標與三大證照 (CD1 重大使命北極星) ── */}
      <section className="border-t border-slate-200 dark:border-slate-800 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
          <div>
            <p className="v7-kicker">終極目標 · ULTIMATE GOAL</p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              現在學的，<br />會通往哪裡？
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-300">
              從高工建築科一路看見建築師、結構工程技師與土木工程技師。一次讀懂資格、考科、領證、執業與三者真正的工作差異。
            </p>
            <Link
              href="/goals"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-blue-800 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100"
            >
              打開完整證照地圖 <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: IconClassicalOrder, title: '建築師', copy: '空間、法規、構造與環境的整合者', tone: 'text-blue-700 dark:text-blue-300' },
              { icon: IconDamperTMD, title: '結構技師', copy: '結構安全、耐震與力流的守門人', tone: 'text-teal-700 dark:text-teal-300' },
              { icon: IconFieldSafety, title: '土木技師', copy: '工程、地盤、施工與城市基礎的實踐者', tone: 'text-amber-700 dark:text-amber-300' },
            ].map(({ icon: Icon, title, copy, tone }) => (
              <Link
                key={title}
                href="/goals"
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600"
              >
                <Icon size={28} className={tone} strokeWidth={1.75} />
                <h3 className="mt-5 font-serif text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">{copy}</p>
                <ArrowRight className="mt-5 size-4 text-slate-400 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 呼籲行動：拒絕等準備好，直接啟動 5 分鐘實戰 ── */}
      <section className="border-t border-slate-200 px-4 py-14 dark:border-slate-800 sm:px-6 sm:py-20 lg:px-8">
        <div className="v7-cta relative overflow-hidden rounded-[2rem] px-6 py-12 text-white sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between">
          <div className="absolute -right-12 -top-12 size-52 rounded-full border-[32px] border-white/10" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-bold tracking-[.2em] text-white/75">DIRECTNESS FIRST · 5-MINUTE START</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">別等準備好，先做五題暴露瓶頸。</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/85">
              系統以無自尊遙測幫你鎖定速率決定步驟；所有紀錄只存本機，不需帳號、不搞毒性排行。
            </p>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3 lg:mt-0">
            <Link
              href="/practice"
              className="inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-7 font-bold text-slate-950 transition hover:scale-[1.02]"
            >
              開始直接實戰 <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/workbench"
              className="inline-flex min-h-14 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 font-bold text-white transition hover:bg-white/20"
            >
              進入三引擎中樞
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
