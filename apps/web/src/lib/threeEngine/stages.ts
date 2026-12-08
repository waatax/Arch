import type {
  BartlePlayerType,
  EducationStageId,
  EducationStageProfile,
  JourneyPhaseId,
  JourneyPhaseSpec,
} from './types';

export const EDUCATION_STAGES: Record<EducationStageId, EducationStageProfile> = {
  elementary: {
    id: 'elementary',
    shortLabel: '國小啟蒙',
    label: '國小啟蒙階段',
    enLabel: 'Elementary · Play & Intuition',
    tagline: '保護內在好奇心，從動手玩懂開始',
    motivationProfile: '內在好奇與玩樂（Play）為主；嚴禁外部高壓、扣分或同儕比較。',
    gamificationStyle: 'explicit',
    gamificationStyleLabel: '顯性故事遊戲化',
    whiteHatRatio: 95,
    blackHatRatio: 5,
    coreDrives: ['CD1 故事使命', 'CD3 創造力與回饋', 'CD7 好奇彩蛋'],
    pruningStrategy: '系統自動裁剪課綱，每次只呈現 1 個具體生活小任務，保護工作記憶。',
    practiceTolerance: '以圖像與互動沙盒建立直覺，用自己的話說出原理，嚴禁無直覺死背公式。',
    defaultSprintMin: 5,
    struggleLockSeconds: 0,
    allowBlackHatCountdown: false,
    allowOverkillMode: false,
    heroTitle: '動手玩懂建築的秘密，',
    heroSubtitle: '今天只要挑一個好玩的力學或積木小實驗，不用背公式，也不必跟別人比。',
    recommendedEntryHref: '/visualizers',
    recommendedEntryLabel: '玩一個建築互動實驗',
    guardrailNote: '防錯紅線 #2 啟用中：已鎖定純白帽安全環境，隱藏倒數壓力與競爭排行。',
  },
  junior_high: {
    id: 'junior_high',
    shortLabel: '國中銜接',
    label: '國中銜接階段',
    enLabel: 'Junior High · Anti-Procrastination',
    tagline: '戒除抄筆記偽勤奮，建立 5 分鐘啟動習慣',
    motivationProfile: '容易陷入「看懂了」的流暢錯覺；需以極低阻力克服拖延與分心。',
    gamificationStyle: 'hybrid',
    gamificationStyleLabel: '顯隱混合遊戲化',
    whiteHatRatio: 80,
    blackHatRatio: 20,
    coreDrives: ['CD2 破關成就', 'CD4 知識所有權', 'CD5 同儕互助'],
    pruningStrategy: '練習簡易「概念／事實／程序」三欄分類，分辨該理解還是該演練。',
    practiceTolerance: '強制「5 分鐘啟動法則」＋「問題筆記本」取代抄寫，開啟基礎 SRS 複習。',
    defaultSprintMin: 5,
    struggleLockSeconds: 60,
    allowBlackHatCountdown: false,
    allowOverkillMode: false,
    heroTitle: '先動手 5 分鐘，',
    heroSubtitle: '別再抄精美筆記了！用問題筆記本、先備跳板與 5 分鐘微啟動，把「以為會」變「真的會」。',
    recommendedEntryHref: '/prerequisites',
    recommendedEntryLabel: '從 Step-0 先備跳板起步',
    guardrailNote: '防錯紅線 #1 啟用中：點數僅與真實主動提取綁定，杜絕機械打卡。',
  },
  senior_high: {
    id: 'senior_high',
    shortLabel: '高中職精熟',
    label: '高中職／統測精熟階段',
    enLabel: 'Senior High · Transfer & First Principles',
    tagline: '破除類比刷題，用第一性原理打通變形題遷移',
    motivationProfile: '考科密度高、題型變化大；需防止靠短期記憶類比刷題導致考場遷移失敗。',
    gamificationStyle: 'implicit',
    gamificationStyleLabel: '隱性進度遊戲化',
    whiteHatRatio: 70,
    blackHatRatio: 30,
    coreDrives: ['CD2 精通成就', 'CD3 推導創造', 'CD6 考期迫切（適度催化）'],
    pruningStrategy: '導入第一性原理公理拆解與「強調／排除法」，淘汰重複性低效刷題。',
    practiceTolerance: '啟用 50 分鐘專注塊＋跨科交錯學習；開啟掙扎保護計時與費曼直覺驗收。',
    defaultSprintMin: 25,
    struggleLockSeconds: 180,
    allowBlackHatCountdown: true,
    allowOverkillMode: true,
    heroTitle: '把建築學懂，',
    heroSubtitle: '先用第一性原理裁剪冗餘，再用直接實戰、瓶頸鑽研與閉卷回想，把知識真正遷移到考場。',
    recommendedEntryHref: '/workbench',
    recommendedEntryLabel: '開啟三引擎學習中樞',
    guardrailNote: '防錯紅線 #3 啟用中：所有練習直連 111–115 統測真題與真實遷移檢核。',
  },
  university: {
    id: 'university',
    shortLabel: '大學專題',
    label: '大學建築與研究階段',
    enLabel: 'University · Parallel Studio & Creation',
    tagline: '專案導向並行推進，以前置知識連鎖消滅學用落差',
    motivationProfile: '高度專業化且需跨界創造；重心移至右上角黃金角落 CD3（賦予創造力）。',
    gamificationStyle: 'implicit',
    gamificationStyleLabel: '純隱性專業儀表',
    whiteHatRatio: 85,
    blackHatRatio: 15,
    coreDrives: ['CD3 賦予創造力', 'CD1 重大使命', 'CD5 專家社群'],
    pruningStrategy: 'MIT Challenge 專家路徑對標，2 倍速跳過冗餘基礎，直攻核心能力地圖。',
    practiceTolerance: '專案導向＋前置知識連鎖（實作卡關再精準回補理論）＋A/B 學習實驗室。',
    defaultSprintMin: 50,
    struggleLockSeconds: 300,
    allowBlackHatCountdown: false,
    allowOverkillMode: true,
    heroTitle: '以專題驅動深層直覺，',
    heroSubtitle: '並行推進設計、構造、BIM 與結構分析；在安全沙盒中跨界實驗，建立原創作品與知識資產。',
    recommendedEntryHref: '/pathway',
    recommendedEntryLabel: '進入 5 年制建築之路',
    guardrailNote: '黃金角落模式：淡化題庫積分，聚焦原創作品、費曼推導與 A/B 實驗效率。',
  },
  certification: {
    id: 'certification',
    shortLabel: '資格考作戰',
    label: '建築師／技師資格考階段',
    enLabel: 'Certification · Extreme Time & Safety Margin',
    tagline: '極致減法砍掉冷門低效考點，鎖死核心高頻安全邊際',
    motivationProfile: '時間極度稀缺且落榜機會成本高；採白帽續航＋黑帽反帕金森雙軌驅動。',
    gamificationStyle: 'implicit',
    gamificationStyleLabel: '純隱性數據遙測',
    whiteHatRatio: 55,
    blackHatRatio: 45,
    coreDrives: ['CD6 考期稀缺倒數', 'CD8 損失避免（安全邊際）', 'CD2 精準精通'],
    pruningStrategy: '極致白痴指數減法：依歷屆真題頻率熱力圖，大膽砍掉耗時高、出題低的冷門章。',
    practiceTolerance: '全真飛行模擬器＋過度挑戰模式＋「壞消息大聲說」無自尊遙測反饋＋安全邊際控管。',
    defaultSprintMin: 50,
    struggleLockSeconds: 600,
    allowBlackHatCountdown: true,
    allowOverkillMode: true,
    heroTitle: '用工程精度攻下證照，',
    heroSubtitle: '先算白痴指數裁剪冷門考點，再以遙測故障碼鎖定瓶頸，把核心高頻得分盤推過安全邊際。',
    recommendedEntryHref: '/workbench?module=prune',
    recommendedEntryLabel: '啟動白痴指數課綱裁剪',
    guardrailNote: '防錯紅線 #4 啟用中：鎖定核心高頻安全邊際，杜絕無保護的災難性試錯。',
  },
};

