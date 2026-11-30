'use client';

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { decodePlan, MAX_SAVED_PLANS, planFields } from '@/lib/studyStudio/plans';
import { updateStudio, useStudio } from '@/lib/studyStudio/store';

const field = 'min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-950 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100';
const button = 'min-h-11 rounded-lg border border-indigo-700 bg-white px-3 py-2 text-sm font-bold text-indigo-900 disabled:border-slate-300 disabled:text-slate-500 dark:border-indigo-400 dark:bg-slate-950 dark:text-indigo-100 dark:disabled:border-slate-700 dark:disabled:text-slate-400';

export default function PlanProfiles() {
  const current = useStudio();
  const { savedPlans, activePlanId } = current;
  const [name, setName] = useState('');
  const [deleteId, setDeleteId] = useState('');
  const active = savedPlans.find((plan) => plan.id === activePlanId);
  const legacyDraft = !active && Boolean(current.selected.length || current.reviewed.length || current.examDate || current.version || current.scopeNote || current.minutes !== 20);
  const canCreate = Boolean(name.trim() && savedPlans.length < MAX_SAVED_PLANS);

  function create(copy: boolean) {
    if (!canCreate || (!copy && legacyDraft)) return;
    updateStudio((previous) => {
      if (previous.savedPlans.length >= MAX_SAVED_PLANS) return previous;
      const values = copy ? planFields(previous) : decodePlan({});
      const id = crypto.randomUUID();
      return { ...previous, ...values, savedPlans: [...previous.savedPlans, { id, name: name.trim(), ...values }], activePlanId: id };
    });
    setName('');
    setDeleteId('');
  }

  function remove() {
    updateStudio((previous) => {
      if (!deleteId || previous.activePlanId !== deleteId) return previous;
      const rest = previous.savedPlans.filter((plan) => plan.id !== deleteId);
      return { ...previous, ...planFields(rest[0] ?? decodePlan({})), savedPlans: rest, activePlanId: rest[0]?.id ?? '' };
    });
    setDeleteId('');
  }

  return <section aria-labelledby="saved-plan-title" className="my-4 space-y-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-slate-950 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-slate-100 sm:p-5">
    <h3 id="saved-plan-title" className="flex items-center gap-2 text-lg font-bold"><CalendarDays className="size-5 shrink-0" aria-hidden="true" /> 多份考程</h3>
    <p className="text-sm leading-6">{legacyDraft ? '為目前的考程取個名字。存好後就可以另外建立期中、期末或統測考程。' : '每份考程各自保存日期、範圍與複習勾選，可隨時切換。'}</p>
    {savedPlans.length > 0 && <label className="block text-sm font-bold">目前考程<select className={`${field} mt-1`} value={activePlanId} onChange={(event) => {
      const id = event.target.value;
      updateStudio((previous) => { const chosen = previous.savedPlans.find((plan) => plan.id === id); return chosen ? { ...previous, ...planFields(chosen), activePlanId: id } : previous; });
      setDeleteId('');
    }}>{savedPlans.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}{plan.examDate ? ` · ${plan.examDate}` : ''}</option>)}</select></label>}
    <div className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
      <label className="block min-w-0 text-sm font-bold">考程名稱<input className={`${field} mt-1`} maxLength={48} value={name} onChange={(event) => setName(event.target.value)} placeholder="例如高二上期末" /></label>
      <div className="flex flex-wrap gap-2">
        {(!active || current.selected.length > 0) && <button type="button" className={button} disabled={!canCreate} onClick={() => create(true)}>{active ? '複製目前考程' : '儲存目前考程'}</button>}
        {(active || !legacyDraft) && <button type="button" className={button} disabled={!canCreate} onClick={() => create(false)}>建立空白考程</button>}
      </div>
    </div>
    {savedPlans.length >= MAX_SAVED_PLANS && <p role="status" className="text-sm">已存滿 {MAX_SAVED_PLANS} 份考程，可以先刪除一份舊考程。</p>}
    {active && <div className="flex flex-wrap items-center gap-2 text-sm">
      {deleteId === active.id ? <><p>刪除「{active.name}」？</p><button type="button" className={button} onClick={remove}>確認刪除這份考程</button><button type="button" className={button} onClick={() => setDeleteId('')}>取消</button></> : <button type="button" className="min-h-11 px-1 underline underline-offset-4" onClick={() => setDeleteId(active.id)}>刪除目前考程</button>}
    </div>}
  </section>;
}
