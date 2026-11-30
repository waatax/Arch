import { validDay } from './engine';

export interface PlanFields {
  selected: string[];
  reviewed: string[];
  examDate: string;
  planStart: string;
  minutes: number;
  version: string;
  scopeNote: string;
}

export interface SavedPlan extends PlanFields { id: string; name: string }
export const MAX_SAVED_PLANS = 36;

const stringList = (value: unknown) => Array.isArray(value) ? [...new Set(value.filter((item): item is string => typeof item === 'string' && item.length < 160))] : [];

export function decodePlan(value: Partial<PlanFields>): PlanFields {
  return {
    selected: stringList(value.selected), reviewed: stringList(value.reviewed),
    examDate: validDay(value.examDate) ? value.examDate : '', planStart: validDay(value.planStart) ? value.planStart : '',
    minutes: typeof value.minutes === 'number' && [10, 20, 40, 60].includes(value.minutes) ? value.minutes : 20,
    version: typeof value.version === 'string' ? value.version.slice(0, 120) : '',
    scopeNote: typeof value.scopeNote === 'string' ? value.scopeNote.slice(0, 1000) : '',
  };
}

export function decodeSavedPlans(value: unknown) {
  const plans: SavedPlan[] = [];
  if (!Array.isArray(value)) return plans;
  const ids = new Set<string>();
  for (const item of value) {
    if (plans.length >= MAX_SAVED_PLANS) break;
    if (!item || typeof item.id !== 'string' || !/^[a-z\d-]{1,70}$/i.test(item.id) || ids.has(item.id) || typeof item.name !== 'string' || !item.name.trim()) continue;
    ids.add(item.id);
    plans.push({ id: item.id, name: item.name.trim().slice(0, 48), ...decodePlan(item) });
  }
  return plans;
}

export function planFields({ selected, reviewed, examDate, planStart, minutes, version, scopeNote }: PlanFields): PlanFields {
  return { selected, reviewed, examDate, planStart, minutes, version, scopeNote };
}

export function updatedActivePlans(plans: SavedPlan[], activeId: string, current: PlanFields) {
  const active = plans.find((plan) => plan.id === activeId);
  if (!active || (active.selected === current.selected && active.reviewed === current.reviewed && active.examDate === current.examDate
    && active.planStart === current.planStart && active.minutes === current.minutes && active.version === current.version && active.scopeNote === current.scopeNote)) return plans;
  return plans.map((plan) => plan.id === activeId ? { ...plan, ...planFields(current) } : plan);
}
