import { DashboardColumn, KPI } from '@/types/dashboard';

export interface WeeklyHighlight {
  id: string;
  type: 'top' | 'watchout';
  kpiId: string;
  kpiName: string;
  pillar: 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance';
  actual: string | number;
  target: string;
  description: string;
}

interface ScoredKPI extends KPI {
  pillar: 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance';
  score: number;
}

/**
 * Calculate a score for ranking "good" KPIs
 * Higher score = better candidate for Top Project
 */
const calculateTopScore = (kpi: KPI): number => {
  let score = 0;
  
  // Status must be good
  if (kpi.status !== 'good') return -Infinity;
  
  // Trend bonus
  if (kpi.trend === 'up') score += 20;
  if (kpi.trend === 'stable') score += 10;
  
  // Base score for being good
  score += 50;
  
  return score;
};

/**
 * Calculate a score for ranking "critical/warning" KPIs
 * Higher score = worse situation, more urgent
 */
const calculateWatchOutScore = (kpi: KPI): number => {
  let score = 0;
  
  // Critical is worse than warning
  if (kpi.status === 'critical') score += 100;
  else if (kpi.status === 'warning') score += 50;
  else return -Infinity;
  
  // Worsening trends are worse
  if (kpi.trend === 'down') score += 20;
  if (kpi.trend === 'stable') score += 10;
  
  return score;
};

/**
 * Generate a description for a top-performing KPI
 */
const generateTopDescription = (kpi: KPI): string => {
  const trendText = kpi.trend === 'up' ? 'improving' : kpi.trend === 'stable' ? 'stable' : 'holding';
  return `${kpi.actual} achieved (target ${kpi.target}) — ${trendText.charAt(0).toUpperCase() + trendText.slice(1)} and exceeding expectations.`;
};

/**
 * Generate a description for a watch-out KPI
 */
const generateWatchOutDescription = (kpi: KPI): string => {
  const urgency = kpi.status === 'critical' ? 'Critical attention needed' : 'Needs monitoring';
  return `Currently ${kpi.actual} (target ${kpi.target}) — ${urgency}.`;
};

/**
 * Get the top-performing KPI as the "Top Project of the Week"
 */
export const getTopHighlight = (columns: DashboardColumn[]): WeeklyHighlight | null => {
  const allKPIs: ScoredKPI[] = [];
  
  columns.forEach((col) => {
    col.sections.forEach((section) => {
      section.kpis.forEach((kpi) => {
        allKPIs.push({
          ...kpi,
          pillar: col.id,
          score: calculateTopScore(kpi),
        });
      });
    });
  });
  
  // Sort by score descending and get the best one
  const sorted = allKPIs.filter(k => k.score > -Infinity).sort((a, b) => b.score - a.score);
  
  if (sorted.length === 0) return null;
  
  const best = sorted[0];
  
  return {
    id: `top-${best.id}`,
    type: 'top',
    kpiId: best.id,
    kpiName: best.name,
    pillar: best.pillar,
    actual: best.actual,
    target: best.target,
    description: generateTopDescription(best),
  };
};

/**
 * Get the most critical KPI as the "Watch Out of the Week"
 */
export const getWatchOutHighlight = (columns: DashboardColumn[]): WeeklyHighlight | null => {
  const allKPIs: ScoredKPI[] = [];
  
  columns.forEach((col) => {
    col.sections.forEach((section) => {
      section.kpis.forEach((kpi) => {
        allKPIs.push({
          ...kpi,
          pillar: col.id,
          score: calculateWatchOutScore(kpi),
        });
      });
    });
  });
  
  // Sort by score descending and get the worst one
  const sorted = allKPIs.filter(k => k.score > -Infinity).sort((a, b) => b.score - a.score);
  
  if (sorted.length === 0) return null;
  
  const worst = sorted[0];
  
  return {
    id: `watchout-${worst.id}`,
    type: 'watchout',
    kpiId: worst.id,
    kpiName: worst.name,
    pillar: worst.pillar,
    actual: worst.actual,
    target: worst.target,
    description: generateWatchOutDescription(worst),
  };
};
