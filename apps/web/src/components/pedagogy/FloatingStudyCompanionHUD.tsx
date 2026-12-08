'use client';

import React, { useState, useEffect } from 'react';
import {
  List,
  Headphones,
  Timer,
  ChevronUp,
  X,
  Play,
  Pause,
  RotateCcw,
  BookOpen,
  Volume2,
  VolumeX,
  CloudRain,
  Wind,
  Radio,
  BrainCircuit,
} from 'lucide-react';
import { soundEngine } from '@/lib/audio/soundEffects';
import { usePomodoroStore, type FocusPreset } from '@/lib/store/pomodoroStore';

interface FloatingStudyCompanionHUDProps {
  topicTitle: string;
  onOpenFormulaDrawer?: () => void;
  onOpenRecallDrawer?: () => void;
  speechText?: string;
  activeStage?: string;
  totalConcepts?: number;
  completedConceptsCount?: number;
  highlightedConceptsCount?: number;
}

export default function FloatingStudyCompanionHUD({
  topicTitle,
  onOpenFormulaDrawer,
  onOpenRecallDrawer,
  speechText,
  activeStage,
  totalConcepts = 3,
  completedConceptsCount = 0,
  highlightedConceptsCount = 0,
}: FloatingStudyCompanionHUDProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'toc' | 'ambient' | 'speech' | 'pomodoro'>('toc');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Ambient sound state
  const [ambientSound, setAmbientSound] = useState<'none' | 'rain' | 'breeze'>('none');
  const ambientVolume = 0.12;

  // Web Speech API narration state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.0);

  // Unified global Anti-Procrastination Sprint Timer (single source of truth!)
  const {
    isActive: isTimerRunning,
    timeLeft: pomodoroSeconds,
    presetMinutes,
    start,
    pause,
    reset,
    tick,
    setPreset,
  } = usePomodoroStore();

  useEffect(() => {
    if (!isTimerRunning) return;
    const id = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(id);
  }, [isTimerRunning, tick]);

  // Track scroll progress & back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, Math.round((scrollY / total) * 100))));
      }
      setShowBackToTop(scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleAmbient = (type: 'none' | 'rain' | 'breeze') => {
    soundEngine.stopAllAmbient();
    if (ambientSound === type || type === 'none') {
      setAmbientSound('none');
    } else {
      setAmbientSound(type);
      if (type === 'rain') {
        soundEngine.startRainAmbient(ambientVolume);
      } else if (type === 'breeze') {
        soundEngine.startBreezeAmbient(ambientVolume);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const textToSpeak = speechText || `正在為您朗讀章節：${topicTitle}。`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'zh-TW';
    utterance.rate = speechRate;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    soundEngine.playClickBeep();
  };

  const handleChangeSpeechRate = (rate: number) => {
    setSpeechRate(rate);
    if (isSpeaking && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = speechText || `章節：${topicTitle}。`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'zh-TW';
      utterance.rate = rate;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      soundEngine.playClickBeep();
      setIsOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    soundEngine.playClickBeep();
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const sections = [
    { id: 'stage-intuition', label: '1. 直覺與情境', desc: '情境解題、視覺圖解與沙盒' },
    { id: 'stage-concepts', label: '2. 核心原理三欄', desc: '概念／事實／程序精講與快測' },
    { id: 'stage-worked-traps', label: '3. 示範與避坑', desc: '掙扎保護例題、決策樹與陷阱' },
    { id: 'stage-exam-practice', label: '4. 實戰與費曼', desc: '統測真題遙測與費曼驗收' },
    { id: 'stage-advanced', label: '5. 影音與深化', desc: '影片分鏡、法規與七輪深化' },
    { id: 'scratchpad-notes', label: '6. 隨堂便籤', desc: '私房筆記與公式速寫' },
    { id: 'sources', label: '7. 研究來源', desc: '官方題本與規範標準' },
  ];

  return (
    <aside
      aria-label="學習專注工具箱與導覽"
      className="relative flex min-w-0 flex-col items-end gap-2 print:hidden lg:fixed lg:bottom-6 lg:right-6 lg:z-40"
    >
      {isOpen && (
        <div
          id="study-tools-panel"
          role="region"
          aria-labelledby="hud-panel-title"
          className="w-80 max-w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:max-h-[calc(100dvh-7rem)] lg:max-w-[calc(100vw-2rem)]"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                Three-Engine Focus HUD
              </span>
              <h2 id="hud-panel-title" className="font-serif text-sm font-bold text-slate-900 dark:text-white truncate max-w-[14rem]">
                {topicTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer transition-colors"
              aria-label="關閉工具箱"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 text-xs font-bold">
            {(
              [
                ['toc', List, '目錄'],
                ['pomodoro', Timer, '衝刺'],
                ['ambient', Headphones, '聲景'],
                ['speech', Radio, '朗讀'],
              ] as const
            ).map(([tab, Icon, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex items-center justify-center gap-1 rounded-lg py-1.5 transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-white text-blue-600 shadow-2xs dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className={`size-3 ${tab === 'speech' && isSpeaking ? 'text-emerald-500 animate-pulse' : ''}`} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {activeTab === 'toc' && (
            <div className="mt-4 space-y-1.5 max-h-64 overflow-y-auto pr-1">
              <div className="flex items-center justify-between text-[11px] text-slate-500 pb-1">
                <span>三引擎章節導覽</span>
                <span>進度：{completedConceptsCount}/{totalConcepts} 觀念</span>
              </div>

              {highlightedConceptsCount > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/60 px-3 py-1.5 text-[11px] font-mono text-amber-800 dark:text-amber-300">
                  <span className="font-bold">✨ 重點突破標記</span>
                  <span>{highlightedConceptsCount} 處</span>
                </div>
              )}

              {sections.map((sec) => {
                const isActive = activeStage === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToAnchor(sec.id)}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-bold dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div>
                      <p className="font-bold">{sec.label}</p>
                      <p className="text-[10px] text-slate-400 font-normal">{sec.desc}</p>
                    </div>
                    {isActive && <span className="size-1.5 rounded-full bg-blue-600" />}
                  </button>
                );
              })}

              {onOpenFormulaDrawer && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenFormulaDrawer();
                  }}
                  className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 py-2 text-xs font-bold hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  <BookOpen className="size-3.5" />
                  展開全章核心公式卡
                </button>
              )}

              {onOpenRecallDrawer && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenRecallDrawer();
                  }}
                  className="w-full mt-1.5 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-200 py-2 text-xs font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
                >
                  <BrainCircuit className="size-3.5" />
                  核心觀念主動回憶快卡
                </button>
              )}
            </div>
          )}

          {activeTab === 'pomodoro' && (
            <div className="mt-4 space-y-4 text-center">
              <div className="grid grid-cols-3 gap-1.5 text-[11px] font-mono">
                {([5, 25, 50] as FocusPreset[]).map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => setPreset(min)}
                    className={`rounded-lg border py-1.5 font-bold cursor-pointer ${
                      presetMinutes === min
                        ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-200'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {min === 5 ? '5m 啟動' : min === 25 ? '25m 衝刺' : '50m 深度'}
                  </button>
                ))}
              </div>
              <div>
                <p className="font-mono text-3xl font-bold tracking-wider text-slate-900 dark:text-white tabular-nums">
                  {formatTimer(pomodoroSeconds)}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {presetMinutes === 5
                    ? '5 分鐘啟動法則 · 零阻力開工'
                    : presetMinutes === 25
                      ? '25 分鐘單點突破 · 反帕金森衝刺'
                      : '50 分鐘深度專注塊 · 跨題遷移'}
                </p>
              </div>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (isTimerRunning) pause();
                    else start();
                    soundEngine.playClickBeep();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold text-white shadow-xs transition-all cursor-pointer ${
                    isTimerRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-teal-700 hover:bg-teal-800'
                  }`}
                >
                  {isTimerRunning ? <Pause className="size-3.5" /> : <Play className="size-3.5 fill-current" />}
                  {isTimerRunning ? '暫停計時' : '開始衝刺'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    soundEngine.playClickBeep();
                  }}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
                  aria-label="重置計時器"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'ambient' && (
            <div className="mt-4 space-y-3">
              <p className="text-xs text-slate-500 leading-relaxed">
                純原生 Web Audio 沉浸聲景，零下載、無干擾：
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleAmbient('rain')}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl p-3 border text-xs font-bold transition-all cursor-pointer ${
                    ambientSound === 'rain'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <CloudRain className="size-5 text-blue-500" />
                  <span>雨打清水模</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleAmbient('breeze')}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl p-3 border text-xs font-bold transition-all cursor-pointer ${
                    ambientSound === 'breeze'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Wind className="size-5 text-teal-500" />
                  <span>工作室微風</span>
                </button>
              </div>
              {ambientSound !== 'none' && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Volume2 className="size-3.5 text-blue-600" /> 播放中
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleAmbient('none')}
                    className="text-rose-600 hover:underline cursor-pointer font-bold inline-flex items-center gap-1 text-[11px]"
                  >
                    <VolumeX className="size-3" /> 關閉聲景
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'speech' && (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  {isSpeaking ? '語音導讀進行中…' : 'Web Speech 離線朗讀'}
                </span>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-3">
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 font-serif">
                  {speechText ? speechText.slice(0, 90) + '...' : `章節導讀：${topicTitle}`}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  <button
                    type="button"
                    onClick={handleToggleSpeech}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer ${
                      isSpeaking ? 'bg-amber-600' : 'bg-emerald-600'
                    }`}
                  >
                    {isSpeaking ? <Pause className="size-3.5" /> : <Play className="size-3.5 fill-current" />}
                    <span>{isSpeaking ? '暫停' : '播放'}</span>
                  </button>
                  <div className="flex items-center gap-1 text-[10px] font-mono font-bold">
                    {[0.8, 1.0, 1.25, 1.5].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => handleChangeSpeechRate(rate)}
                        className={`px-1.5 py-0.5 rounded cursor-pointer ${
                          speechRate === rate
                            ? 'bg-blue-600 text-white'
                            : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-2">
        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="flex size-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-slate-700 shadow-md backdrop-blur-md hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-200 cursor-pointer"
            title="回到頂部"
            aria-label="回到頁面頂部"
          >
            <ChevronUp className="size-5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            setIsOpen(!isOpen);
            soundEngine.playClickBeep();
          }}
          className={`flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 shadow-sm backdrop-blur-md transition-all cursor-pointer lg:shadow-lg ${
            isOpen
              ? 'border-blue-500 bg-blue-600 text-white'
              : 'border-slate-200/90 bg-white/95 text-slate-800 dark:border-slate-800 dark:bg-slate-900/95 dark:text-white'
          }`}
          aria-label={isOpen ? '收合學習工具箱' : '展開學習專注工具箱'}
          aria-expanded={isOpen}
          aria-controls={isOpen ? 'study-tools-panel' : undefined}
        >
          {ambientSound !== 'none' ? (
            <Headphones className="size-4 animate-pulse text-blue-400" />
          ) : isTimerRunning ? (
            <Timer className="size-4 text-teal-500" />
          ) : (
            <List className="size-4" />
          )}

          <span className="font-mono text-xs font-bold tabular-nums">{scrollProgress}%</span>
          <span className={`text-sm font-medium ${isOpen ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
            {isTimerRunning ? formatTimer(pomodoroSeconds) : '伴讀工具'}
          </span>
        </button>
      </div>
    </aside>
  );
}
