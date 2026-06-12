import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-card border border-line bg-surface p-5 shadow-sm shadow-black/5 sm:p-6',
        className,
      )}
      {...props}
    />
  );
}
