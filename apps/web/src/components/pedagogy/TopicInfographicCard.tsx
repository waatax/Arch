'use client';

import React, { useState } from 'react';
import { 
  Layers, 
  Lightbulb, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  BookmarkCheck,
} from 'lucide-react';
import { topicInfographicsMap } from '@/lib/pedagogy/topicInfographicsData';
import { commonTopicInfographicsMap } from '@/lib/pedagogy/topicInfographicsCommon';
import TopicInfographicSvgViewer from './TopicInfographicSvgViewer';
import MathText from '@/components/MathText';

interface TopicInfographicCardProps {
  subjectSlug: string;
  topicSlug: string;
  className?: string;
}

export default function TopicInfographicCard({
  subjectSlug,
  topicSlug,
  className = '',
}: TopicInfographicCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState<number | null>(null);
  const key = `${subjectSlug}/${topicSlug}`;
  const infographic = topicInfographicsMap[key] || commonTopicInfographicsMap[key];

  if (!infographic) {
    return null;
  }

  return (
    <section 
      aria-labelledby="topic-infographic-title"
      className={`overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/40 via-white to-white shadow-md dark:border-indigo-900/40 dark:from-slate-900/90 dark:via-slate-900/70 dark:to-slate-950 ${className}`}
    >
      {/* Header Banner */}
      <div className="border-b border-indigo-100 bg-gradient-to-r from-indigo-50/80 via-blue-50/50 to-indigo-50/30 p-5 dark:border-indigo-950 dark:from-indigo-950/40 dark:via-slate-900 dark:to-indigo-950/20 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-2xl shadow-md shadow-indigo-600/20 dark:bg-indigo-500">
              <span>{infographic.icon}</span>
            </div>
            <div>
              <h2 id="topic-infographic-title" className="mt-1 font-serif text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {infographic.title}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
                {infographic.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex self-end items-center gap-1.5 rounded-xl border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300 dark:hover:bg-slate-700 sm:self-center"
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? '收合圖解' : '展開總覽圖解'}</span>
            {isExpanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-6 p-5 sm:p-7">
          {/* Formula Banner (if available) */}
          {infographic.formulaBanner && (
            <div className="rounded-2xl border border-indigo-200/90 bg-indigo-500/[0.04] p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                <BookmarkCheck className="size-4 text-indigo-600 dark:text-indigo-400" />
                <span>公式</span>
              </div>
              <div className="mt-2 font-mono text-sm font-bold text-indigo-950 dark:text-indigo-200 sm:text-base">
                <MathText content={infographic.formulaBanner} />
              </div>
            </div>
          )}

          {/* Diagram Context Description */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-900/40">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-blue-600 dark:text-blue-400" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                {infographic.diagramTitle}
              </h3>
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
              {infographic.diagramDescription}
            </p>
          </div>

          {/* Authentic Technical SVG Diagram Canvas */}
          <TopicInfographicSvgViewer
            conceptType={infographic.conceptType}
            topicSlug={topicSlug}
            subjectSlug={subjectSlug}
            title={infographic.diagramTitle}
            visualHighlights={infographic.visualHighlights}
            activeHighlightIndex={activeHighlightIndex}
            onSelectHighlight={setActiveHighlightIndex}
            hideInlineHighlights
          />

          {/* Interactive Visual Annotations Grid (synced with SVG StepRow spotlight) */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="size-4 text-amber-600 dark:text-amber-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  圖中重點
                </h4>
              </div>
              <span className="text-[11px] font-mono text-indigo-600/80 dark:text-indigo-400/80">
                點卡片可標出圖中位置
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {infographic.visualHighlights.map((highlight, index) => {
                const isActive = activeHighlightIndex === index;
                return (
                  <button
                    key={index}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveHighlightIndex(isActive ? null : index)}
                    className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-indigo-500 bg-indigo-50/70 shadow-sm ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/50'
                        : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {highlight.label}
                        </span>
                        {highlight.badge && (
                          <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            isActive
                              ? 'bg-indigo-600 text-white'
                              : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300'
                          }`}>
                            {highlight.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {highlight.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-5 dark:border-emerald-950 dark:bg-emerald-950/20">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                看完圖要記得
              </h4>
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {infographic.keyTakeaways.map((takeaway, index) => (
                <li 
                  key={index}
                  className="flex items-start gap-2 rounded-xl bg-white/70 p-3 text-xs leading-relaxed text-slate-700 shadow-[0_1px_2px_rgba(0,0,0,0.02)] dark:bg-slate-900/60 dark:text-slate-300"
                >
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                    {index + 1}
                  </span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
