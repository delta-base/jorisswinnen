import { ProjectStatus } from '@/types/projectStatus';

export const projectStatusData: ProjectStatus = {
  id: 'proj-001',
  sponsors: 'Jane Mitchell, David Chen',
  projectManager: 'Sarah Thompson',
  startDate: '2024-01-15',
  baselineFinish: '2024-06-30',
  estimatedFinish: '2024-07-15',
  healthIndicators: {
    scope: 'green',
    budget: 'amber',
    schedule: 'amber',
    resources: 'green',
    quality: 'green',
  },
  executiveSummary: 
    'Phase 2 deliverables completed on schedule with positive stakeholder feedback. ' +
    'Budget variance of 8% due to additional vendor costs being monitored. ' +
    'Schedule shows 2-week delay risk due to resource constraints in Q2. ' +
    'Overall outlook remains positive with mitigation plans in place.',
  pathToGreen: 
    '• Reallocate 2 FTEs from Project Alpha to address resource gap (Owner: D. Chen, Due: Feb 15)\n' +
    '• Renegotiate vendor contract to reduce cost overrun (Owner: S. Thompson, Due: Feb 20)\n' +
    '• Accelerate Phase 3 planning to recover schedule (Owner: Team Lead, Due: Feb 28)',
  managementAttention: 
    '• Budget approval needed for contingency reserve ($50K)\n' +
    '• Executive sponsor alignment on revised timeline\n' +
    '• Cross-team dependency with Platform team blocking integration milestone',
  learningStop: {
    productResult: 4,
    procedureMethodology: 3,
    processTeamwork: 3.5,
  },
};
