import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { KPI } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface KPIRowProps {
  kpi: KPI;
}

export const KPIRow = ({ kpi }: KPIRowProps) => {
  const TrendIcon = kpi.trend === 'up' ? TrendingUp : kpi.trend === 'down' ? TrendingDown : Minus;
  
  const statusColors = {
    good: 'text-status-green',
    warning: 'text-status-amber',
    critical: 'text-status-red',
  };

  const trendColors = {
    up: 'text-status-green',
    down: 'text-status-green',
    stable: 'text-muted-foreground',
  };

  return (
    <div className="grid grid-cols-[1fr,80px,80px,40px] gap-2 py-2.5 px-3 rounded-lg hover:bg-secondary/30 transition-colors items-center">
      <span className="text-sm text-foreground truncate">{kpi.name}</span>
      <span className="text-xs text-muted-foreground font-mono text-center">{kpi.target}</span>
      <span className={cn('text-sm font-semibold font-mono text-center', statusColors[kpi.status])}>
        {kpi.actual}
      </span>
      <div className="flex justify-center">
        <TrendIcon className={cn('h-4 w-4', trendColors[kpi.trend])} />
      </div>
    </div>
  );
};
