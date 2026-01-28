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
  fullWidth?: boolean;
}

const colorConfig = {
  green: {
    border: 'border-t-status-green',
    headerBg: 'bg-status-green/10',
    accent: 'text-status-green',
    button: 'bg-status-green hover:bg-status-green/90 text-white',
    qaBg: 'bg-gradient-to-br from-status-green/15 to-status-green/5',
    qaShadow: 'shadow-[0_4px_20px_-4px_hsl(142_71%_40%_/_0.25)]',
    qaBorder: 'border-status-green/30',
  },
  blue: {
    border: 'border-t-primary',
    headerBg: 'bg-primary/10',
    accent: 'text-primary',
    button: 'bg-primary hover:bg-primary/90 text-white',
    qaBg: 'bg-gradient-to-br from-primary/15 to-primary/5',
    qaShadow: 'shadow-[0_4px_20px_-4px_hsl(217_91%_50%_/_0.25)]',
    qaBorder: 'border-primary/30',
  },
  amber: {
    border: 'border-t-status-amber',
    headerBg: 'bg-status-amber/10',
    accent: 'text-status-amber',
    button: 'bg-status-amber hover:bg-status-amber/90 text-white',
    qaBg: 'bg-gradient-to-br from-status-amber/15 to-status-amber/5',
    qaShadow: 'shadow-[0_4px_20px_-4px_hsl(38_92%_45%_/_0.25)]',
    qaBorder: 'border-status-amber/30',
  },
};

export const DashboardColumnCard = ({ column, onAnswerSubmit, fullWidth = false }: DashboardColumnCardProps) => {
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
      <div className={cn('px-5 py-4', config.headerBg)}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">{column.emoji}</span>
          <h2 className={cn('text-lg font-bold tracking-wide', config.accent)}>
            {column.title}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">{column.subtitle}</p>
      </div>

      {/* KPI Sections */}
      <div className={cn("flex-1 px-4 py-3 space-y-4", fullWidth && "px-6 py-4 space-y-6")}>
        {column.sections.map((section) => (
          <div key={section.title}>
            <h3 className={cn(
              "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3",
              fullWidth && "text-sm mb-3"
            )}>
              {section.title}
            </h3>
            {/* Table Header */}
            <div className={cn(
              "grid grid-cols-[1fr,80px,80px,40px] gap-2 px-3 pb-1 border-b border-border",
              fullWidth && "grid-cols-[1fr,100px,100px,60px] gap-4 pb-2"
            )}>
              <span className="text-xs text-muted-foreground">KPI</span>
              <span className="text-xs text-muted-foreground text-center">Target</span>
              <span className="text-xs text-muted-foreground text-center">Actual</span>
              <span className="text-xs text-muted-foreground text-center">Trend</span>
            </div>
            {/* KPI Rows */}
            <div className="divide-y divide-border/50">
              {section.kpis.map((kpi) => (
                <KPIRow key={kpi.id} kpi={kpi} fullWidth={fullWidth} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Owner Question - Enhanced CTA */}
      <div className="px-4 pb-4 mt-auto">
        <div className={cn(
          'rounded-xl p-5 border-2 transition-all duration-300',
          config.qaBg,
          config.qaShadow,
          config.qaBorder,
          !isExpanded && 'hover:scale-[1.02] cursor-pointer'
        )}
        onClick={() => !isExpanded && setIsExpanded(true)}
        >
          <div className="flex items-start gap-3 mb-4">
            <div className={cn(
              'p-2 rounded-lg',
              config.headerBg
            )}>
              <MessageCircle className={cn('h-5 w-5', config.accent)} />
            </div>
            <p className="text-sm font-semibold text-foreground leading-relaxed pt-1">
              {column.ownerQuestion}
            </p>
          </div>
          
          {isExpanded ? (
            <div className="space-y-4">
              <Textarea
                placeholder="Share your insights..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="min-h-[100px] bg-card text-sm border-border focus:ring-2 focus:ring-offset-2"
                autoFocus
              />
              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanded(false);
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSubmit();
                  }}
                  disabled={!answer.trim()}
                  className={cn('flex-1 font-semibold', config.button)}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Response
                </Button>
              </div>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(true);
              }}
              className={cn('w-full font-semibold py-5', config.button)}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Answer this question
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
