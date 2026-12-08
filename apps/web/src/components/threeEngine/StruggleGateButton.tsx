'use client';

import { useEffect, useState } from 'react';
import { Clock, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { EDUCATION_STAGES, useThreeEngineStore } from '@/lib/threeEngine';

interface StruggleGateButtonProps {
  isRevealed: boolean;
  onToggle: () => void;
  axiomHint: string;
  revealLabel: string;
  hideLabel: string;
}

/**
 * Module 6 Anti-Illusion Struggle Protection Gate:
 * Prevents autopilot instant solution-peeking on Senior High / University / Certification stages
 * while keeping Elementary / Junior High supportive and giving learners a conscious override.
 */
export default function StruggleGateButton({
  isRevealed,
  onToggle,
  axiomHint,
  revealLabel,
  hideLabel,
}: StruggleGateButtonProps) {
  const { educationStage, struggleTimerEnabled } = useThreeEngineStore();
  const stageProfile = EDUCATION_STAGES[educationStage];
  const lockSeconds = struggleTimerEnabled ? stageProfile.struggleLockSeconds : 0;

  const [started, setStarted] = useState(false);
  const [remaining, setRemaining] = useState(lockSeconds);

  useEffect(() => {
    if (!started || remaining <= 0) return;
    const id = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [started, remaining]);

  const handlePrimaryClick = () => {
    if (isRevealed) {
      onToggle();
      return;
    }
    if (lockSeconds === 0 || (started && remaining === 0)) {
      onToggle();
      return;
    }
    if (!started) {
      setRemaining(lockSeconds);
      setStarted(true);
    }
  };

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handlePrimaryClick}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 px-3 py-1.5 text-xs font-mono font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-100 transition cursor-pointer"
        >
          {isRevealed ? (
            <>
              <EyeOff className="size-3.5" aria-hidden="true" />
              {hideLabel}
            </>
          ) : lockSeconds > 0 && !started ? (
            <>
              <Lock className="size-3.5" aria-hidden="true" />
              {revealLabel}（啟用第一性原理掙扎保護）
            </>
          ) : lockSeconds > 0 && remaining > 0 ? (
            <>
              <Clock className="size-3.5 animate-pulse" aria-hidden="true" />
              自主推導中 {mins}:{String(secs).padStart(2, '0')}（先別偷看詳解）
            </>
          ) : (
            <>
              <Eye className="size-3.5" aria-hidden="true" />
              {revealLabel}
            </>
          )}
        </button>

        {started && !isRevealed && remaining > 0 && (
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <ShieldCheck className="size-3" aria-hidden="true" />
            我已先列式推導過，直接展開核對
          </button>
        )}
      </div>

      {started && !isRevealed && remaining > 0 && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
          <strong className="font-mono text-amber-800 dark:text-amber-300">
            第一性原理線索（不給步驟，先自己動筆推導）：
          </strong>{' '}
          {axiomHint}
        </div>
      )}
    </div>
  );
}
