import { RAGStatus } from './project';

export interface HealthIndicators {
  scope: RAGStatus;
  budget: RAGStatus;
  schedule: RAGStatus;
  resources: RAGStatus;
  quality: RAGStatus;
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
}
