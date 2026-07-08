import { DashboardColumn } from '@/types/dashboard';

export const dashboardData: DashboardColumn[] = [
  {
    id: 'sales',
    emoji: '💰',
    title: 'SALES',
    subtitle: 'Sales Pipeline & Revenue Health',
    color: 'rose',
    sections: [
      {
        title: '📞 BDR Metrics',
        kpis: [
          { id: 'outbound-seq', name: 'Outbound sequences/week', target: '25-35', actual: 27, trend: 'up', status: 'warning', description: 'Pipeline generation activity' },
          { id: 'response-rate', name: 'Response rate', target: '> 8%', actual: '6.8%', trend: 'up', status: 'warning', description: 'Message quality & targeting' },
          { id: 'meetings-booked', name: 'Meetings booked/week', target: '4-6', actual: 4, trend: 'up', status: 'warning', description: 'Pipeline creation output' },
          { id: 'show-rate', name: 'Show rate', target: '> 75%', actual: '74%', trend: 'up', status: 'warning', description: 'Lead quality & commitment' },
          { id: 'ae-qualification', name: 'AE qualification rate', target: '> 70%', actual: '27%', trend: 'up', status: 'critical', description: 'Lead quality alignment' },
          { id: 'pipeline-contribution', name: 'Pipeline contribution (x)', target: '≥ 3x', actual: '4x', trend: 'up', status: 'good', description: 'Coverage ratio health' },
        ],
      },
      {
        title: '🎯 AE Metrics',
        kpis: [
          { id: 'discovery-demo', name: 'Discovery → Demo', target: '> 70%', actual: '54%', trend: 'up', status: 'warning', description: 'Discovery call effectiveness' },
          { id: 'demo-trial', name: 'Demo → Trial', target: '> 60%', actual: '34%', trend: 'up', status: 'critical', description: 'Demo persuasion & fit' },
          { id: 'trial-close', name: 'Trial → Close', target: '> 55%', actual: '20%', trend: 'up', status: 'critical', description: 'Trial-to-revenue conversion' },
          { id: 'sales-cycle', name: 'Sales cycle (days)', target: '14-45d', actual: '101d', trend: 'up', status: 'critical', description: 'Deal velocity' },
          { id: 'avg-acv', name: 'Avg ACV', target: '€20-40K', actual: '€13.5K', trend: 'up', status: 'critical', description: 'Deal size & value capture' },
          { id: 'win-rate-snyk', name: 'Win rate vs Snyk', target: '> 55%', actual: '47%', trend: 'up', status: 'warning', description: 'Competitive positioning' },
          { id: 'win-rate-checkmarx', name: 'Win rate vs Checkmarx', target: '> 65%', actual: '61%', trend: 'up', status: 'warning', description: 'Competitive positioning' },
        ],
      },
      {
        title: '🤝 CS Metrics',
        kpis: [
          { id: 'time-first-scan', name: 'Time to first scan', target: '< 10min', actual: '81min', trend: 'up', status: 'critical', description: 'Onboarding friction' },
          { id: 'time-first-finding', name: 'Time to first finding', target: '< 7d', actual: '24d', trend: 'up', status: 'critical', description: 'Time to value realization' },
          { id: 'nrr', name: 'Net Revenue Retention (NRR)', target: '> 110%', actual: '108%', trend: 'up', status: 'warning', description: 'Expansion vs churn balance' },
          { id: 'grr', name: 'Gross Revenue Retention (GRR)', target: '> 90%', actual: '95%', trend: 'up', status: 'good', description: 'Base revenue protection' },
          { id: 'qbr-completion', name: 'QBR completion rate', target: '100%', actual: '81%', trend: 'up', status: 'warning', description: 'Strategic account engagement' },
          { id: 'champion-logins', name: 'Champion login frequency', target: 'Weekly', actual: 'Monthly', trend: 'down', status: 'critical', description: 'Product stickiness signal' },
          { id: 'csat-nps', name: 'CSAT / NPS', target: '> 40', actual: 20, trend: 'up', status: 'critical', description: 'Customer satisfaction & advocacy' },
        ],
      },
      {
        title: '📊 Funnel Health',
        kpis: [
          { id: 'icp-fit', name: 'ICP fit %', target: '> 80%', actual: '84%', trend: 'up', status: 'good', description: 'Target market alignment' },
          { id: 'champion-pct', name: 'Champion identified %', target: '> 70%', actual: '61%', trend: 'up', status: 'warning', description: 'Deal sponsor coverage' },
          { id: 'expansion-pct', name: 'Expansion opportunity %', target: '> 30%', actual: '24%', trend: 'up', status: 'warning', description: 'Growth within accounts' },
          { id: 'risk-pct', name: 'At-risk account %', target: '< 15%', actual: '38%', trend: 'down', status: 'critical', description: 'Churn exposure' },
        ],
      },
    ],
    ownerQuestion: 'Where are the biggest conversion bottlenecks in our sales pipeline?',
  },
  {
    id: 'project',
    emoji: '📋',
    title: 'PROJECT',
    subtitle: 'Project Status Overview',
    color: 'purple',
    sections: [],
    ownerQuestion: 'What is the overall project health and what needs leadership attention?',
  },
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
          { id: 'lead-time', name: 'Lead Time (order → delivery)', target: '↓', actual: '12 days', trend: 'down', status: 'good', description: 'True customer experience' },
          { id: 'on-time', name: 'On-time delivery %', target: '≥ 85%', actual: '78%', trend: 'up', status: 'warning', description: 'Reliability' },
          { id: 'forecast', name: 'Forecast accuracy', target: '≥ 80%', actual: '82%', trend: 'stable', status: 'good', description: 'Trust in planning' },
          { id: 'cycle-time', name: 'Cycle Time per project phase', target: '↓', actual: '5.2 days', trend: 'down', status: 'good', description: 'Bottleneck detection' },
          { id: 'wip-total', name: 'Work in Progress (WIP)', target: '≤ 25', actual: 28, trend: 'up', status: 'warning', description: 'Flow efficiency' },
        ],
      },
      {
        title: '🚦 Stability & Quality of Flow',
        kpis: [
          { id: 'wip', name: 'WIP per coordinator', target: '≤ 8', actual: 11, trend: 'down', status: 'critical', description: 'Balanced focus & efficiency' },
          { id: 'carryover', name: 'Carryover rate', target: '≤ 15%', actual: '22%', trend: 'up', status: 'warning', description: 'Overcommitment signal' },
          { id: 'blocked', name: 'Blocked work time', target: '↓', actual: '8 hrs', trend: 'down', status: 'good', description: 'System friction' },
          { id: 'rework', name: 'Rework percentage', target: '≤ 10%', actual: '14%', trend: 'down', status: 'warning', description: 'Upstream quality' },
          { id: 'escalation-freq', name: 'Escalation frequency', target: '≤ 3/wk', actual: '5/wk', trend: 'down', status: 'warning', description: 'Governance health' },
        ],
      },
      {
        title: '📈 Throughput',
        kpis: [
          { id: 'projects-completed', name: 'Projects completed per period', target: '≥ 8', actual: 7, trend: 'up', status: 'warning', description: 'Capacity reality' },
          { id: 'demand-capacity', name: 'Demand vs capacity ratio', target: '≤ 1.0', actual: '1.15', trend: 'down', status: 'warning', description: 'Sustainability' },
          { id: 'utilization', name: 'Utilization balance', target: '75-85%', actual: '82%', trend: 'stable', status: 'good', description: 'Avoid burnout' },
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
          { id: 'proficiency', name: '% of team at target proficiency', target: '≥ 75%', actual: '68%', trend: 'up', status: 'warning', description: 'Workforce readiness' },
          { id: 'skill-matrix', name: 'Skill matrix progression', target: '↑', actual: '+4%', trend: 'up', status: 'good', description: 'Real capability building' },
          { id: 'cross-skill', name: 'Cross-skill coverage', target: '≥ 3 roles', actual: '2.4', trend: 'up', status: 'warning', description: 'Resilience' },
          { id: 'certification', name: 'Certification/learning completion', target: '≥ 90%', actual: '85%', trend: 'up', status: 'warning', description: 'Investment payoff' },
        ],
      },
      {
        title: '💬 Team Health',
        kpis: [
          { id: 'engagement', name: 'Engagement score', target: '≥ 4.0', actual: 4.2, trend: 'stable', status: 'good', description: 'Performance predictor' },
          { id: 'attrition', name: 'Attrition rate', target: '≤ 10%', actual: '8%', trend: 'down', status: 'good', description: 'Capability loss' },
          { id: 'psych-safety', name: 'Psychological safety index', target: '≥ 4.0', actual: 3.9, trend: 'up', status: 'warning', description: 'Innovation enabler' },
          { id: 'burnout', name: 'Absence/burnout indicators', target: '≤ 5%', actual: '4%', trend: 'stable', status: 'good', description: 'System stress' },
        ],
      },
      {
        title: '🔁 Continuous Improvement',
        kpis: [
          { id: 'improvement-init', name: 'Improvement initiatives implemented', target: '≥ 5/mo', actual: '7', trend: 'up', status: 'good', description: 'Kaizen culture' },
          { id: 'flow-trend', name: 'Flow metrics trend improvement', target: '↑', actual: '+6%', trend: 'up', status: 'good', description: 'Learning effectiveness' },
          { id: 'retro-actions', name: 'Retros action completion', target: '≥ 80%', actual: '72%', trend: 'up', status: 'warning', description: 'Execution of learning' },
          { id: 'standard-work', name: 'Standard work adoption', target: '≥ 85%', actual: '78%', trend: 'up', status: 'warning', description: 'Stability' },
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
        title: '🤝 Customer & Stakeholder Value',
        kpis: [
          { id: 'satisfaction', name: 'Stakeholder satisfaction (CSAT/NPS)', target: '≥ 4.0', actual: 3.8, trend: 'up', status: 'warning', description: 'Trust & service quality' },
          { id: 'sla', name: 'SLA/SLE achievement', target: '≥ 95%', actual: '92%', trend: 'up', status: 'warning', description: 'Contract reliability' },
          { id: 'complaint-time', name: 'Complaint resolution time', target: '≤ 24h', actual: '18h', trend: 'down', status: 'good', description: 'Responsiveness' },
          { id: 'repeat-demand', name: 'Repeat demand', target: '≥ 40%', actual: '45%', trend: 'up', status: 'good', description: 'Perceived value' },
        ],
      },
      {
        title: '💰 Business Impact',
        kpis: [
          { id: 'cost', name: 'Cost per project', target: '↓', actual: '$24K', trend: 'down', status: 'good', description: 'Efficiency' },
          { id: 'budget', name: 'Budget adherence', target: '≥ 90%', actual: '94%', trend: 'stable', status: 'good', description: 'Financial discipline' },
          { id: 'value-realized', name: 'Value realized vs planned', target: '≥ 85%', actual: '81%', trend: 'up', status: 'warning', description: 'ROI' },
          { id: 'change-order', name: 'Change order frequency', target: '≤ 2/proj', actual: '2.5', trend: 'down', status: 'warning', description: 'Requirement quality' },
        ],
      },
      {
        title: '🚀 Strategic Contribution',
        kpis: [
          { id: 'priority-success', name: 'High-priority initiative success rate', target: '≥ 90%', actual: '88%', trend: 'up', status: 'warning', description: 'Strategy execution' },
          { id: 'time-to-market', name: 'Time-to-market improvements', target: '↑', actual: '+12%', trend: 'up', status: 'good', description: 'Competitive advantage' },
          { id: 'bottlenecks', name: 'Bottlenecks removed', target: '≥ 3/mo', actual: '4', trend: 'up', status: 'good', description: 'System leadership' },
        ],
      },
    ],
    ownerQuestion: 'Is coordination creating measurable business value?',
  },
  {
    id: 'finance',
    emoji: '💠',
    title: 'FINANCE',
    subtitle: 'Cash, Cost & Compliance Backbone',
    color: 'emerald',
    sections: [
      {
        title: '💵 Cash Position',
        kpis: [
          { id: 'cash-balance', name: 'Cash balance', target: '≥ €500K', actual: '€612K', trend: 'up', status: 'good', description: 'Liquidity buffer' },
          { id: 'runway', name: 'Runway (months)', target: '≥ 12', actual: 14, trend: 'stable', status: 'good', description: 'Months of cover at current burn' },
          { id: 'forecast-accuracy', name: '13-week cash forecast accuracy', target: '≥ 90%', actual: '87%', trend: 'up', status: 'warning', description: 'Predictability of cash' },
          { id: 'burn-rate', name: 'Monthly burn rate', target: '≤ €180K', actual: '€165K', trend: 'down', status: 'good', description: 'Net cash consumption' },
        ],
      },
      {
        title: '📊 P&L Snapshot (YTD)',
        kpis: [
          { id: 'revenue-budget', name: 'Revenue vs budget', target: '100%', actual: '94%', trend: 'up', status: 'warning', description: 'Top-line delivery' },
          { id: 'gross-margin', name: 'Gross margin', target: '≥ 65%', actual: '61%', trend: 'up', status: 'warning', description: 'Unit economics' },
          { id: 'opex-budget', name: 'OPEX vs budget', target: '≤ 100%', actual: '108%', trend: 'up', status: 'critical', description: 'Cost discipline' },
          { id: 'ebitda', name: 'EBITDA margin', target: '≥ -15%', actual: '-22%', trend: 'down', status: 'critical', description: 'Operating profitability' },
        ],
      },
      {
        title: '⚖️ Compliance & Risk',
        kpis: [
          { id: 'vat', name: 'VAT filing on-time', target: '100%', actual: '100%', trend: 'stable', status: 'good', description: 'Filing discipline' },
          { id: 'contract-backlog', name: 'Contract review backlog', target: '≤ 5', actual: 9, trend: 'up', status: 'critical', description: 'Legal throughput' },
          { id: 'next-filing', name: 'Days to next filing deadline', target: '≥ 14d', actual: '9d', trend: 'down', status: 'critical', description: 'Deadline runway' },
        ],
      },
    ],
    ownerQuestion: 'Is cash, cost and compliance under control?',
  },
];
