import { ProgramStatus } from '@/types/programStatus';

export const programStatusData: ProgramStatus = {
  sponsor: 'Jane Mitchell',
  projectManager: 'Sarah Thompson',
  overallStatus: 'green',
  healthIndicators: {
    scope: 'green',
    budget: 'green',
    risk: 'amber',
    schedule: 'red',
    resources: 'green',
    quality: 'green',
  },
  projects: [
    { id: 'proj-1', name: 'Project 1', baselineFinish: '2024-06-30', estimatedFinish: '2024-07-15' },
    { id: 'proj-2', name: 'Project 2', baselineFinish: '2024-08-15', estimatedFinish: '2024-08-20' },
    { id: 'proj-3', name: 'Project 3', baselineFinish: '2024-09-30', estimatedFinish: '2024-09-30' },
    { id: 'proj-4', name: 'Project 4', baselineFinish: '2024-12-15', estimatedFinish: '2024-12-31' },
  ],
  executiveSummary: 
    'Program is progressing well with 3 of 4 projects on track. ' +
    'Project 1 schedule delay being actively managed through resource reallocation. ' +
    'Risk mitigation strategies in place for identified amber items. ' +
    'Stakeholder confidence remains high with regular communication cadence established.',
  pathToGreen: 
    '• Accelerate Project 1 timeline through additional sprint capacity (Owner: S. Thompson, Due: Feb 10)\n' +
    '• Complete risk assessment for Q2 deliverables (Owner: Risk Team, Due: Feb 15)\n' +
    '• Secure executive approval for contingency budget (Owner: J. Mitchell, Due: Feb 20)',
  managementAttention: 
    '• Budget approval needed for Q3 contingency reserve ($75K)\n' +
    '• Cross-program dependency with Platform modernization initiative\n' +
    '• Key resource transition planned for March - succession planning required',
};
