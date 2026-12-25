import type { TopicRealLifeGuide } from '@/lib/pedagogy/realLifeHelpers';
import MathText from '@/components/MathText';

/** 條件改變時解法怎麼跟著變。重要性、用途與類比已在頁首的引言出現，這裡不重複。 */
export default function RealLifeVariationsPanel({ realLifeGuide }: { realLifeGuide: TopicRealLifeGuide }) {
  const variations = realLifeGuide.applicationVariations ?? [];
  return (
    <section
      id="real-life-variations"
      aria-labelledby="real-life-variations-title"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <h3 id="real-life-variations-title" className="font-serif text-xl font-bold text-slate-900 dark:text-white">
        條件變了，做法怎麼跟著變
      </h3>
      {variations.length > 0 && (
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-7">
          {variations.map((item) => (
            <li key={item}>
              <MathText content={item} />
            </li>
          ))}
        </ol>
      )}
      <p className="mt-3 text-[15px] leading-7">
        <strong>動手觀察：</strong>
        <MathText content={realLifeGuide.handsOnObservation} />
      </p>
    </section>
  );
}
