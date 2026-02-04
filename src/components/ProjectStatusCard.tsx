import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProjectStatus, HealthIndicators } from '@/types/projectStatus';
import { RAGStatus } from '@/types/project';
import { format, parseISO } from 'date-fns';

interface ProjectStatusCardProps {
  data: ProjectStatus;
}

const ragColors: Record<RAGStatus, string> = {
  green: 'bg-status-green',
  amber: 'bg-status-amber',
  red: 'bg-status-red',
};

const indicatorLabels: (keyof HealthIndicators)[] = [
  'scope',
  'budget',
  'schedule',
  'resources',
  'quality',
];

const formatDate = (dateString: string) => {
  try {
    return format(parseISO(dateString), 'MMM d, yyyy');
  } catch {
    return dateString;
  }
};

export const ProjectStatusCard = ({ data }: ProjectStatusCardProps) => {
  return (
    <Card className="border-status-purple/30 bg-status-purple/5">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-bold text-status-purple">
            📋 PROJECT
            <span className="text-sm font-normal text-muted-foreground ml-2">
              Project Status Overview
            </span>
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Overall:</span>
            <div className="flex items-center gap-1">
              {indicatorLabels.map((key) => (
                <div
                  key={key}
                  className={`w-3 h-3 rounded-full ${ragColors[data.healthIndicators[key]]}`}
                  title={`${key}: ${data.healthIndicators[key]}`}
                />
              ))}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Top Section: Metadata + Health Indicators */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Metadata */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Project Details</h3>
            <div className="bg-background rounded-lg border p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Project Sponsors</span>
                <span className="font-medium text-foreground">{data.sponsors}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Project Manager</span>
                <span className="font-medium text-foreground">{data.projectManager}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Start Date</span>
                <span className="font-mono text-foreground">{formatDate(data.startDate)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Baseline Finish</span>
                <span className="font-mono text-foreground">{formatDate(data.baselineFinish)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated Finish</span>
                <span className="font-mono text-foreground">{formatDate(data.estimatedFinish)}</span>
              </div>
            </div>
          </div>

          {/* Health Indicators ONLY */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Health Indicators</h3>
            <div className="bg-background rounded-lg border p-4">
              {/* RAG Indicators Row */}
              <div className="flex justify-between items-center">
                {indicatorLabels.map((key) => (
                  <div key={key} className="flex flex-col items-center gap-1">
                    <span className="text-xs text-muted-foreground capitalize">{key}</span>
                    <div
                      className={`w-6 h-6 rounded-full ${ragColors[data.healthIndicators[key]]} shadow-sm`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Path to Green - Independent Card */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground">🎯 Path to Green</h3>
          <div className="bg-background rounded-lg border p-4">
            <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
              {data.pathToGreen}
            </p>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground">Executive Summary</h3>
          <div className="bg-background rounded-lg border p-4">
            <p className="text-sm text-foreground leading-relaxed">
              {data.executiveSummary}
            </p>
          </div>
        </div>

        {/* Management Attention */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground">⚠️ Management Attention</h3>
          <div className="bg-background rounded-lg border p-4 border-status-amber/30">
            <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
              {data.managementAttention}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
