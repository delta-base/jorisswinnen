import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ProgramStatus, ProgramHealthIndicators } from '@/types/programStatus';
import { RAGStatus } from '@/types/project';
import { format, parseISO } from 'date-fns';

interface ProgramStatusCardProps {
  data: ProgramStatus;
}

const ragColors: Record<RAGStatus, string> = {
  green: 'bg-status-green',
  amber: 'bg-status-amber',
  red: 'bg-status-red',
};

const indicatorLabels: (keyof ProgramHealthIndicators)[] = [
  'scope',
  'budget',
  'risk',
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

export const ProgramStatusCard = ({ data }: ProgramStatusCardProps) => {
  return (
    <Card className="border-status-purple/30 bg-status-purple/5">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-bold text-status-purple">
            📊 PROGRAM
            <span className="text-sm font-normal text-muted-foreground ml-2">
              Program Status Overview
            </span>
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Overall Program Status</span>
            <div
              className={`w-4 h-4 rounded-full ${ragColors[data.overallStatus]} shadow-sm`}
              title={`Overall: ${data.overallStatus}`}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Program Metadata */}
            <div className="bg-background rounded-lg border p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="px-2 py-0.5 bg-status-purple/20 text-status-purple rounded text-xs font-medium">
                  Program Sponsor
                </span>
                <span className="font-medium text-foreground">{data.sponsor}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="px-2 py-0.5 bg-status-purple/20 text-status-purple rounded text-xs font-medium">
                  Project Manager
                </span>
                <span className="font-medium text-foreground">{data.projectManager}</span>
              </div>
            </div>

            {/* Health Indicators */}
            <div className="bg-background rounded-lg border p-4">
              <div className="flex justify-between items-center">
                {indicatorLabels.map((key) => (
                  <div key={key} className="flex flex-col items-center gap-1">
                    <span className="text-xs text-muted-foreground capitalize">{key}</span>
                    <div
                      className={`w-6 h-6 rounded-full ${ragColors[data.healthIndicators[key]]} shadow-sm`}
                      title={`${key}: ${data.healthIndicators[key]}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">Executive Summary</h3>
              <div className="bg-background rounded-lg border p-4 min-h-[120px]">
                <p className="text-sm text-foreground leading-relaxed">
                  {data.executiveSummary}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Projects Table */}
            <div className="bg-background rounded-lg border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="text-xs font-semibold">Project</TableHead>
                    <TableHead className="text-xs font-semibold">Baseline Finish</TableHead>
                    <TableHead className="text-xs font-semibold">Estimated Finish</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.projects.map((project) => (
                    <TableRow key={project.id}>
                      <TableCell className="font-medium text-sm">{project.name}</TableCell>
                      <TableCell className="font-mono text-sm">{formatDate(project.baselineFinish)}</TableCell>
                      <TableCell className="font-mono text-sm">{formatDate(project.estimatedFinish)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Path to Green */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">🎯 Path to Green</h3>
              <div className="bg-background rounded-lg border p-4">
                <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                  {data.pathToGreen}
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
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
