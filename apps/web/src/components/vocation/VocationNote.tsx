'use client';

import { useEffect, useState } from 'react';

const KEY = 'arch:vocation:v1';

const TASKS = [
  { id: 'stair', title: '量一座樓梯', copy: '用尺量學校樓梯的級高與級深，算出兩倍級高加級深，再想想它好不好走。' },
  { id: 'shadow', title: '追一塊陽光', copy: '早上、中午、放學各拍一次同一扇窗的光影，看它移動了多少。' },
  { id: 'crack', title: '找一條裂縫', copy: '看它是垂直、水平還是斜的，猜猜牆受了什麼力，再翻力學課本對照。' },
  { id: 'plan', title: '畫自己的房間', copy: '量好尺寸，用 1/50 畫平面圖，標出門的開向和窗的位置。' },
  { id: 'ask', title: '問一位使用者', copy: '問家人或同學：這個空間哪裡最難用？把答案原句記下來。' },
];

type Saved = { done: string[]; note: string };

export default function VocationNote() {
  const [saved, setSaved] = useState<Saved>({ done: [], note: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    try {
      const raw = JSON.parse(window.localStorage.getItem(KEY) ?? 'null');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw && Array.isArray(raw.done)) setSaved({ done: raw.done, note: String(raw.note ?? '') });
    } catch {
      /* 讀不到紀錄時從空白開始 */
    }
  }, []);

  const store = (next: Saved) => {
    setSaved(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
      setStatus('已存在這台裝置');
    } catch {
      setStatus('這台裝置無法儲存，離開頁面後會消失');
    }
  };

  return (
    <div className="vo-note">
      <ul className="vo-tasks">
        {TASKS.map((t) => (
          <li key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={saved.done.includes(t.id)}
                onChange={(e) => store({ ...saved, done: e.target.checked ? [...saved.done, t.id] : saved.done.filter((d) => d !== t.id) })}
              />
              <span><b>{t.title}</b>{t.copy}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="vo-write">
        <label htmlFor="vo-note">我想替誰，蓋一個什麼樣的地方？</label>
        <textarea
          id="vo-note"
          rows={5}
          maxLength={300}
          value={saved.note}
          placeholder="例如：替阿嬤蓋一間不用爬樓梯、下午曬得到太陽的家。"
          onChange={(e) => store({ ...saved, note: e.target.value })}
        />
        <p aria-live="polite">{status || '寫下來，讀不下去的時候回來看。內容只留在你的裝置裡。'}</p>
      </div>
    </div>
  );
}
