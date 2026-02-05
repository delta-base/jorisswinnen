import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScoreSelector } from './ScoreSelector';
import { competencies, confidenceLevels } from '@/data/performanceReviewData';
import { ManagerAssessmentEntry, ConfidenceLevel } from '@/types/performanceReview';

interface ManagerAssessmentStageProps {
  data: ManagerAssessmentEntry[];
  onChange: (data: ManagerAssessmentEntry[]) => void;
}

export const ManagerAssessmentStage = ({ data, onChange }: ManagerAssessmentStageProps) => {
  const updateEntry = (competencyId: string, field: keyof ManagerAssessmentEntry, value: unknown) => {
    const updated = data.map((entry) =>
      entry.competencyId === competencyId ? { ...entry, [field]: value } : entry
    );
    onChange(updated);
  };

  const getCompletedCount = () => {
    return data.filter((entry) => entry.score !== null).length;
  };

  return (
    <div className="space-y-4 pdf-section">
      <Card className="border-l-4 border-l-purple-500">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl">Manager Assessment</CardTitle>
          <CardDescription>
            Manager's evaluation of observed performance and competencies.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Summary Card */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-purple-50 dark:bg-purple-950/20 border-purple-200">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{getCompletedCount()}/{competencies.length}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card className="bg-muted/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">
              {data.filter((e) => e.evidence.trim()).length}
            </div>
            <div className="text-sm text-muted-foreground">With Evidence</div>
          </CardContent>
        </Card>
        <Card className="bg-muted/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">
              {data.filter((e) => e.confidence !== null).length}
            </div>
            <div className="text-sm text-muted-foreground">Confidence Set</div>
          </CardContent>
        </Card>
      </div>

      {/* Assessment Table */}
      <Card>
        <CardContent className="p-0">
          {/* Header */}
          <div className="grid grid-cols-[2fr_1fr_2fr_1fr] gap-4 p-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wide rounded-t-lg">
            <div>Competency</div>
            <div>Manager Score (1–5)</div>
            <div>Observed Evidence</div>
            <div>Confidence</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border">
            {competencies.map((comp) => {
              const entry = data.find((e) => e.competencyId === comp.id)!;
              
              return (
                <div key={comp.id} className="grid grid-cols-[2fr_1fr_2fr_1fr] gap-4 p-4 items-center hover:bg-muted/30 transition-colors">
                  <div className="font-medium text-foreground">{comp.name}</div>
                  <div>
                    <ScoreSelector
                      value={entry.score}
                      onChange={(v) => updateEntry(comp.id, 'score', v)}
                    />
                  </div>
                  <div>
                    <Input
                      placeholder="Describe observed evidence..."
                      value={entry.evidence}
                      onChange={(e) => updateEntry(comp.id, 'evidence', e.target.value)}
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <Select
                      value={entry.confidence || ''}
                      onValueChange={(v) => updateEntry(comp.id, 'confidence', v as ConfidenceLevel)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        {confidenceLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            {level.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
