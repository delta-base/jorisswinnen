import { DashboardColumn } from '@/types/dashboard';

export const dashboardData: DashboardColumn[] = [
  {
    id: 'flow',
    emoji: '🟢',
    title: 'FLOW',
    subtitle: 'Delivery System Health',
    color: 'green',
    sections: [
      {
        title: '⏱ Speed & Predictability',
        kpis: [
          { id: 'lead-time', name: 'Lead Time (order → delivery)', target: '↓', actual: '12 days', trend: 'down', status: 'good' },
          { id: 'on-time', name: 'On-time delivery %', target: '≥ 85%', actual: '78%', trend: 'up', status: 'warning' },
          { id: 'forecast', name: 'Forecast accuracy', target: '≥ 80%', actual: '82%', trend: 'stable', status: 'good' },
          { id: 'cycle-time', name: 'Cycle Time per project phase', target: '↓', actual: '5.2 days', trend: 'down', status: 'good' },
          { id: 'wip-total', name: 'Work in Progress (WIP)', target: '≤ 25', actual: 28, trend: 'up', status: 'warning' },
        ],
      },
      {
        title: '🚦 Stability & Quality of Flow',
        kpis: [
          { id: 'wip', name: 'WIP per coordinator', target: '≤ 8', actual: 11, trend: 'down', status: 'critical' },
          { id: 'carryover', name: 'Carryover rate', target: '≤ 15%', actual: '22%', trend: 'up', status: 'warning' },
          { id: 'blocked', name: 'Blocked work time', target: '↓', actual: '8 hrs', trend: 'down', status: 'good' },
          { id: 'rework', name: 'Rework percentage', target: '≤ 10%', actual: '14%', trend: 'down', status: 'warning' },
          { id: 'escalation-freq', name: 'Escalation frequency', target: '≤ 3/wk', actual: '5/wk', trend: 'down', status: 'warning' },
        ],
      },
      {
        title: '📈 Throughput',
        kpis: [
          { id: 'projects-completed', name: 'Projects completed per period', target: '≥ 8', actual: 7, trend: 'up', status: 'warning' },
          { id: 'demand-capacity', name: 'Demand vs capacity ratio', target: '≤ 1.0', actual: '1.15', trend: 'down', status: 'warning' },
          { id: 'utilization', name: 'Utilization balance', target: '75-85%', actual: '82%', trend: 'stable', status: 'good' },
        ],
      },
    ],
    ownerQuestion: 'Where is flow breaking down this week?',
  },
  {
    id: 'maturity',
    emoji: '🔵',
    title: 'MATURITY',
    subtitle: 'Capability Strength',
    color: 'blue',
    sections: [
      {
        title: '👥 Skill & Competence Growth',
        kpis: [
          { id: 'proficiency', name: '% of team at target proficiency', target: '≥ 75%', actual: '68%', trend: 'up', status: 'warning' },
          { id: 'skill-matrix', name: 'Skill matrix progression', target: '↑', actual: '+4%', trend: 'up', status: 'good' },
          { id: 'cross-skill', name: 'Cross-skill coverage', target: '≥ 3 roles', actual: '2.4', trend: 'up', status: 'warning' },
          { id: 'certification', name: 'Certification/learning completion', target: '≥ 90%', actual: '85%', trend: 'up', status: 'warning' },
        ],
      },
      {
        title: '💬 Team Health',
        kpis: [
          { id: 'engagement', name: 'Engagement score', target: '≥ 4.0', actual: 4.2, trend: 'stable', status: 'good' },
          { id: 'attrition', name: 'Attrition rate', target: '≤ 10%', actual: '8%', trend: 'down', status: 'good' },
          { id: 'psych-safety', name: 'Psychological safety index', target: '≥ 4.0', actual: 3.9, trend: 'up', status: 'warning' },
          { id: 'burnout', name: 'Absence/burnout indicators', target: '≤ 5%', actual: '4%', trend: 'stable', status: 'good' },
        ],
      },
      {
        title: '🔁 Continuous Improvement',
        kpis: [
          { id: 'improvement-init', name: 'Improvement initiatives implemented', target: '≥ 5/mo', actual: '7', trend: 'up', status: 'good' },
          { id: 'flow-trend', name: 'Flow metrics trend improvement', target: '↑', actual: '+6%', trend: 'up', status: 'good' },
          { id: 'retro-actions', name: 'Retros action completion', target: '≥ 80%', actual: '72%', trend: 'up', status: 'warning' },
          { id: 'standard-work', name: 'Standard work adoption', target: '≥ 85%', actual: '78%', trend: 'up', status: 'warning' },
        ],
      },
    ],
    ownerQuestion: 'Is the system getting stronger or just busier?',
  },
  {
    id: 'value',
    emoji: '🟠',
    title: 'VALUE',
    subtitle: 'Business & Stakeholder Impact',
    color: 'amber',
    sections: [
      {
        title: 'Customer & Stakeholder',
        kpis: [
          { id: 'satisfaction', name: 'Stakeholder satisfaction', target: '≥ 4.0', actual: 3.8, trend: 'up', status: 'warning' },
          { id: 'sla', name: 'SLA/SLE compliance', target: '≥ 95%', actual: '92%', trend: 'up', status: 'warning' },
          { id: 'escalation', name: 'Escalation count', target: '↓', actual: '3', trend: 'down', status: 'good' },
        ],
      },
      {
        title: 'Financial & Strategic',
        kpis: [
          { id: 'cost', name: 'Cost per project', target: '↓', actual: '$24K', trend: 'down', status: 'good' },
          { id: 'budget', name: 'Budget adherence', target: '≥ 90%', actual: '94%', trend: 'stable', status: 'good' },
          { id: 'value-realized', name: 'Value realized vs planned', target: '≥ 85%', actual: '81%', trend: 'up', status: 'warning' },
        ],
      },
    ],
    ownerQuestion: 'Is coordination creating measurable business value?',
  },
];