export const EDUCATION_STAGE_LIST: EducationStageProfile[] = [
  EDUCATION_STAGES.elementary,
  EDUCATION_STAGES.junior_high,
  EDUCATION_STAGES.senior_high,
  EDUCATION_STAGES.university,
  EDUCATION_STAGES.certification,
];

export const JOURNEY_PHASES: JourneyPhaseSpec[] = [
  {
    id: 'discovery',
    stepNo: 1,
    label: '發現階段',
    enLabel: 'Discovery',
    ultralearningSteps: '目標確立與動機校準',
    primaryDrives: ['CD7 好奇心', 'CD1 重大使命', 'CD5 社會影響力'],
    desiredAction: '寫下超越分數的建築學習使命，並完成第一次互動直覺探索。',
    nextHref: '/workbench?module=prune',
    nextCta: '確立使命並繪製地圖',
  },
  {
    id: 'onboarding',
    stepNo: 2,
    label: '加入階段',
    enLabel: 'Onboarding',
    ultralearningSteps: '步驟一：10% 研究裁剪；步驟二：試跑週排程',
    primaryDrives: ['CD2 初始破關成就', 'CD1 使命感'],
    desiredAction: '完成知識三欄拆解、大膽裁剪 ≥10% 低效章節，並完成第一個 5 分鐘試跑衝刺。',
    nextHref: '/workbench?module=sprint',
    nextCta: '啟動 5 分鐘試跑衝刺',
  },
  {
    id: 'scaffolding',
    stepNo: 3,
    label: '攀登階段',
    enLabel: 'Scaffolding',
    ultralearningSteps: '步驟三：Direct-Then-Drill；步驟四：遙測復盤',
    primaryDrives: ['CD3 創造力與回饋', 'CD4 所有權', 'CD5 互助', 'CD6 節奏迫切'],
    desiredAction: '循環「直接實戰 → 遙測定位瓶頸 → 單點鑽研 → SRS 主動提取」，維持心流頻道。',
    nextHref: '/workbench?module=drill',
    nextCta: '進入瓶頸鑽研實驗室',
  },
  {
    id: 'endgame',
    stepNo: 4,
    label: '結束／精通階段',
    enLabel: 'Endgame',
    ultralearningSteps: '步驟五：維持、重學或原創精通',
    primaryDrives: ['CD1 導師使命', 'CD3 原創設計', 'CD5 傳承分享'],
    desiredAction: '低頻知識封存、核心技能程序化維護，透過費曼白板輸出與名築專案邁向精通。',
    nextHref: '/workbench?module=feynman',
    nextCta: '進行費曼直覺驗收與實驗',
  },
];

