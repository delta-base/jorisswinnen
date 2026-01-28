import { Folder, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { Project } from '@/types/project';
import { StatusBadge } from './StatusBadge';
import { Sparkline } from './Sparkline';
import { HealthGauge } from './HealthGauge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  needsUpdate: boolean;
}

export const ProjectCard = ({ project, onClick, needsUpdate }: ProjectCardProps) => {
  const budgetPercentage = Math.round((project.budgetSpent / project.budgetTotal) * 100);
  const isOverBudget = budgetPercentage > 100;

  return (
    <div
      onClick={onClick}
      className={cn(
        'card-industrial rounded-xl p-5 cursor-pointer transition-all duration-300',
        'hover:border-primary/50 hover:shadow-glow-blue hover:-translate-y-1',
        project.status === 'red' && 'animate-pulse-critical',
        needsUpdate && 'ring-2 ring-status-amber ring-offset-2 ring-offset-background'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Folder className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground leading-tight">{project.name}</h3>
            <p className="text-sm text-muted-foreground">{project.owner}</p>
          </div>
        </div>
        <StatusBadge status={project.status} size="sm" pulse={project.status === 'red'} />
      </div>

      {/* Health Score Mini Gauge */}
      <div className="flex items-center justify-between mb-4">
        <HealthGauge score={project.healthScore} size="sm" showLabel={false} />
        <div className="text-right">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Department</p>
          <p className="text-sm font-medium text-foreground">{project.department}</p>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5" />
            Budget Burn
          </span>
          <span className={cn('font-mono-data font-medium', isOverBudget ? 'text-status-red' : 'text-foreground')}>
            {budgetPercentage}%
          </span>
        </div>
        <Progress 
          value={Math.min(budgetPercentage, 100)} 
          className="h-2"
        />
      </div>

      {/* Timeline Progress */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Timeline
          </span>
          <span className="font-mono-data font-medium text-foreground">
            {project.timelineProgress}%
          </span>
        </div>
        <Progress value={project.timelineProgress} className="h-2" />
      </div>

      {/* Sparklines */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Velocity</span>
          <Sparkline data={project.velocityTrend} color="blue" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Risk</span>
          <Sparkline 
            data={project.riskTrend} 
            color={project.status === 'red' ? 'red' : project.status === 'amber' ? 'amber' : 'green'} 
          />
        </div>
      </div>

      {/* Last Updated / Needs Update Indicator */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <span className="text-xs text-muted-foreground">
          Updated {formatDistanceToNow(project.lastUpdated, { addSuffix: true })}
        </span>
        {needsUpdate && (
          <div className="flex items-center gap-1 text-status-amber">
            <AlertCircle className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">Needs Pulse</span>
          </div>
        )}
      </div>
    </div>
  );
};
