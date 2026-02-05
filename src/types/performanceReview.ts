export type ConfidenceLevel = 'low' | 'medium' | 'high';
export type ScoreValue = 1 | 2 | 3 | 4 | 5 | null;

export interface Competency {
  id: string;
  name: string;
}

export interface SelfAssessmentEntry {
  competencyId: string;
  score: ScoreValue;
  evidence: string;
  confidence: ConfidenceLevel | null;
}

export interface ManagerAssessmentEntry {
  competencyId: string;
  score: ScoreValue;
  evidence: string;
  confidence: ConfidenceLevel | null;
}

export interface ComparisonEntry {
  competencyId: string;
  selfScore: ScoreValue;
  managerScore: ScoreValue;
  gap: number;
  discussionNeeded: boolean;
}

export interface DevelopmentActionEntry {
  competencyId: string;
  currentLevel: ScoreValue;
  targetLevel: ScoreValue;
  action: string;
  timeline: string;
}

export interface PerformanceReviewData {
  role: string;
  reviewPeriod: string;
  projectsAssessed: string;
  selfAssessment: SelfAssessmentEntry[];
  managerAssessment: ManagerAssessmentEntry[];
  developmentActions: DevelopmentActionEntry[];
}
