import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/shared/lib/cn';

const DURATION = 350;
const CLOSE_THRESHOLD = 90;

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}


export function BottomSheet({ open, onClose, title, children }: BottomSheetProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    setVisible(false);
    const timer = setTimeout(() => setMounted(false), DURATION);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0]?.clientY ?? null;
    setDragging(true);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (startY.current == null) return;
    const delta = (e.touches[0]?.clientY ?? 0) - startY.current;
    setDragY(Math.max(0, delta));
  };
  const handleTouchEnd = () => {
    if (dragY > CLOSE_THRESHOLD) {
      onClose();
    }
    setDragY(0);
    setDragging(false);
    startY.current = null;
  };

  return createPortal(
    <div className="fixed inset-0 z-50 sm:hidden">
      
      <div
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-out',
          visible ? 'opacity-100' : 'opacity-0',
        )}
      />

     
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{ transform: visible ? `translateY(${dragY}px)` : 'translateY(100%)' }}
        className={cn(
          'absolute inset-x-0 bottom-0 flex max-h-[85dvh] transform-gpu flex-col rounded-t-2xl border-t border-line bg-surface will-change-transform',
          'pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_40px_rgba(0,0,0,0.35)]',
          
          !dragging && 'transition-transform duration-350 ease-[cubic-bezier(0.32,0.72,0,1)]',
        )}
      >
        
        <div
          className="flex shrink-0 cursor-grab touch-none justify-center pb-1 pt-3"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="h-1.5 w-10 rounded-full bg-muted/40" />
        </div>

        <div className="flex shrink-0 items-center justify-between px-5 pb-2 pt-1">
          <h3 className="text-base font-bold">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-elevated hover:text-ink"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-3 pb-2">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
