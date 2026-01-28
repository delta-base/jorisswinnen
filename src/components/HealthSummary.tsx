import { useMemo } from 'react';
import { DashboardColumn } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface HealthSummaryProps {
  columns: DashboardColumn[];
}

export const HealthSummary = ({ columns }: HealthSummaryProps) => {
  const scores = useMemo(() => {
    return columns.map((col) => {
      const allKpis = col.sections.flatMap((s) => s.kpis);
      const goodCount = allKpis.filter((k) => k.status === 'good').length;
      const total = allKpis.length;
      const percentage = Math.round((goodCount / total) * 100);
      
      return {
        id: col.id,
        emoji: col.emoji,
        title: col.title,
        percentage,
        color: col.color,
      };
    });
  }, [columns]);

  const overallScore = Math.round(scores.reduce((sum, s) => sum + s.percentage, 0) / scores.length);

  const getScoreColor = (pct: number) => {
    if (pct >= 70) return 'text-status-green';
    if (pct >= 50) return 'text-status-amber';
    return 'text-status-red';
  };

  return (
    <div className="card-industrial rounded-xl p-6">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Overall Score */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <svg className="w-20 h-20 -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="36"
                fill="none"
                stroke="hsl(217, 33%, 17%)"
                strokeWidth="6"
              />
              <circle
                cx="40"
                cy="40"
                r="36"
                fill="none"
                stroke={overallScore >= 70 ? 'hsl(142, 71%, 45%)' : overallScore >= 50 ? 'hsl(38, 92%, 50%)' : 'hsl(0, 84%, 60%)'}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${overallScore * 2.26} 226`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={cn('text-xl font-bold font-mono', getScoreColor(overallScore))}>
                {overallScore}%
              </span>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">System Health</h2>
            <p className="text-sm text-muted-foreground">Overall KPI performance</p>
          </div>
        </div>

        {/* Column Scores */}
        <div className="flex items-center gap-6">
          {scores.map((score) => (
            <div key={score.id} className="text-center">
              <div className="flex items-center gap-1.5 mb-1">
                <span>{score.emoji}</span>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {score.title}
                </span>
              </div>
              <span className={cn('text-2xl font-bold font-mono', getScoreColor(score.percentage))}>
                {score.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
