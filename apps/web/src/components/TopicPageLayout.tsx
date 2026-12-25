'use client';
import { SiteCheck } from '@/components/SiteCheck';

import { useState, useEffect, useRef, useMemo, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  BookPlus,
  Check,
  Flame,
  Lightbulb,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import type { SubjectData, TopicContent, VisualFigureData } from '@/data/types';
import TableRenderer from '@/components/TableRenderer';
import ExamSourceFigure from '@/components/pedagogy/ExamSourceFigure';
import { useTheme } from '@/components/ThemeProvider';
import MathText from '@/components/MathText';
import InteractiveVisualizer from '@/components/visualizers/InteractiveVisualizer';
import TopicExamCoverage from '@/components/pedagogy/TopicExamCoverage';
import FatalTrapXRay from '@/components/pedagogy/FatalTrapXRay';
import EliteMentalModel from '@/components/pedagogy/EliteMentalModel';
import TopicInfographicCard from '@/components/pedagogy/TopicInfographicCard';
import EnglishAudioHub from '@/components/pedagogy/EnglishAudioHub';
import { PrintControls, PrintHandoutCover, PrintHandoutColophon } from '@/components/pedagogy/PrintHandout';
import { getTopicRealLifeGuide } from '@/lib/pedagogy/realLifeHelpers';
import { getTopicInterestHook } from '@/lib/pedagogy/interestHooks';
import { buildDetailedSolution, buildPracticeHints } from '@/lib/pedagogy/solutionSteps';
import { getLearningSources } from '@/lib/pedagogy/learningSources';
import { getTopicDeepKnowledge } from '@/lib/pedagogy/topicKnowledgeExpander';
import { buildExamWalkthrough } from '@/lib/pedagogy/masteryLesson';
import { ownSteps } from '@/lib/pedagogy/ownSteps';
import { isAnswerChoiceCorrect, isOfficialSingleChoiceCorrect } from '@/lib/examAnswers';
import ExamTeachingWorkshop, { type TeachingEntry } from '@/components/pedagogy/ExamTeachingWorkshop';
import type { ExamTeachingCase } from '@/data/examTeaching/types';
import ExamWrittenPractice from '@/components/pedagogy/ExamWrittenPractice';
import { useGamificationStore } from '@/lib/store/gamificationStore';
import { useStudentStore, type MistakeReason } from '@/lib/store/studentStore';
import {
  classifyConceptColumn,
  getSubjectAxioms,
  useThreeEngineStore,
} from '@/lib/threeEngine';
import StruggleGateButton from '@/components/threeEngine/StruggleGateButton';
import TopicFeynmanExitCheck from '@/components/threeEngine/TopicFeynmanExitCheck';
import MistakeNotebookModal from '@/components/pedagogy/MistakeNotebookModal';
import { soundEngine } from '@/lib/audio/soundEffects';
import TopicQuickNavigator from '@/components/pedagogy/TopicQuickNavigator';
import TopicFormulaDrawerModal from '@/components/pedagogy/TopicFormulaDrawerModal';
import FloatingStudyCompanionHUD from '@/components/pedagogy/FloatingStudyCompanionHUD';
import TopicInteractiveMicroQuiz from '@/components/pedagogy/TopicInteractiveMicroQuiz';
import TopicScratchpadNotes from '@/components/pedagogy/TopicScratchpadNotes';
import TopicActiveRecallDrawer from '@/components/pedagogy/TopicActiveRecallDrawer';
import TopicCompletionCelebration from '@/components/pedagogy/TopicCompletionCelebration';
import { ChapterExitCheck, ChapterStart, ChooseMethodTable, HalfWorkedExample } from '@/components/pedagogy/ChapterPathBlocks';
import type { ChapterPath } from '@/data/chapterPath';
import ConceptFigure from '@/components/pedagogy/ConceptFigure';
import CurriculumAlignmentPanel, { ConceptOutlineChips } from '@/components/pedagogy/CurriculumAlignmentPanel';
import TopicVideoStoryboardPanel from '@/components/pedagogy/TopicVideoStoryboardPanel';
import RealLifeVariationsPanel from '@/components/pedagogy/RealLifeVariationsPanel';
import TopicProgressiveHintDeck from '@/components/pedagogy/TopicProgressiveHintDeck';
import { groupVisualsByConcept, type ConceptVisual } from '@/data/conceptVisuals';
import {
  IconPerspective,
  IconDraftingTools,
  IconFastFormula,
  IconExamLicense,
  IconFieldSafety,
  ArchitecturalSubjectIcon,
} from '@/components/ui/ArchitecturalIcons';

interface TopicPageLayoutProps {
  subject: SubjectData;
  topic: TopicContent;
  mappedExamQuestions: MappedExamQuestion[];
  teachingEntries?: TeachingEntry[];
  /** 學習流程：目標、起點檢查、題型判斷、半成品例題、離章檢核 */
  chapterPath: ChapterPath;
  /** 依觀念掛載的圖解／圖表（由 server page 從 data/conceptVisuals 取出，避免整包進 client bundle） */
  conceptVisuals?: ConceptVisual[];
  scenario?: ReactNode;
}

export interface MappedExamQuestion {
  id: string;
  subject?: string;
  topic?: string;
  lessonRoute?: string | null;
  sourceLabel?: string;
  sourceUrl?: string;
  year?: number;
  questionNo?: number;
  excerpt: string;
  figureImage?: string | null;
  figureCaption?: string;
  visualData?: VisualFigureData;
  answer: string;
  options?: Partial<Record<'A' | 'B' | 'C' | 'D', string>>;
  teaching?: ExamTeachingCase;
  passage?: string | null;
  groupId?: string | null;
  groupTitle?: string | null;
  needsOriginal?: boolean;
}

/** 一個解題步驟：做法在上，理由（作者手寫或平衡／單位檢核）以小字接在下方。 */
function SolutionStep({ step }: { step: string }) {
  const [move, why] = step.split('｜為什麼：');
  return (
    <>
      <MathText content={move} />
      {why ? (
        <div className="mt-0.5 border-l-2 border-blue-200 pl-2.5 text-[0.92em] text-slate-500 dark:border-blue-900 dark:text-slate-400">
          <MathText content={`為什麼：${why}`} />
        </div>
      ) : null}
    </>
  );
}

const COLUMN_BADGE_MAP = {
  concept: {
    label: '理解',
    cls: 'bg-blue-100/80 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800',
  },
  fact: {
    label: '記憶',
    cls: 'bg-amber-100/80 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
  },
  procedure: {
    label: '操作',
    cls: 'bg-teal-100/80 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800',
  },
} as const;

function StageHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="border-b-2 border-slate-900 pb-2 font-serif text-2xl font-bold text-slate-900 dark:border-slate-200 dark:text-white">
      {children}
    </h2>
  );
}

