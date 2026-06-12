import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/shared/lib/cn';
import { useMediaQuery } from '@/shared/lib/use-media-query';
import { BottomSheet } from './BottomSheet';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> {
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  /** Heading shown in the mobile sheet. Defaults to the placeholder. */
  title?: string;
  id?: string;
  className?: string;
}

export function Select<T extends string = string>({
  value,
  options,
  onChange,
  placeholder = 'Select…',
  title,
  id,
  className,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open || !isDesktop) return;
    const handleClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, isDesktop]);

  useEffect(() => {
    if (!open) return;
    const index = options.findIndex((option) => option.value === value);
    setHighlight(index >= 0 ? index : 0);
  }, [open, value, options]);

  const select = (next: T) => {
    onChange(next);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!open) {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (!isDesktop) return; 

    switch (event.key) {
      case 'Escape':
        setOpen(false);
        break;
      case 'ArrowDown':
        event.preventDefault();
        setHighlight((index) => Math.min(index + 1, options.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setHighlight((index) => Math.max(index - 1, 0));
        break;
      case 'Enter': {
        event.preventDefault();
        const option = options[highlight];
        if (option) select(option.value);
        break;
      }
    }
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[0.95rem] transition-colors',
          'border-line bg-canvas text-ink hover:border-muted/50',
          open && 'border-brand-500 ring-2 ring-brand-500/30',
        )}
      >
        <span className={cn(!selected && 'text-muted')}>
          {selected ? selected.label : placeholder}
        </span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className={cn(
            'h-4 w-4 shrink-0 text-muted transition-transform',
            open && isDesktop && 'rotate-180',
          )}
        >
          <path
            d="M6 8l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && isDesktop && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-1.5 max-h-60 w-full overflow-auto rounded-xl border border-line bg-surface p-1 shadow-xl shadow-black/20"
        >
          {options.map((option, index) => (
            <OptionRow
              key={option.value}
              label={option.label}
              selected={option.value === value}
              active={index === highlight}
              onMouseEnter={() => setHighlight(index)}
              onClick={() => select(option.value)}
            />
          ))}
        </ul>
      )}

      <BottomSheet
        open={open && !isDesktop}
        onClose={() => setOpen(false)}
        title={title ?? placeholder}
      >
        <ul role="listbox" className="space-y-1">
          {options.map((option) => (
            <OptionRow
              key={option.value}
              label={option.label}
              selected={option.value === value}
              size="lg"
              onClick={() => select(option.value)}
            />
          ))}
        </ul>
      </BottomSheet>
    </div>
  );
}

function OptionRow({
  label,
  selected,
  active = false,
  size = 'md',
  onClick,
  onMouseEnter,
}: {
  label: string;
  selected: boolean;
  active?: boolean;
  size?: 'md' | 'lg';
  onClick: () => void;
  onMouseEnter?: () => void;
}) {
  return (
    <li
      role="option"
      aria-selected={selected}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      className={cn(
        'flex cursor-pointer items-center justify-between rounded-lg text-[0.95rem] transition-colors',
        size === 'lg' ? 'px-4 py-3 text-base' : 'px-3 py-2',
        active ? 'bg-brand-500/15 text-ink' : 'text-ink/80',
        selected && 'bg-brand-500/10 font-semibold text-brand-600 dark:text-brand-300',
      )}
    >
      <span>{label}</span>
      {selected && (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="h-4 w-4 text-brand-600 dark:text-brand-300"
        >
          <path
            d="M3.5 8.5l3 3 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </li>
  );
}
