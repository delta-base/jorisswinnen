import { useLocation } from 'react-router-dom';
import { NavLink } from './NavLink';
import { dashboardData } from '@/data/dashboardData';
import { cn } from '@/lib/utils';

const colorConfig = {
  green: 'data-[active=true]:bg-status-green/15 data-[active=true]:text-status-green data-[active=true]:border-status-green',
  blue: 'data-[active=true]:bg-primary/15 data-[active=true]:text-primary data-[active=true]:border-primary',
  amber: 'data-[active=true]:bg-status-amber/15 data-[active=true]:text-status-amber data-[active=true]:border-status-amber',
};

export const PillarNavigation = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/flow') {
      return location.pathname === '/' || location.pathname === '/flow';
    }
    return location.pathname === path;
  };

  return (
    <nav className="bg-card border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center gap-1 py-2">
          {dashboardData.map((column) => {
            const path = `/${column.id}`;
            const active = isActive(path);
            
            return (
              <NavLink
                key={column.id}
                to={path}
                data-active={active}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium',
                  'border-2 border-transparent transition-all duration-200',
                  'text-muted-foreground hover:text-foreground hover:bg-muted/50',
                  colorConfig[column.color]
                )}
              >
                <span className="text-lg">{column.emoji}</span>
                <span className="hidden sm:inline">{column.title}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
