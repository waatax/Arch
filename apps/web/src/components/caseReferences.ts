export const references: Record<string, { source: string; url: string; note: string }> = {
  'danjiang-bridge': {
    source: '行政院', url: 'https://www.ey.gov.tw/Page/448DE008087A1971/751feed2-e889-4edf-97fe-9277722da7f1',
    note: '主橋長 920 m。從正面比較塔兩側的索距，再看側面兩排索的間距。橋墩位置與索數為示意，未含聯絡道。',
  },
  'luce-memorial-chapel': {
    source: 'ArchDaily', url: 'https://www.archdaily.com/95708/ad-classics-luce-memorial-chapel-i-m-pei',
    note: '四片殼體分成前後兩組。從正面看殼腳如何外展，轉到俯視找屋脊採光縫。殼面以曲線近似，省略內部格梁。',
  },
  '921-earthquake-museum': {
    source: '國立自然科學博物館', url: 'https://www.nmns.edu.tw/park_921/about/introduction/',
    note: '操場東半部隆起約 2.6 m。從側面比較跑道高差與上方連續棚架。只取斷層保存館、跑道及校舍片段，未復原全園區災損。',
  },
  'taichung-national-theater': {
    source: '臺中國家歌劇院', url: 'https://www.npac-ntt.org/en/about/architecture/design',
    note: '先在正面找出窗帶收窄的位置，再從上方看屋頂開口。館方記載 58 個曲牆單元、29 個音之洞，模型只近似外牆和屋頂，未重建內部洞穴系統。',
  },
  'kaohsiung-main-station': {
    source: 'Mecanoo', url: 'https://www.mecanoo.nl/Projects/project/170/Kaohsiung-Station?d=0&t=0',
    note: '從上方看天棚如何圍合開口，再降低視角找分枝柱。模型聚焦天棚、下沉廣場和舊站房，省略地下月台與開發街廓。',
  },
  'beitou-library': {
    source: '臺北旅遊網', url: 'https://www.travel.taipei/en/attraction/details/538',
    note: '比較俯視的屋簷邊界與正面的玻璃線。兩者間的深度形成遮陽帶。三層一起展示，省略坡地掩埋和室內隔間。',
  },
  'national-library-public-information': {
    source: '國立公共資訊圖書館', url: 'https://www.nlpi.edu.tw/StaticPage/introduction-space',
    note: '正面沿白色帶狀外殼追蹤窗高變化，再從上方辨認外緣彎曲的方向。造型以波形近似，未還原室內坡道。',
  },
  'taipei-101': {
    source: 'CTBUH 結構論文', url: 'https://global.ctbuh.org/resources/papers/download/1650-structural-design-of-taipei-101-the-worlds-tallest-building.pdf#page=3',
    note: '由下往上數八個向外展開的塔節，再從右側找出裙樓和塔身的交界。總高取 508 m，省略內部阻尼器及機電層細節。',
  },
  'tpac': {
    source: '隔震設計論文', url: 'https://www.researchgate.net/publication/281242309_Performance-Based_Seismic_Design_of_Base_Isolated_Taipei_Performing_Art_Center',
    note: '俯視找出約 53.5 m 見方的核心，再比較球形與兩側方盒劇場的突出方向。模型保留支撐位置概念，未還原舞台設備。',
  },
  'church-of-light': {
    source: 'MoMA 平面典藏', url: 'https://www.moma.org/collection/works/343',
    note: '從端面看十字縫，再從低角度找斜牆穿出的位置。下載水平切面可追蹤入口轉折。僅呈現禮拜堂主體。',
  },
  'sendai-mediatheque': {
    source: '結構工程論文', url: 'https://www.tandfonline.com/doi/abs/10.2749/101686602777965315',
    note: '從開放面觀察 13 根格構管柱貫穿七層空間。模型抽去部分玻璃，方便數樓板。管柱位置、扭轉和管徑為示意。',
  },
  'tokyo-international-forum': {
    source: 'Rafael Viñoly Architects', url: 'https://vinoly.com/works/tokyo-international-forum/',
    note: '俯視比較梭形玻璃廳和一列矩形廳館。沿短向看屋頂肋架如何向中央收攏。玻璃廳取約 207 × 32 × 60 m，省略吊橋。',
  },
  'forbidden-city': {
    source: '政府考察報告', url: 'https://report.ndc.gov.tw/ReportFront/PageSystem/reportFileDownload/C10002357/001#page=12',
    note: '沿俯視圖中線找門、庭、殿的間隔。城牆按東西 753 m、南北 961 m 配置。左右院落以重複單元示意，未逐棟還原。',
  },
  'cctv-headquarters': {
    source: 'Arup', url: 'https://www.arup.com/en-us/projects/china-central-television-headquarters/',
    note: '從正面沿底座、斜塔和高空轉角走一圈，再轉到側面看塔身錯位。高塔取 234 m，斜網只表示方向，未按實際應力疏密配置。',
  },
  'shanghai-tower': {
    source: 'Gensler', url: 'https://www.gensler.com/projects/shanghai-tower',
    note: '從俯視比較塔冠和下方輪廓，再從正面追蹤轉動的稜線。採 632 m 高、約 120° 旋轉，省略內層帷幕及空中中庭。',
  },
  'fallingwater': {
    source: '美國國會圖書館', url: 'https://www.loc.gov/item/2010630255/',
    note: '從側面找出露台超過石牆的位置，再從俯視比較各層伸出的方向。只取主屋與溪床局部，省略客舍及周圍地形。',
  },
  'sydney-opera-house': {
    source: '雪梨歌劇院', url: 'https://www.sydneyoperahouse.com/our-story/the-spherical-solution',
    note: '從上方辨認兩大一小三組屋蓋，再從側面比較殼片的高低與朝向。模型以扇形曲面近似球殼，未還原實際球面裁切與肋片接頭。',
  },
  'centre-pompidou': {
    source: '龐畢度中心', url: 'https://www.centrepompidou.fr/en/centre-pompidou-is-transforming-itself/an-iconic-architecture',
    note: '正面沿紅色外梯逐層上行，轉到背面找彩色管線。主體參考 166 × 60 × 42 m，模型外廓另含外梯和設備，管線僅示意。',
  },
};
