'use client';

import { useState, useEffect, useRef, useMemo, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Binoculars, BookOpenCheck, Building2, CircleCheckBig, Lightbulb, Route, School, SearchCheck, Sparkles, Flame, Check, Maximize2 } from 'lucide-react';
import type { SubjectData, TopicContent, VisualFigureData } from '@/data/types';
import TableRenderer from '@/components/TableRenderer';
import ExamSourceFigure from '@/components/pedagogy/ExamSourceFigure';
import { useTheme } from '@/components/ThemeProvider';
import MathText from '@/components/MathText';
import InteractiveVisualizer from '@/components/visualizers/InteractiveVisualizer';
import HitRateRadar from '@/components/pedagogy/HitRateRadar';
import FatalTrapXRay from '@/components/pedagogy/FatalTrapXRay';
import EliteMentalModel from '@/components/pedagogy/EliteMentalModel';
import Step0Tooltip from '@/components/pedagogy/Step0Tooltip';
import ExpertCouncilBanner from '@/components/pedagogy/ExpertCouncilBanner';
import ExpertCouncilDeepMatrix from '@/components/pedagogy/ExpertCouncilDeepMatrix';
import TopicInfographicCard from '@/components/pedagogy/TopicInfographicCard';
import EnglishAudioHub from '@/components/pedagogy/EnglishAudioHub';
import { PrintControls, PrintHandoutCover, PrintHandoutColophon } from '@/components/pedagogy/PrintHandout';
import { getTopicRealLifeGuide } from '@/lib/pedagogy/realLifeHelpers';
import { getTopicInterestHook } from '@/lib/pedagogy/interestHooks';
import { getTopicDeepKnowledge } from '@/lib/pedagogy/topicKnowledgeExpander';
import { getSevenIterationPacks } from '@/lib/pedagogy/sevenIterationEnrichment';
import { buildDetailedSolution, buildPracticeHints } from '@/lib/pedagogy/solutionSteps';
import { getLearningSources } from '@/lib/pedagogy/learningSources';
import { buildExamWalkthrough, getMasteryLesson } from '@/lib/pedagogy/masteryLesson';
import { isAnswerChoiceCorrect, isOfficialSingleChoiceCorrect } from '@/lib/examAnswers';
import ExamTeachingWorkshop, { type TeachingEntry } from '@/components/pedagogy/ExamTeachingWorkshop';
import type { ExamTeachingCase } from '@/data/examTeaching/types';
import { useGamificationStore } from '@/lib/store/gamificationStore';
import { useStudentStore, type MistakeReason } from '@/lib/store/studentStore';
import MistakeNotebookModal from '@/components/pedagogy/MistakeNotebookModal';
import { soundEngine } from '@/lib/audio/soundEffects';
import { findStarByTopic } from '@/data/constellations/subjectConstellations';
import TopicKnowledgeHighlights from '@/components/pedagogy/TopicKnowledgeHighlights';
import TopicMasteryChecklist from '@/components/pedagogy/TopicMasteryChecklist';
import TopicQuickNavigator from '@/components/pedagogy/TopicQuickNavigator';
import TopicFormulaDrawerModal from '@/components/pedagogy/TopicFormulaDrawerModal';
import FloatingStudyCompanionHUD from '@/components/pedagogy/FloatingStudyCompanionHUD';
import TopicInteractiveMicroQuiz from '@/components/pedagogy/TopicInteractiveMicroQuiz';
import RelatedTopicConnections from '@/components/pedagogy/RelatedTopicConnections';
import TopicScratchpadNotes from '@/components/pedagogy/TopicScratchpadNotes';
import TopicActiveRecallDrawer from '@/components/pedagogy/TopicActiveRecallDrawer';
import TopicCompletionCelebration from '@/components/pedagogy/TopicCompletionCelebration';
import ConceptFigure from '@/components/pedagogy/ConceptFigure';
import CurricularLicensureMatrix from '@/components/pedagogy/CurricularLicensureMatrix';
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

