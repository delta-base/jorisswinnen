import ReactMarkdown from 'react-markdown';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';
import { ShareButtons } from '@/components/ShareButtons';

interface InlineAIResponseProps {
  content: string;
  isLoading: boolean;
  color: 'purple' | 'green' | 'blue' | 'amber' | 'rose' | 'emerald';
  questionContext?: string;
}

const colorConfig = {
  purple: {
    bg: 'bg-status-purple/5',
    border: 'border-status-purple/20',
    accent: 'text-status-purple',
    iconBg: 'bg-status-purple/10',
  },
  green: {
    bg: 'bg-status-green/5',
    border: 'border-status-green/20',
    accent: 'text-status-green',
    iconBg: 'bg-status-green/10',
  },
  blue: {
    bg: 'bg-status-blue/5',
    border: 'border-status-blue/20',
    accent: 'text-status-blue',
    iconBg: 'bg-status-blue/10',
  },
  amber: {
    bg: 'bg-status-amber/5',
    border: 'border-status-amber/20',
    accent: 'text-status-amber',
    iconBg: 'bg-status-amber/10',
  },
  rose: {
    bg: 'bg-status-rose/5',
    border: 'border-status-rose/20',
    accent: 'text-status-rose',
    iconBg: 'bg-status-rose/10',
  },
  emerald: {
    bg: 'bg-status-emerald/5',
    border: 'border-status-emerald/20',
    accent: 'text-status-emerald',
    iconBg: 'bg-status-emerald/10',
  },
};

export const InlineAIResponse = ({ content, isLoading, color, questionContext }: InlineAIResponseProps) => {
  const config = colorConfig[color];

  const pillarLabels: Record<string, string> = {
    purple: 'PROJECT',
    green: 'FLOW',
    blue: 'MATURITY',
    amber: 'VALUE',
    rose: 'SALES',
    emerald: 'FINANCE',
  };

  const getShareContent = () => {
    const pillar = pillarLabels[color];
    return questionContext 
      ? `${pillar} Insight\n\nQ: ${questionContext}\n\nA: ${content}`
      : `${pillar} Insight\n\n${content}`;
  };

  if (isLoading && !content) {
    return (
      <div className={cn('rounded-lg border p-4 mt-3', config.bg, config.border)}>
        <div className="flex items-start gap-3">
          <div className={cn('p-1.5 rounded-md shrink-0', config.iconBg)}>
            <Sparkles className={cn('h-4 w-4 animate-pulse', config.accent)} />
          </div>
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </div>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className={cn('rounded-lg border p-4 mt-3', config.bg, config.border)}>
      <div className="flex items-start gap-3">
        <div className={cn('p-1.5 rounded-md shrink-0', config.iconBg)}>
          <Sparkles className={cn('h-4 w-4', config.accent)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="prose prose-sm prose-slate dark:prose-invert max-w-none">
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="text-sm text-foreground/90 mb-2 last:mb-0">{children}</p>,
                strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                ul: ({ children }) => <ul className="text-sm list-disc list-inside space-y-1 mt-2">{children}</ul>,
                li: ({ children }) => <li className="text-foreground/80">{children}</li>,
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
          {/* Share buttons */}
          <ShareButtons 
            content={getShareContent()} 
            title={`${pillarLabels[color]} Health Insight`}
            className="mt-3 pt-3 border-t border-border/50"
          />
        </div>
      </div>
    </div>
  );
};