export default function TopicPageLayout({
  subject,
  topic,
  mappedExamQuestions,
  teachingEntries = [],
  chapterPath,
  conceptVisuals = [],
  scenario,
}: TopicPageLayoutProps) {
  const visualsByConcept = groupVisualsByConcept(
    topic.concepts.map((concept) => concept.heading),
    conceptVisuals
  );
  const currentIndex = subject.topics.findIndex((item) => item.slug === topic.slug);
  const prevTopic = currentIndex > 0 ? subject.topics[currentIndex - 1] : null;
  const nextTopic = currentIndex < subject.topics.length - 1 ? subject.topics[currentIndex + 1] : null;
  const visualConcept = topic.concepts.find((concept) => concept.formula) ?? topic.concepts[0];
  const visualSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/learning-visuals/${subject.slug}/${topic.slug}.webp`;
  const practices = topic.practices?.length ? topic.practices : topic.practice ? [topic.practice] : [];
  const masteryQuestionCount = new Set([
    ...(topic.worked_examples ?? []).map((item) => item.question),
    ...practices.map((item) => item.question),
  ]).size;
  const learningSources = getLearningSources(subject.slug).filter((source) => source.kind !== '教學設計依據');
  const conceptTableCount = topic.concepts.filter((concept) => concept.table).length;
  const printableQuestionCount =
    (topic.worked_examples?.length ?? 0) + practices.length + mappedExamQuestions.length;
  const isExamSubject = [
    'mechanics',
    'materials',
    'surveying',
    'drafting',
    'chinese',
    'english',
    'math-c',
  ].includes(subject.slug);
  const coverage = useMemo(
    () =>
      [111, 112, 113, 114, 115].map((year) => ({
        year,
        count: mappedExamQuestions.filter((question) => question.year === year).length,
      })),
    [mappedExamQuestions]
  );
  const writtenSubject =
    subject.slug === 'chinese' && topic.slug === 'writing-expression'
      ? 'chinese'
      : subject.slug === 'english' && topic.slug === 'translation-writing'
        ? 'english'
        : null;
  const primaryAxiom = useMemo(() => getSubjectAxioms(subject.slug).axioms[0], [subject.slug]);

  const { soundEnabled } = useGamificationStore();

  // Three-Engine Store (Question-Book)
  const { addQuestionBookEntry, questionBook } = useThreeEngineStore();

  // Exam Questions Interactive Answer State
  const [selectedExamAnswers, setSelectedExamAnswers] = useState<Record<string, string>>({});
  const [visibleExamQuestionCount, setVisibleExamQuestionCount] = useState(5);
  const recordedExamIds = useRef(new Set<string>());

  // Concept Progress Checkbox State & Interactive Concept Filter
  const [completedConcepts, setCompletedConcepts] = useState<Record<number, boolean>>({});
  const [conceptFilter, setConceptFilter] = useState<'all' | 'concept' | 'fact' | 'procedure' | 'boost' | 'unchecked'>('all');
  const [copiedFormulaIndex, setCopiedFormulaIndex] = useState<number | null>(null);
  const [addedQBookIdx, setAddedQBookIdx] = useState<Record<number, boolean>>({});

  const conceptFilterStats = useMemo(() => {
    let concept = 0;
    let fact = 0;
    let procedure = 0;
    let boost = 0;
    let unchecked = 0;
    topic.concepts.forEach((item, idx) => {
      const col = classifyConceptColumn(item);
      if (col === 'concept') concept++;
      else if (col === 'fact') fact++;
      else procedure++;
      if (item.boost) boost++;
      if (!completedConcepts[idx]) unchecked++;
    });
    return { total: topic.concepts.length, concept, fact, procedure, boost, unchecked };
  }, [topic.concepts, completedConcepts]);

  const filteredConceptEntries = useMemo(
    () =>
      topic.concepts
        .map((concept, index) => ({ concept, index, columnType: classifyConceptColumn(concept) }))
        .filter(({ concept, index, columnType }) => {
          if (conceptFilter === 'all') return true;
          if (conceptFilter === 'boost') return !!concept.boost;
          if (conceptFilter === 'unchecked') return !completedConcepts[index];
          return columnType === conceptFilter;
        }),
    [topic.concepts, conceptFilter, completedConcepts]
  );

  // High-Res Image Lightbox State
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const interestImageButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseButtonRef = useRef<HTMLButtonElement>(null);

  // Quick Drawers
  const [isFormulaDrawerOpen, setIsFormulaDrawerOpen] = useState(false);
  const [isRecallDrawerOpen, setIsRecallDrawerOpen] = useState(false);

  const speechSummaryText = useMemo(() => {
    const conceptTexts = topic.concepts.map((c) => `${c.heading}：${c.body.slice(0, 80)}`).join('。');
    return `章節：${topic.title}。${topic.desc}。核心觀念重點：${conceptTexts}`;
  }, [topic.title, topic.desc, topic.concepts]);

  // Worked Example & Practice Toggle State
  const [showSolutionSteps, setShowSolutionSteps] = useState<Record<number, boolean>>({});
  const [showPracticeAnswers, setShowPracticeAnswers] = useState<Record<number, boolean>>({});
  const [showPracticeHints, setShowPracticeHints] = useState<Record<number, boolean>>({});
  const [practiceSelfEval, setPracticeSelfEval] = useState<Record<number, 'mastered' | 'review'>>({});

  // Zen Mode & Learning Modes
  const [isZenMode, setIsZenMode] = useState(false);
  const [learningMode, setLearningMode] = useState<'standard' | 'fast' | 'zen'>('standard');
  const [isMistakeNotebookOpen, setIsMistakeNotebookOpen] = useState(false);

  // Student store integration
  const {
    mistakeCards,
    addMistakeCard,
    updateAccuracy,
    topicConceptProgress,
    toggleConceptProgress: storeToggleConceptProgress,
    highlightedConcepts,
    toggleConceptHighlight: storeToggleConceptHighlight,
    recordTopicVisit,
  } = useStudentStore();

  const topicRoute = `/subjects/${subject.slug}/${topic.slug}`;

  // Record visit for Alfred-Effect "Continue Learning" personalization
  useEffect(() => {
    recordTopicVisit(topicRoute);
  }, [recordTopicVisit, topicRoute]);

  // Theme & Reader Ergonomics
  const { theme, fontSize, setFontSize, toggleTheme, readingWidth, setReadingWidth } = useTheme();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTagTopicMistake = (q: MappedExamQuestion, reason: MistakeReason) => {
    const walkthrough = buildExamWalkthrough(q, topic);
    addMistakeCard({
      id: q.id,
      prompt: q.excerpt,
      correction: `【官方標準解答 ${q.answer}】${walkthrough.correct}`,
      reason,
      subject: subject.title,
      topic: topic.title,
      userChoice: selectedExamAnswers[q.id] || '未填',
      correctAnswer: q.answer,
      lessonRoute: topicRoute,
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const savedList = topicConceptProgress?.[topicRoute] || [];
      if (savedList.length > 0) {
        const map: Record<number, boolean> = {};
        savedList.forEach((idx) => {
          map[idx] = true;
        });
        setCompletedConcepts(map);
      } else {
        try {
          const saved = localStorage.getItem(`progress_${subject.slug}_${topic.slug}`);
          if (saved) setCompletedConcepts(JSON.parse(saved));
        } catch {
          // ignore
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [subject.slug, topic.slug, topicRoute, topicConceptProgress]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const interestImageButton = interestImageButtonRef.current;
    const focusTimer = window.setTimeout(() => lightboxCloseButtonRef.current?.focus(), 0);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsLightboxOpen(false);
      if (event.key === 'Tab') {
        event.preventDefault();
        lightboxCloseButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      interestImageButton?.focus();
    };
  }, [isLightboxOpen]);

  const toggleConceptProgress = (index: number) => {
    const isNowChecked = storeToggleConceptProgress(topicRoute, index);
    const next = { ...completedConcepts, [index]: isNowChecked };
    setCompletedConcepts(next);
    if (isNowChecked && soundEnabled) {
      soundEngine.playCorrectChime();
    }
    try {
      localStorage.setItem(`progress_${subject.slug}_${topic.slug}`, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const [highlightedMap, setHighlightedMap] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      const savedList = highlightedConcepts?.[topicRoute] || [];
      const map: Record<number, boolean> = {};
      savedList.forEach((idx) => {
        map[idx] = true;
      });
      setHighlightedMap(map);
    }, 0);
    return () => clearTimeout(timer);
  }, [topicRoute, highlightedConcepts]);

  const toggleConceptHighlightAction = (index: number) => {
    const isNowHighlighted = storeToggleConceptHighlight(topicRoute, index);
    setHighlightedMap((prev) => ({ ...prev, [index]: isNowHighlighted }));
    if (soundEnabled) soundEngine.playClickBeep();
  };

  const handleTurnIntoQuestionCard = (index: number) => {
    const concept = topic.concepts[index];
    if (!concept) return;
    addQuestionBookEntry({
      topicRoute,
      topicTitle: topic.title,
      subjectTitle: subject.title,
      question: `不看課本，請說明「${concept.heading}」的核心規則、適用條件或公式？`,
      keyCue: concept.formula
        ? `${concept.formula} — ${concept.body.slice(0, 110)}`
        : concept.body.slice(0, 150),
    });
    setAddedQBookIdx((prev) => ({ ...prev, [index]: true }));
    if (soundEnabled) soundEngine.playClickBeep();
  };

  const highlightedCount = Object.values(highlightedMap).filter(Boolean).length;
  const completedCount = Object.values(completedConcepts).filter(Boolean).length;
  const progressPercent =
    topic.concepts.length > 0 ? Math.round((completedCount / topic.concepts.length) * 100) : 0;

  const handleCopyFormula = async (formulaText: string, index: number) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formulaText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = formulaText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        textarea.remove();
        if (!copied) throw new Error('copy command failed');
      }
      setCopiedFormulaIndex(index);
      window.setTimeout(() => setCopiedFormulaIndex(null), 2000);
    } catch {
      setCopiedFormulaIndex(null);
    }
  };

  const toggleSteps = (index: number) => {
    setShowSolutionSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const realLifeGuide = getTopicRealLifeGuide(subject.slug, topic.slug);
  const interestHook = getTopicInterestHook({
    subjectSlug: subject.slug,
    topicSlug: topic.slug,
    topicTitle: topic.title,
    topicDescription: topic.desc,
    visualConceptHeading: visualConcept.heading,
    realLifeGuide,
  });
  const { keyQuestionTypes, killerTrick } = getTopicDeepKnowledge(subject.slug, topic.slug).examTrend;
  const isFastReview = learningMode === 'fast';

  return (
    <div
      className={`transition-colors duration-500 bg-blueprint-subtle min-h-screen ${
        isZenMode ? 'bg-paper-50 dark:bg-slate-950' : ''
      }`}
    >
      {/* Top Reading Scroll Progress Bar */}
      <div
        className="reading-progress-bar print:hidden"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="章節閱讀進度條"
      />

      {/* Zen Toggle Pill (Only visible when Zen Mode is active, avoids overlapping HUD) */}
      {isZenMode && (
        <div className="print:hidden fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsZenMode(false)}
            className="flex h-11 items-center gap-2 rounded-full bg-slate-900 px-4 text-xs font-bold text-white shadow-xl dark:bg-slate-100 dark:text-slate-900 cursor-pointer"
          >
            👁️ 退出禪意專注模式
          </button>
        </div>
      )}

      <article
        className={`lesson-reader mx-auto space-y-12 px-4 py-8 sm:px-6 sm:py-12 text-lg leading-[1.8] text-slate-800 dark:text-slate-200 tracking-wide transition-all duration-300 ${
          readingWidth === 'full'
            ? 'max-w-[96rem] px-4 sm:px-8 lg:px-12'
            : readingWidth === 'wide'
              ? 'max-w-6xl'
              : 'max-w-3xl'
        }`}
      >
        {/* Print-only A4 handout cover strip */}
        <PrintHandoutCover
          subjectTitle={subject.title}
          subjectCategory={subject.category}
          chapterNo={currentIndex + 1}
          totalChapters={subject.topics.length}
          topicTitle={topic.title}
          topicDesc={topic.desc}
          conceptCount={topic.concepts.length}
          tableCount={conceptTableCount}
          questionCount={printableQuestionCount}
          examQuestionCount={isExamSubject ? mappedExamQuestions.length : undefined}
        />

        {/* ══════════════════════════════════════════════════════
            HEADER
            ══════════════════════════════════════════════════════ */}
        <header
          className={`space-y-5 zen-mode-transition ${
            isZenMode ? 'zen-hidden h-0 overflow-hidden !my-0' : ''
          }`}
        >
          <nav
            className="mobile-scroll flex items-center gap-2 overflow-x-auto whitespace-nowrap text-xs font-mono text-slate-500 dark:text-slate-400"
            aria-label="麵包屑導覽"
          >
            <Link href="/workbench" className="hover:text-teal-700 dark:hover:text-teal-300 hover:underline">
              學習中樞
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/curriculum" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">
              課程地圖
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`/subjects/${subject.slug}`} className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">
              {subject.title}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-slate-900 dark:text-white">第 {currentIndex + 1} 章</span>
          </nav>

          <div className="space-y-4">
            <div className="print:hidden flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-600/10 px-3 py-0.5 text-xs font-mono font-bold text-blue-700 dark:text-blue-300 border border-blue-600/20">
                {subject.category}
              </span>
              {topic.gradeLevel && (
                <span className="rounded-full bg-indigo-600/10 px-2.5 py-0.5 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-600/20">
                  高{topic.gradeLevel === 10 ? '一' : topic.gradeLevel === 11 ? '二' : '三'}
                  {topic.semester === 1 ? '上' : topic.semester === 2 ? '下' : ''}課綱配當
                </span>
              )}
              <span className="rounded-full bg-emerald-600/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border border-emerald-600/20">
                {isExamSubject && topic.concepts.some((concept) => concept.outlineRefs?.length)
                  ? '116 統測大綱對照'
                  : '課內與實作學習'}
              </span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-mono text-slate-600 dark:text-slate-400">
                約 {topic.estimatedMinutes ?? 25} 分鐘
              </span>
              <PrintControls compact />
            </div>

            <div className="flex items-start gap-4 pt-1">
              <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40 shrink-0 mt-1">
                <ArchitecturalSubjectIcon slug={subject.slug} size={28} strokeWidth={1.75} />
              </div>
              <div>
                <h1 className="print:hidden font-serif text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl">
                  {topic.title}
                </h1>
                <p className="print:hidden max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-400 mt-2">
                  {interestHook.topicSummary}
                </p>
              </div>
            </div>

            <TopicQuickNavigator
              subject={subject}
              topic={topic}
              currentIndex={currentIndex}
              totalConcepts={topic.concepts.length}
              completedConceptsCount={completedCount}
              learningMode={learningMode}
              setLearningMode={setLearningMode}
              isZenMode={isZenMode}
              setIsZenMode={setIsZenMode}
              onOpenFormulaDrawer={() => setIsFormulaDrawerOpen(true)}
              onOpenMistakeNotebook={() => setIsMistakeNotebookOpen(true)}
              formulaCount={topic.concepts.filter((c) => Boolean(c.formula)).length}
            />

            <FloatingStudyCompanionHUD
              topicTitle={topic.title}
              onOpenFormulaDrawer={() => setIsFormulaDrawerOpen(true)}
              onOpenRecallDrawer={() => setIsRecallDrawerOpen(true)}
              speechText={speechSummaryText}
              totalConcepts={topic.concepts.length}
              completedConceptsCount={completedCount}
              highlightedConceptsCount={highlightedCount}
            />

            {subject.slug === 'english' && (
              <div className="print:hidden">
                <EnglishAudioHub topic={topic} />
              </div>
            )}
          </div>
        </header>
        <ChapterStart path={chapterPath} prerequisites={topic.step0Prerequisites} />

        {/* ══════════════════════════════════════════════════════
            STAGE 1: INTUITION, CONTEXT & VISUAL ANCHOR
            ══════════════════════════════════════════════════════ */}
        <div id="stage-intuition" className="scroll-mt-24 space-y-6">
          <StageHeading>一、先看懂現象</StageHeading>

          {/* Scenario Challenge & Closed-Book Recall */}
          {scenario}
          <SiteCheck subject={subject.slug} topic={topic.slug} />

          {/* Route-Specific Interest Hook & Visual Illustration */}
          <section
            id="interest-hook"
            data-topic-interest-hook={`${subject.slug}/${topic.slug}`}
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-amber-50/70 shadow-sm dark:border-blue-900/60 dark:from-blue-950/45 dark:via-slate-900 dark:to-amber-950/20"
            aria-labelledby="interest-hook-title"
          >
            <div className="grid lg:grid-cols-2">
              <div className="min-w-0 space-y-4 p-5 pb-4 sm:p-7 sm:pb-5 lg:col-start-1 lg:row-start-1 lg:p-8 lg:pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
                    先別急著背
                  </span>
                  <span className="rounded-full border border-blue-200 bg-white/85 px-3 py-1 text-[11px] font-bold text-blue-800 dark:border-blue-800 dark:bg-slate-900/75 dark:text-blue-200">
                    {interestHook.badge}
                  </span>
                </div>

                <div className="space-y-3">
                  <h2
                    id="interest-hook-title"
                    className="font-serif text-2xl font-bold leading-tight text-slate-950 dark:text-white sm:text-3xl"
                  >
                    {interestHook.headline}
                  </h2>
                  <p
                    data-interest-lead
                    className="text-sm font-medium leading-7 text-slate-700 dark:text-slate-300 sm:text-base"
                  >
                    {interestHook.lead}
                  </p>
                </div>
              </div>

              <figure
                id="observable"
                className="group flex min-w-0 scroll-mt-24 flex-col border-y border-blue-100 bg-white/80 dark:border-blue-950 dark:bg-slate-950/70 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-b-0 lg:border-l lg:border-r-0 lg:border-t-0"
              >
                <button
                  ref={interestImageButtonRef}
                  type="button"
                  className="relative block aspect-[4/3] w-full flex-1 cursor-zoom-in overflow-hidden bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-600 dark:bg-slate-950 lg:min-h-[26rem]"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label={`放大檢視${topic.title}的知識點插圖`}
                  aria-describedby="interest-hook-figure-caption"
                >
                  <Image
                    src={visualSrc}
                    alt={interestHook.imageAlt}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                    width={960}
                    height={720}
                    priority
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/80 px-3 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md">
                    🔍 點圖放大
                  </span>
                </button>
                <figcaption
                  id="interest-hook-figure-caption"
                  className="border-t border-slate-200 bg-white/90 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <p className="text-[11px] font-bold uppercase tracking-widest text-blue-700 dark:text-blue-300">
                    圖解
                  </p>
                  <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-400">
                    {interestHook.imageCaption}
                  </p>
                </figcaption>
              </figure>

              <div className="min-w-0 space-y-4 px-5 pb-5 sm:px-7 sm:pb-7 lg:col-start-1 lg:row-start-2 lg:px-8 lg:pb-8">
                <div id="exam-focus" className="grid scroll-mt-24 gap-3 sm:grid-cols-2">
                  <article className="rounded-2xl border border-blue-200/80 bg-white/90 p-4 dark:border-blue-900/70 dark:bg-slate-900/80">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-blue-800 dark:text-blue-200">
                      <span aria-hidden="true">🎯</span> 這個知識點為什麼重要？
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                      {interestHook.importance}
                    </p>
                  </article>

                  <article className="rounded-2xl border border-emerald-200/80 bg-white/90 p-4 dark:border-emerald-900/70 dark:bg-slate-900/80">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-200">
                      <span aria-hidden="true">🏙️</span> 離開考卷，會在哪裡用到？
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                      {interestHook.application}
                    </p>
                  </article>
                </div>

                {!isFastReview && (
                  <aside
                    className={`rounded-2xl border border-amber-200 bg-amber-100/70 p-4 dark:border-amber-900/70 dark:bg-amber-950/35 zen-mode-transition ${
                      isZenMode ? 'zen-hidden h-0 overflow-hidden p-0 border-none' : ''
                    }`}
                    aria-label="本章輕鬆記憶梗"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      幫助記憶
                    </p>
                    <p className="mt-2 text-sm leading-6 text-amber-950 dark:text-amber-100">
                      {interestHook.hook}
                    </p>
                  </aside>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-blue-100 bg-blue-50/65 px-5 py-4 text-sm leading-6 text-slate-700 dark:border-blue-950 dark:bg-blue-950/20 dark:text-slate-300 sm:px-7 lg:px-8">
              <span className="mt-0.5 shrink-0" aria-hidden="true">🧩</span>
              <div className="space-y-2 flex-1">
                <p>
                  <strong className="text-slate-900 dark:text-white">其實你不是從零開始：</strong>{' '}
                  {interestHook.bridge}
                </p>
                {subject.slug === 'english' && (
                  <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
                    <span className="text-slate-400 font-bold text-[11px]">先備微課直達：</span>
                    <Link
                      href="/prerequisites/english/vocab-1200"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 font-bold border border-blue-200 dark:border-blue-800 transition-colors"
                    >
                      ✓ 基礎 1200 字彙 ↗
                    </Link>
                    <Link
                      href="/prerequisites/english/basic-tenses-passive"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 font-bold border border-indigo-200 dark:border-indigo-800 transition-colors"
                    >
                      ✓ 基本時態與被動 ↗
                    </Link>
                    <Link
                      href="/prerequisites/english/complex-sentences"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200 font-bold border border-purple-200 dark:border-purple-800 transition-colors"
                    >
                      ✓ 主從複合句型 ↗
                    </Link>
                    <Link
                      href="/prerequisites"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]"
                    >
                      先備跳板中心 ↗
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Chapter Learning Progress Bar */}
          <div className="print:hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                已核對觀念：{completedCount} / {topic.concepts.length}
              </span>
              <span className="font-bold text-blue-600 dark:text-blue-400">{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Sticky Cognitive Stage Navigation & Ergonomic Reader Bar */}
          <div className="print:hidden sticky top-16 z-30 -mx-2 px-3 py-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 border-y border-slate-200 dark:border-slate-800 text-xs font-mono shadow-xs">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
              {[
                { id: 'stage-intuition', label: '現象', icon: IconPerspective },
                { id: 'principles', label: '觀念', icon: IconDraftingTools },
                { id: 'worked', label: '示範', icon: IconFastFormula },
                { id: 'practice', label: '練習', icon: IconExamLicense },
                ...(mappedExamQuestions.length ? [{ id: 'exam-questions-section', label: '真題', icon: IconExamLicense }] : []),
                { id: 'exit-check', label: '離章檢核', icon: IconFieldSafety },
              ].map((stage) => {
                const StageIcon = stage.icon;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => jumpTo(stage.id)}
                    className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 font-bold text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <StageIcon size={13} className="text-blue-600 dark:text-blue-400" />
                    <span>{stage.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <div className="hidden lg:flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setReadingWidth('standard')}
                  className={`px-2 py-0.5 rounded-md cursor-pointer ${
                    readingWidth === 'standard'
                      ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  標準
                </button>
                <button
                  type="button"
                  onClick={() => setReadingWidth('wide')}
                  className={`px-2 py-0.5 rounded-md cursor-pointer ${
                    readingWidth === 'wide'
                      ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  寬幅
                </button>
                <button
                  type="button"
                  onClick={() => setReadingWidth('full')}
                  className={`px-2 py-0.5 rounded-md cursor-pointer flex items-center gap-1 ${
                    readingWidth === 'full'
                      ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Maximize2 className="size-2.5" />
                  <span>全屏</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleTheme()}
                className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[11px] font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                title="切換閱讀色調"
              >
                <span>{theme === 'light' ? '☀️' : theme === 'sepia' ? '🍵' : theme === 'dark' ? '🌙' : '🖤'}</span>
              </button>

              <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    if (fontSize === 'xl') setFontSize('lg');
                    else if (fontSize === 'lg') setFontSize('base');
                    else if (fontSize === 'base') setFontSize('sm');
                  }}
                  disabled={fontSize === 'sm'}
                  className="px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (fontSize === 'sm') setFontSize('base');
                    else if (fontSize === 'base') setFontSize('lg');
                    else if (fontSize === 'lg') setFontSize('xl');
                  }}
                  disabled={fontSize === 'xl'}
                  className="px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
                >
                  A+
                </button>
              </div>

              <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setLearningMode('standard');
                    setIsZenMode(false);
                  }}
                  className={`px-2 py-0.5 rounded-md cursor-pointer ${
                    learningMode === 'standard' && !isZenMode
                      ? 'bg-white dark:bg-slate-700 font-bold text-blue-600 dark:text-blue-400'
                      : 'text-slate-500'
                  }`}
                >
                  循序精熟
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLearningMode('fast');
                    setIsZenMode(false);
                  }}
                  className={`px-2 py-0.5 rounded-md cursor-pointer ${
                    learningMode === 'fast'
                      ? 'bg-white dark:bg-slate-700 font-bold text-amber-600 dark:text-amber-400'
                      : 'text-slate-500'
                  }`}
                  title="減法速查模式：隱藏次要鋪陳，聚焦核心公式、陷阱與真題"
                >
                  ⚡速查
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsMistakeNotebookOpen(true)}
                className="flex items-center gap-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 px-2 py-1 text-[11px] font-bold text-rose-700 dark:text-rose-300 cursor-pointer"
              >
                <Flame className="size-3 text-rose-500 fill-current" />
                <span>錯題 ({mistakeCards.length})</span>
              </button>
            </div>
          </div>

          {/* Chapter Exclusive Infographic & Interactive Sandbox (Play-First Intuition) */}
          <TopicInfographicCard subjectSlug={subject.slug} topicSlug={topic.slug} />

          <section className="lesson-deferred-section space-y-4" aria-label="互動式幾何與力學模擬器">
            <InteractiveVisualizer subjectSlug={subject.slug} topicSlug={topic.slug} />
          </section>
        </div>

        {/* Lightbox Modal */}
        {isLightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setIsLightboxOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="interest-lightbox-title"
              className="relative max-h-[90vh] max-w-[90vw] overflow-hidden rounded-2xl bg-white p-3 shadow-2xl dark:bg-slate-900"
              onClick={(event) => event.stopPropagation()}
            >
              <h2 id="interest-lightbox-title" className="sr-only">
                {topic.title}知識點插圖放大檢視
              </h2>
              <button
                ref={lightboxCloseButtonRef}
                type="button"
                aria-label={`關閉${topic.title}插圖放大檢視`}
                className="absolute top-4 right-4 z-10 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-black/90 transition-colors cursor-pointer"
                onClick={() => setIsLightboxOpen(false)}
              >
                ✕ 關閉
              </button>
              <Image
                src={visualSrc}
                alt={`${interestHook.imageAlt}（高清放大）`}
                className="max-h-[85vh] w-auto object-contain rounded-lg"
                width={1200}
                height={900}
              />
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════
            STAGE 2: CORE CONCEPTS WITH 3-COLUMN METALEARNING TAGS
            (Elevated right after intuition — zero bloat before principles!)
            ══════════════════════════════════════════════════════ */}
        <div id="stage-concepts" className="scroll-mt-24 space-y-3 pt-4">
          <StageHeading>二、核心觀念</StageHeading>
        </div>

        <div id="principles" className="lesson-deferred-section scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">按「轉問題卡」可把觀念存進問題筆記本，之後遮住答案複習。</p>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
              <span className="rounded-full bg-blue-50 dark:bg-sky-950/60 border border-blue-200 dark:border-sky-800 px-2.5 py-0.5 font-bold text-blue-700 dark:text-sky-300">
                📐 圖解 {conceptVisuals.filter((v) => v.kind === 'diagram').length}
              </span>
              <span className="rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2.5 py-0.5 font-bold text-teal-700 dark:text-teal-300">
                📈 圖表 {conceptVisuals.filter((v) => v.kind === 'chart').length}
              </span>
              <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2.5 py-0.5 font-bold text-indigo-700 dark:text-indigo-300">
                📊 表格 {conceptTableCount + conceptVisuals.filter((v) => v.kind === 'table' || (v.kind === 'chart' && v.table)).length}
              </span>
            </div>
          </div>

          {/* Interactive Concept Filter Bar (SSR renders all concepts by default) */}
          <div
            className="print:hidden flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 p-2 text-xs font-mono"
            role="toolbar"
            aria-label="核心觀念分類篩選"
          >
            <span className="px-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">快速篩選：</span>
            {[
              { id: 'all' as const, label: `全部 (${conceptFilterStats.total})` },
              { id: 'concept' as const, label: `理解 (${conceptFilterStats.concept})` },
              { id: 'fact' as const, label: `記憶 (${conceptFilterStats.fact})` },
              { id: 'procedure' as const, label: `操作 (${conceptFilterStats.procedure})` },
              { id: 'boost' as const, label: `頂標加值 (${conceptFilterStats.boost})` },
              { id: 'unchecked' as const, label: `尚未核對 (${conceptFilterStats.unchecked})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={conceptFilter === tab.id}
                onClick={() => setConceptFilter(tab.id)}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  conceptFilter === tab.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredConceptEntries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-6 text-center space-y-2">
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {conceptFilter === 'unchecked' ? '本章觀念都已核對。' : '此分類目前沒有對應的觀念卡片。'}
              </p>
              <button
                type="button"
                onClick={() => setConceptFilter('all')}
                className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700 transition cursor-pointer"
              >
                顯示全部 {topic.concepts.length} 則觀念
              </button>
            </div>
          ) : null}

          {filteredConceptEntries.map(({ concept, index, columnType }) => {
            const isChecked = !!completedConcepts[index];
            const isHighlighted = !!highlightedMap[index];
            const attachedVisuals = visualsByConcept[index] ?? [];
            const columnMeta = COLUMN_BADGE_MAP[columnType];
            const isInQBook =
              addedQBookIdx[index] ||
              questionBook.some((q) => q.topicRoute === topicRoute && q.question.includes(concept.heading));

            return (
              <section
                key={concept.heading}
                id={`concept-${index}`}
                className={`scroll-mt-24 space-y-5 rounded-2xl border transition-all duration-200 p-5 sm:p-7 relative ${
                  isHighlighted
                    ? 'border-amber-400/90 dark:border-amber-600/80 ring-2 ring-amber-400/30 bg-amber-50/20 dark:bg-amber-950/20 shadow-md'
                    : isChecked
                      ? 'border-emerald-300 bg-emerald-50/25 dark:border-emerald-800/80 dark:bg-emerald-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className="flex size-8 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white shadow-xs"
                      style={{ backgroundColor: `var(--color-${subject.color})` }}
                    >
                      {index + 1}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${columnMeta.cls}`}>
                          {columnMeta.label}
                        </span>
                        {concept.boost && <span className="boost-badge">頂標加值</span>}
                        {isChecked && (
                          <span className="rounded bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-200">
                            ✓ 已理解
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-1">
                        {concept.heading}
                      </h3>
                      <div className="mt-1.5">
                        <ConceptOutlineChips subjectSlug={subject.slug} refs={concept.outlineRefs} />
                      </div>
                    </div>
                  </div>

                  <div className="print:hidden flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleTurnIntoQuestionCard(index)}
                      title="將此觀念轉為問題筆記本卡片，以閉卷主動提取取代被動抄寫"
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                        isInQBook
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100'
                      }`}
                    >
                      {isInQBook ? <Check className="size-3.5" /> : <BookPlus className="size-3.5" />}
                      <span className="hidden sm:inline">{isInQBook ? '已入問題本' : '轉問題卡'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleConceptHighlightAction(index)}
                      title={isHighlighted ? '取消重點標記' : '標記為卡關重點'}
                      className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                        isHighlighted
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      <Sparkles className="size-3.5" />
                      <span className="hidden sm:inline">{isHighlighted ? '已標重點' : '標重點'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleConceptProgress(index)}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:bg-emerald-50'
                      }`}
                    >
                      {isChecked ? '✓ 已理解' : '標記理解'}
                    </button>
                  </div>
                </div>

                {/* Concept Body */}
                <div className="concept-body whitespace-pre-line text-[15px] sm:text-[15.5px] leading-[1.8] text-slate-700 dark:text-slate-300 border-l-2 border-slate-200 dark:border-slate-800 pl-4 py-0.5">
                  <MathText content={concept.body} />
                </div>

                {concept.keyCards?.length ? (
                  <ul className="key-cards" aria-label={`${concept.heading} 速記卡`}>
                    {concept.keyCards.map((card, cardIndex) => (
                      <li key={card.label} className={`key-card key-card--${(cardIndex % 4) + 1}`}>
                        <span className="key-card__label">{card.label}</span>
                        <span className="key-card__value">
                          <MathText content={card.value} />
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {attachedVisuals.length ? (
                  <div className="concept-figures space-y-4">
                    {attachedVisuals.map((visual, visualIndex) => (
                      <ConceptFigure
                        key={visual.title}
                        visual={visual}
                        figureNumber={`${index + 1}-${visualIndex + 1}`}
                      />
                    ))}
                  </div>
                ) : null}

                {concept.steps?.length ? (
                  <div className="concept-steps space-y-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-4 sm:p-5">
                    <p className="text-sm font-bold text-teal-700 dark:text-teal-300">步驟</p>
                    <ol className="space-y-2.5">
                      {concept.steps.map((step, stepIndex) => (
                        <li
                          key={step}
                          className="flex gap-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200 bg-white/70 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800/60"
                        >
                          <span
                            className="font-mono font-bold shrink-0 text-xs mt-0.5"
                            style={{ color: `var(--color-${subject.color})` }}
                          >
                            {stepIndex + 1}.
                          </span>
                          <span className="flex-1">
                            <MathText content={step} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}

                {concept.formula ? (
                  <div
                    className="relative space-y-3 rounded-r-xl border-l-4 bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-5 shadow-xs"
                    style={{ borderColor: `var(--color-${subject.color})` }}
                    role="note"
                    aria-label="公式與使用提醒"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        公式
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyFormula(concept.formula!, index)}
                        className="flex items-center gap-1 rounded-md bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-mono text-slate-700 dark:text-slate-300 hover:bg-blue-50 cursor-pointer"
                      >
                        {copiedFormulaIndex === index ? '已複製' : '複製'}
                      </button>
                    </div>
                    <div className="mobile-scroll overflow-x-auto whitespace-pre-line font-mono text-base leading-relaxed text-slate-900 dark:text-white font-bold sm:text-lg">
                      <MathText content={concept.formula} />
                    </div>
                  </div>
                ) : null}

                {concept.table ? (
                  <div
                    className="concept-table rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs overflow-hidden"
                    role="region"
                    aria-label={`${concept.heading}重點整理表`}
                  >
                    <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-xs">
                      <span className="font-bold text-indigo-700 dark:text-indigo-300">整理表</span>
                      <span className="print:hidden hidden sm:inline text-slate-500">可左右滑動</span>
                    </div>
                    <div className="mobile-scroll overflow-x-auto" tabIndex={0}>
                      <table className="min-w-[42rem] w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="bg-slate-100/70 dark:bg-slate-800/60">
                            {concept.table.headers.map((header) => (
                              <th
                                key={header}
                                className="border-b border-slate-200 dark:border-slate-700 px-4 py-3 font-bold text-slate-900 dark:text-white"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {concept.table.rows.map((row, rowIndex) => (
                            <tr
                              key={rowIndex}
                              className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 odd:bg-transparent even:bg-slate-50/40 dark:even:bg-slate-800/20"
                            >
                              {row.map((cell, cellIndex) => (
                                <td
                                  key={cellIndex}
                                  className="whitespace-pre-line px-4 py-3 leading-relaxed text-slate-700 dark:text-slate-300"
                                >
                                  <MathText content={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : null}

                {concept.diagram ? (
                  <div className="concept-diagram rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold font-mono text-indigo-700 dark:text-indigo-300">
                        📐 {concept.diagram.title}
                      </span>
                      {concept.diagram.caption && (
                        <span className="text-slate-500 text-[11px] font-mono">{concept.diagram.caption}</span>
                      )}
                    </div>
                    {concept.diagram.svg && (
                      <div
                        className="w-full overflow-hidden rounded-lg bg-white dark:bg-slate-950 p-2 border border-slate-200/80 dark:border-slate-800/80"
                        dangerouslySetInnerHTML={{ __html: concept.diagram.svg }}
                      />
                    )}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>

        {/* Immediate Micro-Quiz Verification right after Concepts */}
        <TopicInteractiveMicroQuiz subject={subject} topic={topic} />

        {/* ══════════════════════════════════════════════════════
            STAGE 3: DIRECT-THEN-DRILL WORKED EXAMPLES, STRUGGLE PROTECTION & TRAPS
            ══════════════════════════════════════════════════════ */}
        <div id="stage-worked-traps" className="scroll-mt-24 space-y-3 pt-4">
          <StageHeading>三、選方法、看示範、避開陷阱</StageHeading>
        </div>

        <div id="traps" className="lesson-deferred-section scroll-mt-24 space-y-6">
          <ChooseMethodTable path={chapterPath} reminder={killerTrick} />
          {topic.fatalTraps && topic.fatalTraps.length > 0 && <FatalTrapXRay traps={topic.fatalTraps} />}
        </div>

        {/* Worked Examples with Struggle-Protection Gate */}
        {topic.worked_examples?.length ? (
          <section
            id="worked"
            className="lesson-deferred-section scroll-mt-24 space-y-4 pt-2"
            aria-labelledby="worked-title"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 id="worked-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  示範例題
                </h2>
                <p className="mt-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  本頁共 {masteryQuestionCount} 題附完整解法。先自己列式，再展開核對。
                </p>
              </div>
              {isExamSubject ? (
                <Link href={`/exams#${subject.slug}`} className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
                  歷屆統測題庫 →
                </Link>
              ) : null}
            </div>

            <div className="space-y-4">
              {topic.worked_examples.map((we, index) => {
                const isStepsShown = !!showSolutionSteps[index];
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/20 dark:bg-blue-950/20 p-5 sm:p-7 space-y-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-bold text-white shadow-2xs">
                        示範 {index + 1}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
                        難度：{we.difficulty}
                      </span>
                    </div>
                    <div className="font-bold leading-relaxed text-slate-900 dark:text-white text-base">
                      <MathText content={we.question} />
                    </div>

                    <div className="print-answer-box" aria-hidden="true" />

                    <div className="print:hidden">
                      <TopicProgressiveHintDeck steps={buildDetailedSolution(we)} />
                    </div>

                    <div className="print:hidden">
                      <StruggleGateButton
                        isRevealed={isStepsShown}
                        onToggle={() => toggleSteps(index)}
                        axiomHint={`${primaryAxiom.title}：${primaryAxiom.law}`}
                        revealLabel="看解題步驟"
                        hideLabel="收合步驟"
                      />
                    </div>

                    <div
                      className={`solution-steps grid transition-[grid-template-rows] duration-300 ease-in-out ${
                        isStepsShown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-3 border-t border-blue-200/60 dark:border-blue-900/40 pt-4 mt-2">
                          <ol className="space-y-2 pl-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            {buildDetailedSolution(we).map((step) => (
                              <li key={step} className="list-decimal">
                                <SolutionStep step={step} />
                              </li>
                            ))}
                          </ol>
                          <div className="rounded-xl bg-blue-100/70 dark:bg-blue-900/40 p-4 text-sm font-bold text-blue-950 dark:text-blue-100 border border-blue-200 dark:border-blue-800">
                            <strong>答案：</strong>
                            <MathText content={we.answer} />
                          </div>
                          {(we.commonMistake || we.eliteShortcut) && (
                            <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
                              {we.commonMistake && (
                                <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                                  <span className="font-bold text-amber-800 dark:text-amber-300 block mb-1">
                                    容易錯的地方：
                                  </span>
                                  <MathText content={we.commonMistake} />
                                </div>
                              )}
                              {we.eliteShortcut && (
                                <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-3 text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">
                                  <span className="font-bold text-indigo-800 dark:text-indigo-300 block mb-1">
                                    更快的算法與驗算：
                                  </span>
                                  <MathText content={we.eliteShortcut} />
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {topic.eliteMentalModels && topic.eliteMentalModels.length > 0 && (
              <div className="pt-2">
                <EliteMentalModel models={topic.eliteMentalModels} topicTitle={topic.title} />
              </div>
            )}
          </section>
        ) : null}

        <HalfWorkedExample path={chapterPath} />

        {/* ══════════════════════════════════════════════════════
            STAGE 4: DIRECTNESS REAL EXAM, EGO-FREE TELEMETRY & FEYNMAN CHECK
            ══════════════════════════════════════════════════════ */}
        <div id="stage-exam-practice" className="scroll-mt-24 space-y-3 pt-4">
          <StageHeading>四、練習與真題</StageHeading>
        </div>

        {teachingEntries.length === 0 && keyQuestionTypes.length > 0 && (
          <section id="exam-type-analysis" className="scroll-mt-24" aria-labelledby="exam-type-analysis-title">
            <h3 id="exam-type-analysis-title" className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              本章常見的練習題型
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-7">
              {keyQuestionTypes.map((type) => (
                <li key={type}>
                  <MathText content={type} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {writtenSubject && <ExamWrittenPractice subject={writtenSubject} />}

        {/* Self Practice with Struggle-Protection Gate */}
        {practices.length ? (
          <section
            id="practice"
            className="lesson-deferred-section scroll-mt-24 space-y-4 pt-2"
            aria-labelledby="practice-title"
          >
            <div>
              <h2 id="practice-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                自我練習（{practices.length} 題）
              </h2>
            </div>

            <div className="space-y-3">
              {practices.map((practice, index) => {
                const isPracticeShown = !!showPracticeAnswers[index];
                const isHintShown = !!showPracticeHints[index];
                const selfStatus = practiceSelfEval[index];
                const effectiveHints = buildPracticeHints(practice);
                return (
                  <div
                    key={index}
                    className={`rounded-2xl border p-5 sm:p-6 shadow-xs transition-colors space-y-3 ${
                      selfStatus === 'mastered'
                        ? 'border-emerald-300 bg-emerald-50/20 dark:border-emerald-800/80 dark:bg-emerald-950/15'
                        : selfStatus === 'review'
                          ? 'border-amber-300 bg-amber-50/20 dark:border-amber-800/80 dark:bg-amber-950/15'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="print-keep font-bold leading-relaxed text-slate-900 dark:text-white flex items-start gap-2.5">
                      <span className="mt-0.5 shrink-0 rounded-md bg-emerald-600 px-2 py-0.5 text-xs text-white font-mono">
                        練習 {index + 1}
                      </span>
                      <div className="flex-1 space-y-2">
                        <MathText content={practice.question} />
                        <div className="print:hidden flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-mono font-normal text-slate-600 dark:text-slate-400">
                            難度：{practice.difficulty}
                          </span>
                          {effectiveHints.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setShowPracticeHints((prev) => ({ ...prev, [index]: !prev[index] }))}
                              className="rounded-md border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:text-amber-300 cursor-pointer"
                            >
                              {isHintShown ? '收合提示' : '先看提示'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {isHintShown && effectiveHints.length > 0 && (
                      <div className="print:hidden rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/25 p-3.5 text-xs space-y-1.5 text-amber-950 dark:text-amber-100">
                        <p className="font-bold text-amber-800 dark:text-amber-300">提示：</p>
                        <ul className="list-disc pl-4 space-y-1">
                          {effectiveHints.map((hint) => (
                            <li key={hint}>
                              <MathText content={hint} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="print:hidden">
                      <StruggleGateButton
                        isRevealed={isPracticeShown}
                        onToggle={() => setShowPracticeAnswers((prev) => ({ ...prev, [index]: !prev[index] }))}
                        axiomHint={`${primaryAxiom.title}：${primaryAxiom.law}`}
                        revealLabel="看解題步驟"
                        hideLabel="收合步驟"
                      />
                    </div>

                    <div className="print-answer-box" aria-hidden="true" />

                    <div
                      className={`solution-steps grid transition-[grid-template-rows] duration-300 ease-in-out ${
                        isPracticeShown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-3 space-y-4 border-t border-slate-200 dark:border-slate-800 pt-4">
                          <ol className="space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            {buildDetailedSolution(practice).map((step) => (
                              <li key={step} className="list-decimal">
                                <SolutionStep step={step} />
                              </li>
                            ))}
                          </ol>
                          <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 p-4 text-sm font-bold text-emerald-950 dark:text-emerald-100">
                            <strong>答案：</strong>
                            <MathText content={practice.answer} />
                          </div>
                          <div className="print:hidden flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                            <span className="text-slate-500 font-medium">這題你：</span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setPracticeSelfEval((prev) => ({ ...prev, [index]: 'mastered' }))}
                                className={`rounded-lg px-3 py-1 font-bold cursor-pointer ${
                                  selfStatus === 'mastered'
                                    ? 'bg-emerald-600 text-white'
                                    : 'border border-emerald-200 text-emerald-700 dark:text-emerald-300'
                                }`}
                              >
                                能自己算對
                              </button>
                              <button
                                type="button"
                                onClick={() => setPracticeSelfEval((prev) => ({ ...prev, [index]: 'review' }))}
                                className={`rounded-lg px-3 py-1 font-bold cursor-pointer ${
                                  selfStatus === 'review'
                                    ? 'bg-amber-600 text-white'
                                    : 'border border-amber-200 text-amber-700 dark:text-amber-300'
                                }`}
                              >
                                還要再練
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {mappedExamQuestions.length > 0 && <TopicExamCoverage counts={coverage} />}

        <ExamTeachingWorkshop entries={teachingEntries} />

        {/* Mapped Past Exam Questions with Answer feedback */}
        {mappedExamQuestions.length > 0 ? (
          <section
            id="exam-questions-section"
            className="lesson-deferred-section space-y-4 pt-4"
            aria-labelledby="exam-qs-title"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="exam-qs-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  111–115 年統測真題（{mappedExamQuestions.length} 題）
                </h2>
                <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-300">
                  答錯時標記錯因，系統會排在第 1、7、21 天再讓你練一次。
                </p>
              </div>
              <Link href="/practice" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
                進入全科目模擬器 →
              </Link>
            </div>

            <div className="space-y-4">
              {mappedExamQuestions.slice(0, visibleExamQuestionCount).map((q, idx: number) => {
                const userChoice = selectedExamAnswers[q.id];
                const isAnswered = Boolean(userChoice);
                const isCorrect = isAnswered && isOfficialSingleChoiceCorrect(q.answer, userChoice);
                const walkthrough = buildExamWalkthrough(q, topic);
                const copyFreeSteps = q.teaching ? ownSteps(q.teaching) : [];
                const reviewedSteps = copyFreeSteps.length
                  ? copyFreeSteps
                  : [...(q.teaching?.knowledge ?? []).map(([, body]) => body), walkthrough.correct];
                const repeatedPassage = Boolean(
                  q.passage && mappedExamQuestions.slice(0, idx).some((p) => p.passage === q.passage)
                );

                return (
                  <div
                    key={q.id || idx}
                    id={`exam-${q.id}`}
                    className={`rounded-2xl border p-5 sm:p-6 space-y-4 shadow-xs transition-all ${
                      isAnswered
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/20 dark:border-emerald-800 dark:bg-emerald-950/20'
                          : 'border-rose-300 bg-rose-50/20 dark:border-rose-800 dark:bg-rose-950/20'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white font-mono">
                        {q.sourceLabel || `${q.year} 年統測`} · 第 {q.questionNo || idx + 1} 題
                      </span>
                      {q.sourceUrl ? (
                        <a
                          href={q.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-mono text-slate-500 hover:text-blue-600"
                        >
                          官方題本 ↗
                        </a>
                      ) : null}
                    </div>

                    {q.passage && repeatedPassage && (
                      <p className="text-sm">本題與前面同一篇文章，請往上對照後作答。</p>
                    )}
                    {q.passage && !repeatedPassage && (
                      <details className="rounded-xl border border-blue-200 p-4 dark:border-blue-800" open>
                        <summary className="cursor-pointer font-bold">{q.groupTitle || '本題共同文章'}</summary>
                        <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{q.passage}</p>
                        {q.visualData?.table && <TableRenderer data={q.visualData.table} />}
                      </details>
                    )}
                    {q.needsOriginal && (
                      <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
                        本題的圖面或共同條件未完整擷取。請先開啟上方官方題本核對，再作答。
                      </p>
                    )}
                    {q.answer === '送分' ? (
                      <p className="text-sm font-bold">官方公告本題送分；可供討論，不作為熟練度依據。</p>
                    ) : q.answer.length > 1 ? (
                      <p className="text-sm">
                        官方更正：選 {q.answer.split('').join(' 或 ')} 任一選項均接受，仍為單選題。
                      </p>
                    ) : null}

                    <div className="font-bold leading-relaxed text-slate-900 dark:text-white text-base">
                      <MathText content={q.excerpt} />
                    </div>

                    {q.figureImage && (
                      <ExamSourceFigure
                        src={q.figureImage}
                        alt={`${q.year} 年第 ${q.questionNo} 題${q.figureCaption ? '共同題組原頁' : '圖面'}`}
                        caption={q.figureCaption}
                        collapsed={Boolean(
                          q.figureCaption &&
                            mappedExamQuestions.slice(0, idx).some((p) => p.figureImage === q.figureImage)
                        )}
                      />
                    )}

                    <div className="exam-choice-grid grid gap-2 sm:grid-cols-2 text-xs">
                      {(['A', 'B', 'C', 'D'] as const).map((choice) => {
                        const isSelected = userChoice?.includes(choice) ?? false;
                        const isRightChoice = isAnswered && isAnswerChoiceCorrect(q.answer, choice);
                        return (
                          <button
                            key={choice}
                            type="button"
                            disabled={q.answer === '送分'}
                            onClick={() => {
                              setSelectedExamAnswers((prev) => ({ ...prev, [q.id]: choice }));
                              const right = isOfficialSingleChoiceCorrect(q.answer, choice);
                              if (!recordedExamIds.current.has(q.id)) {
                                recordedExamIds.current.add(q.id);
                                updateAccuracy(right);
                              }
                              if (soundEnabled) {
                                if (right) soundEngine.playCorrectChime();
                                else soundEngine.playClickBeep();
                              }
                            }}
                            aria-pressed={isSelected}
                            className={`print-keep exam-choice flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? isRightChoice
                                  ? 'border-emerald-600 bg-emerald-100/70 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-100 font-bold'
                                  : 'border-rose-600 bg-rose-100/70 text-rose-950 dark:bg-rose-900/60 dark:text-rose-100 font-bold'
                                : isRightChoice
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200 font-bold'
                                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            <span className="font-mono font-bold shrink-0">{choice}.</span>
                            <span>
                              <MathText content={q.options?.[choice] || `選項 ${choice}`} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Answer feedback */}
                    {isAnswered && (
                      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/80 p-5 text-sm text-slate-800 dark:text-slate-200 font-medium space-y-4 border border-slate-200/80 dark:border-slate-700/60">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                          <div className="space-y-0.5">
                            {isCorrect ? (
                              <p className="font-mono text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                                <Activity className="size-4" aria-hidden="true" />
                                答對了（官方標準答案：{q.answer}）。對照下方步驟，確認不是猜對的。
                              </p>
                            ) : (
                              <p className="font-mono text-xs sm:text-sm font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                                <Activity className="size-4" aria-hidden="true" />
                                你選 {userChoice}，官方標準答案是 {q.answer}。先找出錯在哪一步。
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 flex-wrap">
                            {mistakeCards.some((c) => c.id === q.id) ? (
                              <Link
                                href="/workbench?module=drill"
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800"
                              >
                                <Check className="size-3" /> 已收進錯題（去練習 →）
                              </Link>
                            ) : (
                              <div className="flex items-center gap-1 text-xs flex-wrap">
                                <span className="font-mono text-slate-500 font-bold flex items-center gap-1">
                                  <Flame className="size-3 text-rose-500" /> 標記錯因收納：
                                </span>
                                {(['K', 'F', 'U', 'G', 'A', 'R'] as const).map((r) => {
                                  const labels: Record<string, string> = {
                                    K: 'K盲點',
                                    F: 'F公式',
                                    U: 'U單位',
                                    G: 'G圖面',
                                    A: 'A計算',
                                    R: 'R審題',
                                  };
                                  return (
                                    <button
                                      key={r}
                                      type="button"
                                      onClick={() => handleTagTopicMistake(q, r)}
                                      className="rounded-md border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/40 px-2 py-0.5 text-[11px] font-mono font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                                    >
                                      {labels[r]}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="space-y-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 dark:border-blue-900/40 dark:bg-blue-950/20">
                          <h3 className="flex items-center gap-2 text-base font-bold text-blue-900 dark:text-blue-100">
                            <Lightbulb className="size-5 text-amber-500" aria-hidden="true" />
                            {walkthrough.reviewed ? '解題步驟' : '逐題解析待補：先看相關觀念與讀題方向'}
                          </h3>
                          {walkthrough.reviewed ? (
                            <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-7 text-slate-800 dark:text-slate-200">
                              {reviewedSteps.map((step) => (
                                <li key={step}>
                                  <MathText content={step} />
                                </li>
                              ))}
                            </ol>
                          ) : (
                            <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                              {walkthrough.solutionSteps && walkthrough.solutionSteps.length > 0 && (
                                <ol className="list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-800 dark:text-slate-200">
                                  {walkthrough.solutionSteps.map((step) => (
                                    <li key={step}>
                                      <MathText content={step} />
                                    </li>
                                  ))}
                                </ol>
                              )}
                              <div className="grid gap-2 sm:grid-cols-2 pt-1 text-xs">
                                <div className="rounded-xl border border-blue-200/60 bg-white/80 p-3 dark:border-blue-800/50 dark:bg-slate-900/70">
                                  <strong className="text-blue-700 dark:text-blue-300 block mb-0.5">1. 題目目標</strong>
                                  <span>{walkthrough.restate}</span>
                                </div>
                                <div className="rounded-xl border border-blue-200/60 bg-white/80 p-3 dark:border-blue-800/50 dark:bg-slate-900/70">
                                  <strong className="text-blue-700 dark:text-blue-300 block mb-0.5">2. 破題線索</strong>
                                  <span>{walkthrough.clues}</span>
                                </div>
                              </div>
                              <div className="rounded-xl border border-blue-200/70 bg-white/80 p-3.5 text-xs dark:border-blue-800/60 dark:bg-slate-900/70">
                                <strong className="text-blue-800 dark:text-blue-300 block mb-1">3. 核心規則</strong>
                                <MathText content={walkthrough.rule} />
                              </div>
                              <div className="rounded-xl border border-emerald-200/70 bg-white/80 p-3.5 text-xs dark:border-emerald-800/60 dark:bg-slate-900/70">
                                <strong className="text-emerald-800 dark:text-emerald-300 block mb-1">4. 官方標準答案核對</strong>
                                <MathText content={walkthrough.correct} />
                              </div>
                            </div>
                          )}
                          {walkthrough.distractors.length ? (
                            <div className="rounded-xl bg-amber-50/80 p-4 border border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/30">
                              <p className="font-bold text-amber-900 dark:text-amber-200">其他選項錯在哪裡：</p>
                              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-amber-900/80 dark:text-amber-100/80">
                                {walkthrough.distractors.map((item) => (
                                  <li key={item}>
                                    • <MathText content={item} />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                          <div className="rounded-xl bg-emerald-50/80 p-4 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/30">
                            <p className="font-bold text-emerald-900 dark:text-emerald-200">換個條件再想一次：</p>
                            <p className="mt-1 text-xs leading-relaxed text-emerald-800 dark:text-emerald-100/80">
                              {walkthrough.transfer}
                            </p>
                            {q.teaching && (
                              <a className="mt-2 inline-block text-xs font-bold underline" href={`#bridge-${q.id}`}>
                                看本題的完整教學 ↑
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {visibleExamQuestionCount < mappedExamQuestions.length ? (
              <button
                type="button"
                onClick={() =>
                  setVisibleExamQuestionCount((count) => Math.min(count + 5, mappedExamQuestions.length))
                }
                className="min-h-11 w-full rounded-xl border border-indigo-300 bg-indigo-50 px-4 text-sm font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200 cursor-pointer"
              >
                再載入 {Math.min(5, mappedExamQuestions.length - visibleExamQuestionCount)} 題
              </button>
            ) : null}
          </section>
        ) : isExamSubject ? (
          <section
            id="exam-questions-section"
            className="lesson-deferred-section rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100"
          >
            <p>111–115 年統測沒有直接考本章的題目，請以上方練習為主。</p>
          </section>
        ) : null}

        <ChapterExitCheck path={chapterPath} conceptHeadings={topic.concepts.map((concept) => concept.heading)} />

        <TopicFeynmanExitCheck
          subjectTitle={subject.title}
          topicTitle={topic.title}
          topicRoute={topicRoute}
          recapCue={realLifeGuide.oneSentenceRecap}
        />

        {/* ══════════════════════════════════════════════════════
            STAGE 5: DEEPENING, VIDEO SUPPLEMENT & STANDARDS
            (Moved secondary reference material here to protect first-pass cognitive load!)
            ══════════════════════════════════════════════════════ */}
        <div id="stage-advanced" className="scroll-mt-24 space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <StageHeading>補充資料（選讀）</StageHeading>

          {/* Supporting Video Storyboard (After Active Engagement — never blocking direct practice!) */}
          <TopicVideoStoryboardPanel
            subject={subject}
            topic={topic}
          />

          {!isFastReview && (
            <RealLifeVariationsPanel realLifeGuide={realLifeGuide} />
          )}

          <CurriculumAlignmentPanel subject={subject} topic={topic} />
        </div>

        <details id="sources" className="scroll-mt-24 rounded-xl border border-slate-200 p-4 text-sm leading-7 dark:border-slate-800">
          <summary className="cursor-pointer font-bold">資料來源</summary>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            課程依 108 課綱與統測考試大綱編寫；真題以題卡連結的官方題本為準。
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {learningSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer" className="text-blue-700 underline underline-offset-4 dark:text-blue-300">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </details>

        <PrintControls />
        <PrintHandoutColophon
          subjectTitle={subject.title}
          topicTitle={topic.title}
          sourceNote={`第 ${currentIndex + 1} / ${subject.topics.length} 章。`}
        />

        {/* Capability-Bound White-Hat Mastery Celebration */}
        <TopicCompletionCelebration topic={topic} subject={subject} nextTopic={nextTopic} />

        <TopicScratchpadNotes
          topicTitle={topic.title}
          topicSlug={topic.slug}
          subjectTitle={subject.title}
          subjectSlug={subject.slug}
        />

        {/* Chapter Footer Nav */}
        <footer className="rounded-xl border border-slate-200 bg-white px-2 py-2 print:hidden dark:border-slate-800 dark:bg-slate-900 sm:px-4 sm:py-3">
          <div className="mx-auto grid max-w-4xl grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
            {prevTopic ? (
              <Link
                href={`/subjects/${subject.slug}/${prevTopic.slug}`}
                aria-label={`上一章：${prevTopic.title}`}
                className="flex min-h-10 min-w-0 items-center gap-1 rounded-lg px-2 text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <span className="text-lg">‹</span>
                <span className="hidden truncate sm:inline">上一章：{prevTopic.title}</span>
                <span className="sm:hidden">上一章</span>
              </Link>
            ) : (
              <span className="px-2 text-left opacity-40">第一章</span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsFormulaDrawerOpen(true)}
                className="min-h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 px-3 py-1.5 text-amber-800 dark:text-amber-200 hover:bg-amber-100 cursor-pointer"
              >
                📋 <span className="hidden sm:inline">公式卡</span>
              </button>
              <Link
                href={`/subjects/${subject.slug}`}
                className="flex min-h-10 items-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-slate-700 dark:text-slate-300"
              >
                目錄
              </Link>
              <Link
                href="/workbench"
                className="hidden min-h-10 items-center rounded-lg bg-teal-700 text-white px-3 py-1.5 hover:bg-teal-800 sm:flex"
              >
                學習中樞
              </Link>
            </div>

            {nextTopic ? (
              <Link
                href={`/subjects/${subject.slug}/${nextTopic.slug}`}
                aria-label={`下一章：${nextTopic.title}`}
                className="flex min-h-10 min-w-0 items-center justify-end gap-1 rounded-lg px-2 text-right text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <span className="hidden truncate sm:inline">下一章：{nextTopic.title}</span>
                <span className="sm:hidden">下一章</span>
                <span className="text-lg">›</span>
              </Link>
            ) : (
              <span className="px-2 text-right opacity-40">末章</span>
            )}
          </div>
        </footer>

        {/* Modals (Single clean instance — eliminated duplicate formula drawer!) */}
        <TopicFormulaDrawerModal
          isOpen={isFormulaDrawerOpen}
          onClose={() => setIsFormulaDrawerOpen(false)}
          topicTitle={topic.title}
          concepts={topic.concepts}
          onJumpToConcept={(idx) => {
            const el = document.getElementById(`concept-${idx}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        <MistakeNotebookModal
          isOpen={isMistakeNotebookOpen}
          onClose={() => setIsMistakeNotebookOpen(false)}
        />

        <TopicActiveRecallDrawer
          isOpen={isRecallDrawerOpen}
          onClose={() => setIsRecallDrawerOpen(false)}
          topic={topic}
          subject={subject}
        />
      </article>
    </div>
  );
}
