import { professionalRecall } from './professional';
import { commonRecall } from './common';
import { enrichmentRecall } from './enrichment';
import { transferRecall } from './transfer';
import { transferRecallV103 } from './transferV103';

export interface RecallCard {
  id: string;
  route: string;
  transfer: boolean;
  prompt: string;
  hint: string;
  explanation: string;
}

export const recallCards: RecallCard[] = [professionalRecall, commonRecall, enrichmentRecall, transferRecall, transferRecallV103]
  .flatMap((source) => source.trim().split('\n').map((line) => {
    const [id, prompt, hint, explanation, ...rest] = line.split('|').map((field) => field.trim());
    if (!/^[a-z0-9-]+\/[a-z0-9-]+(?:\/transfer)?$/.test(id) || !prompt || !hint || !explanation || rest.length) throw new Error(`Invalid recall card: ${id}`);
    const transfer = id.endsWith('/transfer');
    return { id, route: transfer ? id.slice(0, -'/transfer'.length) : id, transfer, prompt, hint, explanation };
  }));

export function getTopicRecall(subject: string, topic: string) {
  return recallCards.filter((card) => card.route === `${subject}/${topic}`);
}
