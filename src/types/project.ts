export type RAGStatus = 'green' | 'amber' | 'red';

export interface Project {
  id: string;
  name: string;
  owner: string;
  department: string;
  budgetTotal: number;
  budgetSpent: number;
  timelineProgress: number;
  deadlineDate: string;
  resourcesBlocked: boolean;
  status: RAGStatus;
  healthScore: number;
  lastUpdated: Date;
  velocityTrend: number[]; // Last 4 weeks
  riskTrend: number[]; // Last 4 weeks
  mitigationPlan?: string;
}

export interface PulseAnswers {
  deadlineRealistic: boolean | null;
  resourcesBlocked: boolean | null;
  budgetWithinForecast: boolean | null;
  mitigationPlan?: string;
}

export type FilterType = 'all' | 'high-risk' | 'critical';
