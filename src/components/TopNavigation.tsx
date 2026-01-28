import { Search, Plus, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { HealthGauge } from './HealthGauge';

interface TopNavigationProps {
  portfolioHealth: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  simulateData: boolean;
  onSimulateDataChange: (value: boolean) => void;
  onAddProject: () => void;
}

export const TopNavigation = ({
  portfolioHealth,
  searchQuery,
  onSearchChange,
  simulateData,
  onSimulateDataChange,
  onAddProject,
}: TopNavigationProps) => {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Title */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">PulseView</h1>
                <p className="text-xs text-muted-foreground">PMO Health Cockpit</p>
              </div>
            </div>
          </div>

          {/* Center - Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 bg-secondary/50 border-border"
              />
            </div>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-4">
            {/* Portfolio Health */}
            <div className="hidden lg:flex items-center gap-3 pr-4 border-r border-border">
              <HealthGauge score={portfolioHealth} size="sm" showLabel={false} />
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Portfolio</p>
                <p className="text-sm font-semibold text-foreground">Health</p>
              </div>
            </div>

            {/* Simulate Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground hidden sm:inline">Demo Data</span>
              <Switch
                checked={simulateData}
                onCheckedChange={onSimulateDataChange}
              />
            </div>

            {/* Add Project */}
            <Button onClick={onAddProject} size="sm">
              <Plus className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Add Project</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
