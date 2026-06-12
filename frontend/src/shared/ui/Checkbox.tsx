import { cn } from '@/shared/lib/cn';

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  title?: string;
  className?: string;
}

export function Checkbox({ checked, onChange, label, title, className }: CheckboxProps) {
  return (
    <label className={cn('inline-flex cursor-pointer items-center gap-2 select-none', className)}>
      <span className="relative inline-flex h-5 w-5 items-center justify-center" title={title}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <span
          className={cn(
            'h-5 w-5 rounded-md border transition-colors',
            'border-line bg-canvas',
            'peer-checked:border-brand-500 peer-checked:bg-brand-500',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/45',
          )}
        />
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100"
        >
          <path
            d="M3.5 8.5l3 3 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {label && <span className="text-sm text-ink">{label}</span>}
    </label>
  );
}
