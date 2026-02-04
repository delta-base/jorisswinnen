import { RAGStatus } from './project';

export interface ProgramHealthIndicators {
  scope: RAGStatus;
  budget: RAGStatus;
  risk: RAGStatus;
  schedule: RAGStatus;
  resources: RAGStatus;
  quality: RAGStatus;
}

export interface ProgramProject {
  id: string;
  name: string;
  baselineFinish: string;
  estimatedFinish: string;
}

export interface ProgramStatus {
  sponsor: string;
  projectManager: string;
  overallStatus: RAGStatus;
  healthIndicators: ProgramHealthIndicators;
  projects: ProgramProject[];
  executiveSummary: string;
  pathToGreen: string;
  managementAttention: string;
}
