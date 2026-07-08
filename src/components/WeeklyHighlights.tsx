import { useMemo } from 'react';
import { Trophy, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardColumn } from '@/types/dashboard';
import { getTopHighlight, getWatchOutHighlight, WeeklyHighlight } from '@/data/weeklyHighlights';
import { cn } from '@/lib/utils';

interface WeeklyHighlightsProps {
  columns: DashboardColumn[];
  pillar?: 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance';
}

interface HighlightCardProps {
  highlight: WeeklyHighlight | null;
  type: 'top' | 'watchout';
}

const HighlightCard = ({ highlight, type }: HighlightCardProps) => {
  if (!highlight) return null;

  const isTop = type === 'top';
  
  return (
    <Card 
      className={cn(
        "animate-fade-in border-l-4 transition-all duration-300 hover:shadow-md",
        isTop ? "border-l-status-green" : "border-l-status-red"
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div 
            className={cn(
              "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center",
              isTop ? "bg-status-green/10" : "bg-status-red/10"
            )}
          >
            {isTop ? (
              <Trophy className="w-5 h-5 text-status-green" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-status-red" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <p className={cn(
              "text-xs font-medium uppercase tracking-wider mb-1",
              isTop ? "text-status-green" : "text-status-red"
            )}>
              {isTop ? "Top Project of the Week" : "Watch Out of the Week"}
            </p>
            
            <h4 className="font-semibold text-foreground truncate">
              {highlight.kpiName}
            </h4>
            
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {highlight.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const WeeklyHighlights = ({ columns, pillar }: WeeklyHighlightsProps) => {
  // Filter columns to only include the current pillar if specified
  const filteredColumns = useMemo(() => {
    if (!pillar) return columns;
    return columns.filter((col) => col.id === pillar);
  }, [columns, pillar]);

  const topHighlight = useMemo(() => getTopHighlight(filteredColumns), [filteredColumns]);
  const watchOutHighlight = useMemo(() => getWatchOutHighlight(filteredColumns), [filteredColumns]);

  // Don't render if no highlights available
  if (!topHighlight && !watchOutHighlight) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <HighlightCard highlight={topHighlight} type="top" />
      <HighlightCard highlight={watchOutHighlight} type="watchout" />
    </div>
  );
};
