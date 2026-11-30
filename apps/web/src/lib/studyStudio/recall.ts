import type { AnswerRecord } from './engine';

export const recallAnswerId = (id: string) => `recall-${id}:0`;

export function recallStatus(answer: AnswerRecord | undefined, day: string) {
  if (!answer) return 'new';
  return answer.correct && answer.due > day ? 'ready' : 'due';
}

export function orderRecall<T extends { id: string; route: string }>(cards: T[], answers: Record<string, AnswerRecord>, today: string) {
  const due: T[] = [];
  const unseen: T[] = [];
  const ready: T[] = [];
  for (const card of cards) {
    const status = recallStatus(answers[recallAnswerId(card.id)], today);
    if (status === 'due') due.push(card);
    else if (status === 'ready') ready.push(card);
    else unseen.push(card);
  }
  return [due, unseen, ready].flatMap((pool) => {
    const bySubject = new Map<string, T[]>();
    for (const card of pool) {
      const subject = card.route.split('/')[0];
      const group = bySubject.get(subject) ?? [];
      group.push(card);
      bySubject.set(subject, group);
    }
    const groups = [...bySubject.values()];
    const longest = Math.max(0, ...groups.map((group) => group.length));
    const interleaved: T[] = [];
    for (let index = 0; index < longest; index++) {
      for (const group of groups) if (group[index]) interleaved.push(group[index]);
    }
    return interleaved;
  });
}
