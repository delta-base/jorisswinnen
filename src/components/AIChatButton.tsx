import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AIChatButtonProps {
  onClick: () => void;
  className?: string;
}

export const AIChatButton = ({ onClick, className }: AIChatButtonProps) => {
  return (
    <Button
      onClick={onClick}
      className={cn(
        'fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg',
        'bg-primary hover:bg-primary/90 text-primary-foreground',
        'transition-all duration-200 hover:scale-105',
        'animate-pulse hover:animate-none',
        className
      )}
      size="icon"
      aria-label="Ask AI"
    >
      <Sparkles className="h-6 w-6" />
    </Button>
  );
};
