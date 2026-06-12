import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

type Tone = 'neutral' | 'brand' | 'success';

const tones: Record<Tone, string> = {
  neutral: 'bg-elevated text-muted',
  brand: 'bg-brand-500/15 text-brand-600 dark:text-brand-300',
  success: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
