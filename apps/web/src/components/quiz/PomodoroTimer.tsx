'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Play, Pause, RotateCcw, Coffee, Brain, ChevronUp, ChevronDown } from 'lucide-react';
import { usePomodoroStore, type FocusPreset } from '../../lib/store/pomodoroStore';
import { GlassCard } from '../ui/GlassCard';
import { triggerHaptic } from '@/lib/haptics';

export function PomodoroTimer() {
  const pathname = usePathname();
  const {
    isActive,
    timeLeft,
    mode,
    presetMinutes,
    start,
    pause,
    reset,
    tick,
    setMode,
    setPreset,
  } = usePomodoroStore();
  const [expanded, setExpanded] = useState(false);

  // Avoid overlapping FloatingStudyCompanionHUD on chapter pages (HUD owns the unified timer there!)
  const isTopicLessonPage = Boolean(pathname && /^\/subjects\/[^/]+\/[^/]+/.test(pathname));

  useEffect(() => {
    if (!isActive || isTopicLessonPage) return;
    const interval = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive, isTopicLessonPage, tick]);

  if (isTopicLessonPage) return null;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="print:hidden fixed bottom-20 right-3 z-40 sm:bottom-6 sm:right-6">
      {expanded ? (
        <GlassCard className="w-64 p-4 border-teal-500/35 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-teal-700 dark:text-teal-300">
              {mode === 'focus' ? <Brain size={14} /> : <Coffee size={14} />}
              {mode === 'focus' ? `${presetMinutes}m 反帕金森衝刺` : '5m 鞏固休息'}
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="收合衝刺計時器"
            >
              <ChevronDown size={15} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1 text-[10px] font-mono font-bold">
            {([5, 25, 50] as FocusPreset[]).map((min) => (
              <button
                key={min}
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setPreset(min);
                }}
                className={`rounded-lg border py-1 cursor-pointer transition ${
                  presetMinutes === min && mode === 'focus'
                    ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-200'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {min === 5 ? '5m啟動' : min === 25 ? '25m衝刺' : '50m深度'}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold font-mono tracking-wider tabular-nums text-slate-900 dark:text-white">
              {formatTime(timeLeft)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('medium');
                  if (isActive) pause();
                  else start();
                }}
                className="flex size-9 items-center justify-center rounded-full bg-teal-700 text-white hover:bg-teal-800 active:scale-90 transition cursor-pointer"
                aria-label={isActive ? '暫停計時器' : '開始計時器'}
              >
                {isActive ? <Pause size={15} /> : <Play size={15} className="fill-current" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('warning');
                  reset();
                }}
                className="flex size-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                aria-label="重設計時器"
              >
                <RotateCcw size={13} />
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setMode(mode === 'focus' ? 'break' : 'focus');
                }}
                className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[10px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                aria-label={mode === 'focus' ? '切換休息' : '切換專注'}
              >
                {mode === 'focus' ? '休息' : '專注'}
              </button>
            </div>
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="flex items-center gap-2 border-teal-500/35 px-2.5 py-2 shadow-lg">
          <button
            type="button"
            onClick={() => {
              triggerHaptic('medium');
              if (isActive) pause();
              else start();
            }}
            className="flex size-8 items-center justify-center rounded-full bg-teal-700 text-white active:scale-90 transition cursor-pointer"
            aria-label={isActive ? '暫停專注衝刺' : '開始 5/25/50m 專注衝刺'}
          >
            {isActive ? <Pause size={14} /> : <Play size={14} className="fill-current" />}
          </button>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex items-center gap-1 pr-1 font-mono text-xs font-bold tabular-nums text-slate-800 dark:text-slate-100 cursor-pointer"
            aria-label="展開 5/25/50 分鐘反帕金森衝刺設定"
          >
            <span>{formatTime(timeLeft)}</span>
            <ChevronUp size={13} className="text-slate-400" />
          </button>
        </GlassCard>
      )}
    </div>
  );
}
