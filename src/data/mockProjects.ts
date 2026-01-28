import { Project, RAGStatus } from '@/types/project';

const generateTrend = (base: number, variance: number): number[] => {
  return Array.from({ length: 4 }, () => 
    Math.max(0, Math.min(100, base + (Math.random() - 0.5) * variance * 2))
  );
};

const calculateHealthScore = (budget: number, timeline: number, resourcesBlocked: boolean): number => {
  const budgetScore = budget <= 100 ? 100 - Math.max(0, budget - 90) * 2 : Math.max(0, 100 - (budget - 100) * 5);
  const timelineScore = timeline;
  const resourceScore = resourcesBlocked ? 50 : 100;
  
  // Weighted: Budget 30%, Timeline 40%, Resources 30%
  return Math.round(budgetScore * 0.3 + timelineScore * 0.4 + resourceScore * 0.3);
};

const determineStatus = (healthScore: number): RAGStatus => {
  if (healthScore >= 70) return 'green';
  if (healthScore >= 45) return 'amber';
  return 'red';
};

export const generateMockProjects = (): Project[] => {
  const projectTemplates = [
    { name: 'Cloud Migration Phase 2', owner: 'Sarah Chen', department: 'Infrastructure' },
    { name: 'ERP System Upgrade', owner: 'Michael Torres', department: 'Operations' },
    { name: 'Customer Portal Redesign', owner: 'Emily Watson', department: 'Digital' },
    { name: 'Data Warehouse Modernization', owner: 'James Liu', department: 'Analytics' },
    { name: 'Security Compliance Audit', owner: 'Amanda Foster', department: 'Security' },
    { name: 'Mobile App v3.0', owner: 'David Kim', department: 'Product' },
    { name: 'AI Integration Pilot', owner: 'Rachel Green', department: 'Innovation' },
    { name: 'Legacy System Decommission', owner: 'Robert Martinez', department: 'Infrastructure' },
    { name: 'Payment Gateway Update', owner: 'Lisa Thompson', department: 'Finance' },
    { name: 'HR Platform Migration', owner: 'Chris Anderson', department: 'HR Tech' },
  ];

  const statuses: { budgetPct: number; timelinePct: number; blocked: boolean }[] = [
    { budgetPct: 65, timelinePct: 78, blocked: false },
    { budgetPct: 112, timelinePct: 45, blocked: true },
    { budgetPct: 88, timelinePct: 92, blocked: false },
    { budgetPct: 95, timelinePct: 60, blocked: false },
    { budgetPct: 130, timelinePct: 35, blocked: true },
    { budgetPct: 72, timelinePct: 85, blocked: false },
    { budgetPct: 45, timelinePct: 25, blocked: false },
    { budgetPct: 105, timelinePct: 55, blocked: true },
    { budgetPct: 80, timelinePct: 70, blocked: false },
    { budgetPct: 98, timelinePct: 88, blocked: false },
  ];

  return projectTemplates.map((template, index) => {
    const status = statuses[index];
    const budgetTotal = Math.round((Math.random() * 400 + 100) * 1000);
    const healthScore = calculateHealthScore(status.budgetPct, status.timelinePct, status.blocked);
    const ragStatus = determineStatus(healthScore);
    
    const daysAgo = Math.floor(Math.random() * 14);
    const lastUpdated = new Date();
    lastUpdated.setDate(lastUpdated.getDate() - daysAgo);

    const deadlineDate = new Date();
    deadlineDate.setMonth(deadlineDate.getMonth() + Math.floor(Math.random() * 6) + 1);

    return {
      id: `proj-${index + 1}`,
      name: template.name,
      owner: template.owner,
      department: template.department,
      budgetTotal,
      budgetSpent: Math.round(budgetTotal * (status.budgetPct / 100)),
      timelineProgress: status.timelinePct,
      deadlineDate: deadlineDate.toISOString().split('T')[0],
      resourcesBlocked: status.blocked,
      status: ragStatus,
      healthScore,
      lastUpdated,
      velocityTrend: generateTrend(status.timelinePct, 15),
      riskTrend: generateTrend(100 - healthScore, 20),
      mitigationPlan: ragStatus === 'red' ? 'Escalation meeting scheduled with stakeholders.' : undefined,
    };
  });
};
