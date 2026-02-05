import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { competencies, scoreColors } from '@/data/performanceReviewData';
import { SelfAssessmentEntry, ManagerAssessmentEntry, ComparisonEntry } from '@/types/performanceReview';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface ComparisonStageProps {
  selfData: SelfAssessmentEntry[];
  managerData: ManagerAssessmentEntry[];
}

export const ComparisonStage = ({ selfData, managerData }: ComparisonStageProps) => {
  const getComparisons = (): ComparisonEntry[] => {
    return competencies.map((comp) => {
      const selfEntry = selfData.find((e) => e.competencyId === comp.id);
      const managerEntry = managerData.find((e) => e.competencyId === comp.id);
      
      const selfScore = selfEntry?.score || null;
      const managerScore = managerEntry?.score || null;
      
      const gap = selfScore !== null && managerScore !== null 
        ? selfScore - managerScore 
        : 0;
      
      const discussionNeeded = Math.abs(gap) >= 2;
      
      return {
        competencyId: comp.id,
        selfScore,
        managerScore,
        gap,
        discussionNeeded,
      };
    });
  };

  const comparisons = getComparisons();
  const alignedCount = comparisons.filter((c) => c.selfScore !== null && c.managerScore !== null && Math.abs(c.gap) <= 1).length;
  const discussionCount = comparisons.filter((c) => c.discussionNeeded).length;
  const incompleteCount = comparisons.filter((c) => c.selfScore === null || c.managerScore === null).length;

  const getGapColor = (gap: number) => {
    if (gap === 0) return 'bg-muted text-muted-foreground';
    if (gap > 0) return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
    return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
  };

  const renderScore = (score: number | null) => {
    if (score === null) return <span className="text-muted-foreground">—</span>;
    const colors = scoreColors[score];
    return (
      <span className={cn('inline-flex items-center justify-center w-8 h-8 rounded-md font-semibold text-sm border-2', colors.bg, colors.text, colors.border)}>
        {score}
      </span>
    );
  };

  return (
    <div className="space-y-4 pdf-section">
      <Card className="border-l-4 border-l-amber-500">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl">Comparison & Gaps</CardTitle>
          <CardDescription>
            Automatic comparison between self and manager scores to identify areas requiring discussion.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-green-50 dark:bg-green-950/20 border-green-200">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <div className="text-2xl font-bold text-green-600">{alignedCount}</div>
            </div>
            <div className="text-sm text-muted-foreground">Aligned (gap ≤1)</div>
          </CardContent>
        </Card>
        <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <div className="text-2xl font-bold text-amber-600">{discussionCount}</div>
            </div>
            <div className="text-sm text-muted-foreground">Need Discussion (gap ≥2)</div>
          </CardContent>
        </Card>
        <Card className="bg-muted/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-muted-foreground">{incompleteCount}</div>
            <div className="text-sm text-muted-foreground">Incomplete</div>
          </CardContent>
        </Card>
      </div>

      {/* Comparison Table */}
      <Card>
        <CardContent className="p-0">
          {/* Header */}
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1.2fr] gap-4 p-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wide rounded-t-lg">
            <div>Competency</div>
            <div className="text-center">Self Score</div>
            <div className="text-center">Manager Score</div>
            <div className="text-center">Gap</div>
            <div className="text-center">Discussion Needed?</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border">
            {competencies.map((comp) => {
              const comparison = comparisons.find((c) => c.competencyId === comp.id)!;
              
              return (
                <div key={comp.id} className={cn(
                  'grid grid-cols-[2fr_1fr_1fr_1fr_1.2fr] gap-4 p-4 items-center transition-colors',
                  comparison.discussionNeeded && 'bg-amber-50/50 dark:bg-amber-950/10'
                )}>
                  <div className="font-medium text-foreground">{comp.name}</div>
                  <div className="text-center">{renderScore(comparison.selfScore)}</div>
                  <div className="text-center">{renderScore(comparison.managerScore)}</div>
                  <div className="text-center">
                    {comparison.selfScore !== null && comparison.managerScore !== null ? (
                      <span className={cn('inline-flex items-center justify-center px-3 py-1 rounded-md font-semibold text-sm', getGapColor(comparison.gap))}>
                        {comparison.gap > 0 ? `+${comparison.gap}` : comparison.gap}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </div>
                  <div className="text-center">
                    {comparison.selfScore !== null && comparison.managerScore !== null ? (
                      comparison.discussionNeeded ? (
                        <Badge variant="destructive" className="bg-amber-500 hover:bg-amber-600">
                          Yes
                        </Badge>
                      ) : (
                        <Badge variant="secondary">No</Badge>
                      )
                    ) : (
                      <span className="text-muted-foreground text-sm">Incomplete</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
