export type EducationStageId =
  | 'elementary'
  | 'junior_high'
  | 'senior_high'
  | 'university'
  | 'certification';

export type JourneyPhaseId = 'discovery' | 'onboarding' | 'scaffolding' | 'endgame';

export type BartlePlayerType = 'achiever' | 'explorer' | 'socializer' | 'killer';

export type HatRhythmMode = 'white_hat' | 'black_hat_sprint' | 'white_hat_return';

export type KnowledgeColumn = 'concept' | 'fact' | 'procedure';

export type DrillToolId =
  | 'time_slicing'
  | 'cognitive_components'
  | 'copycat'
  | 'magnifying_glass'
  | 'prerequisite_chaining';

export type SprintLaneId = 'direct_practice' | 'drill' | 'srs_retrieval' | 'feynman_create';

export type FocusDurationMin = 5 | 25 | 50;

export interface EducationStageProfile {
  id: EducationStageId;
  shortLabel: string;
  label: string;
  enLabel: string;
  tagline: string;
  motivationProfile: string;
  gamificationStyle: 'explicit' | 'hybrid' | 'implicit';
  gamificationStyleLabel: string;
  whiteHatRatio: number; // 0-100
  blackHatRatio: number; // 0-100
  coreDrives: string[];
  pruningStrategy: string;
  practiceTolerance: string;
  defaultSprintMin: FocusDurationMin;
  struggleLockSeconds: number; // 0 for elementary, 60 junior_high, 180-600 senior_high+
  allowBlackHatCountdown: boolean; // Guardrail #2: strictly false for elementary
  allowOverkillMode: boolean;
  heroTitle: string;
  heroSubtitle: string;
  recommendedEntryHref: string;
  recommendedEntryLabel: string;
  guardrailNote: string;
}

export interface JourneyPhaseSpec {
  id: JourneyPhaseId;
  stepNo: number;
  label: string;
  enLabel: string;
  ultralearningSteps: string;
  primaryDrives: string[];
  desiredAction: string;
  nextHref: string;
  nextCta: string;
}

export interface ParallelSprintTask {
  id: string;
  title: string;
  lane: SprintLaneId;
  durationMin: FocusDurationMin;
  status: 'queued' | 'running' | 'done';
  subjectSlug?: string;
  route?: string;
  createdAt: string;
}

export interface QuestionBookEntry {
  id: string;
  topicRoute: string;
  topicTitle: string;
  subjectTitle: string;
  question: string;
  keyCue: string;
  myAttempt: string;
  stage: 0 | 1 | 2 | 3;
  nextReviewAt: string;
  createdAt: string;
}

export interface FeynmanRecord {
  id: string;
  topicRoute: string;
  topicTitle: string;
  explanation: string;
  example: string;
  score: number;
  flaggedJargon: string[];
  createdAt: string;
}

export interface ABExperimentEntry {
  id: string;
  strategy: 'direct_first' | 'concept_first' | 'feynman_first' | 'interleaved';
  topicTitle: string;
  minutes: number;
  recallScore: number; // 0-100
  note: string;
  createdAt: string;
}

export interface FlowAssessment {
  zone: 'boredom' | 'flow' | 'anxiety';
  label: string;
  accuracyPct: number;
  summary: string;
  adjustment: string;
  recommendedHref: string;
  recommendedCta: string;
}

export interface BottleneckDiagnosis {
  topReasonCode: 'K' | 'F' | 'U' | 'G' | 'A' | 'R' | 'T' | 'X' | null;
  topReasonLabel: string;
  rateDeterminingStep: string;
  drillTool: DrillToolId;
  drillToolLabel: string;
  drillAction: string;
  reasonCounts: Record<string, number>;
  weakestSubject: string | null;
  weakestRoute: string | null;
  totalFaults: number;
}
