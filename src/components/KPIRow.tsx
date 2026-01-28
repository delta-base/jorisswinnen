import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { KPI } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface KPIRowProps {
  kpi: KPI;
  fullWidth?: boolean;
}

export const KPIRow = ({ kpi, fullWidth = false }: KPIRowProps) => {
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
    <div className={cn(
      "grid grid-cols-[1fr,80px,80px,40px] gap-2 py-2.5 px-3 rounded-lg hover:bg-muted/50 transition-colors items-center",
      fullWidth && "grid-cols-[1fr,100px,100px,60px] gap-4 py-3"
    )}>
      <span className={cn("text-sm text-foreground truncate", fullWidth && "text-base")}>{kpi.name}</span>
      <span className={cn("text-xs text-muted-foreground font-mono text-center", fullWidth && "text-sm")}>{kpi.target}</span>
      <span className={cn('text-sm font-semibold font-mono text-center', statusColors[kpi.status], fullWidth && "text-base")}>
        {kpi.actual}
      </span>
      <div className="flex justify-center">
        <TrendIcon className={cn('h-4 w-4', trendColors[kpi.trend], fullWidth && "h-5 w-5")} />
      </div>
    </div>
  );
};
