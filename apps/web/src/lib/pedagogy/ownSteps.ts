import type { ExamTeachingCase } from '@/data/examTeaching/types';

/** 很多題的步驟只是把知識段與選項說明再抄一遍；抄寫的步驟不重複顯示。 */
export function ownSteps(guide: ExamTeachingCase): string[] {
  const shown = [...guide.knowledge.map(([, body]) => body), ...guide.reasons].map((text) => text.trim()).filter(Boolean);
  return guide.steps.filter((step) => {
    const rest = shown.reduce((text, part) => text.split(part).join(''), step).trim();
    return rest === step.trim() || rest.length > 40;
  });
}
