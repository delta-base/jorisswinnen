import { KnowledgeArea, MaturityLevelOption } from '@/types/skillAssessment';

export const knowledgeAreas: KnowledgeArea[] = [
  { 
    id: 'integration', 
    name: 'Integration Management', 
    description: 'Coordinating all aspects of the project to ensure that various elements are properly aligned and work together cohesively', 
    icon: '🔗' 
  },
  { 
    id: 'scope', 
    name: 'Scope Management', 
    description: 'Defining and controlling what is and is not included in the project to ensure successful completion', 
    icon: '🎯' 
  },
  { 
    id: 'time', 
    name: 'Time Management', 
    description: 'Planning and controlling the project schedule to ensure timely completion of deliverables', 
    icon: '⏱️' 
  },
  { 
    id: 'cost', 
    name: 'Cost Management', 
    description: 'Planning, estimating, budgeting, and controlling costs to complete the project within approved budget', 
    icon: '💰' 
  },
  { 
    id: 'quality', 
    name: 'Quality Management', 
    description: 'Ensuring the project meets quality requirements and standards through planning and assurance', 
    icon: '✨' 
  },
  { 
    id: 'hr', 
    name: 'Human Resource Management', 
    description: 'Organizing, managing, and leading the project team to maximize effectiveness', 
    icon: '👥' 
  },
  { 
    id: 'communications', 
    name: 'Communications Management', 
    description: 'Planning, managing, and controlling communications with stakeholders throughout the project', 
    icon: '💬' 
  },
  { 
    id: 'risk', 
    name: 'Risk Management', 
    description: 'Identifying, analyzing, and responding to project risks to minimize threats and maximize opportunities', 
    icon: '⚠️' 
  },
  { 
    id: 'procurement', 
    name: 'Procurement Management', 
    description: 'Acquiring goods and services from outside the organization to meet project requirements', 
    icon: '📦' 
  },
];

export const maturityLevels: MaturityLevelOption[] = [
  { 
    level: 1, 
    label: 'Unaware', 
    description: 'Lack of awareness of this knowledge area' 
  },
  { 
    level: 2, 
    label: 'Emerging', 
    description: 'Aware but partial and unconfident implementation' 
  },
  { 
    level: 3, 
    label: 'Developing', 
    description: 'Aware of PM and Org. processes but unconfident implementation' 
  },
  { 
    level: 4, 
    label: 'Proficient', 
    description: 'Knowledge of PM and Org. processes and confident implementation' 
  },
  { 
    level: 5, 
    label: 'Expert', 
    description: 'Knowledge of PM and Org. processes and proactive implementation' 
  },
];

export const organizationalAverages: Record<string, number | null> = {
  integration: 3.4,
  scope: 3.43,
  time: 3.57,
  cost: null,
  quality: 2.97,
  hr: 2.8,
  communications: 3.27,
  risk: 2.4,
  procurement: null,
};
