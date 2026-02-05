import { Competency } from '@/types/performanceReview';

export const competencies: Competency[] = [
  { id: 'planning', name: 'Project Planning & Structuring' },
  { id: 'risk', name: 'Risk Management' },
  { id: 'stakeholder', name: 'Stakeholder Management' },
  { id: 'monitoring', name: 'Monitoring & Control' },
  { id: 'team', name: 'Team Coordination' },
  { id: 'budget', name: 'Budget Management' },
  { id: 'reporting', name: 'Reporting & Communication' },
  { id: 'improvement', name: 'Continuous Improvement' },
];

export const confidenceLevels = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
] as const;

export const scoreColors: Record<number, { bg: string; text: string; border: string }> = {
  1: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
  2: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
  3: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
  4: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-300' },
  5: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300' },
};
