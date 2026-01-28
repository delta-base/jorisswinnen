import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { KPISection, DashboardColumn } from '@/types/dashboard';
import { KPIRow } from './KPIRow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface DashboardColumnCardProps {
  column: DashboardColumn;
  onAnswerSubmit: (columnId: string, answer: string) => void;
}

const colorConfig = {
  green: {
    border: 'border-t-status-green',
    bg: 'bg-status-green/5',
    accent: 'text-status-green',
    button: 'bg-status-green hover:bg-status-green/90',
  },
  blue: {
    border: 'border-t-primary',
    bg: 'bg-primary/5',
    accent: 'text-primary',
    button: 'bg-primary hover:bg-primary/90',
  },
  amber: {
    border: 'border-t-status-amber',
    bg: 'bg-status-amber/5',
    accent: 'text-status-amber',
    button: 'bg-status-amber hover:bg-status-amber/90 text-black',
  },
};

export const DashboardColumnCard = ({ column, onAnswerSubmit }: DashboardColumnCardProps) => {
  const [answer, setAnswer] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const config = colorConfig[column.color];

  const handleSubmit = () => {
    if (answer.trim()) {
      onAnswerSubmit(column.id, answer);
      setAnswer('');
      setIsExpanded(false);
    }
  };

  return (
    <div className={cn(
      'card-industrial rounded-xl overflow-hidden flex flex-col h-full',
      'border-t-4',
      config.border
    )}>
      {/* Header */}
      <div className={cn('px-5 py-4', config.bg)}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">{column.emoji}</span>
          <h2 className={cn('text-lg font-bold tracking-wide', config.accent)}>
            {column.title}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">{column.subtitle}</p>
      </div>

      {/* KPI Sections */}
      <div className="flex-1 px-4 py-3 space-y-4">
        {column.sections.map((section) => (
          <div key={section.title}>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
              {section.title}
            </h3>
            {/* Table Header */}
            <div className="grid grid-cols-[1fr,80px,80px,40px] gap-2 px-3 pb-1 border-b border-border">
              <span className="text-xs text-muted-foreground">KPI</span>
              <span className="text-xs text-muted-foreground text-center">Target</span>
              <span className="text-xs text-muted-foreground text-center">Actual</span>
              <span className="text-xs text-muted-foreground text-center">Trend</span>
            </div>
            {/* KPI Rows */}
            <div className="divide-y divide-border/50">
              {section.kpis.map((kpi) => (
                <KPIRow key={kpi.id} kpi={kpi} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Owner Question */}
      <div className="px-4 pb-4 mt-auto">
        <div className={cn(
          'rounded-lg p-4 border border-border',
          config.bg
        )}>
          <div className="flex items-start gap-2 mb-3">
            <MessageCircle className={cn('h-4 w-4 mt-0.5', config.accent)} />
            <p className="text-sm font-medium text-foreground leading-tight">
              {column.ownerQuestion}
            </p>
          </div>
          
          {isExpanded ? (
            <div className="space-y-3">
              <Textarea
                placeholder="Type your response..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="min-h-[80px] bg-background/50 text-sm"
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsExpanded(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSubmit}
                  disabled={!answer.trim()}
                  className={cn('flex-1', config.button)}
                >
                  <Send className="h-3.5 w-3.5 mr-1" />
                  Submit
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(true)}
              className="w-full"
            >
              Answer this question
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
