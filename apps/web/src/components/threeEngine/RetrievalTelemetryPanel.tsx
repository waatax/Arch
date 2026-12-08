'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  BrainCircuit,
  Check,
  Eye,
  Flame,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useStudentStore } from '@/lib/store/studentStore';
import { useStudio } from '@/lib/studyStudio/store';
import { dayKey } from '@/lib/studyStudio/engine';
import { FAULT_CODE_META, useThreeEngineStore } from '@/lib/threeEngine';

export default function RetrievalTelemetryPanel() {
  const { mistakeCards, reviewMistakeCard } = useStudentStore();
  const studio = useStudio();
  const {
    questionBook,
    addQuestionBookEntry,
    reviewQuestionBookEntry,
    removeQuestionBookEntry,
  } = useThreeEngineStore();

  const [qTopic, setQTopic] = useState('簡支梁剪力與彎矩');
  const [qPrompt, setQPrompt] = useState('');
  const [qCue, setQCue] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const [nowIso] = useState(() => new Date().toISOString());
  const [todayStr] = useState(() => dayKey());

  const dueMistakes = mistakeCards.filter((c) => c.nextReviewAt <= nowIso);
  const dueQuestions = questionBook.filter((q) => q.nextReviewAt <= nowIso);
  const dueStudioAnswers = Object.entries(studio.answers).filter(
    ([, rec]) => !rec.correct || rec.due <= todayStr
  );

  const proceduralizedCount =
    mistakeCards.filter((c) => c.reviewStage >= 3).length +
    questionBook.filter((q) => q.stage >= 3).length;

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim()) return;
    addQuestionBookEntry({
      topicRoute: '/workbench?module=retrieval',
      topicTitle: qTopic.trim() || '自訂主題',
      subjectTitle: '問題筆記本',
      question: qPrompt,
      keyCue: qCue.trim() || '合意困難提示：先口述底層原理與單位，再檢查課本。',
    });
    setQPrompt('');
    setQCue('');
  };

  return (
    <div className="space-y-6">
      {/* Unified SRS Telemetry Strip */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-4">
          <p className="font-mono text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400">
            到期錯題遙測 (1/7/21)
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {dueMistakes.length} <span className="text-xs font-normal text-slate-400">/ {mistakeCards.length}</span>
          </p>
        </div>
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-4">
          <p className="font-mono text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
            問題筆記本到期提取
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {dueQuestions.length} <span className="text-xs font-normal text-slate-400">/ {questionBook.length}</span>
          </p>
        </div>
        <div className="rounded-2xl border border-teal-200 dark:border-teal-900/60 bg-white dark:bg-slate-900 p-4">
          <p className="font-mono text-[10px] font-bold uppercase text-teal-600 dark:text-teal-400">
            回想＆情境待複習
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {dueStudioAnswers.length}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-4">
          <p className="font-mono text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
            已程序化反射知識
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {proceduralizedCount}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Question-Book (Replaces Passive Copying!) */}
        <section className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              QUESTION-BOOK · 問題筆記本（取代抄重點偽勤奮）
            </span>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              把每個知識點改寫為「閉卷待回答的問題」
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              重讀劃線只會製造流暢度錯覺。把重點轉成問題卡片，創造長期記憶所需的「合意困難（Desirable Difficulty）」。
            </p>
          </div>

          <form onSubmit={handleAddQuestion} className="space-y-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 p-4 border border-slate-200/80 dark:border-slate-800">
            <input
              type="text"
              value={qTopic}
              onChange={(e) => setQTopic(e.target.value)}
              placeholder="章節／主題名稱"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={qPrompt}
              onChange={(e) => setQPrompt(e.target.value)}
              placeholder="待回答問題（例：為什麼混凝土水灰比提高，28 天抗壓強度反而下降？）"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={qCue}
              onChange={(e) => setQCue(e.target.value)}
              placeholder="關鍵檢核線索／底層公理（答完再翻開核對）"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="size-3.5" /> 加入問題筆記本（自動排入 1/3/7/21 天 SRS）
            </button>
          </form>

          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {questionBook.map((item) => {
              const isOpen = !!revealedIds[item.id];
              const isDue = item.nextReviewAt <= nowIso;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="font-bold text-indigo-700 dark:text-indigo-300">
                      {item.topicTitle} · Stage {item.stage}/3
                    </span>
                    <div className="flex items-center gap-2">
                      {isDue && (
                        <span className="rounded bg-amber-100 dark:bg-amber-950 px-1.5 py-0.5 font-bold text-amber-800 dark:text-amber-200">
                          到期提取
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removeQuestionBookEntry(item.id)}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                        aria-label="刪除此問題卡"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.question}</p>
                  {isOpen ? (
                    <div className="space-y-2 pt-1">
                      <p className="rounded-lg bg-indigo-50 dark:bg-indigo-950/50 p-2.5 text-xs text-indigo-950 dark:text-indigo-100">
                        <strong>檢核依據：</strong>
                        {item.keyCue}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            reviewQuestionBookEntry(item.id, true);
                            setRevealedIds((p) => ({ ...p, [item.id]: false }));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                        >
                          <Check className="size-3" /> 閉卷答出（延長間隔）
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            reviewQuestionBookEntry(item.id, false);
                            setRevealedIds((p) => ({ ...p, [item.id]: false }));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                        >
                          <RotateCcw className="size-3" /> 還卡頓（明天重測）
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealedIds((p) => ({ ...p, [item.id]: true }))}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      <Eye className="size-3.5" /> 我已閉卷想完，展開檢核依據
                    </button>
                  )}
                </div>
              );
            })}
            {questionBook.length === 0 && (
              <p className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-xs text-slate-500">
                尚無問題卡片。在任何章節頁點擊「轉成問題筆記本」或從上方新增你的第 1 題！
              </p>
            )}
          </div>
        </section>

        {/* Ego-Free Rocket Telemetry Queue */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                ROCKET TELEMETRY LOG · 無自尊遙測錯題佇列
              </span>
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                只留故障訊號，剔除自尊雜訊
              </h3>
            </div>
            <Link
              href="/recall"
              className="inline-flex items-center gap-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300"
            >
              <BrainCircuit className="size-3.5" /> 135 題閉卷回想 →
            </Link>
          </div>

          <div className="space-y-2.5 max-h-[30rem] overflow-y-auto pr-1">
            {mistakeCards.slice(0, 12).map((card) => {
              const meta = FAULT_CODE_META[card.reason];
              const isDue = card.nextReviewAt <= nowIso;
              return (
                <div
                  key={card.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="rounded bg-rose-100 dark:bg-rose-950/80 px-2 py-0.5 font-bold text-rose-800 dark:text-rose-200">
                      {meta.telemetryTag}
                    </span>
                    <span className="text-slate-500">
                      {card.subject ?? '綜合'} · SRS {card.reviewStage}/3 {isDue ? '· 到期' : ''}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                    {card.prompt}
                  </p>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 line-clamp-2">
                    修正訊號：{card.correction}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    {card.lessonRoute ? (
                      <Link
                        href={card.lessonRoute}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <BookOpen className="size-3" /> 回章節
                      </Link>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => reviewMistakeCard(card.id, false)}
                        className="rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                      >
                        重測
                      </button>
                      <button
                        type="button"
                        onClick={() => reviewMistakeCard(card.id, true)}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                      >
                        已修正 ✓
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            {mistakeCards.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-2">
                <Flame className="mx-auto size-7 text-slate-400" aria-hidden="true" />
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  遙測錯題紀錄目前為空
                </p>
                <p className="text-xs text-slate-500">
                  在任何章節真題或模擬考標記 K/F/U/G/A/R 故障碼後，會自動匯流到此處並啟動 1/7/21 間隔防遺忘。
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
