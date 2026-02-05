import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ScoreSelector } from './ScoreSelector';
import { competencies } from '@/data/performanceReviewData';
import { DevelopmentActionEntry, ScoreValue } from '@/types/performanceReview';

interface DevelopmentActionsStageProps {
  data: DevelopmentActionEntry[];
  onChange: (data: DevelopmentActionEntry[]) => void;
}

export const DevelopmentActionsStage = ({ data, onChange }: DevelopmentActionsStageProps) => {
  const updateEntry = (competencyId: string, field: keyof DevelopmentActionEntry, value: unknown) => {
    const updated = data.map((entry) =>
      entry.competencyId === competencyId ? { ...entry, [field]: value } : entry
    );
    onChange(updated);
  };

  const getProgressStats = () => {
    const withAction = data.filter((e) => e.action.trim()).length;
    const withTimeline = data.filter((e) => e.timeline.trim()).length;
    const withTargets = data.filter((e) => e.targetLevel !== null).length;
    
    return { withAction, withTimeline, withTargets };
  };

  const getProgressPercentage = (entry: DevelopmentActionEntry) => {
    if (entry.currentLevel === null || entry.targetLevel === null) return 0;
    if (entry.currentLevel >= entry.targetLevel) return 100;
    
    const range = entry.targetLevel - 1; // Starting from 1
    const current = entry.currentLevel - 1;
    return Math.round((current / range) * 100);
  };

  const stats = getProgressStats();

  return (
    <div className="space-y-4 pdf-section">
      <Card className="border-l-4 border-l-green-500">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl">Development Actions</CardTitle>
          <CardDescription>
            Define development goals and action plans for each competency area.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-green-50 dark:bg-green-950/20 border-green-200">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.withTargets}/{competencies.length}</div>
            <div className="text-sm text-muted-foreground">Targets Set</div>
          </CardContent>
        </Card>
        <Card className="bg-muted/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{stats.withAction}</div>
            <div className="text-sm text-muted-foreground">Actions Defined</div>
          </CardContent>
        </Card>
        <Card className="bg-muted/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{stats.withTimeline}</div>
            <div className="text-sm text-muted-foreground">With Timeline</div>
          </CardContent>
        </Card>
      </div>

      {/* Development Table */}
      <Card>
        <CardContent className="p-0">
          {/* Header */}
          <div className="grid grid-cols-[1.5fr_1fr_1fr_2fr_1fr] gap-4 p-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wide rounded-t-lg">
            <div>Competency</div>
            <div>Current Level</div>
            <div>Target Level</div>
            <div>Development Action</div>
            <div>Timeline</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border">
            {competencies.map((comp) => {
              const entry = data.find((e) => e.competencyId === comp.id)!;
              const progress = getProgressPercentage(entry);
              
              return (
                <div key={comp.id} className="p-4 hover:bg-muted/30 transition-colors">
                  <div className="grid grid-cols-[1.5fr_1fr_1fr_2fr_1fr] gap-4 items-center">
                    <div className="font-medium text-foreground">{comp.name}</div>
                    <div>
                      <ScoreSelector
                        value={entry.currentLevel}
                        onChange={(v) => updateEntry(comp.id, 'currentLevel', v)}
                      />
                    </div>
                    <div>
                      <ScoreSelector
                        value={entry.targetLevel}
                        onChange={(v) => updateEntry(comp.id, 'targetLevel', v)}
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="Describe development action..."
                        value={entry.action}
                        onChange={(e) => updateEntry(comp.id, 'action', e.target.value)}
                        className="text-sm"
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="e.g., Q2 2026"
                        value={entry.timeline}
                        onChange={(e) => updateEntry(comp.id, 'timeline', e.target.value)}
                        className="text-sm"
                      />
                    </div>
                  </div>
                  
                  {/* Progress indicator when both levels are set */}
                  {entry.currentLevel !== null && entry.targetLevel !== null && (
                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        Progress: {entry.currentLevel} → {entry.targetLevel}
                      </span>
                      <Progress 
                        value={progress} 
                        className="h-2 flex-1"
                      />
                      <span className="text-xs font-medium text-muted-foreground">
                        {progress}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
