'use client';

import { useState } from 'react';

const HEIGHTS = [300, 330, 360];

/** 樓梯試設計：改變級數與級深，立刻看到坡度、走起來的感覺與長度。 */
export default function StairStudio() {
  const [height, setHeight] = useState(300);
  const [risers, setRisers] = useState(14);
  const [tread, setTread] = useState(24);

  const riser = height / risers;
  const run = (risers - 1) * tread;
  const comfort = 2 * riser + tread;
  const legal = riser <= 20 && tread >= 21;
  const comfortable = comfort >= 60 && comfort <= 65;

  const message = !legal
    ? riser > 20
      ? `每一級要抬腳 ${riser.toFixed(1)} cm，超過一般住宅樓梯級高 20 cm 的上限。多加幾級試試。`
      : '踏面太窄，腳跟會懸空。把級深加大。'
    : comfortable
      ? '級高與級深搭配得剛好，走起來接近平常的步伐。你剛完成了一次真正的設計判斷。'
      : comfort > 65
        ? '符合尺寸下限，但步伐偏大，走起來會累。試著降低級高或縮小級深。'
        : '符合尺寸下限，但步伐偏碎，容易踩空。試著加大級深或減少級數。';

  // 以固定畫布依比例縮放；踏面比踢面少一格，最後一級直接踏上樓板
  const W = 560;
  const H = 300;
  const scale = Math.min((W - 130) / Math.max(run, 1), (H - 70) / height);
  const x0 = 40;
  const y0 = H - 30;
  let path = `M ${x0} ${y0}`;
  for (let i = 0; i < risers; i++) {
    path += ` V ${(y0 - (i + 1) * riser * scale).toFixed(1)}`;
    if (i < risers - 1) path += ` H ${(x0 + (i + 1) * tread * scale).toFixed(1)}`;
  }
  const topX = x0 + run * scale;
  const topY = y0 - height * scale;
  path += ` H ${(topX + 60).toFixed(1)}`;

  return (
    <div className="vo-stair">
      <figure className="vo-stair-figure">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`樓高 ${height} 公分、${risers} 級的樓梯剖面，級高 ${riser.toFixed(1)} 公分，級深 ${tread} 公分`}>
          <line x1="10" y1={y0} x2={W - 10} y2={y0} className="vo-line" />
          <path d={path} className="vo-stair-path" />
          <line x1={x0 - 18} y1={y0} x2={x0 - 18} y2={topY} className="vo-dim" />
          <line x1={x0 - 24} y1={y0} x2={x0 - 12} y2={y0} className="vo-dim" />
          <line x1={x0 - 24} y1={topY} x2={x0 - 12} y2={topY} className="vo-dim" />
          <text x={x0 - 4} y={topY - 10} className="vo-text">樓高 {height}</text>
          <text x={x0 + (run * scale) / 2} y={H - 8} textAnchor="middle" className="vo-text">水平長 {run}</text>
        </svg>
        <figcaption>單位 cm。{risers} 個級高，但只有 {risers - 1} 格踏面，因為最後一步就踩上樓板。</figcaption>
      </figure>
      <div className="vo-stair-controls">
        <fieldset>
          <legend>樓高</legend>
          <div className="vo-choice">
            {HEIGHTS.map((h) => (
              <button key={h} type="button" aria-pressed={height === h} onClick={() => setHeight(h)}>{h} cm</button>
            ))}
          </div>
        </fieldset>
        <label>
          <span>級數 <b>{risers} 級</b></span>
          <input type="range" min={12} max={26} value={risers} onChange={(e) => setRisers(Number(e.target.value))} />
        </label>
        <label>
          <span>級深 <b>{tread} cm</b></span>
          <input type="range" min={18} max={34} value={tread} onChange={(e) => setTread(Number(e.target.value))} />
        </label>
        <dl className="vo-result">
          <div><dt>級高</dt><dd>{riser.toFixed(1)} cm</dd></div>
          <div><dt>兩倍級高加級深</dt><dd>{comfort.toFixed(1)} cm</dd></div>
          <div><dt>坡度</dt><dd>{((Math.atan(riser / tread) * 180) / Math.PI).toFixed(0)}°</dd></div>
        </dl>
        <p className={`vo-verdict ${legal && comfortable ? 'is-good' : ''}`} aria-live="polite">{message}</p>
      </div>
    </div>
  );
}
