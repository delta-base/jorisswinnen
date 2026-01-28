import { Check, AlertTriangle, X } from 'lucide-react';
import { RAGStatus } from '@/types/project';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: RAGStatus;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  pulse?: boolean;
}

const statusConfig = {
  green: {
    bg: 'bg-status-green',
    text: 'text-white',
    icon: Check,
    label: 'On Track',
  },
  amber: {
    bg: 'bg-status-amber',
    text: 'text-black',
    icon: AlertTriangle,
    label: 'At Risk',
  },
  red: {
    bg: 'bg-status-red',
    text: 'text-white',
    icon: X,
    label: 'Critical',
  },
};

export const StatusBadge = ({ status, size = 'md', showIcon = true, pulse = false }: StatusBadgeProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        config.bg,
        config.text,
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        pulse && status === 'red' && 'animate-pulse-critical'
      )}
    >
      {showIcon && <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} />}
      <span>{config.label}</span>
    </div>
  );
};
