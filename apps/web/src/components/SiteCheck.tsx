import { checks, topicChecks } from '@/data/siteChecks';

const paths: Record<string, string[]> = {
  mechanics: ['圈出隔離物體', '標反力與垂直力臂', '換取矩點驗算'],
  surveying: ['標起點與方向', '列帶正負號的增量', '用已知終點檢核'],
  drafting: ['找視線方向', '對齊共用尺寸', '核對遮蔽與線型'],
  materials: ['辨試體與齡期', '核對試驗條件', '用單位辨別性質'],
  'math-c': ['列未知量與限制', '畫圖或列式', '代回原題排除增根'],
  chinese: ['圈轉折與主語', '找原文證據', '查選項有無擴大範圍'],
  english: ['找主句動詞', '追代詞與連接詞', '代回檢查語意和時態'],
  physics: ['選研究對象', '畫出初末狀態', '檢查單位與極端情況'],
  chemistry: ['辨物質與狀態', '寫粒子變化', '查原子數與電荷守恆'],
  geography: ['讀圖例和尺度', '比空間分布', '找例外地區'],
  history: ['定年代和作者', '辨立場與目的', '找同時期史料互證'],
  civics: ['辨利害關係人', '列權利與責任', '換位檢查影響'],
  extensions: ['列設計限制', '比較可行方案', '用測試結果修正'],
};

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
  return <aside className="study-check my-4 break-inside-avoid rounded-xl border border-teal-500/40 bg-teal-500/5 p-4 text-sm leading-7 print:bg-white print:text-black">
    <strong>建築工作室 · {pair ? '先寫判斷，再說理由' : '交件前自測'}</strong>
    {paths[subject] && <ol className="study-path" aria-label="本科解題策略">
      {paths[subject].map((step,i) => <li key={step}>
        {i > 0 && <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16"><path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2"/></svg>}
        {step}
      </li>)}
    </ol>}
    {title && <p>{recallPrompt(subject, title)}</p>}
    {pair && <>
      <p className="my-2 font-medium">{pair[0]}</p>
      <details key={pair[0]} className="print:hidden">
        <summary className="cursor-pointer font-bold underline underline-offset-4">對照推理</summary>
        <p>{pair[1]}</p>
      </details>
      <div className="hidden print:block"><div className="h-7 border-b border-dashed" />核對用 · {pair[1]}</div>
    </>}
    {title && <p className="mt-2 text-xs leading-5">答對但說不出理由，先圈起來。訂正時寫出第一個錯誤和修正依據，明天遮答重做，一週後混入別章題目再測。</p>}
  </aside>;
}
