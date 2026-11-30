'use client';
import { useSyncExternalStore } from 'react';
import { type AnswerRecord, validDay } from './engine';
import { decodePlan, decodeSavedPlans, updatedActivePlans, type PlanFields, type SavedPlan } from './plans';

export interface StudioState extends PlanFields {
  answers: Record<string, AnswerRecord>;
  savedPlans: SavedPlan[];
  activePlanId: string;
  storageError: boolean;
}
const KEY = 'arch-study-studio-v1';
const initial: StudioState = { ...decodePlan({}), answers: {}, savedPlans: [], activePlanId: '', storageError: false };
let state = initial;
let initialized = false;
const listeners = new Set<() => void>();
function decode(raw: string | null): StudioState {
  if (!raw) return initial;
  const p = JSON.parse(raw);
  if (!p || typeof p !== 'object') return initial;
  const answers: Record<string, AnswerRecord> = {};
  if (p.answers && typeof p.answers === 'object') for (const [id, value] of Object.entries(p.answers)) {
    const v = value as AnswerRecord;
    if (/^(?:[a-z0-9-]+:\d+|scenario-[a-z0-9-]+\/[a-z0-9-]+:0|recall-[a-z0-9-]+\/[a-z0-9-]+(?:\/transfer)?:0)$/.test(id) && v && typeof v.correct === 'boolean' && typeof v.earned === 'boolean' && Number.isInteger(v.attempts) && v.attempts > 0 && Number.isInteger(v.streak) && v.streak >= 0 && validDay(v.lastDay) && validDay(v.due)) answers[id] = v;
  }
  const savedPlans = decodeSavedPlans(p.savedPlans);
  const active = savedPlans.find((plan) => plan.id === p.activePlanId);
  return { ...initial, ...decodePlan(active ?? p), answers, savedPlans, activePlanId: active?.id ?? '' };
}
function read() {
  try { state = decode(localStorage.getItem(KEY)); } catch { state = { ...state, storageError: true }; }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!initialized) { initialized = true; read(); }
  const external = (event: StorageEvent) => { if (event.key === KEY || event.key === null) { read(); listeners.forEach((fn) => fn()); } };
  window.addEventListener('storage', external);
  return () => { listeners.delete(listener); window.removeEventListener('storage', external); };
}
export function updateStudio(update: (s: StudioState) => StudioState) {
  state = update(state);
  const savedPlans = updatedActivePlans(state.savedPlans, state.activePlanId, state);
  if (savedPlans !== state.savedPlans) state = { ...state, savedPlans };
  try { localStorage.setItem(KEY, JSON.stringify({ ...state, storageError: false })); state = { ...state, storageError: false }; }
  catch { state = { ...state, storageError: true }; }
  listeners.forEach((listener) => listener());
}
export function clearStudio() {
  state = initial;
  try { localStorage.removeItem(KEY); } catch { state = { ...state, storageError: true }; }
  listeners.forEach((listener) => listener());
}
export const useStudio = () => useSyncExternalStore(subscribe, () => state, () => initial);
