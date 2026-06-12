import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

type Tone = 'error' | 'info';

const tones: Record<Tone, string> = {
  error: 'border-red-500/50 bg-red-500/10 text-red-600 dark:text-red-300',
  info: 'border-brand-500/50 bg-brand-500/10 text-brand-700 dark:text-brand-200',
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
}

export function Alert({ tone = 'info', className, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn('rounded-xl border px-4 py-3 text-sm', tones[tone], className)}
      {...props}
    />
  );
}
