'use client';

import { useState } from 'react';
import MathText from '@/components/MathText';
import { soundEngine } from '@/lib/audio/soundEffects';

/** 卡住時一次看一個步驟；提示直接取自該題作者寫的前兩步，不加制式文字。 */
export default function TopicProgressiveHintDeck({ steps }: { steps: string[] }) {
  const hints = steps.slice(0, Math.min(2, Math.max(0, steps.length - 1)));
  const [shown, setShown] = useState(0);
  if (hints.length === 0) return null;

  return (
    <div className="space-y-2">
      {hints.slice(0, shown).map((hint, index) => (
        <p key={hint} className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-sm leading-7 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100">
          <strong>提示 {index + 1}：</strong>
          <MathText content={hint.split('｜為什麼：')[0]} />
        </p>
      ))}
      {shown < hints.length && (
        <button
          type="button"
          onClick={() => {
            setShown((count) => count + 1);
            soundEngine.playClickBeep();
          }}
          className="min-h-11 cursor-pointer rounded-lg border border-amber-300 px-3 text-sm font-bold text-amber-900 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-200 dark:hover:bg-amber-950/40"
        >
          {shown === 0 ? '卡住了，看提示' : '再看一個提示'}
        </button>
      )}
    </div>
  );
}
