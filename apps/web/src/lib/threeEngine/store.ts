'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { EDUCATION_STAGES } from './stages';
import type {
  ABExperimentEntry,
  BartlePlayerType,
  EducationStageId,
  FeynmanRecord,
  FocusDurationMin,
  HatRhythmMode,
  ParallelSprintTask,
  QuestionBookEntry,
  SprintLaneId,
} from './types';

export interface ThreeEngineState {
  educationStage: EducationStageId;
  playerType: BartlePlayerType;
  hatMode: HatRhythmMode;
  missionStatement: string;
  targetExamDate: string;
  pilotWeekCompleted: boolean;
  struggleTimerEnabled: boolean;

  /** Module 1: First-Principles Pruning */
  prunedTopicRoutes: string[];
  reinstatedTopicRoutes: string[];
  emphasizedTopicRoutes: string[];

  /** Module 2: Parallel Sprint Workbench */
  parallelSprints: ParallelSprintTask[];
  completedSprintsCount: number;
  lastWhiteHatReflection: string;

  /** Module 5: Question-Book (Active Retrieval replacing passive copying) */
  questionBook: QuestionBookEntry[];

  /** Module 6: Feynman Intuition & A/B Experiments */
  feynmanLogs: FeynmanRecord[];
  abExperiments: ABExperimentEntry[];

  /** CD7 Delightful Easter Eggs (low-expectation, non-PBL) */
  discoveredEasterEggs: string[];

  // Actions
  setEducationStage: (stage: EducationStageId) => void;
  setPlayerType: (playerType: BartlePlayerType) => void;
  setHatMode: (mode: HatRhythmMode) => void;
  setMissionStatement: (mission: string) => void;
  setTargetExamDate: (date: string) => void;
  setPilotWeekCompleted: (done: boolean) => void;
  toggleStruggleTimer: () => void;

  togglePruneTopic: (route: string) => void;
  toggleEmphasizeTopic: (route: string) => void;
  applyAutoPruning: (prunableRoutes: string[], coreRoutes: string[]) => void;

  addSprintTask: (task: {
    title: string;
    lane: SprintLaneId;
    durationMin: FocusDurationMin;
    subjectSlug?: string;
    route?: string;
  }) => void;
  cycleSprintStatus: (id: string) => void;
  removeSprintTask: (id: string) => void;
  seedInterleavedSprints: () => void;
  recordWhiteHatReturn: (reflection: string) => void;

  addQuestionBookEntry: (entry: {
    topicRoute: string;
    topicTitle: string;
    subjectTitle: string;
    question: string;
    keyCue: string;
    myAttempt?: string;
  }) => void;
  reviewQuestionBookEntry: (id: string, recalled: boolean) => void;
  removeQuestionBookEntry: (id: string) => void;

  addFeynmanRecord: (record: Omit<FeynmanRecord, 'id' | 'createdAt'>) => void;
  addABExperiment: (exp: Omit<ABExperimentEntry, 'id' | 'createdAt'>) => void;
  removeABExperiment: (id: string) => void;
  unlockEasterEgg: (id: string) => void;
}

const SRS_INTERVALS = [1, 3, 7, 21] as const;

const addDaysIso = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
};

const makeId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const DEFAULT_SPRINTS: ParallelSprintTask[] = [
  {
    id: 'sprint_seed_1',
    title: '5 分鐘低摩擦啟動：做 1 題靜力平衡前向測試',
    lane: 'direct_practice',
    durationMin: 5,
    status: 'queued',
    subjectSlug: 'mechanics',
    route: '/subjects/mechanics/force-equilibrium',
    createdAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'sprint_seed_2',
    title: '25 分鐘單點鑽研：量綱換算（kN/N → MPa）與簡支梁反力',
    lane: 'drill',
    durationMin: 25,
    status: 'queued',
    subjectSlug: 'mechanics',
    route: '/subjects/mechanics/beam',
    createdAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 'sprint_seed_3',
    title: '跨科交錯 SRS：閉卷提取 3 題水準高程與 CNS 第三角法',
    lane: 'srs_retrieval',
    durationMin: 5,
    status: 'queued',
    subjectSlug: 'surveying',
    route: '/recall',
    createdAt: '2026-12-01T00:00:00.000Z',
  },
];

