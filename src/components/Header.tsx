import { useMemo } from 'react';
import { Activity } from 'lucide-react';
import { DashboardColumn } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface HeaderProps {
  lastUpdated: string;
  columns: DashboardColumn[];
}

// Pillar-specific permanent colors
const pillarColors: Record<string, string> = {
  project: 'text-status-amber',
  flow: 'text-status-green',
  maturity: 'text-status-teal',
  value: 'text-status-gold',
};

export const Header = ({ lastUpdated, columns }: HeaderProps) => {
  const scores = useMemo(() => {
    return columns.map((col) => {
      const allKpis = col.sections.flatMap((s) => s.kpis);
      const goodCount = allKpis.filter((k) => k.status === 'good').length;
      const total = allKpis.length;
      const percentage = total > 0 ? Math.round((goodCount / total) * 100) : 0;
      
      return {
        id: col.id,
        title: col.title,
        percentage,
      };
    });
  }, [columns]);

  // Fixed System Health Score at 65%
  const overallScore = 65;

  const getScoreColor = (pct: number) => {
    if (pct >= 70) return 'text-status-green';
    if (pct >= 50) return 'text-status-amber';
    return 'text-status-red';
  };

  const getStrokeColor = (pct: number) => {
    if (pct >= 70) return 'hsl(142, 71%, 40%)';
    if (pct >= 50) return 'hsl(38, 92%, 45%)';
    return 'hsl(0, 84%, 55%)';
  };

  return (
    <header className="bg-card/95 backdrop-blur-md border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">LivePulse</h1>
              <p className="text-xs text-muted-foreground">Delivery System Health Cockpit</p>
            </div>
          </div>

          {/* Right: Health Summary (compact) */}
          <div className="flex items-center gap-4 lg:gap-6">
            {/* Overall Gauge */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <svg className="w-12 h-12 -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="hsl(220, 13%, 91%)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke={getStrokeColor(overallScore)}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`${overallScore * 1.26} 126`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={cn('text-sm font-bold font-mono', getScoreColor(overallScore))}>
                    {overallScore}%
                  </span>
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="text-sm font-medium text-foreground">System Health</span>
                <p className="text-xs text-muted-foreground">{lastUpdated}</p>
              </div>
            </div>

            {/* Pillar Scores (hidden on mobile) */}
            <div className="hidden lg:flex items-center gap-4">
              {scores.map((score) => (
                <div key={score.id} className="text-center">
                  <span className={cn('text-xs font-bold uppercase block', pillarColors[score.id])}>
                    {score.title}
                  </span>
                  <span className={cn('text-lg font-bold font-mono', pillarColors[score.id])}>
                    {score.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
