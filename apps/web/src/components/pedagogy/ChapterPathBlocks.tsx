'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import type { ChapterPath } from '@/data/chapterPath';

/** 先備知識中，站內已有微課可補的項目。 */
function prerequisiteLink(text: string): string | null {
  if (text.includes('1200') || (text.includes('國中') && text.includes('單字'))) return '/prerequisites/english/vocab-1200';
  if (text.includes('詞性') || text.includes('名詞、動詞')) return '/prerequisites/english/parts-of-speech';
  if (/音標|字典|詞條/.test(text)) return '/prerequisites/english/phonetics-dictionary';
  if (/時態|動詞三態|被動|第三人稱單數/.test(text)) return '/prerequisites/english/basic-tenses-passive';
  if (/子句|連接詞|關係代名詞|複合句/.test(text)) return '/prerequisites/english/complex-sentences';
  return null;
}

function Answer({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="path-answer mt-2">
      <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-bold text-blue-700 underline underline-offset-4 dark:text-blue-300">
        {label}
      </summary>
      <div className="mt-1 text-[15px] leading-7">{children}</div>
    </details>
  );
}

const card =
  'scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900';
const heading = 'font-serif text-xl font-bold text-slate-900 dark:text-white';

/** 頁首：學完要會什麼、開始前先試一題、不會時先補哪裡。 */
export function ChapterStart({ path, prerequisites = [] }: { path: ChapterPath; prerequisites?: string[] }) {
  return (
    <section id="chapter-start" className={card} aria-labelledby="chapter-start-title">
      <h2 id="chapter-start-title" className={heading}>學完這章，你要能做到</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-7">
        {path.goals.map((goal) => (
          <li key={goal}>{goal}</li>
        ))}
      </ul>
      <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">開始前先試一題</h3>
        <p className="mt-1 text-[15px] leading-7">{path.start.question}</p>
        <Answer label="看答案">
          <p>{path.start.answer}</p>
          <p className="mt-1 text-slate-600 dark:text-slate-400">不會也沒關係：{path.start.ifStuck}</p>
        </Answer>
        {prerequisites.length > 0 && (
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
            先備知識：
            {prerequisites.map((item, index) => {
              const href = prerequisiteLink(item);
              return (
                <span key={item}>
                  {index > 0 && '、'}
                  {href ? (
                    <Link href={href} className="font-bold text-blue-700 underline underline-offset-4 dark:text-blue-300">{item}</Link>
                  ) : item}
                </span>
              );
            })}
          </p>
        )}
      </div>
    </section>
  );
}

/** 看題目線索決定用哪個方法。 */
export function ChooseMethodTable({ path, reminder }: { path: ChapterPath; reminder?: string }) {
  return (
    <section id="choose-method" className={card} aria-labelledby="choose-method-title">
      <h2 id="choose-method-title" className={heading}>看到什麼，就用什麼方法</h2>
      <table className="mt-3 w-full border-collapse text-left text-[15px] leading-7">
        <thead>
          <tr className="border-b-2 border-slate-300 dark:border-slate-700">
            <th scope="col" className="w-2/5 py-2 pr-4 font-bold">題目線索</th>
            <th scope="col" className="py-2 font-bold">先用的方法</th>
          </tr>
        </thead>
        <tbody>
          {path.choose.map(({ cue, method }) => (
            <tr key={cue} className="border-b border-slate-200 align-top last:border-0 dark:border-slate-800">
              <td className="py-2.5 pr-4 font-medium">{cue}</td>
              <td className="py-2.5">{method}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {reminder && <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">作答前提醒：{reminder}</p>}
    </section>
  );
}

/** 示範題之後：前半已做好，由學生補完後半。 */
export function HalfWorkedExample({ path }: { path: ChapterPath }) {
  return (
    <section id="half-worked" className={card} aria-labelledby="half-worked-title">
      <h2 id="half-worked-title" className={heading}>換你接手：補完後半題</h2>
      <p className="mt-2 text-[15px] font-bold leading-7 text-slate-900 dark:text-white">{path.half.question}</p>
      <ol className="mt-3 space-y-2 text-[15px] leading-7">
        {path.half.given.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="shrink-0 font-mono text-slate-500 dark:text-slate-400">{index + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
        {path.half.blanks.map((blank, index) => (
          <li key={blank.prompt} className="flex gap-3 rounded-lg bg-amber-50 px-3 py-2 dark:bg-amber-950/30">
            <span className="shrink-0 font-mono text-amber-800 dark:text-amber-300">{path.half.given.length + index + 1}.</span>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{blank.prompt}</p>
              <div className="print-answer-box" aria-hidden="true" />
              <Answer label="對答案">{blank.answer}</Answer>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** 離章前三題；答不出來就回到對應的那一則觀念。 */
export function ChapterExitCheck({ path, conceptHeadings }: { path: ChapterPath; conceptHeadings: string[] }) {
  return (
    <section id="exit-check" className={card} aria-labelledby="exit-check-title">
      <h2 id="exit-check-title" className={heading}>離開前，不看課文答三題</h2>
      <ol className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
        {path.exit.map((item, index) => (
          <li key={item.question} className="flex gap-3 py-3 text-[15px] leading-7">
            <span className="shrink-0 font-mono text-slate-500 dark:text-slate-400">{index + 1}.</span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-slate-900 dark:text-white">{item.question}</p>
              <div className="print-answer-box" aria-hidden="true" />
              <Answer label="對答案">
                <p>{item.answer}</p>
                <p className="mt-1 text-sm">
                  答錯了，重讀
                  <a href={`#concept-${item.concept - 1}`} className="ml-1 font-bold text-blue-700 underline underline-offset-4 dark:text-blue-300">
                    觀念 {item.concept}：{conceptHeadings[item.concept - 1].replace(/^\d+\.\s*/, '')}
                  </a>
                </p>
              </Answer>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
