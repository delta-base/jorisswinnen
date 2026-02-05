import { cn } from '@/lib/utils';
import { ScoreValue } from '@/types/performanceReview';
import { scoreColors } from '@/data/performanceReviewData';

interface ScoreSelectorProps {
  value: ScoreValue;
  onChange: (value: ScoreValue) => void;
  disabled?: boolean;
}

export const ScoreSelector = ({ value, onChange, disabled }: ScoreSelectorProps) => {
  const scores: (1 | 2 | 3 | 4 | 5)[] = [1, 2, 3, 4, 5];

  return (
    <div className="flex gap-1">
      {scores.map((score) => {
        const isSelected = value === score;
        const colors = scoreColors[score];
        
        return (
          <button
            key={score}
            type="button"
            disabled={disabled}
            onClick={() => onChange(isSelected ? null : score)}
            className={cn(
              'w-8 h-8 rounded-md text-sm font-semibold transition-all duration-200',
              'border-2 hover:scale-105',
              isSelected
                ? cn(colors.bg, colors.text, colors.border)
                : 'bg-muted/50 text-muted-foreground border-transparent hover:border-muted-foreground/30',
              disabled && 'opacity-50 cursor-not-allowed hover:scale-100'
            )}
          >
            {score}
          </button>
        );
      })}
    </div>
  );
};
