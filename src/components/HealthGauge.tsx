import { useEffect, useState } from 'react';

interface HealthGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const sizeConfig = {
  sm: { width: 80, strokeWidth: 6, fontSize: 'text-lg' },
  md: { width: 140, strokeWidth: 8, fontSize: 'text-3xl' },
  lg: { width: 200, strokeWidth: 10, fontSize: 'text-5xl' },
};

export const HealthGauge = ({ score, size = 'lg', showLabel = true }: HealthGaugeProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const config = sizeConfig[size];
  const radius = (config.width - config.strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  const getColor = () => {
    if (score >= 70) return 'hsl(142, 71%, 45%)';
    if (score >= 45) return 'hsl(38, 92%, 50%)';
    return 'hsl(0, 84%, 60%)';
  };

  const getGradientId = `gauge-gradient-${size}`;

  return (
    <div className="relative flex flex-col items-center">
      <svg width={config.width} height={config.width} className="transform -rotate-90">
        <defs>
          <linearGradient id={getGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(217, 91%, 60%)" />
            <stop offset="100%" stopColor={getColor()} />
          </linearGradient>
        </defs>
        {/* Background ring */}
        <circle
          cx={config.width / 2}
          cy={config.width / 2}
          r={radius}
          fill="none"
          stroke="hsl(217, 33%, 17%)"
          strokeWidth={config.strokeWidth}
        />
        {/* Animated progress ring */}
        <circle
          cx={config.width / 2}
          cy={config.width / 2}
          r={radius}
          fill="none"
          stroke={`url(#${getGradientId})`}
          strokeWidth={config.strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
          style={{
            filter: `drop-shadow(0 0 8px ${getColor()}80)`,
          }}
        />
      </svg>
      {/* Score display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`${config.fontSize} font-bold font-mono-data`} style={{ color: getColor() }}>
          {Math.round(animatedScore)}
        </span>
        {showLabel && size === 'lg' && (
          <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
            Health Index
          </span>
        )}
      </div>
    </div>
  );
};
