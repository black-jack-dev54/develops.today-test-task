import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[0.95rem] text-ink ' +
        'placeholder:text-muted/70 transition-colors hover:border-muted/50 ' +
        'focus:border-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30',
      className,
    )}
    {...props}
  />
));

Input.displayName = 'Input';
