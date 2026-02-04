export type MaturityLevel = 1 | 2 | 3 | 4 | 5;

export interface KnowledgeArea {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface MaturityLevelOption {
  level: MaturityLevel;
  label: string;
  description: string;
}

export interface AssessmentResult {
  areaId: string;
  level: MaturityLevel;
}
