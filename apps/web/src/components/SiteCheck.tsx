import { checks, topicChecks } from '@/data/siteChecks';

export const prompts: Record<string, string> = {
  mechanics: '當結構工程師，畫出受力物體與外力。少畫一個支承反力，哪條平衡式會先出問題？',
  materials: '替校舍選材，列出兩個候選材料。要做哪項試驗才能說服同學？哪些條件必須一致？',
  surveying: '當測量員，交給另一組一份能重測的紀錄。標出基準、讀數和獨立檢查的方法。',
  drafting: '讓同桌只憑圖面重建模型。他最可能誤讀哪條線？補一個尺寸或視圖消除歧義。',
  'math-c': '把題意畫成草圖，標出未知量和可行範圍。代回原條件，哪個答案必須捨去？',
  chinese: '替老屋展覽寫一句導覽詞。圈出原文依據，指出哪一部分是你的推論。',
  english: '替交換生讀懂校園公告。找出動作、對象和限制，改寫一句並檢查意思有沒有變。',
  extensions: '把設計交給下一位同學，附上需求、限制與修改前後的證據。他能重現哪一步？',
  physics: '用教室裡的現象做預測。只改一個量，畫出預期變化並標單位。',
  chemistry: '從材料表面看到的變化，推想微觀原因。哪一項觀察能排除另一種解釋？',
  geography: '當都市規劃師，在圖上標出受影響的地點。換一種空間尺度，結論還成立嗎？',
  history: '當老屋調查員，把史料依年代排好。哪一項推論需要第二份資料佐證？',
  civics: '主持一場校園改造公聽會。誰受益、誰負擔成本？替較少發言的人提出一條理由。',
};

export function recallPrompt(subject: string, title: string) {
  return '蓋住下文，用「' + title + '」回答。' + (prompts[subject] ?? '用自己的話說明一個實例，再改一項條件，解釋結論會不會改變。');
}

export function SiteCheck({ subject, topic, chapter, title }: {
  subject: string; topic?: string; chapter?: number; title?: string;
}) {
  const no = chapter ?? topicChecks[subject]?.[topic ?? ''];
  const pair = no && checks[subject]?.[no - 1];
  if (!pair && !title) return null;
  return <aside className="my-4 break-inside-avoid rounded-xl border border-teal-500/40 bg-teal-500/5 p-4 text-sm leading-7 print:bg-white print:text-black">
    <strong>建築工作室 · {pair ? '先寫判斷，再說理由' : '交件前自測'}</strong>
    {title && <p>{recallPrompt(subject, title)}</p>}
    {pair && <>
      <p className="my-2 font-medium">{pair[0]}</p>
      <details key={pair[0]} className="print:hidden">
        <summary className="cursor-pointer font-bold underline underline-offset-4">對照推理</summary>
        <p>{pair[1]}</p>
      </details>
      <div className="hidden print:block"><div className="h-12 border-b border-dashed" />核對用 · {pair[1]}</div>
    </>}
    {title && <p className="mt-2 text-xs leading-5">答對但說不出理由，先圈起來。訂正時寫出第一個錯誤和修正依據，明天遮答重做，一週後混入別章題目再測。</p>}
  </aside>;
}
