// 115 學年度第 1 學期更新清冊。土木與建築群列次 692–723，清冊 PDF 第 56–57 頁。
const rows = `
extensions|土木建築工程與技術概論 · 台科大 · 全一冊|108170
extensions|工程測量實習 · 旭營 · 全一冊|111022
extensions|地形測量實習 · 旭營 · 全一冊|111003
materials|旭營 · 上冊|109108
materials|旭營 · 下冊|109371
drafting|建築製圖實習 · 旭營 · 全一冊|113016
mechanics|台科大 · 上冊|108406
mechanics|弘揚 · 上冊|110037
mechanics|旭營 · 上冊|109145
mechanics|復文 · 上冊|109055
mechanics|台科大 · 下冊|109291
mechanics|弘揚 · 下冊|110115
mechanics|旭營 · 下冊|109377
mechanics|復文 · 下冊|109292
extensions|設計與技術實習 · 台科大 · 上冊|112005
extensions|設計與技術實習 · 台科大 · 下冊|112040
surveying|台科大 · 上冊|108264
surveying|旭營 · 上冊|108285
surveying|台科大 · 下冊|108426
surveying|旭營 · 下冊|109066
extensions|電腦輔助製圖實習 · 台科大 · 上冊|109086
extensions|電腦輔助製圖實習 · 台科大 · 下冊|109341
extensions|構造與施工法 · 台科大 · 全一冊|112004
extensions|構造與施工法 · 旭營 · 全一冊|111015
drafting|台科大 · 上冊|108270
drafting|弘揚 · 上冊|108250
drafting|旭營 · 上冊|108274
drafting|台科大 · 下冊|108407
drafting|弘揚 · 下冊|109044
drafting|旭營 · 下冊|109026
extensions|營建技術實習 · 旭營 · 上冊|111033
extensions|營建技術實習 · 旭營 · 下冊|112042
`;

export const textbookLicenses = rows.trim().split('\n').map((row) => {
  const [subject, edition, code] = row.split('|');
  return { subject, edition, code };
});
