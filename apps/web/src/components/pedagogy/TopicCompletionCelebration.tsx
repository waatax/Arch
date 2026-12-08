'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Hammer,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { TopicContent, SubjectData } from '@/data/types';
import { useGamificationStore, type LandmarkProgress } from '@/lib/store/gamificationStore';
import { useStudentStore } from '@/lib/store/studentStore';
import { useThreeEngineStore } from '@/lib/threeEngine';
import { soundEngine } from '@/lib/audio/soundEffects';

interface TopicCompletionCelebrationProps {
  topic: TopicContent;
  subject: SubjectData;
  nextTopic: TopicContent | null;
}

const LANDMARK_IDS: (keyof Record<string, LandmarkProgress>)[] = [
  'luce_chapel',
  'taichung_opera',
  'taipei_101',
  'danjiang_bridge',
  'museum_921',
];

/**
 * Capability-Bound Mastery Milestone (Enforces Guardrail #1: NO empty click-for-EXP PBL!).
 * Ties star unlocking & landmark assembly directly to verified self-evidence + White-Hat Return reflection.
 */
export default function TopicCompletionCelebration({
  topic,
  subject,
  nextTopic,
}: TopicCompletionCelebrationProps) {
  const topicRoute = `/subjects/${subject.slug}/${topic.slug}`;
  const { unlockStarNode, unlockLandmarkPart, landmarks, soundEnabled, addExp } = useGamificationStore();
  const { markTopicCompleted, completedTopics, topicConceptProgress } = useStudentStore();
  const { feynmanLogs, recordWhiteHatReturn } = useThreeEngineStore();

  const alreadyMastered = (completedTopics || []).includes(topicRoute);
  const [claimed, setClaimed] = useState(alreadyMastered);
  const [rewardLandmark, setRewardLandmark] = useState<string | null>(null);
  const [evidenceChecks, setEvidenceChecks] = useState({
    explain: false,
    solve: false,
    checkTrap: false,
  });
  const [takeaway, setTakeaway] = useState('');

  const checkedConcepts = topicConceptProgress?.[topicRoute]?.length ?? 0;
  const hasFeynman = feynmanLogs.some((f) => f.topicRoute === topicRoute);
  const verifiedEvidenceCount =
    Number(evidenceChecks.explain) +
    Number(evidenceChecks.solve) +
    Number(evidenceChecks.checkTrap) +
    (hasFeynman ? 1 : 0);

  const canClaim = verifiedEvidenceCount >= 1 || checkedConcepts >= Math.max(1, Math.ceil(topic.concepts.length / 2));

  const handleClaimMastery = () => {
    if (claimed || !canClaim) return;

    setClaimed(true);
    addExp(50);
    unlockStarNode(`star_${topic.slug}`);
    markTopicCompleted(topicRoute);

    if (takeaway.trim()) {
      recordWhiteHatReturn(`【${topic.title}】${takeaway.trim()}`);
    }

    // Deterministic landmark unlock paired with real mastery evidence (IKEA Ownership CD4)
    const idx = Math.abs(topic.slug.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0)) % LANDMARK_IDS.length;
    const landmarkId = LANDMARK_IDS[idx] as
      | 'luce_chapel'
      | 'taichung_opera'
      | 'taipei_101'
      | 'danjiang_bridge'
      | 'museum_921';
    unlockLandmarkPart(landmarkId);
    setRewardLandmark(landmarks[landmarkId]?.name || '經典名築');

    if (soundEnabled) {
      soundEngine.playCorrectChime();
    }
  };

  return (
    <section className="lesson-deferred-section scroll-mt-24 rounded-3xl border border-emerald-200/90 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/60 via-white to-teal-50/40 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 p-6 sm:p-9 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-100 dark:border-emerald-900/40 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20 shrink-0">
            <ShieldCheck className="size-6" aria-hidden="true" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
              WHITE-HAT RETURN · 能力證據結算與白帽回歸
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              以真實能力證據封存【{topic.title}】
            </h3>
          </div>
        </div>

        <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
          已核對 {checkedConcepts}/{topic.concepts.length} 觀念{hasFeynman ? ' · 已通過費曼驗收' : ''}
        </span>
      </div>

      {!claimed ? (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-3xl">
            拒絕空洞打卡點數：勾選至少一項你剛才親自做到的能力證據，並寫下一句自己的心得，再將本章正式歸檔為個人知識資產並排入 1/7/21 間隔複習。
          </p>

          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            {(
              [
                ['explain', '我能不看課本，用白話講出本章核心因果'],
                ['solve', '我能獨立算完或畫出至少一道示範／真題'],
                ['checkTrap', '我已辨識出本章最容易扣分的單位或觀念陷阱'],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 cursor-pointer transition ${
                  evidenceChecks[key]
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-bold'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={evidenceChecks[key]}
                  onChange={() =>
                    setEvidenceChecks((prev) => ({ ...prev, [key]: !prev[key] }))
                  }
                  className="mt-0.5 accent-emerald-600"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          <input
            type="text"
            value={takeaway}
            onChange={(e) => setTakeaway(e.target.value)}
            placeholder="選填白帽回歸筆記：這一章讓我以後在考場或工地多了一項什麼真實能力？"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
          />

          <button
            type="button"
            disabled={!canClaim}
            onClick={handleClaimMastery}
            className="group inline-flex items-center gap-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 text-white px-7 py-3.5 text-sm font-bold shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="size-4 text-amber-200" aria-hidden="true" />
            <span>
              {canClaim
                ? '確認能力證據 · 點亮本章技能星宿與藍圖構件'
                : '請先勾選至少 1 項上方能力證據'}
            </span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
            <CheckCircle2 className="size-5 text-emerald-600" aria-hidden="true" />
            <span>已將【{topic.title}】歸檔至個人知識資產</span>
            {rewardLandmark && (
              <span className="font-mono text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-md border border-amber-200 dark:border-amber-800">
                🏛️ 已解鎖【{rewardLandmark}】藍圖構件
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-bold">
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 transition-colors"
            >
              <Hammer className="size-4" />
              <span>前往大師工坊組裝名築</span>
            </Link>
            <Link
              href="/constellation"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-4 py-2.5 hover:bg-slate-50 transition-colors"
            >
              <Compass className="size-4 text-indigo-500" />
              <span>查看技能星空全貌</span>
            </Link>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-4 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between font-mono font-bold text-slate-700 dark:text-slate-300">
              <span>科學抗遺忘間隔排程 (SRS)</span>
              <span className="text-[11px] text-slate-500">1 / 7 / 21 天鞏固</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60">
                <strong className="block text-emerald-800 dark:text-emerald-300">✓ 今日（初次建立直覺）</strong>
                <p className="text-slate-600 dark:text-slate-400 mt-0.5">完成核心原理與費曼白板驗證</p>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/60">
                <strong className="block text-blue-800 dark:text-blue-300">明日（+24 小時提取）</strong>
                <p className="text-slate-600 dark:text-slate-400 mt-0.5">3 分鐘閉卷回想與問題筆記本抽測</p>
              </div>
              <div className="p-2.5 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-200/60 dark:border-purple-800/60">
                <strong className="block text-purple-800 dark:text-purple-300">第 7 天（跨題遷移）</strong>
                <p className="text-slate-600 dark:text-slate-400 mt-0.5">歷屆統測真題混科實戰檢核</p>
              </div>
            </div>
          </div>

          {nextTopic && (
            <Link
              href={`/subjects/${subject.slug}/${nextTopic.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-700 text-white shadow-md hover:shadow-xl transition-all"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-blue-100 block">
                  NEXT CHAPTER
                </span>
                <h4 className="font-serif text-base font-bold">下一章：{nextTopic.title}</h4>
                <p className="text-xs text-blue-100/90 line-clamp-1 max-w-xl">{nextTopic.desc}</p>
              </div>
              <div className="mt-3 sm:mt-0 inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 font-bold text-xs shrink-0 self-start sm:self-auto">
                <span>銜接下一章</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          )}
        </div>
      )}

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
        <span>三引擎能力證據歸檔 · 108 課綱技術高中建築科</span>
        <button
          type="button"
          onClick={() => {
            if (navigator.share) {
              navigator
                .share({
                  title: `${topic.title} | Arch 建築學習基地`,
                  text: `我剛在 Arch 透過費曼直覺與真題驗證完成了【${subject.title} · ${topic.title}】！`,
                  url: window.location.href,
                })
                .catch(() => {});
            }
          }}
          className="hover:text-slate-600 dark:hover:text-slate-300 flex items-center gap-1 cursor-pointer"
        >
          <Share2 className="size-3" />
          <span>分享學習記錄</span>
        </button>
      </div>
    </section>
  );
}
