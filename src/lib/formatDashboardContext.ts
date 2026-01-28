import { DashboardColumn } from '@/types/dashboard';

export function formatDashboardContext(
  columns: DashboardColumn[],
  currentPillar?: 'flow' | 'maturity' | 'value'
): string {
  const lines: string[] = [];

  if (currentPillar) {
    lines.push(`**Current View:** ${currentPillar.toUpperCase()} pillar\n`);
  }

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

export function getSuggestedQuestions(pillar: 'flow' | 'maturity' | 'value'): string[] {
  const questions = {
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
  };

  return questions[pillar];
}