export interface BartleProfile {
  id: BartlePlayerType;
  label: string;
  enLabel: string;
  focus: string;
  mechanism: string;
  recommendedHref: string;
  recommendedLabel: string;
}

export const BARTLE_PROFILES: Record<BartlePlayerType, BartleProfile> = {
  achiever: {
    id: 'achiever',
    label: '成就精熟者',
    enLabel: 'Achiever',
    focus: '系統化點亮技能樹、突破明確過關門檻與安全邊際。',
    mechanism: '模組一裁剪目標 ＋ 技能星空圖 ＋ 全真考科覆蓋熱力圖',
    recommendedHref: '/constellation',
    recommendedLabel: '查看技能星空進度',
  },
  explorer: {
    id: 'explorer',
    label: '原理探索者',
    enLabel: 'Explorer',
    focus: '深挖底層物理公理、跨學科費曼圖譜與隱藏建築細節。',
    mechanism: '費曼直覺白板 ＋ 互動工程沙盒 ＋ 台灣經典建築案例',
    recommendedHref: '/visualizers',
    recommendedLabel: '進入 8 大工程沙盒',
  },
  socializer: {
    id: 'socializer',
    label: '共學實務者',
    enLabel: 'Socializer',
    focus: '以真實營造現場故事、共學問題筆記與師徒式費曼解說驅動。',
    mechanism: '費曼口語說給夥伴聽 ＋ 營造現場檢驗手冊 ＋ 情境解題',
    recommendedHref: '/scenarios',
    recommendedLabel: '探索情境解題案例',
  },
  killer: {
    id: 'killer',
    label: '極限挑戰者',
    enLabel: 'Competitor · Urgent Optimism',
    focus: '與「昨天與上週的自己」同級動態較量，追求艱難樂趣（Hard Fun）。',
    mechanism: '過度挑戰模式（80% 限時壓力）＋ 個人週基準區間（拒絕毒性總榜）',
    recommendedHref: '/practice',
    recommendedLabel: '挑戰限時全真模擬',
  },
};

export function inferJourneyPhase(metrics: {
  hasMission: boolean;
  prunedOrEmphasizedCount: number;
  completedSprints: number;
  completedTopicsCount: number;
  questionsCompleted: number;
  feynmanCount: number;
}): JourneyPhaseId {
  if (metrics.completedTopicsCount >= 12 || metrics.feynmanCount >= 5) {
    return 'endgame';
  }
  if (
    metrics.completedSprints >= 1 ||
    metrics.completedTopicsCount >= 2 ||
    metrics.questionsCompleted >= 5
  ) {
    return 'scaffolding';
  }
  if (metrics.hasMission || metrics.prunedOrEmphasizedCount >= 1) {
    return 'onboarding';
  }
  return 'discovery';
}
