import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { DashboardColumn } from '@/types/dashboard';
import { NavLink } from './NavLink';
import { cn } from '@/lib/utils';

interface HeaderProps {
  lastUpdated: string;
  columns: DashboardColumn[];
}

// Color config for nav buttons
const pillarNavConfig: Record<string, { text: string; hover: string; active: string }> = {
  project: {
    text: 'text-status-purple',
    hover: 'hover:bg-status-purple/15',
    active: 'bg-status-purple text-white',
  },
  flow: {
    text: 'text-status-green',
    hover: 'hover:bg-status-green/15',
    active: 'bg-status-green text-white',
  },
  maturity: {
    text: 'text-status-blue',
    hover: 'hover:bg-status-blue/15',
    active: 'bg-status-blue text-white',
  },
  value: {
    text: 'text-status-gold',
    hover: 'hover:bg-status-gold/15',
    active: 'bg-status-gold text-black',
  },
  sales: {
    text: 'text-status-rose',
    hover: 'hover:bg-status-rose/15',
    active: 'bg-status-rose text-white',
  },
  finance: {
    text: 'text-status-emerald',
    hover: 'hover:bg-status-emerald/15',
    active: 'bg-status-emerald text-white',
  },
};

export const Header = ({ lastUpdated, columns }: HeaderProps) => {
  const location = useLocation();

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
  const overallScore = 58;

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

  const isActive = (pillarId: string) => {
    if (pillarId === 'project') {
      return location.pathname === '/' || location.pathname === '/project';
    }
    return location.pathname === `/${pillarId}`;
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
              <p className="text-xs text-muted-foreground">Focus on Compound Alignment</p>
            </div>
          </div>

          {/* Right: Health Gauge + Navigation */}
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

            {/* Pillar Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {scores.map((score) => {
                const config = pillarNavConfig[score.id];
                const active = isActive(score.id);
                
                return (
                  <NavLink
                    key={score.id}
                    to={`/${score.id}`}
                    className={cn(
                      'flex flex-col items-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all duration-200',
                      active 
                        ? config.active 
                        : cn(config.text, config.hover)
                    )}
                  >
                    <span>{score.title}</span>
                    <span className={cn(
                      'text-[10px] font-mono',
                      active ? 'opacity-90' : 'opacity-70'
                    )}>
                      {score.id === 'project' ? '●' : `${score.percentage}%`}
                    </span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