export const useThreeEngineStore = create<ThreeEngineState>()(
  persist(
    (set) => ({
      educationStage: 'senior_high',
      playerType: 'achiever',
      hatMode: 'white_hat',
      missionStatement: '',
      targetExamDate: '',
      pilotWeekCompleted: false,
      struggleTimerEnabled: true,

      prunedTopicRoutes: [],
      reinstatedTopicRoutes: [],
      emphasizedTopicRoutes: [],

      parallelSprints: DEFAULT_SPRINTS,
      completedSprintsCount: 0,
      lastWhiteHatReflection: '',

      questionBook: [],
      feynmanLogs: [],
      abExperiments: [],
      discoveredEasterEggs: [],

      setEducationStage: (stage) =>
        set((state) => {
          const profile = EDUCATION_STAGES[stage];
          return {
            educationStage: stage,
            struggleTimerEnabled: profile.struggleLockSeconds > 0,
            // Guardrail #2: immediately return to safe White-Hat if switching to elementary/junior_high
            hatMode: !profile.allowBlackHatCountdown && state.hatMode === 'black_hat_sprint'
              ? 'white_hat'
              : state.hatMode,
          };
        }),

      setPlayerType: (playerType) => set({ playerType }),

      setHatMode: (hatMode) =>
        set((state) => {
          const profile = EDUCATION_STAGES[state.educationStage];
          if (hatMode === 'black_hat_sprint' && !profile.allowBlackHatCountdown) {
            return { hatMode: 'white_hat' };
          }
          return { hatMode };
        }),

      setMissionStatement: (missionStatement) => set({ missionStatement: missionStatement.slice(0, 180) }),
      setTargetExamDate: (targetExamDate) => set({ targetExamDate }),
      setPilotWeekCompleted: (pilotWeekCompleted) => set({ pilotWeekCompleted }),
      toggleStruggleTimer: () => set((state) => ({ struggleTimerEnabled: !state.struggleTimerEnabled })),

      togglePruneTopic: (route) =>
        set((state) => {
          const isPruned = state.prunedTopicRoutes.includes(route);
          if (isPruned) {
            // Reinstating a pruned chapter counts toward Musk's ~10% reinstatement signal!
            return {
              prunedTopicRoutes: state.prunedTopicRoutes.filter((r) => r !== route),
              reinstatedTopicRoutes: state.reinstatedTopicRoutes.includes(route)
                ? state.reinstatedTopicRoutes
                : [...state.reinstatedTopicRoutes, route],
            };
          }
          return {
            prunedTopicRoutes: [...state.prunedTopicRoutes, route],
            emphasizedTopicRoutes: state.emphasizedTopicRoutes.filter((r) => r !== route),
          };
        }),

      toggleEmphasizeTopic: (route) =>
        set((state) => {
          const isEmph = state.emphasizedTopicRoutes.includes(route);
          return {
            emphasizedTopicRoutes: isEmph
              ? state.emphasizedTopicRoutes.filter((r) => r !== route)
              : [...state.emphasizedTopicRoutes, route],
            prunedTopicRoutes: state.prunedTopicRoutes.filter((r) => r !== route),
          };
        }),

      applyAutoPruning: (prunableRoutes, coreRoutes) =>
        set((state) => ({
          prunedTopicRoutes: Array.from(new Set([...state.prunedTopicRoutes, ...prunableRoutes])).filter(
            (r) => !coreRoutes.includes(r)
          ),
          emphasizedTopicRoutes: Array.from(new Set([...state.emphasizedTopicRoutes, ...coreRoutes])),
        })),

      addSprintTask: (task) =>
        set((state) => {
          const newTask: ParallelSprintTask = {
            id: makeId('sprint'),
            title: task.title.trim(),
            lane: task.lane,
            durationMin: task.durationMin,
            status: 'queued',
            subjectSlug: task.subjectSlug,
            route: task.route,
            createdAt: new Date().toISOString(),
          };
          return {
            parallelSprints: [newTask, ...state.parallelSprints].slice(0, 24),
          };
        }),

      cycleSprintStatus: (id) =>
        set((state) => {
          let newlyDone = false;
          const next = state.parallelSprints.map((task) => {
            if (task.id !== id) return task;
            if (task.status === 'queued') return { ...task, status: 'running' as const };
            if (task.status === 'running') {
              newlyDone = true;
              return { ...task, status: 'done' as const };
            }
            return { ...task, status: 'queued' as const };
          });
          return {
            parallelSprints: next,
            completedSprintsCount: newlyDone ? state.completedSprintsCount + 1 : state.completedSprintsCount,
            hatMode: newlyDone && state.hatMode === 'black_hat_sprint' ? 'white_hat_return' : state.hatMode,
          };
        }),

      removeSprintTask: (id) =>
        set((state) => ({
          parallelSprints: state.parallelSprints.filter((t) => t.id !== id),
        })),

      seedInterleavedSprints: () =>
        set((state) => {
          const seeded: ParallelSprintTask[] = [
            {
              id: makeId('sprint'),
              title: '【交錯 A · 5分啟動】工程力學：簡支梁剪力彎矩極值判讀',
              lane: 'direct_practice',
              durationMin: 5,
              status: 'queued',
              subjectSlug: 'mechanics',
              route: '/subjects/mechanics/beam',
              createdAt: new Date().toISOString(),
            },
            {
              id: makeId('sprint'),
              title: '【交錯 B · 25分鑽研】測量實習：水準視線高與閉合差計算',
              lane: 'drill',
              durationMin: 25,
              status: 'queued',
              subjectSlug: 'surveying',
              route: '/subjects/surveying/elevation-and-leveling',
              createdAt: new Date().toISOString(),
            },
            {
              id: makeId('sprint'),
              title: '【交錯 C · 5分提取】建築材料：水灰比與坍度規範閉卷抽測',
              lane: 'srs_retrieval',
              durationMin: 5,
              status: 'queued',
              subjectSlug: 'materials',
              route: '/recall',
              createdAt: new Date().toISOString(),
            },
            {
              id: makeId('sprint'),
              title: '【交錯 D · 白帽創造】費曼白板：用無術語白話講透第三角投影',
              lane: 'feynman_create',
              durationMin: 25,
              status: 'queued',
              subjectSlug: 'drafting',
              route: '/workbench?module=feynman',
              createdAt: new Date().toISOString(),
            },
          ];
          return {
            parallelSprints: [
              ...seeded,
              ...state.parallelSprints.filter((t) => t.status !== 'done'),
            ].slice(0, 20),
          };
        }),

      recordWhiteHatReturn: (reflection) =>
        set({
          hatMode: 'white_hat',
          lastWhiteHatReflection: reflection.trim().slice(0, 200),
        }),

      addQuestionBookEntry: (entry) =>
        set((state) => {
          const newEntry: QuestionBookEntry = {
            id: makeId('qbook'),
            topicRoute: entry.topicRoute,
            topicTitle: entry.topicTitle,
            subjectTitle: entry.subjectTitle,
            question: entry.question.trim(),
            keyCue: entry.keyCue.trim(),
            myAttempt: entry.myAttempt?.trim() ?? '',
            stage: 0,
            nextReviewAt: addDaysIso(SRS_INTERVALS[0]),
            createdAt: new Date().toISOString(),
          };
          return {
            questionBook: [
              newEntry,
              ...state.questionBook.filter(
                (item) => !(item.topicRoute === entry.topicRoute && item.question === entry.question.trim())
              ),
            ].slice(0, 120),
          };
        }),

      reviewQuestionBookEntry: (id, recalled) =>
        set((state) => ({
          questionBook: state.questionBook.map((item) => {
            if (item.id !== id) return item;
            const nextStage = (recalled ? Math.min(3, item.stage + 1) : 0) as 0 | 1 | 2 | 3;
            return {
              ...item,
              stage: nextStage,
              nextReviewAt: addDaysIso(SRS_INTERVALS[nextStage]),
            };
          }),
        })),

      removeQuestionBookEntry: (id) =>
        set((state) => ({
          questionBook: state.questionBook.filter((item) => item.id !== id),
        })),

      addFeynmanRecord: (record) =>
        set((state) => ({
          feynmanLogs: [
            {
              ...record,
              id: makeId('feynman'),
              createdAt: new Date().toISOString(),
            },
            ...state.feynmanLogs,
          ].slice(0, 60),
        })),

      addABExperiment: (exp) =>
        set((state) => ({
          abExperiments: [
            {
              ...exp,
              id: makeId('ab'),
              createdAt: new Date().toISOString(),
            },
            ...state.abExperiments,
          ].slice(0, 40),
        })),

      removeABExperiment: (id) =>
        set((state) => ({
          abExperiments: state.abExperiments.filter((e) => e.id !== id),
        })),

      unlockEasterEgg: (id) =>
        set((state) =>
          state.discoveredEasterEggs.includes(id)
            ? state
            : { discoveredEasterEggs: [...state.discoveredEasterEggs, id] }
        ),
    }),
    {
      name: 'arch-three-engine-storage',
      version: 1,
    }
  )
);