export default function TopicPageLayout({ subject, topic, mappedExamQuestions, teachingEntries = [], conceptVisuals = [], scenario }: TopicPageLayoutProps) {
  const visualsByConcept = groupVisualsByConcept(topic.concepts.map((concept) => concept.heading), conceptVisuals);
  const currentIndex = subject.topics.findIndex((item) => item.slug === topic.slug);
  const prevTopic = currentIndex > 0 ? subject.topics[currentIndex - 1] : null;
  const nextTopic = currentIndex < subject.topics.length - 1 ? subject.topics[currentIndex + 1] : null;
  const visualConcept = topic.concepts.find((concept) => concept.formula) ?? topic.concepts[0];
  const visualSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/learning-visuals/${subject.slug}/${topic.slug}.webp`;
  const conceptModelingSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/learning-visuals/framework/concept-modeling.png`;
  const solutionVerificationSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/learning-visuals/framework/solution-verification.png`;
  const practices = topic.practices?.length ? topic.practices : topic.practice ? [topic.practice] : [];
  const masteryQuestionCount = new Set([
    ...(topic.worked_examples ?? []).map((item) => item.question),
    ...practices.map((item) => item.question),
  ]).size;
  const learningSources = getLearningSources(subject.slug);
  const conceptTableCount = topic.concepts.filter((concept) => concept.table).length;
  const printableQuestionCount = (topic.worked_examples?.length ?? 0) + practices.length + mappedExamQuestions.length;
  const isExamSubject = ['mechanics', 'materials', 'surveying', 'drafting', 'chinese', 'english', 'math-c'].includes(subject.slug);

  // Gamification & Constellation Star Status
  const { unlockedStars, unlockStarNode, soundEnabled, addExp } = useGamificationStore();
  const starNode = findStarByTopic(subject.slug, topic.slug);
  const isStarLit = starNode ? unlockedStars.includes(starNode.id) : false;

  // Exam Questions Interactive Answer State
  const [selectedExamAnswers, setSelectedExamAnswers] = useState<Record<string, string>>({});
  const [visibleExamQuestionCount, setVisibleExamQuestionCount] = useState(5);
  const awardedExamIds = useRef(new Set<string>());

  // Concept Progress Checkbox State
  const [completedConcepts, setCompletedConcepts] = useState<Record<number, boolean>>({});
  const [copiedFormulaIndex, setCopiedFormulaIndex] = useState<number | null>(null);

  // High-Res Image Lightbox State
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const interestImageButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseButtonRef = useRef<HTMLButtonElement>(null);

  // Quick Formula Drawer State
  const [isFormulaDrawerOpen, setIsFormulaDrawerOpen] = useState(false);
  const [isRecallDrawerOpen, setIsRecallDrawerOpen] = useState(false);

  const speechSummaryText = useMemo(() => {
    const conceptTexts = topic.concepts.map((c) => `${c.heading}：${c.body.slice(0, 80)}`).join('。');
    return `章節：${topic.title}。${topic.desc}。核心觀念重點：${conceptTexts}`;
  }, [topic.title, topic.desc, topic.concepts]);

  // Worked Example Steps Toggle State
  const [showSolutionSteps, setShowSolutionSteps] = useState<Record<number, boolean>>({});

  // Practice Assessment Toggle State
  const [showPracticeAnswers, setShowPracticeAnswers] = useState<Record<number, boolean>>({});
  const [showPracticeHints, setShowPracticeHints] = useState<Record<number, boolean>>({});
  const [practiceSelfEval, setPracticeSelfEval] = useState<Record<number, 'mastered' | 'review'>>({});

  // Zen Mode (Distraction-free) & Learning Modes
  const [isZenMode, setIsZenMode] = useState(false);
  const [learningMode, setLearningMode] = useState<'standard' | 'fast' | 'zen'>('standard');
  const [isMistakeNotebookOpen, setIsMistakeNotebookOpen] = useState(false);

  // Student store integration
  const {
    mistakeCards,
    addMistakeCard,
    topicConceptProgress,
    toggleConceptProgress: storeToggleConceptProgress,
    highlightedConcepts,
    toggleConceptHighlight: storeToggleConceptHighlight,
  } = useStudentStore();

  const topicRoute = `/subjects/${subject.slug}/${topic.slug}`;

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
          if (saved) {
            setCompletedConcepts(JSON.parse(saved));
          }
        } catch {
          // Ignore localStorage errors in SSR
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
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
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
    if (isNowChecked) {
      if (soundEnabled) soundEngine.playCorrectChime();
      addExp(20);
    }
    try {
      localStorage.setItem(`progress_${subject.slug}_${topic.slug}`, JSON.stringify(next));
    } catch {
      // Ignore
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

  const highlightedCount = Object.values(highlightedMap).filter(Boolean).length;
  const completedCount = Object.values(completedConcepts).filter(Boolean).length;
  const progressPercent = topic.concepts.length > 0 ? Math.round((completedCount / topic.concepts.length) * 100) : 0;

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

  const [completedIterations, setCompletedIterations] = useState<Record<number, boolean>>({});
  const toggleIterationProgress = (r: number) => {
    setCompletedIterations((prev) => {
      const next = { ...prev, [r]: !prev[r] };
      if (next[r]) {
        if (soundEnabled) soundEngine.playCorrectChime();
        addExp(15);
      }
      return next;
    });
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const primaryTeaching = teachingEntries[0]?.guide;
  const baseRealLifeGuide = getTopicRealLifeGuide(subject.slug, topic.slug);
  const realLifeGuide = primaryTeaching ? {
    ...baseRealLifeGuide,
    oneSentenceRecap: primaryTeaching.knowledge[0][1],
  } : baseRealLifeGuide;
  const interestHook = getTopicInterestHook({
    subjectSlug: subject.slug,
    topicSlug: topic.slug,
    topicTitle: topic.title,
    topicDescription: topic.desc,
    visualConceptHeading: visualConcept.heading,
    realLifeGuide,
  });
  const baseDeepKnowledge = getTopicDeepKnowledge(subject.slug, topic.slug);
  const deepKnowledge = primaryTeaching ? {
    ...baseDeepKnowledge,
    examTrend: {
      ...baseDeepKnowledge.examTrend,
      keyQuestionTypes: Array.from(
        new Set([
          ...baseDeepKnowledge.examTrend.keyQuestionTypes,
          ...teachingEntries.map((e) => `${e.guide.kind}（${e.question.year} 統測第 ${e.question.questionNo} 題）`),
        ]),
      ),
      killerTrick: baseDeepKnowledge.examTrend.killerTrick || primaryTeaching.knowledge[0][1],
    },
    decisionFlow: { step1: primaryTeaching.steps[0], step2: primaryTeaching.steps[1], step3: primaryTeaching.steps.slice(2).join(' ') },
  } : baseDeepKnowledge;
  const iterationPacks = getSevenIterationPacks(
    subject.slug,
    topic,
    mappedExamQuestions.map((question) => question.excerpt),
  );
  const masteryLesson = getMasteryLesson(subject.slug, topic, realLifeGuide);

  return (
    <div className={`transition-colors duration-500 bg-blueprint-subtle min-h-screen ${isZenMode ? 'bg-paper-50 dark:bg-slate-950' : ''}`}>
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

      {/* Floating Reader Controls (Positioned safely above mobile tab bar) */}
      <div className={`print:hidden fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 items-center gap-2 ${isZenMode ? 'flex' : 'hidden lg:flex'}`}>
        {scrollProgress > 15 && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
            aria-label="回到頁面頂端"
            title="回到頂端"
          >
            <span className="text-sm font-bold">↑</span>
          </button>
        )}
        <button
          onClick={() => setIsZenMode(!isZenMode)}
          className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-xl hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-blue-500/30 dark:bg-slate-100 dark:text-slate-900 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label={isZenMode ? '關閉禪意模式' : '開啟禪意全螢幕模式 (Zen Mode)'}
          title={isZenMode ? '關閉禪意模式' : '開啟無干擾禪意模式 (Zen Mode)'}
        >
          {isZenMode ? '👁️' : '🧘'}
        </button>
      </div>

      <article className={`lesson-reader mx-auto space-y-16 px-4 py-8 sm:px-6 sm:py-16 text-lg leading-[1.8] text-slate-800 dark:text-slate-200 tracking-wide transition-all duration-300 ${
        readingWidth === 'full' ? 'max-w-[96rem] px-4 sm:px-8 lg:px-12' : readingWidth === 'wide' ? 'max-w-6xl' : 'max-w-3xl'
      }`}>
        {/* Print-only A4 handout cover strip (first page) */}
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
          examHitRate={topic.examHitRate}
        />

        {/* Header Navigation & Breadcrumbs */}
        <header className={`space-y-6 zen-mode-transition ${isZenMode ? 'zen-hidden h-0 overflow-hidden !my-0' : ''}`}>
        <nav className="mobile-scroll flex items-center gap-2 overflow-x-auto whitespace-nowrap text-xs font-mono text-slate-500 dark:text-slate-400" aria-label="麵包屑導覽">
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

        {/* Title & Metadata Badges */}
        <div className="space-y-4">
          <div className="hidden sm:block print:hidden">
            <ExpertCouncilBanner topicTitle={topic.title} />
          </div>
          <div className="print:hidden flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-600/10 px-3 py-0.5 text-xs font-mono font-bold text-blue-700 dark:text-blue-300 border border-blue-600/20">
              {subject.category}
            </span>
            {topic.gradeLevel && (
              <span className="rounded-full bg-indigo-600/10 px-2.5 py-0.5 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-600/20">
                📅 高{topic.gradeLevel === 10 ? '一' : topic.gradeLevel === 11 ? '二' : '三'}
                {topic.semester === 1 ? '上' : topic.semester === 2 ? '下' : ''}課綱配當
              </span>
            )}
            <span className="rounded-full bg-emerald-600/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border border-emerald-600/20">
              ⭐⭐⭐⭐⭐ 統測核心考點
            </span>
            <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-mono font-bold text-amber-700 dark:text-amber-300 border border-amber-500/20">
              🎒 國中程度無痛上手
            </span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-mono text-slate-600 dark:text-slate-400">
              ⏱️ 建議研讀 20-30 分鐘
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
          {scenario && <nav aria-label="章節快速閱讀" className="grid grid-cols-2 gap-2 text-center text-sm font-bold leading-5 print:hidden sm:grid-cols-4">
            {[['#scenario', '情境解題'], ['#visual-learning-title', '教學圖解'], ['#stage-concepts', '核心觀念'], ['#stage-exam-practice', '考題練習']].map(([href, label]) => <a key={href} href={href} className={`grid min-h-11 place-items-center rounded-lg border px-2 py-2 ${href === '#scenario' ? 'border-teal-800 bg-teal-800 text-white hover:bg-teal-900' : 'border-slate-300 bg-white text-slate-800 hover:border-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'}`}>{label}</a>)}
          </nav>}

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

          {/* V8 Big Data Exam Hit Rate Radar */}
          <div className="print:hidden">
            <HitRateRadar
              hitRate={topic.examHitRate}
              coveredCount={mappedExamQuestions.length}
              gradeLevel={topic.gradeLevel}
            />
          </div>

          {/* V8 Step-0 Prerequisite Knowledge Tooltip */}
          {topic.step0Prerequisites && topic.step0Prerequisites.length > 0 && (
            <Step0Tooltip prerequisites={topic.step0Prerequisites} subjectSlug={subject.slug} />
          )}

          {/* 教學影片與 YouTube 同步播放器（優先置頂方便立即觀看） */}
          <TopicVideoStoryboardPanel
            subject={subject}
            topic={topic}
            chapterIndex={currentIndex >= 0 ? currentIndex : 0}
          />

          {/* 官方課綱／統測考試大綱對照（data/curriculum/officialOutlines） */}
          <CurriculumAlignmentPanel subject={subject} topic={topic} />

          {/* 與專技高考考科的關聯 */}
          <div className="print:hidden">
            <CurricularLicensureMatrix subject={subject} topic={topic} />
          </div>

          {/* Architectural Skill Constellation Coordinate Card */}
          {starNode && (
            <div className="print:hidden flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border border-indigo-500/30 text-white text-xs font-mono shadow-md">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-amber-400 animate-pulse" />
                <span className="text-slate-300">
                  星系坐標：<strong className="text-indigo-300">{subject.title}</strong> · 第 {starNode.chapterNumber} 單元【{starNode.name}】
                </span>
              </div>
              <div className="flex items-center gap-3">
                {isStarLit ? (
                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                    <CircleCheckBig className="size-3.5" /> 恆星已點亮
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      unlockStarNode(starNode.id);
                      if (soundEnabled) soundEngine.playCorrectChime();
                    }}
                    className="px-2.5 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] transition flex items-center gap-1 shadow-sm"
                  >
                    <Sparkles className="size-3" />
                    點亮本科星座標 (+40 EXP)
                  </button>
                )}
                <Link
                  href="/constellation"
                  className="text-slate-400 hover:text-white underline text-[11px] flex items-center gap-0.5"
                >
                  星空全景 →
                </Link>
              </div>
            </div>
          )}

          {/* Dedicated English Audio Hub for pronunciation and listening immersion
              (screen-only: a TTS player has nothing to give a paper handout) */}
          {subject.slug === 'english' && (
            <div className="print:hidden">
              <EnglishAudioHub topic={topic} />
            </div>
          )}
        </div>

        {/* === Stage 1: 直覺啟蒙與情境錨定 === */}
        {scenario}

        <div id="stage-intuition" className="scroll-mt-24 space-y-3">
          <div className="flex items-center gap-3 px-1">
            <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <IconPerspective size={20} strokeWidth={1.8} />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                Stage 1 · Intuition & Context Anchor
              </span>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                階段一 · 直覺啟蒙與情境錨定（從生活看懂物理與幾何）
              </h2>
            </div>
          </div>

          {/* 初學者零基礎 3 分鐘破冰導讀卡 */}
          <aside
            aria-label="初學者零基礎破冰導讀"
            className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50/80 via-white to-teal-50/50 p-4 sm:p-5 shadow-2xs dark:border-emerald-900/60 dark:from-emerald-950/35 dark:via-slate-900 dark:to-teal-950/20"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  🌱 第一次接觸本章？先看這裡
                </span>
                <span className="text-xs font-mono font-semibold text-emerald-800 dark:text-emerald-300">
                  零基礎 3 步無痛入門路線
                </span>
              </div>
              <button
                type="button"
                onClick={() => jumpTo('topic-infographic-title')}
                className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
              >
                直達本章專屬 SVG 視覺圖解 ↓
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 text-xs leading-6">
              <div className="rounded-xl border border-emerald-200/60 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                <p className="font-bold text-emerald-800 dark:text-emerald-300">① 用國中常識就能接上</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  {topic.step0Prerequisites && topic.step0Prerequisites.length > 0
                    ? `只需具備「${topic.step0Prerequisites.slice(0, 2).join('、')}」直覺即可起步，專有名詞下面都會白話拆解。`
                    : '不需預背艱深術語，本章從日常看得到的建築空間與生活經驗逐步帶入。'}
                </p>
              </div>
              <div className="rounded-xl border border-blue-200/60 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                <p className="font-bold text-blue-800 dark:text-blue-300">② 本章核心一句話看穿</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300 line-clamp-3">
                  {topic.desc}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200/60 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                <p className="font-bold text-amber-800 dark:text-amber-300">③ 學完立即能解題實戰</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  循序攻克 {topic.concepts.length} 個核心知識點、{topic.worked_examples?.length ?? 0} 道手把手示範題
                  {mappedExamQuestions.length > 0 ? ` 與 ${mappedExamQuestions.length} 題統測歷屆真題驗證。` : ' 與自主診斷練習。'}
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Every lesson opens with a route-specific interest hook and its own illustration. */}
        <section
          id="interest-hook"
          data-topic-interest-hook={`${subject.slug}/${topic.slug}`}
          className="scroll-mt-24 overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-amber-50/70 shadow-sm dark:border-blue-900/60 dark:from-blue-950/45 dark:via-slate-900 dark:to-amber-950/20"
          aria-labelledby="interest-hook-title"
        >
          <div className="grid lg:grid-cols-2">
            <div className="min-w-0 space-y-5 p-5 pb-4 sm:p-7 sm:pb-5 lg:col-start-1 lg:row-start-1 lg:p-8 lg:pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
                  先別急著背
                </span>
                <span className="rounded-full border border-blue-200 bg-white/85 px-3 py-1 text-[11px] font-bold text-blue-800 dark:border-blue-800 dark:bg-slate-900/75 dark:text-blue-200">
                  {interestHook.badge}
                </span>
              </div>

              <div className="space-y-3">
                <h2 id="interest-hook-title" className="font-serif text-2xl font-bold leading-tight text-slate-950 dark:text-white sm:text-3xl">
                  {interestHook.headline}
                </h2>
                <p data-interest-lead className="text-sm font-medium leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
                  {interestHook.lead}
                </p>
              </div>
            </div>

            <figure id="observable" className="group flex min-w-0 scroll-mt-24 flex-col border-y border-blue-100 bg-white/80 dark:border-blue-950 dark:bg-slate-950/70 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-b-0 lg:border-l lg:border-r-0 lg:border-t-0">
              <button
                ref={interestImageButtonRef}
                type="button"
                className="relative block aspect-[4/3] w-full flex-1 cursor-zoom-in overflow-hidden bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-600 dark:bg-slate-950 lg:min-h-[31rem]"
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
              <figcaption id="interest-hook-figure-caption" className="border-t border-slate-200 bg-white/90 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/90">
                <p className="text-[11px] font-bold uppercase tracking-widest text-blue-700 dark:text-blue-300">
                  先看圖，再碰公式
                </p>
                <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-400">
                  {interestHook.imageCaption}
                </p>
              </figcaption>
            </figure>

            <div className="min-w-0 space-y-5 px-5 pb-5 sm:px-7 sm:pb-7 lg:col-start-1 lg:row-start-2 lg:px-8 lg:pb-8">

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

              <aside className={`rounded-2xl border border-amber-200 bg-amber-100/70 p-4 dark:border-amber-900/70 dark:bg-amber-950/35 zen-mode-transition ${isZenMode ? 'zen-hidden h-0 overflow-hidden p-0 border-none' : ''}`} aria-label="本章輕鬆記憶梗">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  😄 腦內小劇場，幫你記牢
                </p>
                <p className="mt-2 text-sm leading-6 text-amber-950 dark:text-amber-100">
                  {interestHook.hook}
                </p>
              </aside>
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
                  <span className="text-slate-400 font-bold text-[11px]">國中先備微課直達：</span>
                  <Link
                    href="/prerequisites/english/vocab-1200"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/60 dark:hover:bg-blue-800 text-blue-800 dark:text-blue-200 font-bold border border-blue-200 dark:border-blue-800 transition-colors shadow-2xs"
                  >
                    <span>✓ 國中英語必備 1200 字彙</span>
                    <span className="text-[10px]">↗</span>
                  </Link>
                  <Link
                    href="/prerequisites/english/basic-tenses-passive"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/60 dark:hover:bg-indigo-800 text-indigo-800 dark:text-indigo-200 font-bold border border-indigo-200 dark:border-indigo-800 transition-colors shadow-2xs"
                  >
                    <span>✓ 基本時態（現在、過去、被動語態）</span>
                    <span className="text-[10px]">↗</span>
                  </Link>
                  <Link
                    href="/prerequisites/english/complex-sentences"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/60 dark:hover:bg-purple-800 text-purple-800 dark:text-purple-200 font-bold border border-purple-200 dark:border-purple-800 transition-colors shadow-2xs"
                  >
                    <span>✓ 主從複合句型與連接詞</span>
                    <span className="text-[10px]">↗</span>
                  </Link>
                  <Link
                    href="/prerequisites"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors text-[11px]"
                  >
                    <span>先備跳板中心 ↗</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Real-Life Connection & Application Variations Deep Panel */}
        <RealLifeVariationsPanel
          topicTitle={topic.title}
          realLifeGuide={realLifeGuide}
          deepKnowledge={deepKnowledge}
        />

        {/* Chapter Learning Progress Bar */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2 shadow-xs">
          <div className="flex justify-between items-center text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="flex items-center gap-1.5">
              <span>🎯 章節觀念掌握度</span>
              {progressPercent === 100 && (
                <span className="text-emerald-600 dark:text-emerald-400">✓ 本章已完全通關！</span>
              )}
            </span>
            <span className="font-mono">
              {completedCount} / {topic.concepts.length} 觀念 ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Learning Guide: 3-step Mastery */}
        <aside className="grid gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5 sm:grid-cols-3" aria-label="本章學習指引">
          <div className="space-y-1">
            <span className="inline-block px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-bold">
              1. 先看懂圖
            </span>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {visualConcept.heading}：指出已知、未知與受力或流向。
            </p>
          </div>
          <div className="space-y-1">
            <span className="inline-block px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-xs font-bold">
              2. 再做得到
            </span>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              照步驟統一單位、選定公式、代入運算並推導解題。
            </p>
          </div>
          <div className="space-y-1">
            <span className="inline-block px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-bold">
              3. 最後會檢查
            </span>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              核對正負號、量綱單位與答案是否符合工程物理常識。
            </p>
          </div>
        </aside>

        {/* Four Cognitive Stages Navigation Banner & Mode Controls */}
        <div className="sticky top-14 z-30 -mx-2 px-3 py-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 text-xs font-mono shadow-sm">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            <span className="font-bold text-slate-400 text-[11px] mr-1 hidden sm:inline">學習階梯：</span>
            {[
              { id: 'stage-intuition', label: '1.直覺入門', icon: IconPerspective },
              { id: 'principles', label: '2.觀念精講', icon: IconDraftingTools },
              { id: 'worked', label: '3.示範避坑', icon: IconFastFormula },
              ...(teachingEntries.length ? [{ id: 'exam-teaching', label: '真題精講', icon: IconExamLicense }] : []),
              { id: 'exam-questions-section', label: '4.真題實戰', icon: IconExamLicense },
              { id: 'stage-advanced', label: '5.延伸法規', icon: IconFieldSafety },
            ].map((stage) => {
              const StageIcon = stage.icon;
              return (
                <button
                  key={stage.id}
                  onClick={() => jumpTo(stage.id)}
                  className="flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1 font-bold text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                >
                  <StageIcon size={14} className="text-blue-600 dark:text-blue-400" />
                  <span>{stage.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Desktop Reading Width Segmented Selector */}
            <div className="hidden lg:flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setReadingWidth('standard')}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  readingWidth === 'standard'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                title="專注標準寬度 (768px)"
              >
                標準
              </button>
              <button
                type="button"
                onClick={() => setReadingWidth('wide')}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  readingWidth === 'wide'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                title="全景廣視寬度 (1152px)"
              >
                寬幅
              </button>
              <button
                type="button"
                onClick={() => setReadingWidth('full')}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                  readingWidth === 'full'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                title="橫式全螢幕劇院視野 (1536px+ Ultra-wide)"
              >
                <Maximize2 className="size-2.5 text-teal-600 dark:text-teal-400" />
                <span>橫式全屏</span>
              </button>
            </div>

            {/* Native Fullscreen Theater Mode */}
            <button
              type="button"
              onClick={() => {
                if (typeof document !== 'undefined') {
                  if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen().catch(() => {});
                    setReadingWidth('full');
                  } else {
                    document.exitFullscreen().catch(() => {});
                  }
                }
              }}
              className="hidden lg:flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="切換瀏覽器全螢幕劇院模式 (Cinema Mode)"
            >
              <span>⛶ 劇院</span>
            </button>

            {/* Quick Theme Cycle Button */}
            <button
              type="button"
              onClick={() => toggleTheme()}
              className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title={`切換閱讀色調（當前：${theme === 'light' ? '和紙白' : theme === 'sepia' ? '護眼杏' : theme === 'dark' ? '深岩藍' : '極夜黑'}）`}
            >
              <span>{theme === 'light' ? '☀️' : theme === 'sepia' ? '🍵' : theme === 'dark' ? '🌙' : '🖤'}</span>
              <span className="hidden sm:inline">{theme === 'light' ? '和紙' : theme === 'sepia' ? '護眼' : theme === 'dark' ? '深岩' : '極夜'}</span>
            </button>

            {/* Quick Font Size Controls */}
            <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => {
                  if (fontSize === 'xl') setFontSize('lg');
                  else if (fontSize === 'lg') setFontSize('base');
                  else if (fontSize === 'base') setFontSize('sm');
                }}
                disabled={fontSize === 'sm'}
                className="px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                title="縮小字體"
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
                className="px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                title="放大字體"
              >
                A+
              </button>
            </div>

            <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => { setLearningMode('standard'); setIsZenMode(false); }}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${learningMode === 'standard' && !isZenMode ? 'bg-white dark:bg-slate-700 font-bold shadow-2xs text-blue-600 dark:text-blue-400' : 'text-slate-500'}`}
                title="循序精熟模式：完整展開教學階梯"
              >
                循序精熟
              </button>
              <button
                type="button"
                onClick={() => { setLearningMode('fast'); setIsZenMode(false); }}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${learningMode === 'fast' ? 'bg-white dark:bg-slate-700 font-bold shadow-2xs text-amber-600 dark:text-amber-400' : 'text-slate-500'}`}
                title="考前速查模式：聚焦公式、決策樹與易錯陷阱"
              >
                ⚡速查
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMistakeNotebookOpen(true)}
              className="flex items-center gap-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 px-2 py-1 text-[11px] font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 transition-colors cursor-pointer"
              title="開啟錯題 X 光筆記本"
            >
              <Flame className="size-3 text-rose-500 fill-current" />
              <span>錯題 ({mistakeCards.length})</span>
            </button>
          </div>
        </div>

        {/* Seven-part lesson path: every control navigates to real content. */}
        <div className="flex items-center gap-1 overflow-x-auto py-1 text-[11px] font-mono text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
          <span className="shrink-0 text-slate-400">細部索引：</span>
          {[
            ['exam-focus', '1 這在考什麼'], ['observable', '2 看得到的東西'], ['knowledge-highlights', '💡 知識亮點'], ['application-mastery', '3 應用與課綱'], ['expert-council-7x7', '🏛️ 7x7專家矩陣'], ['seven-iterations', '4 七輪深化'], ['principles', '5 原理推導'],
            ['worked', '6 示範題'], ['practice', '7 自己做'], ['traps', '8 最容易錯'], ['mastery-checklist', '🏆 全知檢核'], ['sources', '9 來源版本'],
          ].map(([id, label]) => (
            <button key={id} onClick={() => jumpTo(id)} className="shrink-0 rounded px-2 py-0.5 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 transition-colors cursor-pointer">
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Every lesson gets two additional OpenAI-generated visual explanations. */}
      <section className="space-y-4" aria-labelledby="visual-learning-title">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Visual learning path
          </p>
          <h2 id="visual-learning-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            看懂觀念，再驗證答案
          </h2>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
            兩張圖分別回答「知識怎麼建立」與「答案怎麼確認」。閱讀時，請把圖中的流程套用到本章的
            <strong className="text-slate-900 dark:text-white"> {visualConcept.heading}</strong>。
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="relative aspect-video bg-stone-50 dark:bg-slate-950">
              <Image
                src={conceptModelingSrc}
                alt={`${topic.title}觀念建模流程：從情境觀察、篩選變因、建立模型到回到現實檢核`}
                fill
                sizes="(min-width: 1024px) 416px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="space-y-2 p-5">
              <h3 className="font-bold text-slate-900 dark:text-white">圖一｜把現象轉成可用的觀念</h3>
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                先觀察真實情境，再辨認關鍵條件與變因，最後用圖、表或關係式建立模型。本章可先抓住
                「{visualConcept.heading}」，並用章節案例檢查模型是否合理。
              </p>
              <ol className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                {['觀察情境', '篩選條件', '建立模型', '回到現實'].map((label, index) => (
                  <li key={label} className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
                    {index + 1}. {label}
                  </li>
                ))}
              </ol>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="relative aspect-video bg-stone-50 dark:bg-slate-950">
              <Image
                src={solutionVerificationSrc}
                alt={`${topic.title}解題驗證流程：讀題、選擇方法、執行、檢核與修正`}
                fill
                sizes="(min-width: 1024px) 416px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="space-y-2 p-5">
              <h3 className="font-bold text-slate-900 dark:text-white">圖二｜用驗證迴圈避免只背答案</h3>
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                解題後不要立刻停筆：把結果放回原情境，檢查單位、方向、尺度、語意或因果是否一致；若不合理，
                回到假設與方法修正。這個迴圈同樣適用於本章例題與統測題。
              </p>
              <ol className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {['讀懂問題', '選擇方法', '執行求解', '檢核修正'].map((label, index) => (
                  <li key={label} className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
                    {index + 1}. {label}
                  </li>
                ))}
              </ol>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* === [Topic Knowledge Highlights & Fast-Track Takeaways] === */}
      <TopicKnowledgeHighlights
        subject={subject}
        topic={topic}
        deepKnowledge={deepKnowledge}
        realLifeGuide={realLifeGuide}
      />

      {/* One continuous scaffold: intuition → application → curriculum → mastery. */}
      <section id="application-mastery" className="lesson-deferred-section scroll-mt-24 space-y-5" aria-labelledby="application-mastery-title">
        <div className="rounded-3xl border border-teal-200 bg-teal-50/55 p-5 dark:border-teal-900 dark:bg-teal-950/25 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white"><Lightbulb className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.18em] text-teal-800 dark:text-teal-200">Plain idea first</p>
              <h2 id="application-mastery-title" className="mt-1 font-serif text-2xl font-bold text-slate-950 dark:text-white">先用一句白話抓住，再一路走到課綱深度</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{masteryLesson.plainStart}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {masteryLesson.conceptBridge.map((step, index) => {
            const icons = [Binoculars, Route, SearchCheck, BookOpenCheck];
            const Icon = icons[index];
            return <div key={step} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200"><Icon className="size-4" aria-hidden="true" /></span><p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{step}</p></div>;
          })}
        </div>

        <div>
          <div className="mb-3 flex items-center gap-2"><Building2 className="size-5 text-blue-700 dark:text-blue-300" aria-hidden="true" /><h3 className="font-serif text-xl font-bold text-slate-950 dark:text-white">三個應用面範例：看見、使用、改條件</h3></div>
          <div className="grid gap-4 lg:grid-cols-3">
            {masteryLesson.applications.map((application, index) => {
              const icons = [School, Building2, SearchCheck];
              const Icon = icons[index];
              return <article key={application.title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between"><span className="flex size-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"><Icon className="size-4" aria-hidden="true" /></span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{application.place}</span></div><h4 className="mt-4 font-bold text-slate-950 dark:text-white">{application.title}</h4><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{application.explanation}</p><p className="mt-4 border-t border-slate-200 pt-3 text-xs font-medium leading-6 text-blue-800 dark:border-slate-800 dark:text-blue-200"><strong>動手做：</strong>{application.action}</p></article>;
            })}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
          <aside className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900 dark:bg-indigo-950/25"><div className="flex items-center gap-2"><BookOpenCheck className="size-5 text-indigo-700 dark:text-indigo-300" /><h3 className="font-bold text-indigo-950 dark:text-indigo-100">對齊 108 課綱與正式能力</h3></div><p className="mt-3 text-sm leading-7 text-indigo-950/80 dark:text-indigo-100/85">{masteryLesson.curriculumAnchor}</p></aside>
          <aside className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900 dark:bg-emerald-950/25"><div className="flex items-center gap-2"><CircleCheckBig className="size-5 text-emerald-700 dark:text-emerald-300" /><h3 className="font-bold text-emerald-950 dark:text-emerald-100">真正掌握的五項證據</h3></div><ul className="mt-3 space-y-2 text-xs leading-6 text-emerald-950/80 dark:text-emerald-100/85">{masteryLesson.masteryEvidence.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true">✓</span><span>{item}</span></li>)}</ul></aside>
        </div>
      </section>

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
              className="absolute top-4 right-4 z-10 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-black/90 transition-colors"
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

      {/* === [Topic Infographic & Concept Blueprint] === */}
      <TopicInfographicCard subjectSlug={subject.slug} topicSlug={topic.slug} />

      {/* Embedded Dynamic Interactive Visualizer Widget */}
      <section className="lesson-deferred-section space-y-4" aria-label="互動式幾何與力學模擬器">
        <InteractiveVisualizer subjectSlug={subject.slug} topicSlug={topic.slug} />
      </section>

      {/* === [Iconic Landmark Engineering Case Study & Field Insight] === */}
      <section className="lesson-deferred-section rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/30 dark:bg-sky-950/20 p-5 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-sky-200/60 dark:border-sky-900/40 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">
              🏛️
            </span>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-sky-700 dark:text-sky-300 font-bold block">
                台灣經典建築實務工程案例
              </span>
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                {deepKnowledge.landmarkCase.name}
              </h3>
            </div>
          </div>
          <span className="rounded-full bg-sky-100 dark:bg-sky-900/60 px-2.5 py-0.5 text-xs font-mono font-bold text-sky-800 dark:text-sky-200 border border-sky-300 dark:border-sky-700">
            📍 {deepKnowledge.landmarkCase.location}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 text-xs leading-relaxed">
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-mono font-bold text-slate-500 block">結構與構造特色：</span>
            <p className="text-slate-700 dark:text-slate-300">
              {deepKnowledge.landmarkCase.structuralFeature}
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-mono font-bold text-sky-600 dark:text-sky-400 block">教學核心洞察：</span>
            <p className="text-slate-700 dark:text-slate-300">
              {deepKnowledge.landmarkCase.pedagogicalInsight}
            </p>
          </div>
        </div>

        {/* Construction Site Practical Insight */}
        <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-sky-200 dark:border-sky-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 font-mono">
              <span>🏗️</span> 營造現場工程師實務對照：
            </span>
            <p className="text-slate-600 dark:text-slate-400">
              本章理論對應公共工程施工規範與現場抽樣查核，深入了解施工安全、材料驗收與圖說檢討細節。
            </p>
          </div>
          <Link
            href="/field-guide"
            className="shrink-0 rounded-lg bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 font-mono font-bold transition-colors"
          >
            查閱現場手冊 →
          </Link>
        </div>
      </section>

      {/* === [Problem-Solving Decision Matrix & Exam Trend] === */}
      <section id="traps" className="lesson-deferred-section scroll-mt-24 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/20 dark:bg-amber-950/20 p-5 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 dark:border-amber-900/40 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-amber-600 text-white text-xs font-mono font-bold">
              ⚡
            </span>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              統測解題決策樹 (3-Step Decision Flow)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-red-100 dark:bg-red-950/80 px-2.5 py-0.5 text-xs font-bold text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
              111–115 年本章收錄 {mappedExamQuestions.length} 題
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-xs leading-relaxed">
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-mono font-bold text-amber-700 dark:text-amber-300 block">步驟 1：題型識別</span>
            <p className="text-slate-700 dark:text-slate-300">{deepKnowledge.decisionFlow.step1}</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-mono font-bold text-blue-700 dark:text-blue-300 block">步驟 2：公式選定與展開</span>
            <p className="text-slate-700 dark:text-slate-300">{deepKnowledge.decisionFlow.step2}</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 block">步驟 3：常識驗算與破題</span>
            <p className="text-slate-700 dark:text-slate-300">{deepKnowledge.decisionFlow.step3}</p>
          </div>
        </div>

        <div className="rounded-xl bg-amber-100/60 dark:bg-amber-950/60 p-3.5 text-xs text-amber-950 dark:text-amber-200 border border-amber-300/80 dark:border-amber-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            🎯 <strong>秒殺破題口訣：</strong>
            {deepKnowledge.examTrend.killerTrick}
          </div>
          <Link
            href="/cheatsheets"
            className="shrink-0 font-mono text-[11px] font-bold text-amber-900 dark:text-amber-300 underline hover:text-amber-700"
          >
            考點公式速查卡 →
          </Link>
        </div>
      </section>

      {/* V8 Fatal Trap X-Ray Dual-Column Comparison */}
      {topic.fatalTraps && topic.fatalTraps.length > 0 && (
        <FatalTrapXRay traps={topic.fatalTraps} />
      )}

      {/* === [CNS Standards & Bilingual Technical Glossary Tabs] === */}
      <section className="lesson-deferred-section grid gap-4 sm:grid-cols-2">
        {/* CNS Standard Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500">
            <span>📑</span>
            <span>國家標準與建築法規條文</span>
          </div>
          <h4 className="font-serif text-sm font-bold text-blue-900 dark:text-blue-200">
            {deepKnowledge.cnsAndCodes.code}：{deepKnowledge.cnsAndCodes.title}
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {deepKnowledge.cnsAndCodes.description}
          </p>
        </div>

        {/* Bilingual Glossary Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <span>🌐</span>
              <span>國際營建雙語名詞庫</span>
            </span>
            <span className="text-[10px] text-slate-400">ASTM / ACI / ISO</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {deepKnowledge.bilingualTerms.map((term, tIdx) => (
              <div key={tIdx} className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2 border border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-white block font-mono text-[11px]">
                  {term.en}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  {term.zh} {term.abbr && `(${term.abbr})`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === [Expert Council 7x7 Master Evolution Matrix] === */}
      <ExpertCouncilDeepMatrix subjectSlug={subject.slug} topic={topic} />

      <section id="seven-iterations" className="lesson-deferred-section scroll-mt-24 space-y-5" aria-labelledby="seven-iterations-title">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-violet-600 px-3 py-1 text-xs font-bold text-white">七輪深度精熟</span>
              <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">觀念 → 推導 → 遷移</span>
              <span className="rounded-full border border-blue-300 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200">依自己的卡點選一輪練習</span>
            </div>
            <span className="font-mono text-xs font-bold text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 px-3 py-1 rounded-full">
              七輪進度：{Object.values(completedIterations).filter(Boolean).length} / 7 輪完成
            </span>
          </div>
          <h2 id="seven-iterations-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">從看懂到能遷移：七次有證據的深化</h2>
          <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400">
            七輪不是重複複習：依序補先備知識、概念網、推導、多重表徵、錯誤診斷、歷屆題變式與長期精熟。每輪皆有新增知識、引導問題及五項品質檢核。
          </p>
        </div>

        {/* PDCA 雙軌品質循環卡 (Plan-Do-Check-Act 閉環自律學習系統) */}
        <div className="rounded-2xl border border-violet-200/90 dark:border-violet-900/60 bg-gradient-to-r from-violet-50/60 via-white to-blue-50/40 dark:from-violet-950/20 dark:via-slate-900 dark:to-blue-950/20 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-100 dark:border-violet-900/40 pb-2.5">
            <span className="text-xs font-mono font-bold text-violet-800 dark:text-violet-300 flex items-center gap-1.5">
              <span>🔄</span> PDCA 雙軌品質精進循環（從 108 課綱條目到統測高階遷移）
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Plan ➜ Do ➜ Check ➜ Act</span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-4 text-xs">
            <div className="rounded-xl bg-white/90 dark:bg-slate-900/90 p-3 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="font-mono font-bold text-blue-700 dark:text-blue-300 block">P · Plan 計畫輸入</span>
              <p className="text-slate-600 dark:text-slate-400">R1 先備知識精確定義 ➜ R2 概念機制因果網。</p>
            </div>
            <div className="rounded-xl bg-white/90 dark:bg-slate-900/90 p-3 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="font-mono font-bold text-teal-700 dark:text-teal-300 block">D · Do 執行建模</span>
              <p className="text-slate-600 dark:text-slate-400">R3 原理逐步推導 ➜ R4 多重表徵（插圖/圖表/對照表）。</p>
            </div>
            <div className="rounded-xl bg-white/90 dark:bg-slate-900/90 p-3 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="font-mono font-bold text-amber-700 dark:text-amber-300 block">C · Check 檢核診斷</span>
              <p className="text-slate-600 dark:text-slate-400">R5 認知錯誤分類、最小反例校正與陷阱防禦。</p>
            </div>
            <div className="rounded-xl bg-white/90 dark:bg-slate-900/90 p-3 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="font-mono font-bold text-rose-700 dark:text-rose-300 block">A · Act 校正遷移</span>
              <p className="text-slate-600 dark:text-slate-400">R6 歷屆變式題型 ➜ R7 跨概念綜合遷移與長期精熟。</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {iterationPacks.map((pack) => {
            const isDone = !!completedIterations[pack.iteration];
            return (
              <details key={pack.iteration} className="group rounded-2xl border border-violet-200 bg-white shadow-xs open:border-violet-400 dark:border-violet-900 dark:bg-slate-900">
                <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 p-4 sm:p-5">
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white transition-colors ${isDone ? 'bg-emerald-600' : 'bg-violet-600'}`}>
                    {isDone ? '✓' : `R${pack.iteration}`}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                      <span>{pack.title}</span>
                      {isDone && (
                        <span className="rounded bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-200">
                          已精熟
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-xs leading-5 text-slate-500 dark:text-slate-400">{pack.purpose}</span>
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleIterationProgress(pack.iteration);
                    }}
                    className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-700'
                        : 'bg-slate-100 text-slate-600 border border-slate-300 hover:bg-violet-50 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {isDone ? '✓ 已完成本輪' : '標記完成本輪'}
                  </button>
                  <span className="hidden rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 sm:inline">{pack.knowledgePoints.length} 個學習重點</span>
                  <span className="text-violet-600 transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
                </summary>
                <div className="grid gap-4 border-t border-violet-100 p-4 sm:p-5 lg:grid-cols-[1.2fr_0.8fr] dark:border-violet-950">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-violet-800 dark:text-violet-200">本輪新增知識</h3>
                      <button
                        type="button"
                        onClick={() => toggleIterationProgress(pack.iteration)}
                        className="sm:hidden text-xs font-bold text-violet-600 dark:text-violet-400"
                      >
                        {isDone ? '✓ 已完成' : '點擊標記完成'}
                      </button>
                    </div>
                    <ol className="space-y-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                      {pack.knowledgePoints.map((point, index) => <li key={point} className="flex gap-2"><span className="font-mono font-bold text-violet-600">{index + 1}.</span><span>{point}</span></li>)}
                    </ol>

                    {/* Dual-Coding Fast Access for R4 and R2 */}
                    {(pack.iteration === 4 || pack.iteration === 2) && conceptVisuals.length > 0 && (
                      <div className="rounded-xl border border-blue-200 bg-blue-50/70 dark:border-blue-900/60 dark:bg-blue-950/30 p-3 text-xs flex items-center justify-between gap-2">
                        <span className="text-blue-900 dark:text-blue-200 font-bold">
                          📐 本章具備 {conceptVisuals.length} 幅專屬工程向量圖解、統計圖表與規格對照表
                        </span>
                        <button
                          type="button"
                          onClick={() => jumpTo('principles')}
                          className="shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold px-2.5 py-1 transition cursor-pointer"
                        >
                          跳至圖表專區 →
                        </button>
                      </div>
                    )}

                    <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/30">
                      <h3 className="mb-2 text-xs font-bold text-amber-900 dark:text-amber-200">引導問題</h3>
                      <ul className="space-y-2 text-sm leading-6 text-amber-950 dark:text-amber-100">
                        {pack.guidedQuestions.map((question) => <li key={question}>• {question}</li>)}
                      </ul>
                    </div>
                  </div>
                  <aside className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                    <h3 className="mb-2 text-sm font-bold text-blue-900 dark:text-blue-200">完成後，用這五點檢查理解</h3>
                    <ul className="space-y-2 text-xs leading-6 text-blue-950 dark:text-blue-100">
                      {pack.qualityUpgrades.map((upgrade) => <li key={upgrade} className="flex gap-2"><span aria-hidden="true">✓</span><span>{upgrade}</span></li>)}
                    </ul>
                  </aside>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* === Stage 2: 觀念精講與動態圖解 === */}
      <div id="stage-concepts" className="scroll-mt-24 space-y-3 pt-6">
        <div className="flex items-center gap-3 px-1">
          <div className="flex size-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
            <IconDraftingTools size={20} strokeWidth={1.8} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
              Stage 2 · Core Concepts & Visual Models
            </span>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              階段二 · 觀念精講與動態圖解（建立空間表徵與數學模型）
            </h2>
          </div>
        </div>
      </div>

      {/* === Core Concepts List === */}
      <div id="principles" className="lesson-deferred-section scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>核心觀念與名詞精講</span>
            <span className="text-xs font-mono font-normal text-slate-500">
              (點擊「標記為理解」記錄學習進度)
            </span>
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
            <span className="rounded-full bg-blue-50 dark:bg-sky-950/60 border border-blue-200 dark:border-sky-800 px-2.5 py-0.5 font-bold text-blue-700 dark:text-sky-300">
              📐 插圖 {conceptVisuals.filter((v) => v.kind === 'diagram').length}
            </span>
            <span className="rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2.5 py-0.5 font-bold text-teal-700 dark:text-teal-300">
              📈 統計圖表 {conceptVisuals.filter((v) => v.kind === 'chart').length}
            </span>
            <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2.5 py-0.5 font-bold text-indigo-700 dark:text-indigo-300">
              📊 對照表格 {conceptTableCount + conceptVisuals.filter((v) => v.kind === 'table' || (v.kind === 'chart' && v.table)).length}
            </span>
          </div>
        </div>

        {/* Visual & Table Atlas Quick-Jump Strip */}
        {(conceptVisuals.length > 0 || conceptTableCount > 0) && (
          <div
            className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-3.5 sm:p-4 space-y-2.5 print:hidden"
            aria-label="本章插圖、數據圖表與對照表格快速導覽"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <span>🗺️</span>
                <span>本章插圖・數據圖表・對照表格視覺速覽（點擊直接跳轉該圖表）</span>
              </span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
                雙重編碼 (Dual-Coding) 視覺輔助教學
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topic.concepts.map((c, cIdx) => {
                const visuals = visualsByConcept[cIdx] ?? [];
                return visuals.map((v, vIdx) => {
                  const figNo = `${cIdx + 1}-${vIdx + 1}`;
                  const badgeTone =
                    v.kind === 'diagram'
                      ? 'border-blue-200 bg-white text-blue-800 hover:bg-blue-50 dark:border-sky-800/80 dark:bg-slate-900 dark:text-sky-300 dark:hover:bg-sky-950/60'
                      : v.kind === 'chart'
                      ? 'border-teal-200 bg-white text-teal-800 hover:bg-teal-50 dark:border-teal-800/80 dark:bg-slate-900 dark:text-teal-300 dark:hover:bg-teal-950/60'
                      : 'border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-50 dark:border-indigo-800/80 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-indigo-950/60';
                  const icon = v.kind === 'diagram' ? '📐 圖解' : v.kind === 'chart' ? '📈 圖表' : '📊 表格';
                  return (
                    <button
                      key={`${figNo}-${v.title}`}
                      type="button"
                      onClick={() => jumpTo(`figure-${figNo}`)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors shadow-2xs cursor-pointer ${badgeTone}`}
                      title={`跳轉至 ${icon} ${figNo}：${v.title}`}
                    >
                      <span className="font-mono font-bold text-[10px] opacity-85">
                        {icon} {figNo}
                      </span>
                      <span className="truncate max-w-[14rem] sm:max-w-[18rem]">{v.title}</span>
                    </button>
                  );
                });
              })}
            </div>
          </div>
        )}

        {topic.concepts.map((concept, index) => {
          const isChecked = !!completedConcepts[index];
          const isHighlighted = !!highlightedMap[index];
          const attachedVisuals = visualsByConcept[index] ?? [];
          const hasDiagramVisual = attachedVisuals.some((v) => v.kind === 'diagram') || Boolean(concept.diagram);
          const hasChartVisual = attachedVisuals.some((v) => v.kind === 'chart');
          const hasTableVisual = attachedVisuals.some((v) => v.kind === 'table') || Boolean(concept.table);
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
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white shadow-xs"
                    style={{ backgroundColor: `var(--color-${subject.color})` }}
                  >
                    {index + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                        核心觀念 {index + 1}
                      </p>
                      {isChecked && (
                        <span className="rounded bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-200">
                          ✓ 已熟練
                        </span>
                      )}
                      {concept.boost && (
                        <span className="boost-badge">頂標加值</span>
                      )}
                      {isHighlighted && (
                        <span className="rounded bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-200 border border-amber-300/50 inline-flex items-center gap-1 font-mono">
                          <Sparkles className="size-2.5 text-amber-600 dark:text-amber-300" />
                          核心突破點
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
                      <span>{concept.heading}</span>
                      {hasDiagramVisual && (
                        <span className="rounded-md bg-blue-100/70 dark:bg-sky-950/60 px-2 py-0.5 text-[10px] font-mono text-blue-800 dark:text-sky-300 border border-blue-300/60 dark:border-sky-800">
                          📐 向量圖解
                        </span>
                      )}
                      {hasChartVisual && (
                        <span className="rounded-md bg-teal-100/70 dark:bg-teal-950/60 px-2 py-0.5 text-[10px] font-mono text-teal-800 dark:text-teal-300 border border-teal-300/60 dark:border-teal-800">
                          📈 數據圖表
                        </span>
                      )}
                      {concept.formula && (
                        <span className="rounded-md bg-amber-100/70 dark:bg-amber-950/60 px-2 py-0.5 text-[10px] font-mono text-amber-800 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800">
                          📐 核心公式
                        </span>
                      )}
                      {hasTableVisual && (
                        <span className="rounded-md bg-indigo-100/70 dark:bg-indigo-950/60 px-2 py-0.5 text-[10px] font-mono text-indigo-800 dark:text-indigo-300 border border-indigo-300/60 dark:border-indigo-800">
                          📊 重點矩陣
                        </span>
                      )}
                      {Boolean(concept.steps?.length) && (
                        <span className="rounded-md bg-teal-100/70 dark:bg-teal-950/60 px-2 py-0.5 text-[10px] font-mono text-teal-800 dark:text-teal-300 border border-teal-300/60 dark:border-teal-800">
                          🛠️ SOP 步驟
                        </span>
                      )}
                    </h3>
                    <div className="mt-1.5">
                      <ConceptOutlineChips subjectSlug={subject.slug} refs={concept.outlineRefs} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* Highlight key concept button */}
                  <button
                    type="button"
                    onClick={() => toggleConceptHighlightAction(index)}
                    title={isHighlighted ? '取消重點螢光標記' : '標記為核心突破點（螢光筆）'}
                    className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      isHighlighted
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <Sparkles className="size-3.5" />
                    <span className="hidden sm:inline">{isHighlighted ? '已標記重點' : '螢光標記'}</span>
                  </button>

                  {/* Mark as understood button */}
                  <button
                    onClick={() => toggleConceptProgress(index)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/50'
                    }`}
                  >
                    {isChecked ? '✓ 已標記理解' : '標記為理解'}
                  </button>
                </div>
              </div>

              {/* Concept Body with MathText Rendering */}
              <div className="concept-body whitespace-pre-line text-[15px] sm:text-[15.5px] leading-[1.8] text-slate-700 dark:text-slate-300 border-l-2 border-slate-200 dark:border-slate-800 pl-4 py-0.5">
                <MathText content={concept.body} />
              </div>

              {/* 速記卡：頂標加值觀念的資訊圖卡（手機兩欄、平板以上四欄） */}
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

              {/* Concept figures: diagrams / charts / comparison tables placed right after the explanation (dual coding) */}
              {visualsByConcept[index]?.length ? (
                <div className="concept-figures space-y-4">
                  {visualsByConcept[index].map((visual, visualIndex) => (
                    <ConceptFigure key={visual.title} visual={visual} figureNumber={`${index + 1}-${visualIndex + 1}`} />
                  ))}
                </div>
              ) : null}

              {/* Step Sequence if available */}
              {concept.steps?.length ? (
                <div className="concept-steps space-y-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-teal-700 dark:text-teal-300 font-bold flex items-center gap-1.5">
                      <span>🛠️</span> 標準操作與推導步驟 (SOP)
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">共 {concept.steps.length} 步驟</span>
                  </div>
                  <ol className="space-y-2.5">
                    {concept.steps.map((step, stepIndex) => (
                      <li key={step} className="flex gap-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200 bg-white/70 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800/60 shadow-2xs">
                        <span
                          className="font-mono font-bold shrink-0 text-xs mt-0.5"
                          style={{ color: `var(--color-${subject.color})` }}
                        >
                          步驟 {stepIndex + 1}.
                        </span>
                        <span className="flex-1">
                          <MathText content={step} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              {/* Formula & Symbol Card with 1-click copy */}
              {concept.formula ? (
                <div
                  className="relative space-y-3 rounded-r-xl border-l-4 bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-5 shadow-xs"
                  style={{ borderColor: `var(--color-${subject.color})` }}
                  role="note"
                  aria-label="公式與使用提醒"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                      📐 核心公式與符號速查
                    </span>
                    <button
                      onClick={() => handleCopyFormula(concept.formula!, index)}
                      className="flex items-center gap-1 rounded-md bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-mono text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors shadow-2xs"
                    >
                      {copiedFormulaIndex === index ? '✓ 已複製' : '📋 複製公式'}
                    </button>
                  </div>
                  <div className="mobile-scroll overflow-x-auto whitespace-pre-line font-mono text-base leading-relaxed text-slate-900 dark:text-white font-bold sm:text-lg">
                    <MathText content={concept.formula} />
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong>解題檢查五步驟：</strong>
                    寫出已知與未知 → 統一單位制 (m/mm, kN/N, MPa) → 選用主公式 → 代入計算 → 檢核正負號與物理量合理性。
                  </p>
                </div>
              ) : null}

              {/* Structured Comparison Table */}
              {concept.table ? (
                <div className="concept-table rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs overflow-hidden" role="region" aria-label={`${concept.heading}重點整理表`}>
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-bold flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300">
                      <span aria-hidden="true">📊</span> 重點整理與核心矩陣
                    </span>
                    <span className="print:hidden hidden sm:inline text-slate-600 dark:text-slate-400">
                      左右滑動可完整查看表格
                    </span>
                  </div>
                  <div className="mobile-scroll overflow-x-auto" tabIndex={0}>
                    <table className="min-w-[42rem] w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="bg-slate-100/70 dark:bg-slate-800/60">
                          {concept.table.headers.map((header) => (
                            <th key={header} className="border-b border-slate-200 dark:border-slate-700 px-4 py-3 font-bold text-slate-900 dark:text-white">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {concept.table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 transition-colors odd:bg-transparent even:bg-slate-50/40 dark:even:bg-slate-800/20">
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex} className="whitespace-pre-line px-4 py-3 leading-relaxed text-slate-700 dark:text-slate-300 font-normal">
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

              {/* Concept-Level Engineering Diagram / Visual Illustration */}
              {concept.diagram ? (
                <div className="concept-diagram rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold font-mono text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <span aria-hidden="true">📐</span> {concept.diagram.title}
                    </span>
                    {concept.diagram.caption && (
                      <span className="text-slate-500 dark:text-slate-400 text-[11px] font-mono">{concept.diagram.caption}</span>
                    )}
                  </div>
                  {concept.diagram.svg && (
                    <div
                      className="w-full overflow-hidden rounded-lg bg-white dark:bg-slate-950 p-2 border border-slate-200/80 dark:border-slate-800/80 shadow-xs"
                      dangerouslySetInnerHTML={{ __html: concept.diagram.svg }}
                    />
                  )}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      {/* === 隨堂 30 秒觀念微檢測 (Interactive Concept Micro-Quiz) === */}
      <TopicInteractiveMicroQuiz subject={subject} topic={topic} />

      {/* === Stage 3: 解題思維與避坑指南 === */}
      <div id="stage-worked-traps" className="scroll-mt-24 space-y-3 pt-6">
        <div className="flex items-center gap-3 px-1">
          <div className="flex size-9 items-center justify-center rounded-xl bg-amber-600 text-white shadow-xs">
            <IconFastFormula size={20} strokeWidth={1.8} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
              Stage 3 · Worked Examples & Trap Defense
            </span>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              階段三 · 解題思維與避坑指南（名師示範思維與陷阱 X 光）
            </h2>
          </div>
        </div>
      </div>

      {/* === Worked Examples Section === */}
      {topic.worked_examples?.length ? (
        <section id="worked" className="lesson-deferred-section scroll-mt-24 space-y-4 pt-4" aria-labelledby="worked-title">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
                Step-by-Step Worked Examples
              </span>
              <h2 id="worked-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                精選考點步驟化經典例題
              </h2>
              <p className="mt-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">本頁共 {masteryQuestionCount} 題完整練習；每題至少五段推導與檢核。</p>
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
                <div key={index} className="rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/20 dark:bg-blue-950/20 p-5 sm:p-7 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-bold text-white shadow-2xs">
                      經典示範題 {index + 1}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
                      難度評級：{we.difficulty}
                    </span>
                  </div>
                  <div className="font-bold leading-relaxed text-slate-900 dark:text-white text-base">
                    <MathText content={we.question} />
                  </div>

                  {/* Print-only blank answer area (練習卷模式) */}
                  <div className="print-answer-box" aria-hidden="true" />

                  {/* Junyi-style Progressive 3-Stage Hint Deck */}
                  <div className="print:hidden">
                    <TopicProgressiveHintDeck
                      example={we}
                      topicTitle={topic.title}
                      questionExcerpt={(() => {
                        const plain = we.question.replace(/<[^>]*>/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
                        return plain.length > 50 ? `${plain.slice(0, 50)}...` : plain;
                      })()}
                    />
                  </div>

                  {/* Toggle solution steps button */}
                  <button
                    onClick={() => toggleSteps(index)}
                    className="flex items-center gap-1.5 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    {isStepsShown ? '🙈 隱藏推導與計算步驟' : '💡 查看標準解題 SOP 與詳細推導步驟'}
                  </button>

                  <div
                    className={`solution-steps grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isStepsShown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-3 border-t border-blue-200/60 dark:border-blue-900/40 pt-4 mt-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block font-bold">
                          步驟化推導流程 (Derivation SOP)
                        </span>
                        <ol className="space-y-2 pl-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {buildDetailedSolution(we).map((step) => (
                            <li key={step} className="list-decimal">
                              <MathText content={step} />
                            </li>
                          ))}
                        </ol>
                        <div className="rounded-xl bg-blue-100/70 dark:bg-blue-900/40 p-4 text-sm font-bold text-blue-950 dark:text-blue-100 border border-blue-200 dark:border-blue-800">
                          🎯 <strong>最終標準解答：</strong>
                          <MathText content={we.answer} />
                        </div>
                        {(we.commonMistake || we.eliteShortcut) && (
                          <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
                            {we.commonMistake && (
                              <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                                <span className="font-bold text-amber-800 dark:text-amber-300 block mb-1">⚠️ 常見易錯陷阱與防範：</span>
                                <MathText content={we.commonMistake} />
                              </div>
                            )}
                            {we.eliteShortcut && (
                              <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-3 text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">
                                <span className="font-bold text-indigo-800 dark:text-indigo-300 block mb-1">⚡ 考場秒殺捷徑與驗算：</span>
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

          {/* V8 Elite Mental Model Panel (Dimensional Reduction) */}
          {topic.eliteMentalModels && topic.eliteMentalModels.length > 0 && (
            <div className="pt-2">
              <EliteMentalModel models={topic.eliteMentalModels} topicTitle={topic.title} />
            </div>
          )}
        </section>
      ) : null}

      {/* === Stage 4: 全真測驗與錯題反思 === */}
      <div id="stage-exam-practice" className="scroll-mt-24 space-y-3 pt-6">
        <div className="flex items-center gap-3 px-1">
          <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <IconExamLicense size={20} strokeWidth={1.8} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block">
              Stage 4 · Active Retrieval & Diagnostic Mastery
            </span>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              階段四 · 全真測驗與錯題反思（歷屆統測題型分析、章節練習與真題實戰）
            </h2>
          </div>
        </div>
      </div>

      {/* === 歷屆統測題型分析與破題知識對照 (111–115 Past Exam Question Type Matrix) === */}
      <section
        id="exam-type-analysis"
        className="lesson-deferred-section scroll-mt-24 rounded-3xl border border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/50 via-white to-blue-50/40 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900 p-5 sm:p-7 shadow-xs space-y-5"
        aria-labelledby="exam-type-analysis-title"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 dark:border-indigo-900/50 pb-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold block">
              111–115 TCTE Question Type Analysis & Knowledge Mapping
            </span>
            <h3 id="exam-type-analysis-title" className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              📊 本章歷屆統測必考題型分析與破題對照
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              由近五年統測真題逆向回推本章核心命題方向，確認上方觀念、公式與下方例題練習完整覆蓋考點：
            </p>
          </div>
          <span className="rounded-xl bg-indigo-100 dark:bg-indigo-900/60 px-3 py-1.5 text-xs font-mono font-bold text-indigo-900 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800">
            命題熱度：{deepKnowledge.examTrend.frequency}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {deepKnowledge.examTrend.keyQuestionTypes.map((qType, idx) => (
            <div
              key={qType}
              className="flex items-start gap-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 p-4 shadow-2xs"
            >
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-mono font-bold text-white">
                {idx + 1}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  <MathText content={qType} />
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  對應訓練：<a href="#worked" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">示範例題</a> ·{' '}
                  <a href="#practice" className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium">自我檢測</a>
                  {mappedExamQuestions.length > 0 && (
                    <>
                      {' '}· <a href="#exam-questions-section" className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium">歷屆真題實戰</a>
                    </>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 lg:grid-cols-3 pt-1">
          <div className="rounded-2xl border border-blue-200/70 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/25 p-4 text-xs space-y-1.5">
            <span className="font-mono font-bold text-blue-700 dark:text-blue-300 uppercase">Step 1 · 審題與題型辨識</span>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <MathText content={deepKnowledge.decisionFlow.step1} />
            </p>
          </div>
          <div className="rounded-2xl border border-indigo-200/70 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-950/25 p-4 text-xs space-y-1.5">
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 uppercase">Step 2 · 選用公式與觀念</span>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <MathText content={deepKnowledge.decisionFlow.step2} />
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 text-xs space-y-1.5">
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 uppercase">Step 3 · 考場破題與驗算鐵律</span>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <MathText content={deepKnowledge.examTrend.killerTrick} />
            </p>
          </div>
        </div>
      </section>

      {/* === Self Practice Section === */}
      {practices.length ? (
        <section id="practice" className="lesson-deferred-section scroll-mt-24 space-y-4 pt-4" aria-labelledby="practice-title">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">
              Progressive Self-Assessment · 統測題型對標演練
            </span>
            <h2 id="practice-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              漸進式自我練習與即時分步詳解 ({practices.length} 題)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              先依上方破題流程獨立作答（可先點開提示），再展開核對完整推導步驟、易錯陷阱與秒殺驗算捷徑：
            </p>
          </div>

          <div className="space-y-3">
            {practices.map((practice, index) => {
              const isPracticeShown = !!showPracticeAnswers[index];
              const isHintShown = !!showPracticeHints[index];
              const selfStatus = practiceSelfEval[index];
              const effectiveHints = buildPracticeHints(practice, topic.title);
              return (
                <div
                  key={index}
                  className={`group rounded-2xl border p-5 sm:p-6 shadow-xs transition-colors ${
                    selfStatus === 'mastered'
                      ? 'border-emerald-300 bg-emerald-50/20 dark:border-emerald-800/80 dark:bg-emerald-950/15'
                      : selfStatus === 'review'
                        ? 'border-amber-300 bg-amber-50/20 dark:border-amber-800/80 dark:bg-amber-950/15'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  {/* Not a <button>: the question may contain MathText TTS buttons, and a button inside a button is
                      re-parented by the HTML parser (hydration error #418). The explicit toggle below serves keyboards. */}
                  <div
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('button')) return;
                      setShowPracticeAnswers((prev) => ({ ...prev, [index]: !prev[index] }));
                    }}
                    className="print-keep w-full text-left font-bold leading-relaxed text-slate-900 dark:text-white flex items-start gap-2.5 cursor-pointer"
                  >
                    <span className="mt-0.5 shrink-0 rounded-md bg-emerald-600 px-2 py-0.5 text-xs text-white shadow-2xs font-mono">
                      題型演練 {index + 1}
                    </span>
                    <div className="flex-1">
                      <MathText content={practice.question} />
                      <div className="print:hidden mt-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-mono font-normal text-slate-600 dark:text-slate-400">
                          難度：{practice.difficulty}
                        </span>
                        {effectiveHints.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setShowPracticeHints((prev) => ({ ...prev, [index]: !prev[index] }))}
                            className="rounded-md border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:text-amber-300 hover:bg-amber-100 cursor-pointer"
                          >
                            {isHintShown ? '🙈 收合破題提示' : `💡 先看破題提示 (${effectiveHints.length})`}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setShowPracticeAnswers((prev) => ({ ...prev, [index]: !prev[index] }))}
                          aria-expanded={isPracticeShown}
                          className="rounded-md border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 cursor-pointer"
                        >
                          {isPracticeShown ? '🔼 收合詳解與步驟' : '📖 展開完整解題步驟與解析'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {isHintShown && effectiveHints.length > 0 && (
                    <div className="print:hidden mt-3 rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/25 p-3.5 text-xs space-y-1.5 text-amber-950 dark:text-amber-100">
                      <p className="font-bold text-amber-800 dark:text-amber-300">💡 解題方向提示（先自己列式算看看）：</p>
                      <ul className="list-disc pl-4 space-y-1">
                        {effectiveHints.map((hint) => (
                          <li key={hint}>
                            <MathText content={hint} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Print-only blank answer area (練習卷模式) */}
                  <div className="print-answer-box" aria-hidden="true" />

                  <div
                    className={`solution-steps grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isPracticeShown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-5 space-y-4 border-t border-slate-200 dark:border-slate-800 pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            📝 分步解題推導與驗算解析 (Step-by-Step Solution)
                          </span>
                          <span className="text-xs font-mono text-slate-500">難度評級：{practice.difficulty}</span>
                        </div>
                        <ol className="space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {buildDetailedSolution(practice).map((step) => (
                            <li key={step} className="list-decimal">
                              <MathText content={step} />
                            </li>
                          ))}
                        </ol>
                        <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 p-4 text-sm font-bold text-emerald-950 dark:text-emerald-100">
                          🎯 <strong>標準答案：</strong>
                          <MathText content={practice.answer} />
                        </div>
                        {(practice.commonMistake || practice.eliteShortcut) && (
                          <div className="grid gap-3 sm:grid-cols-2">
                            {practice.commonMistake && (
                              <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                                <span className="font-bold text-amber-800 dark:text-amber-300 block mb-1">⚠️ 易錯盲點與陷阱提醒：</span>
                                <MathText content={practice.commonMistake} />
                              </div>
                            )}
                            {practice.eliteShortcut && (
                              <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-3.5 text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">
                                <span className="font-bold text-indigo-800 dark:text-indigo-300 block mb-1">⚡ 考場秒殺與心算口訣：</span>
                                <MathText content={practice.eliteShortcut} />
                              </div>
                            )}
                          </div>
                        )}
                        <div className="print:hidden flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                          <span className="text-slate-500 dark:text-slate-400 font-medium">答題自我檢核：</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setPracticeSelfEval((prev) => ({ ...prev, [index]: 'mastered' }))}
                              className={`rounded-lg px-3 py-1 font-bold transition-colors cursor-pointer ${
                                selfStatus === 'mastered'
                                  ? 'bg-emerald-600 text-white'
                                  : 'border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50'
                              }`}
                            >
                              ✅ 已能獨立算對
                            </button>
                            <button
                              type="button"
                              onClick={() => setPracticeSelfEval((prev) => ({ ...prev, [index]: 'review' }))}
                              className={`rounded-lg px-3 py-1 font-bold transition-colors cursor-pointer ${
                                selfStatus === 'review'
                                  ? 'bg-amber-600 text-white'
                                  : 'border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50'
                              }`}
                            >
                              🔄 需再複習步驟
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

      {/* === [Complete Knowledge Mastery Checklist & Audit] === */}
      <TopicMasteryChecklist
        subject={subject}
        topic={topic}
        deepKnowledge={deepKnowledge}
        realLifeGuide={realLifeGuide}
        starNode={starNode}
        isStarLit={isStarLit}
      />

      <ExamTeachingWorkshop entries={teachingEntries} />
      {/* === [Mapped Past Exam Questions: Active Retrieval Section] === */}
      {mappedExamQuestions.length > 0 ? (
        <section id="exam-questions-section" className="lesson-deferred-section space-y-4 pt-4" aria-labelledby="exam-qs-title">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">
                Official TCTE Exam Questions Retrieval
              </span>
              <h2 id="exam-qs-title" className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                🎯 111–115 年統測真題實戰 ({mappedExamQuestions.length} 題)
              </h2>
              <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                本節收錄 {mappedExamQuestions.length} 題官方歷屆統測真題（含 {mappedExamQuestions.filter((q) => q.teaching).length} 題原創遷移工作坊與全題庫四步詳解推導）。點擊選項作答後即顯示分步解題推導與誘答選項分析。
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
              const repeatedPassage = Boolean(q.passage && mappedExamQuestions.slice(0,idx).some(p=>p.passage===q.passage));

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
                    <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white font-mono shadow-2xs">
                      {q.sourceLabel || `${q.year} 年統測`} · 第 {q.questionNo || idx + 1} 題
                    </span>
                    {q.sourceUrl ? (
                      <a
                        href={q.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-mono text-slate-500 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        官方題本 ↗
                      </a>
                    ) : null}
                  </div>

                  {q.passage && <details className="rounded-xl border border-blue-200 p-4 dark:border-blue-800" open={!repeatedPassage}><summary className="cursor-pointer font-bold">{q.groupTitle || '本題共同文章與題組資料'}{repeatedPassage ? '（同前題，展開重讀）' : ''}</summary><p className="mt-3 whitespace-pre-wrap text-sm leading-7">{q.passage}</p>{q.visualData?.table && <TableRenderer data={q.visualData.table} />}</details>}
                  {q.needsOriginal && <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">本題的圖面或共同條件未完整擷取。請先開啟上方官方題本核對，再作答。</p>}
                  {q.answer === '送分' ? <p className="text-sm font-bold">官方公告本題送分；可供討論，不作為熟練度或經驗值依據。</p> : q.answer.length > 1 ? <p className="text-sm">官方更正：選 {q.answer.split('').join(' 或 ')} 任一選項均接受，仍為單選題。</p> : null}
                  <div className="font-bold leading-relaxed text-slate-900 dark:text-white text-base">
                    <MathText content={q.excerpt} />
                  </div>

                  {q.figureImage && <ExamSourceFigure src={q.figureImage} alt={`${q.year} 年第 ${q.questionNo} 題${q.figureCaption?'共同題組原頁':'圖面'}`} caption={q.figureCaption} collapsed={Boolean(q.figureCaption && mappedExamQuestions.slice(0,idx).some(p=>p.figureImage===q.figureImage))} />}

                  <div className="exam-choice-grid grid gap-2 sm:grid-cols-2 text-xs">
                    {(['A', 'B', 'C', 'D'] as const).map((choice) => {
                      const isSelected = userChoice?.includes(choice) ?? false;
                      const isRightChoice = isAnswered && isAnswerChoiceCorrect(q.answer, choice);
                      return (
                        <button
                          key={choice}
                          disabled={q.answer === '送分'}
                          onClick={() => {
                            const newChoice = choice;
                            setSelectedExamAnswers((prev) => ({
                              ...prev,
                              [q.id]: newChoice,
                            }));
                            if (isOfficialSingleChoiceCorrect(q.answer, newChoice) && !awardedExamIds.current.has(q.id)) {
                              awardedExamIds.current.add(q.id);
                              if (soundEnabled) soundEngine.playCorrectChime();
                              addExp(15);
                            } else {
                              if (soundEnabled) soundEngine.playClickBeep();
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
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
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

                  {isAnswered && (
                    <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/80 p-5 text-sm text-slate-800 dark:text-slate-200 font-medium space-y-4 shadow-sm border border-slate-100 dark:border-slate-700/50">
                      <p className="text-base">
                        {isCorrect ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-2 animate-[pulse_1.5s_ease-in-out]">
                            <span className="text-xl">🎉</span> 答對了！你抓到這個題目的靈魂了！
                          </span>
                        ) : (
                          <span className="text-amber-700 dark:text-amber-400 font-bold flex flex-col gap-1">
                            <span className="flex items-center gap-2"><span className="text-xl">☕</span> 沒關係，統測本來就有陷阱！</span>
                            <span className="text-sm font-normal text-amber-900/80 dark:text-amber-200/80">你的選擇是 {userChoice}。先喝口水，我們一起來看看老師是怎麼拆解這題的：</span>
                          </span>
                        )}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                        <p className="text-sm">
                          <strong className="text-slate-700 dark:text-slate-300">官方標準答案：{q.answer}</strong>
                        </p>

                        {/* 1-Click Mistake Reason Tagging */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {mistakeCards.some((c) => c.id === q.id) ? (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800">
                              <Check className="size-3" /> 已納入錯題筆記 (Leitner 複習)
                            </span>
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
                                    title={`標記為 ${labels[r]} 並收入 1/7/21 天間隔複習筆記本`}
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
                          <Lightbulb className="size-5 text-amber-500" />
                          {walkthrough.reviewed ? '逐題深度推導：每一步都有明確依據' : '逐題解析待補：相關觀念與讀題引導'}
                        </h3>
                        {walkthrough.reviewed ? (
                          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-7 text-slate-800 dark:text-slate-200">
                            {walkthrough.solutionSteps.map((step) => (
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
                                <strong className="text-blue-700 dark:text-blue-300 block mb-0.5">1. 題目到底在問什麼？</strong>
                                <span className="text-slate-600 dark:text-slate-400">{walkthrough.restate}</span>
                              </div>
                              <div className="rounded-xl border border-blue-200/60 bg-white/80 p-3 dark:border-blue-800/50 dark:bg-slate-900/70">
                                <strong className="text-blue-700 dark:text-blue-300 block mb-0.5">2. 破題關鍵線索：</strong>
                                <span className="text-slate-600 dark:text-slate-400">{walkthrough.clues}</span>
                              </div>
                            </div>
                            <div className="rounded-xl border border-blue-200/70 bg-white/80 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-blue-800/60 dark:bg-slate-900/70 dark:text-slate-300">
                              <strong className="text-blue-800 dark:text-blue-300 block mb-1">3. 想想學過的核心規則：</strong>
                              <MathText content={walkthrough.rule} />
                            </div>
                            <div className="rounded-xl border border-emerald-200/70 bg-white/80 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-emerald-800/60 dark:bg-slate-900/70 dark:text-slate-300">
                              <strong className="text-emerald-800 dark:text-emerald-300 block mb-1">4. 核對官方答案與解析狀態</strong>
                              <MathText content={walkthrough.correct} />
                            </div>
                          </div>
                        )}
                        {walkthrough.distractors.length ? (
                          <div className="mt-4 rounded-xl bg-amber-50/80 p-4 border border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/30">
                            <p className="font-bold text-amber-900 dark:text-amber-200">👀 注意！其他選項錯在哪裡？</p>
                            <ul className="mt-2 space-y-2 leading-relaxed text-amber-900/80 dark:text-amber-100/80">
                              {walkthrough.distractors.map((item) => (
                                <li key={item}>• <MathText content={item} /></li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                        <div className="mt-2 rounded-xl bg-emerald-50/80 p-4 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/30">
                          <p className="font-bold text-emerald-900 dark:text-emerald-200">🔄 換個情境也能得分：</p>
                          <p className="mt-1 leading-relaxed text-emerald-800 dark:text-emerald-100/80">{walkthrough.transfer}</p>
                          {q.teaching && <a className="mt-2 inline-block font-bold underline" href={`#bridge-${q.id}`}>前往本題必要知識、遷移練習與完整解法 ↑</a>}
                        </div>
                      </div>
                      <nav aria-label={`${q.sourceLabel || q.year} 第 ${q.questionNo} 題知識回鏈`} className="flex flex-wrap gap-2 pt-2">
                        <a href="#exam-focus" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-white hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400 transition-colors">回上面看重點</a>
                        <a href="#principles" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-white hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400 transition-colors">複習核心原理</a>
                      </nav>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {visibleExamQuestionCount < mappedExamQuestions.length ? (
            <button
              type="button"
              onClick={() => setVisibleExamQuestionCount((count) => Math.min(count + 5, mappedExamQuestions.length))}
              className="min-h-11 w-full rounded-xl border border-indigo-300 bg-indigo-50 px-4 text-sm font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200"
            >
              再載入 {Math.min(5, mappedExamQuestions.length - visibleExamQuestionCount)} 題
            </button>
          ) : null}
        </section>
      ) : isExamSubject ? (
        <section id="exam-questions-section" className="lesson-deferred-section rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
          <p className="font-bold">本章目前沒有可誠實連入的 111–115 官方真題。</p>
          <p className="mt-1">教材與五題詳解仍依官方考綱持續建設；在逐題確認題幹確實考查本知識點之前，不以關鍵字硬掛真題，也不把合成題冒充歷屆題。</p>
        </section>
      ) : null}

      {/* === Stage 5: 延伸工程規範與學術深化 === */}
      <div id="stage-advanced" className="scroll-mt-24 space-y-3 pt-6">
        <div className="flex items-center gap-3 px-1">
          <div className="flex size-9 items-center justify-center rounded-xl bg-purple-600 text-white shadow-xs">
            <IconFieldSafety size={20} strokeWidth={1.8} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 block">
              Stage 5 · Advanced Engineering & Regulatory Standards
            </span>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              延伸進階 · 工程規範與學術深化（CNS 法規 · 雙語名詞 · 7x7 專家精熟矩陣）
            </h2>
          </div>
        </div>
      </div>

      {/* === [One-Sentence Mastery Recap & Exit Check] === */}
      <section id="sources" className="lesson-deferred-section scroll-mt-24 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-r from-indigo-50/50 via-white to-sky-50/40 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900 p-6 sm:p-7 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            🏆 離開前一句話通關自評
          </span>
          <span className="text-xs font-mono text-slate-500">30 秒自我檢核</span>
        </div>
        <p className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
          「{realLifeGuide.oneSentenceRecap}」
        </p>
        <p className="text-xs text-slate-600 dark:text-slate-400">
            能用自己的話說明是第一步。接著遮住解析，完成一道沒做過的題目，再檢查每一步理由是否成立。
        </p>
        <p className="border-t border-indigo-200 pt-3 text-xs leading-6 text-slate-500 dark:border-indigo-900 dark:text-slate-400">
          來源與版本：課程依 108 課綱與平台已登錄之統測題目覆蓋表整理；真題以題卡所連結的官方題本為準。法規、CNS 與招生採計可能更新，使用前請核對頁面標示年度及官方最新公告。
        </p>
        <div className="border-t border-indigo-200 pt-3 dark:border-indigo-900">
          <p className="mb-2 text-xs font-bold text-slate-700 dark:text-slate-300">本頁研究與交叉核對來源（最後檢查：2026-08-14）</p>
          <ul className="space-y-1.5 text-xs leading-5">
            {learningSources.map((source) => (
              <li key={source.url} className="flex items-start gap-2">
                <span className="shrink-0 rounded bg-indigo-100 px-1.5 py-0.5 font-mono text-[10px] text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">{source.kind}</span>
                <a href={source.url} target="_blank" rel="noreferrer" className="text-blue-700 underline-offset-2 hover:underline dark:text-blue-300">{source.label} ↗</a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] leading-5 text-slate-500">補教與公開解析僅用於比對題型、常見錯法與解題順序；答案及命題範圍一律以官方資料為準。</p>
        </div>
      </section>

      {/* === [A4 Printable Handout Export] === */}
      <PrintControls />

      {/* Print-only closing block: notes area + source colophon */}
      <PrintHandoutColophon
        subjectTitle={subject.title}
        topicTitle={topic.title}
        sourceNote={`第 ${currentIndex + 1} / ${subject.topics.length} 章。`}
      />

      {/* === [Chapter Mastery Milestone Celebration & Blueprint Reward] === */}
      <TopicCompletionCelebration topic={topic} subject={subject} nextTopic={nextTopic} />

      {/* === [Scaffolding: Clear Next Steps] === */}
      <section className="lesson-deferred-section mt-12 mb-8 space-y-4 rounded-3xl bg-white p-6 shadow-sm border border-slate-200/60 dark:bg-slate-900/50 dark:border-slate-800/60">
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <span>🎯</span> 接下來，你想做什麼？
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">不要勉強自己，選一個現在覺得最舒服的下一步：</p>
        <div className="grid gap-3 sm:grid-cols-3 mt-4">
          <Link href={nextTopic ? `/subjects/${subject.slug}/${nextTopic.slug}` : "/curriculum"} className="group flex flex-col gap-1 rounded-2xl bg-blue-50/50 p-4 border border-blue-100 hover:bg-blue-100/50 transition-colors dark:bg-blue-900/10 dark:border-blue-900/30">
            <span className="font-bold text-blue-700 dark:text-blue-300">繼續往下學</span>
            <span className="text-xs text-slate-500">趁著記憶猶新，看看下一個觀念。</span>
          </Link>
          <Link href="/practice" className="group flex flex-col gap-1 rounded-2xl bg-emerald-50/50 p-4 border border-emerald-100 hover:bg-emerald-100/50 transition-colors dark:bg-emerald-900/10 dark:border-emerald-900/30">
            <span className="font-bold text-emerald-700 dark:text-emerald-300">去寫一點題目</span>
            <span className="text-xs text-slate-500">測試一下剛才學到的東西，寫錯也無妨。</span>
          </Link>
          <Link href="/curriculum" className="group flex flex-col gap-1 rounded-2xl bg-amber-50/50 p-4 border border-amber-100 hover:bg-amber-100/50 transition-colors dark:bg-amber-900/10 dark:border-amber-900/30">
            <span className="font-bold text-amber-700 dark:text-amber-300">先休息一下</span>
            <span className="text-xs text-slate-500">回到首頁或課程地圖，今天已經很棒了！</span>
          </Link>
        </div>
      </section>

      {/* === 隨堂速記便籤與私房考點筆記 (Personal Study Scratchpad) === */}
      <TopicScratchpadNotes
        topicTitle={topic.title}
        topicSlug={topic.slug}
        subjectTitle={subject.title}
        subjectSlug={subject.slug}
      />

      {/* === 跨學科星系關聯與接續推薦 (Cross-Disciplinary Connections) === */}
      <RelatedTopicConnections subject={subject} topic={topic} currentIndex={currentIndex} />

      <footer className="rounded-xl border border-slate-200 bg-white px-2 py-2 print:hidden dark:border-slate-800 dark:bg-slate-900 sm:px-4 sm:py-3">
        <div className="mx-auto grid max-w-4xl grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
          {prevTopic ? (
            <Link
              href={`/subjects/${subject.slug}/${prevTopic.slug}`}
              aria-label={`上一章：${prevTopic.title}`}
              className="flex min-h-10 min-w-0 items-center gap-1 rounded-lg px-2 text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400 transition-colors"
            >
              <span className="text-lg">‹</span><span className="hidden truncate sm:inline">上一章：{prevTopic.title}</span><span className="sm:hidden">上一章</span>
            </Link>
          ) : (
            <span className="px-2 text-left opacity-40">第一章</span>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFormulaDrawerOpen(true)}
              className="min-h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 px-3 py-1.5 text-amber-800 dark:text-amber-200 hover:bg-amber-100 transition-colors cursor-pointer"
              title="本章公式速查卡"
            >
              📋 <span className="hidden sm:inline">公式卡</span>
            </button>
            <Link
              href={`/subjects/${subject.slug}`}
              className="flex min-h-10 items-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
            >
              目錄
            </Link>
            <Link
              href="/curriculum"
              className="hidden min-h-10 items-center rounded-lg bg-blue-600 text-white px-3 py-1.5 hover:bg-blue-700 transition-colors shadow-2xs sm:flex"
            >
              課程地圖
            </Link>
          </div>

          {nextTopic ? (
            <Link
              href={`/subjects/${subject.slug}/${nextTopic.slug}`}
              aria-label={`下一章：${nextTopic.title}`}
              className="flex min-h-10 min-w-0 items-center justify-end gap-1 rounded-lg px-2 text-right text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400 transition-colors"
            >
              <span className="hidden truncate sm:inline">下一章：{nextTopic.title}</span><span className="sm:hidden">下一章</span><span className="text-lg">›</span>
            </Link>
          ) : (
            <span className="px-2 text-right opacity-40">末章</span>
          )}
        </div>
      </footer>

      {/* Formula & Memory Cheat Sheet Modal */}
      {isFormulaDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsFormulaDrawerOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Quick Review Matrix · 考點速查
                </span>
                <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {topic.title} · 核心公式與記憶矩陣
                </h3>
              </div>
              <button
                onClick={() => setIsFormulaDrawerOpen(false)}
                className="rounded-full bg-slate-100 dark:bg-slate-800 px-3.5 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors"
              >
                ✕ 關閉
              </button>
            </div>

            {/* Formulas List */}
            {topic.concepts.some((c) => c.formula) && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <span>📐</span> 必考核心公式
                </h4>
                <div className="grid gap-3">
                  {topic.concepts
                    .filter((c) => c.formula)
                    .map((concept, idx) => (
                      <div key={idx} className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/20 dark:bg-amber-950/20 p-4 space-y-2">
                        <span className="text-xs font-mono font-bold text-amber-800 dark:text-amber-300">
                          公式 {idx + 1}：{concept.heading}
                        </span>
                        <div className="overflow-x-auto whitespace-pre-line font-mono text-base font-bold text-slate-900 dark:text-white">
                          <MathText content={concept.formula} />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Structured Tables in Modal */}
            {topic.concepts.some((c) => c.table) && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                  <span>📊</span> 重點整理與必背矩陣
                </h4>
                <div className="space-y-4">
                  {topic.concepts
                    .filter((c) => c.table)
                    .map((concept, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/50 dark:bg-slate-800/30">
                        <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                          {concept.heading}
                        </div>
                        <div className="mobile-scroll overflow-x-auto">
                          <table className="min-w-[36rem] w-full text-left text-xs">
                            <thead>
                              <tr className="bg-slate-100/80 dark:bg-slate-800/60">
                                {concept.table?.headers.map((h) => (
                                  <th key={h} className="px-3 py-2 font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                              {concept.table?.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-3 py-2 whitespace-pre-line text-slate-700 dark:text-slate-300">
                                      <MathText content={cell} />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
              💡 <strong>考前秒殺秘訣：</strong>
              解題前先統一單位（長度一律轉公尺 m 或公釐 mm、力一律轉牛頓 N 或千牛頓 kN、應力一律轉 MPa 或 N/mm²），選定公式後再代入計算，最後務必檢核正負號！
            </div>
          </div>
        </div>
      )}

      {/* Quick Formula Drawer Modal */}
      <TopicFormulaDrawerModal
        isOpen={isFormulaDrawerOpen}
        onClose={() => setIsFormulaDrawerOpen(false)}
        topicTitle={topic.title}
        concepts={topic.concepts}
        onJumpToConcept={(idx) => {
          const el = document.getElementById(`concept-${idx}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
      />

      {/* Spaced Repetition Mistake Notebook Modal */}
      <MistakeNotebookModal isOpen={isMistakeNotebookOpen} onClose={() => setIsMistakeNotebookOpen(false)} />

      {/* Active Recall Flashcards Modal Drawer */}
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
