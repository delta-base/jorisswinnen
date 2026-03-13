import { useState } from 'react';
import { MessageCircle, Send, RotateCcw, HelpCircle } from 'lucide-react';
import { KPISection, DashboardColumn } from '@/types/dashboard';
import { KPIRow } from './KPIRow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { InlineAIResponse } from './InlineAIResponse';
import { useOwnerQA } from '@/hooks/useOwnerQA';
import { healthScoreQuestions, PillarType } from '@/data/audienceQuestions';
import { cn } from '@/lib/utils';

interface DashboardColumnCardProps {
  column: DashboardColumn;
  allColumns: DashboardColumn[];
  onAnswerSubmit?: (columnId: string, answer: string) => void;
  fullWidth?: boolean;
}

const colorConfig = {
  purple: {
    border: 'border-t-status-purple',
    headerBg: 'bg-status-purple/10',
    accent: 'text-status-purple',
    button: 'bg-status-purple hover:bg-status-purple/90 text-white',
    qaBg: 'bg-gradient-to-br from-status-purple/15 to-status-purple/5',
    qaShadow: 'shadow-[0_4px_20px_-4px_hsl(270_50%_45%_/_0.25)]',
    qaBorder: 'border-status-purple/30',
  },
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
    border: 'border-t-status-blue',
    headerBg: 'bg-status-blue/10',
    accent: 'text-status-blue',
    button: 'bg-status-blue hover:bg-status-blue/90 text-white',
    qaBg: 'bg-gradient-to-br from-status-blue/15 to-status-blue/5',
    qaShadow: 'shadow-[0_4px_20px_-4px_hsl(217_91%_50%_/_0.25)]',
    qaBorder: 'border-status-blue/30',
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
  rose: {
    border: 'border-t-status-rose',
    headerBg: 'bg-status-rose/10',
    accent: 'text-status-rose',
    button: 'bg-status-rose hover:bg-status-rose/90 text-white',
    qaBg: 'bg-gradient-to-br from-status-rose/15 to-status-rose/5',
    qaShadow: 'shadow-[0_4px_20px_-4px_hsl(340_65%_50%_/_0.25)]',
    qaBorder: 'border-status-rose/30',
  },
};

export const DashboardColumnCard = ({ column, allColumns, onAnswerSubmit, fullWidth = false }: DashboardColumnCardProps) => {
  const [answer, setAnswer] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const config = colorConfig[column.color];

  const { 
    messages, 
    isLoading, 
    streamingContent, 
    sendAnswer, 
    reset, 
    hasConversation 
  } = useOwnerQA({ column, allColumns });

  const handleSubmit = () => {
    if (answer.trim()) {
      sendAnswer(answer.trim());
      onAnswerSubmit?.(column.id, answer);
      setAnswer('');
    }
  };

  const handleFollowUp = () => {
    if (followUp.trim()) {
      sendAnswer(followUp.trim());
      setFollowUp('');
    }
  };

  const handleReset = () => {
    reset();
    setIsExpanded(false);
    setAnswer('');
    setFollowUp('');
  };

  const latestUserMessage = messages.filter(m => m.role === 'user').pop();
  const latestAssistantMessage = messages.filter(m => m.role === 'assistant').pop();
  const displayContent = streamingContent || latestAssistantMessage?.content || '';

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
        {column.sections.map((section, index) => (
          <div key={section.title} className={cn(index > 0 && (fullWidth ? "mt-8" : "mt-6"))}>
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
                <KPIRow key={kpi.id} kpi={kpi} fullWidth={fullWidth} pillarColor={column.color} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Owner Question - Enhanced with inline AI Q&A */}
      <div className="px-4 pb-4 mt-auto">
        <div className={cn(
          'rounded-xl p-5 border-2 transition-all duration-300',
          config.qaBg,
          config.qaShadow,
          config.qaBorder,
          !isExpanded && !hasConversation && 'hover:scale-[1.02] cursor-pointer'
        )}
        onClick={() => !isExpanded && !hasConversation && setIsExpanded(true)}
        >
          {/* Question Header */}
          <div className="flex items-start gap-3 mb-4">
            <div className={cn('p-2 rounded-lg', config.headerBg)}>
              <MessageCircle className={cn('h-5 w-5', config.accent)} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground leading-relaxed pt-1">
                {column.ownerQuestion}
              </p>
            </div>
            {hasConversation && (
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  handleReset();
                }}
                className="h-8 w-8 p-0"
                title="Start over"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            )}
          </div>
          
          {/* Conversation Thread */}
          {hasConversation && (
            <div className="space-y-3 mb-4">
              {/* Latest User Answer */}
              {latestUserMessage && (
                <div className="bg-card/50 rounded-lg p-3 border border-border/50">
                  <p className="text-xs text-muted-foreground mb-1">Your answer:</p>
                  <p className="text-sm text-foreground">{latestUserMessage.content}</p>
                </div>
              )}
              
              {/* AI Response */}
              <InlineAIResponse 
                content={displayContent}
                isLoading={isLoading}
                color={column.color}
                questionContext={latestUserMessage?.content}
              />
              
              {/* Follow-up Input */}
              {!isLoading && displayContent && (
                <div className="flex gap-2 mt-3">
                  <Input
                    placeholder="Ask a follow-up question..."
                    value={followUp}
                    onChange={(e) => setFollowUp(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleFollowUp()}
                    className="flex-1 h-9 text-sm"
                  />
                  <Button
                    size="sm"
                    onClick={handleFollowUp}
                    disabled={!followUp.trim()}
                    className={cn('h-9 px-3', config.button)}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Initial Answer Input */}
          {isExpanded && !hasConversation && (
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
                  disabled={!answer.trim() || isLoading}
                  className={cn('flex-1 font-semibold', config.button)}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Response
                </Button>
              </div>
            </div>
          )}
          
          {/* Initial CTA Buttons */}
          {!isExpanded && !hasConversation && (
            <div className="space-y-2">
              {/* Explain Health Score Quick Action */}
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  const pillarMap: Record<string, PillarType> = {
                    purple: 'project',
                    green: 'flow',
                    blue: 'maturity', 
                    amber: 'value',
                    rose: 'sales'
                  };
                  const pillar = pillarMap[column.color];
                  sendAnswer(healthScoreQuestions[pillar]);
                }}
                className={cn('w-full py-4 border-2', config.qaBorder)}
              >
                <HelpCircle className={cn('h-4 w-4 mr-2', config.accent)} />
                Explain my health score
              </Button>
              
              {/* Answer Question Button */}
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
