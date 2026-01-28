import { Calendar, User, DollarSign, Clock, TrendingUp, AlertCircle, FileText } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Project } from '@/types/project';
import { StatusBadge } from './StatusBadge';
import { HealthGauge } from './HealthGauge';
import { Sparkline } from './Sparkline';

interface ProjectDetailDrawerProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePulse: () => void;
}

export const ProjectDetailDrawer = ({ project, isOpen, onClose, onUpdatePulse }: ProjectDetailDrawerProps) => {
  if (!project) return null;

  const budgetPercentage = Math.round((project.budgetSpent / project.budgetTotal) * 100);
  const isOverBudget = budgetPercentage > 100;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg bg-card border-l border-border overflow-y-auto">
        <SheetHeader className="space-y-4">
          <div className="flex items-start justify-between">
            <SheetTitle className="text-xl">{project.name}</SheetTitle>
            <StatusBadge status={project.status} pulse={project.status === 'red'} />
          </div>
        </SheetHeader>

        <div className="mt-8 space-y-8">
          {/* Health Score */}
          <div className="flex justify-center">
            <HealthGauge score={project.healthScore} size="md" />
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card-industrial rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <User className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Owner</span>
              </div>
              <p className="font-medium">{project.owner}</p>
            </div>
            <div className="card-industrial rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Calendar className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Deadline</span>
              </div>
              <p className="font-mono-data font-medium">{project.deadlineDate}</p>
            </div>
          </div>

          {/* Budget Details */}
          <div className="card-industrial rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Budget</span>
              </div>
              <span className={`font-mono-data text-sm ${isOverBudget ? 'text-status-red' : 'text-foreground'}`}>
                ${(project.budgetSpent / 1000).toFixed(0)}K / ${(project.budgetTotal / 1000).toFixed(0)}K
              </span>
            </div>
            <Progress value={Math.min(budgetPercentage, 100)} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Spent</span>
              <span className={isOverBudget ? 'text-status-red font-medium' : ''}>
                {budgetPercentage}% consumed
              </span>
            </div>
          </div>

          {/* Timeline Details */}
          <div className="card-industrial rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Timeline Progress</span>
              </div>
              <span className="font-mono-data text-sm">{project.timelineProgress}%</span>
            </div>
            <Progress value={project.timelineProgress} className="h-3" />
          </div>

          {/* Trends */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card-industrial rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Velocity (4 wks)</span>
              </div>
              <Sparkline data={project.velocityTrend} color="blue" width={100} height={32} />
            </div>
            <div className="card-industrial rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <AlertCircle className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Risk (4 wks)</span>
              </div>
              <Sparkline 
                data={project.riskTrend} 
                color={project.status === 'red' ? 'red' : project.status === 'amber' ? 'amber' : 'green'}
                width={100}
                height={32}
              />
            </div>
          </div>

          {/* Resource Status */}
          <div className="card-industrial rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <AlertCircle className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Resources</span>
              </div>
              {project.resourcesBlocked ? (
                <span className="text-status-red text-sm font-medium flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  Blocked
                </span>
              ) : (
                <span className="text-status-green text-sm font-medium flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  Available
                </span>
              )}
            </div>
          </div>

          {/* Mitigation Plan */}
          {project.mitigationPlan && (
            <div className="card-industrial rounded-lg p-4 border-l-4 border-status-amber">
              <div className="flex items-center gap-2 text-status-amber mb-2">
                <FileText className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider font-medium">Mitigation Plan</span>
              </div>
              <p className="text-sm text-foreground">{project.mitigationPlan}</p>
            </div>
          )}

          {/* Update Button */}
          <Button 
            className="w-full h-12 text-lg"
            onClick={onUpdatePulse}
          >
            <span className="mr-2">⚡</span>
            Update Pulse
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
