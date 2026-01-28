import { cn } from '@/lib/utils';
import { FilterType } from '@/types/project';
import { Layers, AlertTriangle, Zap } from 'lucide-react';

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    highRisk: number;
    critical: number;
  };
}

const filters: { value: FilterType; label: string; icon: typeof Layers }[] = [
  { value: 'all', label: 'All Projects', icon: Layers },
  { value: 'high-risk', label: 'High Risk', icon: AlertTriangle },
  { value: 'critical', label: 'Critical Path', icon: Zap },
];

export const FilterTabs = ({ activeFilter, onFilterChange, counts }: FilterTabsProps) => {
  const getCount = (filter: FilterType) => {
    switch (filter) {
      case 'all': return counts.all;
      case 'high-risk': return counts.highRisk;
      case 'critical': return counts.critical;
    }
  };

  return (
    <div className="inline-flex items-center bg-secondary/50 rounded-lg p-1">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const isActive = activeFilter === filter.value;
        const count = getCount(filter.value);

        return (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all',
              isActive 
                ? 'bg-primary text-primary-foreground shadow-sm' 
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{filter.label}</span>
            <span className={cn(
              'px-1.5 py-0.5 rounded text-xs font-mono-data',
              isActive ? 'bg-primary-foreground/20' : 'bg-muted'
            )}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
