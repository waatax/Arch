export interface ScenarioLesson {
  topic: string;
  principle: { title: string; text: string };
  application: { title: string; text: string };
  variation?: { title: string; text: string };
  question: { prompt: string; options: string[]; answer: number; explanation: string };
}

/** Source rows keep each authored case together. The answer position rotates through each subject. */
export function scenarioRows(source: string): ScenarioLesson[] {
  return source.trim().split('\n').map((line, index) => {
    const [topic, principleTitle, principle, applicationTitle, application, prompt, correct, distractor1, distractor2, explanation, ...extra] = line.trim().split('|').map((part) => part.trim());
    if (![topic, principleTitle, principle, applicationTitle, application, prompt, correct, distractor1, distractor2, explanation].every(Boolean) || extra.length) {
      throw new Error(`Incomplete scenario lesson: ${topic}`);
    }
    const answer = index % 3;
    const options = [distractor1, distractor2];
    options.splice(answer, 0, correct);
    return { topic, principle: { title: principleTitle, text: principle }, application: { title: applicationTitle, text: application }, question: { prompt, options, answer, explanation } };
  });
}
