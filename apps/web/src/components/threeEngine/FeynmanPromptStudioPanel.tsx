'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FlaskConical,
  MessageSquareText,
  ShieldAlert,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useStudentStore } from '@/lib/store/studentStore';
import {
  ARCHITECTURAL_GUARDRAILS,
  diagnoseBottleneck,
  evaluateFeynmanExplanation,
  IGNITION_PROMPT_PATTERNS,
  inferJourneyPhase,
  SYSTEM_PROMPT_DIMENSIONS,
  useThreeEngineStore,
  type ABExperimentEntry,
} from '@/lib/threeEngine';

interface FeynmanPromptStudioPanelProps {
  sampleTopics: { route: string; subjectTitle: string; topicTitle: string }[];
}

const STRATEGY_LABELS: Record<ABExperimentEntry['strategy'], string> = {
  direct_first: 'A · 先做題暴露弱點再讀觀念 (Direct-First)',
  concept_first: 'B · 先看觀念圖解再做題 (Concept-First)',
  feynman_first: 'C · 費曼白板講解＋邊界推演',
  interleaved: 'D · 跨科交錯 25m 衝刺',
};

export default function FeynmanPromptStudioPanel({ sampleTopics }: FeynmanPromptStudioPanelProps) {
  const { mistakeCards, completedTopics, questionsCompleted } = useStudentStore();
  const {
    educationStage,
    missionStatement,
    targetExamDate,
    prunedTopicRoutes,
    emphasizedTopicRoutes,
    completedSprintsCount,
    feynmanLogs,
    addFeynmanRecord,
    abExperiments,
    addABExperiment,
    removeABExperiment,
  } = useThreeEngineStore();

  const [selectedRoute, setSelectedRoute] = useState(
    sampleTopics[0]?.route ?? '/subjects/mechanics/beam'
  );
  const [explanation, setExplanation] = useState('');
  const [example, setExample] = useState('');
  const [analysis, setAnalysis] = useState<ReturnType<typeof evaluateFeynmanExplanation> | null>(null);

  // A/B Experiment inputs
  const [abStrategy, setAbStrategy] = useState<ABExperimentEntry['strategy']>('direct_first');
  const [abTopic, setAbTopic] = useState('');
  const [abMinutes, setAbMinutes] = useState(25);
  const [abScore, setAbScore] = useState(80);
  const [abNote, setAbNote] = useState('');

  // Prompt Copy State
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTopic = useMemo(
    () => sampleTopics.find((t) => t.route === selectedRoute) ?? sampleTopics[0],
    [sampleTopics, selectedRoute]
  );

  const bottleneck = useMemo(() => diagnoseBottleneck(mistakeCards), [mistakeCards]);
  const journeyPhase = inferJourneyPhase({
    hasMission: Boolean(missionStatement.trim()),
    prunedOrEmphasizedCount: prunedTopicRoutes.length + emphasizedTopicRoutes.length,
    completedSprints: completedSprintsCount,
    completedTopicsCount: completedTopics.length,
    questionsCompleted,
    feynmanCount: feynmanLogs.length,
  });

  const handleEvaluateFeynman = (e: React.FormEvent) => {
    e.preventDefault();
    if (!explanation.trim()) return;
    const result = evaluateFeynmanExplanation({
      topicTitle: activeTopic?.topicTitle ?? '建築核心概念',
      explanation,
      example,
    });
    setAnalysis(result);
    addFeynmanRecord({
      topicRoute: activeTopic?.route ?? '/workbench',
      topicTitle: activeTopic?.topicTitle ?? '自訂概念',
      explanation: explanation.trim(),
      example: example.trim(),
      score: result.score,
      flaggedJargon: result.flaggedJargon,
    });
  };

  const handleAddAB = (e: React.FormEvent) => {
    e.preventDefault();
    if (!abTopic.trim()) return;
    addABExperiment({
      strategy: abStrategy,
      topicTitle: abTopic.trim(),
      minutes: Math.max(5, abMinutes),
      recallScore: Math.max(0, Math.min(100, abScore)),
      note: abNote.trim(),
    });
    setAbTopic('');
    setAbNote('');
  };

  const abSummary = useMemo(() => {
    const groups: Record<string, { count: number; totalEfficiency: number; avgScore: number }> = {};
    for (const item of abExperiments) {
      const g = groups[item.strategy] ?? { count: 0, totalEfficiency: 0, avgScore: 0 };
      g.count += 1;
      g.totalEfficiency += item.recallScore / Math.max(1, item.minutes);
      g.avgScore += item.recallScore;
      groups[item.strategy] = g;
    }
    return Object.entries(groups)
      .map(([strategy, g]) => ({
        strategy: strategy as ABExperimentEntry['strategy'],
        count: g.count,
        avgScore: Math.round(g.avgScore / g.count),
        scorePer10Min: Number(((g.totalEfficiency / g.count) * 10).toFixed(1)),
      }))
      .sort((a, b) => b.scorePer10Min - a.scorePer10Min);
  }, [abExperiments]);

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Part 1: Feynman Plain-Language Whiteboard & Jargon-Jump Detector */}
      <section className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              CD3 GOLDEN CORNER · 費曼直覺驗收與術語測謊儀
            </span>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              不用專業術語，你講得透這個原理嗎？
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              破除「看懂詳解就以為自己會了」的解釋深度錯覺。系統會在本機偵測未解釋的術語跳躍，並拋出蘇格拉底式邊界追問。
            </p>
          </div>
          <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
            已完成 {feynmanLogs.length} 次費曼驗收
          </span>
        </div>

        <form onSubmit={handleEvaluateFeynman} className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            選擇要驗收直覺的章節
            <select
              value={selectedRoute}
              onChange={(e) => setSelectedRoute(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white"
            >
              {sampleTopics.map((t) => (
                <option key={t.route} value={t.route}>
                  {t.subjectTitle} · {t.topicTitle}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            ① 用白話解釋底層原理（為什麼它一定成立？）
            <textarea
              rows={3}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="想像你面前是一位剛進建築科的學弟妹：請寫出因果關係，如果用到專有名詞請緊接著用白話翻譯它…"
              className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm text-slate-900 dark:text-white"
            />
          </label>

          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            ② 舉一個具體的建築工地或生活例子
            <input
              type="text"
              value={example}
              onChange={(e) => setExample(e.target.value)}
              placeholder="例如：像把一把直尺橫放與立放去壓，立放高度變 3 倍，抗彎能力直接暴增 27 倍…"
              className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white transition cursor-pointer"
          >
            <MessageSquareText className="size-4" aria-hidden="true" />
            送出費曼白板檢驗（本機即時診斷）
          </button>
        </form>

        {analysis && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                {analysis.verdict === 'mastered' ? (
                  <CheckCircle2 className="size-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className="size-5 text-amber-500" />
                )}
                {analysis.verdictLabel}
              </p>
              <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                直覺清晰度 {analysis.score} / 100
              </span>
            </div>

            {analysis.strengths.length > 0 && (
              <ul className="space-y-1 text-xs text-emerald-800 dark:text-emerald-300">
                {analysis.strengths.map((s) => (
                  <li key={s}>✓ {s}</li>
                ))}
              </ul>
            )}

            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/80 dark:bg-amber-950/30 p-4 space-y-2">
              <p className="text-xs font-bold text-amber-900 dark:text-amber-200">
                蘇格拉底 × 馬斯克層層追問（逼出殘餘盲區）：
              </p>
              <ul className="space-y-1.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                {analysis.socraticQuestions.map((q) => (
                  <li key={q}>• {q}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Part 2: Learning Method A/B Experiment Tracker */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <FlaskConical className="size-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 block">
              ULTRALEARNING PRINCIPLE 9 · 學習法 A/B 實驗室
            </span>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              像科學家一樣實測哪種學法對你最有效
            </h3>
          </div>
        </div>

        <form onSubmit={handleAddAB} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select
            value={abStrategy}
            onChange={(e) => setAbStrategy(e.target.value as ABExperimentEntry['strategy'])}
            aria-label="選擇實驗策略"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-bold text-slate-800 dark:text-slate-200 lg:col-span-2"
          >
            {Object.entries(STRATEGY_LABELS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={abTopic}
            onChange={(e) => setAbTopic(e.target.value)}
            placeholder="實驗章節（例：莫爾圓）"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[10px] font-mono text-slate-500">
              耗時(分)
              <input
                type="number"
                min={5}
                max={180}
                value={abMinutes}
                onChange={(e) => setAbMinutes(Number(e.target.value))}
                className="mt-0.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
              />
            </label>
            <label className="text-[10px] font-mono text-slate-500">
              回想分(%)
              <input
                type="number"
                min={0}
                max={100}
                value={abScore}
                onChange={(e) => setAbScore(Number(e.target.value))}
                className="mt-0.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
              />
            </label>
          </div>
          <button
            type="submit"
            className="rounded-xl bg-violet-600 hover:bg-violet-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            記錄實驗數據
          </button>
        </form>

        {abSummary.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {abSummary.map((row, idx) => (
              <div
                key={row.strategy}
                className={`rounded-xl border p-3.5 text-xs ${
                  idx === 0
                    ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/25'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                }`}
              >
                <p className="font-bold text-slate-900 dark:text-white">
                  {idx === 0 ? '🏆 最高效策略：' : ''}
                  {STRATEGY_LABELS[row.strategy]}
                </p>
                <p className="mt-1 font-mono text-slate-600 dark:text-slate-300">
                  每 10 分鐘換得 <strong>{row.scorePer10Min}</strong> 分回想度 · 平均 {row.avgScore}%（樣本 {row.count} 次）
                </p>
              </div>
            ))}
          </div>
        )}

        {abExperiments.length > 0 && (
          <div className="space-y-1.5">
            {abExperiments.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 dark:border-slate-800 px-3 py-2 text-xs"
              >
                <span className="text-slate-700 dark:text-slate-300">
                  <strong>{item.topicTitle}</strong> · {STRATEGY_LABELS[item.strategy]} · {item.minutes} 分鐘 → 回想 {item.recallScore}%
                </span>
                <button
                  type="button"
                  onClick={() => removeABExperiment(item.id)}
                  aria-label="刪除實驗記錄"
                  className="text-slate-400 hover:text-rose-500 cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Part 3: Section 5 — AI System Prompt Architecture, 4 Ignition Patterns & 4 Guardrails */}
      <section className="rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white p-5 sm:p-7 space-y-6">
        <div className="space-y-2 border-b border-white/10 pb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            <Sparkles className="size-3" aria-hidden="true" />
            AI PROMPT ARCHITECTURE · 遙測注入式四套點火 Prompt
          </span>
          <h3 className="font-serif text-2xl font-bold">
            一鍵複製帶入你真實遙測數據的 AI 超速學習教練 Prompt
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
            本網站核心流程 100% 離線免伺服器運作；若你額外使用 AI 助教，下列四組點火 Prompt 已自動注入你目前的教育階段、體驗進度、頭號故障碼與選定章節，防止 AI 淪為有求必應的詳解機。
          </p>
        </div>

        {/* 4 System Prompt Dimensions */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SYSTEM_PROMPT_DIMENSIONS.map((dim) => (
            <div key={dim.id} className="rounded-xl border border-white/10 bg-white/5 p-3.5 space-y-1.5">
              <p className="text-xs font-bold text-cyan-300">{dim.title}</p>
              <p className="text-[10px] font-mono text-slate-400">{dim.theorySource}</p>
              <p className="text-[11px] leading-relaxed text-slate-200">{dim.rule}</p>
            </div>
          ))}
        </div>

        {/* 4 Live Copy-Ready Ignition Prompts */}
        <div className="grid gap-4 lg:grid-cols-2">
          {IGNITION_PROMPT_PATTERNS.map((pattern) => {
            const promptText = pattern.buildPrompt({
              stage: educationStage,
              journeyPhase,
              subjectTitle: activeTopic?.subjectTitle ?? '工程力學',
              topicTitle: activeTopic?.topicTitle ?? '靜定梁剪力與彎矩',
              missionStatement,
              prunedCount: prunedTopicRoutes.length,
              bottleneck,
              targetExamDate,
            });
            const isCopied = copiedId === pattern.id;

            return (
              <div
                key={pattern.id}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-slate-950/70 p-4 space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-cyan-300">
                      {pattern.moduleLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(pattern.id, promptText)}
                      className="inline-flex items-center gap-1 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/30 px-2.5 py-1 text-[11px] font-bold text-cyan-200 transition cursor-pointer"
                    >
                      {isCopied ? <Check className="size-3" /> : <Copy className="size-3" />}
                      {isCopied ? '已複製 Prompt' : '一鍵複製'}
                    </button>
                  </div>
                  <h4 className="font-bold text-sm text-white">{pattern.title}</h4>
                  <p className="text-[11px] text-slate-400">{pattern.purpose}</p>
                  <pre className="mt-2 max-h-44 overflow-y-auto whitespace-pre-wrap rounded-xl bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-slate-200 border border-white/10">
                    {promptText}
                  </pre>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Non-Negotiable Architectural Guardrails */}
        <div className="rounded-2xl border border-rose-400/30 bg-rose-950/30 p-4 sm:p-5 space-y-3">
          <p className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-rose-300">
            <ShieldAlert className="size-4" aria-hidden="true" />
            不可妥協的四大系統防錯紅線（Architectural Guardrails）
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            {ARCHITECTURAL_GUARDRAILS.map((g) => (
              <div key={g.no} className="rounded-xl bg-black/25 p-3 border border-white/10 space-y-1">
                <p className="font-bold text-rose-200">
                  紅線 #{g.no} · {g.title}
                </p>
                <p className="text-[11px] leading-relaxed text-slate-300">{g.rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
