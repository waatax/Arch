'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Zap,
  BookOpen,
  Target,
  Flame,
  ShieldCheck,
} from 'lucide-react';
import type { SubjectData, TopicContent } from '@/data/types';
import { useStudentStore } from '@/lib/store/studentStore';
import { useGamificationStore } from '@/lib/store/gamificationStore';
import { soundEngine } from '@/lib/audio/soundEffects';

interface TopicQuickNavigatorProps {
  subject: SubjectData;
  topic: TopicContent;
  currentIndex: number;
  totalConcepts: number;
  completedConceptsCount: number;
  learningMode: 'standard' | 'fast' | 'zen';
  setLearningMode: (mode: 'standard' | 'fast' | 'zen') => void;
  isZenMode: boolean;
  setIsZenMode: (val: boolean) => void;
  onOpenFormulaDrawer: () => void;
  onOpenMistakeNotebook: () => void;
  formulaCount: number;
}

export default function TopicQuickNavigator({
  subject,
  topic,
  currentIndex,
  totalConcepts,
  completedConceptsCount,
  learningMode,
  setLearningMode,
  isZenMode,
  setIsZenMode,
  onOpenFormulaDrawer,
  onOpenMistakeNotebook,
  formulaCount,
}: TopicQuickNavigatorProps) {
  const [isChapterMenuOpen, setIsChapterMenuOpen] = useState(false);

  const topicRoute = `/subjects/${subject.slug}/${topic.slug}`;
  const { bookmarkedTopics, toggleBookmark, completedTopics, mistakeCards } = useStudentStore();
  const { soundEnabled } = useGamificationStore();

  const isBookmarked = (bookmarkedTopics || []).includes(topicRoute);
  const isCompleted = (completedTopics || []).includes(topicRoute);

  const handleToggleBookmark = () => {
    toggleBookmark(topicRoute);
    if (soundEnabled) soundEngine.playClickBeep();
  };

  const scrollToStage = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="print:hidden">
      <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Chapter Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsChapterMenuOpen(!isChapterMenuOpen)}
              className="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-colors cursor-pointer"
              aria-expanded={isChapterMenuOpen}
              aria-label="章節切換選單"
            >
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                第 {currentIndex + 1} / {subject.topics.length} 章
              </span>
              <span className="hidden sm:inline max-w-[140px] truncate text-slate-600 dark:text-slate-300">
                {topic.title}
              </span>
              <ChevronDown
                className={`size-3.5 text-slate-400 transition-transform ${isChapterMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isChapterMenuOpen && (
              <div
                className="absolute left-0 top-full mt-1.5 w-72 sm:w-80 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl z-50 p-2 max-h-80 overflow-y-auto"
                role="menu"
              >
                <div className="px-2.5 py-1.5 text-[11px] font-mono font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <span>{subject.title} 全部章節</span>
                  <span>共 {subject.topics.length} 章</span>
                </div>
                <div className="py-1 space-y-1">
                  {subject.topics.map((t, idx) => {
                    const isCur = t.slug === topic.slug;
                    const r = `/subjects/${subject.slug}/${t.slug}`;
                    const isTCompleted = (completedTopics || []).includes(r);
                    return (
                      <Link
                        key={t.slug}
                        href={r}
                        onClick={() => setIsChapterMenuOpen(false)}
                        className={`flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-colors ${
                          isCur
                            ? 'bg-blue-50 dark:bg-blue-950/60 font-bold text-blue-600 dark:text-blue-300'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="font-mono text-[11px] text-slate-400 shrink-0">{idx + 1}.</span>
                          <span className="truncate">{t.title}</span>
                        </div>
                        {isTCompleted && <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 ml-1" />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Learning Mode Switcher */}
          <div className="flex items-center rounded-xl bg-slate-100/90 dark:bg-slate-800/90 p-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setLearningMode('standard');
                setIsZenMode(false);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition cursor-pointer ${
                learningMode === 'standard' && !isZenMode
                  ? 'bg-white dark:bg-slate-700 font-bold text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <BookOpen className="size-3.5" />
              <span>完整精讀</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setLearningMode('fast');
                setIsZenMode(false);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition cursor-pointer ${
                learningMode === 'fast'
                  ? 'bg-white dark:bg-slate-700 font-bold text-amber-600 dark:text-amber-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
              title="減法速查模式：隱藏次要鋪陳，聚焦核心原理、陷阱與真題"
            >
              <Zap className="size-3.5" />
              <span>減法速查</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToStage('stage-exam-practice')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <Target className="size-3.5" />
              <span>直達真題</span>
            </button>
          </div>

          {/* Quick Actions (Zero hollow EXP click-spam!) */}
          <div className="flex items-center gap-1.5">
            {formulaCount > 0 && (
              <button
                type="button"
                onClick={onOpenFormulaDrawer}
                className="flex items-center gap-1 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 px-2.5 py-1 text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-100 cursor-pointer"
              >
                <span>∑</span>
                <span className="hidden sm:inline">公式 ({formulaCount})</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenMistakeNotebook}
              className="flex items-center gap-1 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 px-2.5 py-1 text-xs font-mono font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-100 cursor-pointer"
            >
              <Flame className="size-3.5 fill-current text-rose-500" />
              <span>({mistakeCards.length})</span>
            </button>

            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`p-1.5 rounded-xl border transition cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-500 border-amber-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-amber-500'
              }`}
              title={isBookmarked ? '已收藏此章' : '加入重點書籤'}
              aria-label="書籤收藏"
            >
              <Bookmark className={`size-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <span
              className={`hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-mono font-bold ${
                isCompleted
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {isCompleted ? '已驗證掌握' : `${completedConceptsCount}/${totalConcepts} 觀念`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
