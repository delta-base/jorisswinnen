import { DashboardColumn } from '@/types/dashboard';

export function formatDashboardContext(
  columns: DashboardColumn[],
  currentPillar?: 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance'
): string {
  const lines: string[] = [];

  if (currentPillar) {
    lines.push(`**Current View:** ${currentPillar.toUpperCase()} pillar\n`);
  }

  // Add health score breakdown per pillar FIRST for easy reference
  lines.push('## Health Score Summary\n');
  columns.forEach((column) => {
    const allKpis = column.sections.flatMap((s) => s.kpis);
    const goodCount = allKpis.filter((k) => k.status === 'good').length;
    const warningCount = allKpis.filter((k) => k.status === 'warning').length;
    const criticalCount = allKpis.filter((k) => k.status === 'critical').length;
    const healthScore = Math.round((goodCount / allKpis.length) * 100);
    
    lines.push(`### ${column.title} Health Score: ${healthScore}%`);
    lines.push(`- Formula: ${goodCount} good / ${allKpis.length} total KPIs = ${healthScore}%`);
    lines.push(`- ✅ Good: ${goodCount} KPIs meeting targets`);
    lines.push(`- ⚠️ Warning: ${warningCount} KPIs approaching threshold`);
    lines.push(`- 🔴 Critical: ${criticalCount} KPIs below target\n`);
  });

  lines.push('---\n');
  lines.push('## Detailed KPI Data\n');

  columns.forEach((column) => {
    lines.push(`### ${column.emoji} ${column.title} - ${column.subtitle}`);
    lines.push(`Owner Question: "${column.ownerQuestion}"\n`);

    column.sections.forEach((section) => {
      lines.push(`**${section.title}:**`);
      section.kpis.forEach((kpi) => {
        const statusEmoji = kpi.status === 'good' ? '✅' : kpi.status === 'warning' ? '⚠️' : '🔴';
        const trendArrow = kpi.trend === 'up' ? '↑' : kpi.trend === 'down' ? '↓' : '→';
        lines.push(
          `- ${statusEmoji} ${kpi.name}: ${kpi.actual} (target: ${kpi.target}) ${trendArrow} [${kpi.status}]`
        );
      });
      lines.push('');
    });
  });

  // Add summary of issues
  const criticalKpis = columns.flatMap((c) =>
    c.sections.flatMap((s) => s.kpis.filter((k) => k.status === 'critical'))
  );
  const warningKpis = columns.flatMap((c) =>
    c.sections.flatMap((s) => s.kpis.filter((k) => k.status === 'warning'))
  );

  if (criticalKpis.length > 0 || warningKpis.length > 0) {
    lines.push('### Summary of Issues');
    if (criticalKpis.length > 0) {
      lines.push(`**Critical (${criticalKpis.length}):** ${criticalKpis.map((k) => k.name).join(', ')}`);
    }
    if (warningKpis.length > 0) {
      lines.push(`**Warning (${warningKpis.length}):** ${warningKpis.map((k) => k.name).join(', ')}`);
    }
  }

  return lines.join('\n');
}

export function getSuggestedQuestions(pillar: 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance'): string[] {
  const questions: Record<string, string[]> = {
    project: [
      "What is the overall project health status?",
      "Which areas need management attention?",
      "What actions are needed to return to green?",
      "How are we tracking against the baseline?",
    ],
    flow: [
      "Where is flow breaking down and why?",
      "How can we reduce WIP per coordinator?",
      "What's causing the carryover rate issue?",
      "What should I prioritize this week?",
    ],
    maturity: [
      "Is our team capacity growing or shrinking?",
      "Which skills should we prioritize developing?",
      "How healthy is our improvement velocity?",
      "What training investments would have the highest ROI?",
    ],
    value: [
      "Are we delivering business value effectively?",
      "What's driving stakeholder satisfaction gaps?",
      "How can we improve SLA compliance?",
      "Where should we focus to maximize value delivery?",
    ],
    sales: [
      "How is our sales pipeline performing?",
      "Where are the biggest conversion bottlenecks?",
      "What's driving customer retention gaps?",
      "How can we improve win rates?",
    ],
    finance: [
      "How healthy is our cash position and runway?",
      "Where are we drifting on OPEX vs budget?",
      "What subsidy deadlines need immediate action?",
      "Which risks in the register need mitigation now?",
    ],
  };

  return questions[pillar];
}
