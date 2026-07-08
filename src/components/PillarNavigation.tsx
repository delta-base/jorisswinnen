import { useLocation } from 'react-router-dom';
import { NavLink } from './NavLink';
import { dashboardData } from '@/data/dashboardData';
import { cn } from '@/lib/utils';

const colorConfig = {
  purple: {
    text: 'text-status-purple font-bold',
    active: 'data-[active=true]:bg-status-purple/15 data-[active=true]:border-status-purple',
  },
  green: {
    text: 'text-status-green font-bold',
    active: 'data-[active=true]:bg-status-green/15 data-[active=true]:border-status-green',
  },
  teal: {
    text: 'text-status-teal font-bold',
    active: 'data-[active=true]:bg-status-teal/15 data-[active=true]:border-status-teal',
  },
  amber: {
    text: 'text-status-gold font-bold',
    active: 'data-[active=true]:bg-status-gold/15 data-[active=true]:border-status-gold',
  },
  rose: {
    text: 'text-status-rose font-bold',
    active: 'data-[active=true]:bg-status-rose/15 data-[active=true]:border-status-rose',
  },
  emerald: {
    text: 'text-status-emerald font-bold',
    active: 'data-[active=true]:bg-status-emerald/15 data-[active=true]:border-status-emerald',
  },
};

export const PillarNavigation = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/project') {
      return location.pathname === '/' || location.pathname === '/project';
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
                  'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm',
                  'border-2 border-transparent transition-all duration-200',
                  'hover:bg-muted/50',
                  colorConfig[column.color].text,
                  colorConfig[column.color].active
                )}
              >
                <span>{column.title}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
