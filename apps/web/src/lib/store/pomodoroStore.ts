import { create } from 'zustand';

export type FocusPreset = 5 | 25 | 50;

interface PomodoroState {
  isActive: boolean;
  timeLeft: number;
  mode: 'focus' | 'break';
  presetMinutes: FocusPreset;
  completedSessions: number;
  awaitingWhiteHatReturn: boolean;
  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  setMode: (mode: 'focus' | 'break') => void;
  setPreset: (minutes: FocusPreset) => void;
  acknowledgeWhiteHatReturn: () => void;
}

const BREAK_TIME = 5 * 60;

export const usePomodoroStore = create<PomodoroState>((set) => ({
  isActive: false,
  timeLeft: 25 * 60,
  mode: 'focus',
  presetMinutes: 25,
  completedSessions: 0,
  awaitingWhiteHatReturn: false,
  start: () => set({ isActive: true, awaitingWhiteHatReturn: false }),
  pause: () => set({ isActive: false }),
  reset: () =>
    set((state) => ({
      isActive: false,
      timeLeft: state.mode === 'focus' ? state.presetMinutes * 60 : BREAK_TIME,
    })),
  tick: () =>
    set((state) => {
      if (state.timeLeft > 0) {
        return { timeLeft: state.timeLeft - 1 };
      }
      const finishedFocus = state.mode === 'focus';
      const newMode = finishedFocus ? 'break' : 'focus';
      return {
        isActive: false,
        mode: newMode,
        timeLeft: newMode === 'focus' ? state.presetMinutes * 60 : BREAK_TIME,
        completedSessions: finishedFocus ? state.completedSessions + 1 : state.completedSessions,
        awaitingWhiteHatReturn: finishedFocus,
      };
    }),
  setMode: (mode) =>
    set((state) => ({
      mode,
      isActive: false,
      timeLeft: mode === 'focus' ? state.presetMinutes * 60 : BREAK_TIME,
    })),
  setPreset: (minutes) =>
    set({
      presetMinutes: minutes,
      mode: 'focus',
      isActive: false,
      timeLeft: minutes * 60,
      awaitingWhiteHatReturn: false,
    }),
  acknowledgeWhiteHatReturn: () => set({ awaitingWhiteHatReturn: false }),
}));
