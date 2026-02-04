import { RAGStatus } from './project';

export interface HealthIndicators {
  scope: RAGStatus;
  budget: RAGStatus;
  schedule: RAGStatus;
  resources: RAGStatus;
  quality: RAGStatus;
}

export interface LearningStopData {
  productResult: number;      // 0-5
  procedureMethodology: number; // 0-5
  processTeamwork: number;    // 0-5
}

export interface ProjectStatus {
  id: string;
  sponsors: string;
  projectManager: string;
  startDate: string;
  baselineFinish: string;
  estimatedFinish: string;
  healthIndicators: HealthIndicators;
  executiveSummary: string;
  pathToGreen: string;
  managementAttention: string;
  learningStop: LearningStopData;
}
