interface Comparison {
  title: string;
  summary: string;
  unit: string;
  rows: [label: string, amount: number][];
}

const comparisons: Record<string, Comparison> = {
  'mechanics/parallel-force-systems': { title: '相對板左端的力矩量值', summary: '兩個載重都向下，因此對左端的轉動方向一致，力矩量值可以相加。', unit: 'N·m', rows: [['200 N × 1 m', 200], ['600 N × 3 m', 1800], ['等效載重總力矩', 2000]] },
  'mechanics/plane-stress': { title: '兩組平面應力的莫耳圓半徑', summary: '兩組圓心都是 40 MPa。第一組半徑較大，表示最大面內剪應力較大。', unit: 'MPa', rows: [['第一組（60、20 MPa）', 20], ['第二組（50、30 MPa）', 10]] },
  'materials/cement-strength': { title: '荷重換算成抗壓強度後的比較', summary: '50 mm 試體的破壞荷重較大，但受壓面積也較大。換算成強度後，40 mm 試體的數值較高。', unit: 'MPa', rows: [['40 mm 試體（48 kN）', 30], ['50 mm 試體（60 kN）', 24]] },
  'surveying/elevation-and-leveling': { title: '兩次架站的水準讀數', summary: '轉點先被第一站前視，再被第二站後視。兩站的儀器視線高各自重算。', unit: 'm', rows: [['第一站後視 A', 1.6], ['第一站前視轉點', 1.25], ['第二站後視轉點', 0.95]] },
  'math-c/exponents-logarithms': { title: '每隔三小時的剩餘量', summary: '每段剩下一半。相同的比例不代表每次減少相同的質量。', unit: 'mg', rows: [['起始', 80], ['3 小時', 40], ['6 小時', 20], ['9 小時', 10]] },
  'physics/thermodynamics': { title: '同一溫差下的穩態熱流密度', summary: '圖表採用題定 10 K 溫差及一維穩態模型。總熱阻加倍，熱流密度減半。', unit: 'W/m²', rows: [['熱阻 0.5 m²·K/W', 20], ['熱阻 1.0 m²·K/W', 10]] },
  'geography/population-urban': { title: '兩個行政區的人口密度', summary: '甲的總人口較少，但每平方公里的人數較多。把面積分母標出才有辦法比較。', unit: '人/km²', rows: [['甲（9,000 人、3 km²）', 3000], ['乙（14,000 人、7 km²）', 2000]] },
};

export default function ScenarioChart({ subject, topic }: { subject: string; topic: string }) {
  const comparison = comparisons[`${subject}/${topic}`];
  if (!comparison) return null;
  const { title, summary, unit, rows } = comparison;
  const scale = Math.max(...rows.map(([, value]) => value));

  return <figure className="mt-4 rounded-xl border border-teal-200 bg-white p-4 dark:border-teal-900 dark:bg-slate-900">
    <figcaption className="text-lg font-bold">{title}</figcaption>
    <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">{summary}</p>
    <div className="mt-3 grid gap-4 md:grid-cols-2 md:items-center">
      <ul aria-hidden="true" className="space-y-2 text-sm leading-5">{rows.map(([label, amount]) => <li key={label}>
        <span>{label}</span><div className="mt-1 h-2.5 rounded bg-slate-100 dark:bg-slate-800"><div className="h-full rounded bg-teal-700 dark:bg-teal-400" style={{ width: `${(amount / scale) * 100}%` }} /></div>
      </li>)}</ul>
      <table className="w-full table-fixed border-collapse text-left text-sm leading-6">
        <caption className="sr-only">{title}數值表</caption>
        <thead><tr className="border-b border-slate-300 dark:border-slate-700"><th scope="col" className="py-1 pr-2">比較項目</th><th scope="col" className="w-[38%] py-1 text-right">數值（{unit}）</th></tr></thead>
        <tbody>{rows.map(([label, amount]) => <tr key={label} className="border-b border-slate-200 dark:border-slate-800"><th scope="row" className="py-1 pr-2 font-medium [overflow-wrap:anywhere]">{label}</th><td className="py-1 text-right tabular-nums">{amount.toLocaleString('zh-TW')}</td></tr>)}</tbody>
      </table>
    </div>
  </figure>;
}
