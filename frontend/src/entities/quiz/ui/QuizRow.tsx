import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { Badge } from '@/shared/ui';
import type { QuizSummary } from '../model/types';

export function QuizRow({ quiz, actions }: { quiz: QuizSummary; actions?: ReactNode }) {
  return (
    <Link
      to="/quizzes/$id"
      params={{ id: quiz.id }}
      className="group flex items-center justify-between gap-4 rounded-card border border-line bg-surface px-5 py-4 transition-colors hover:border-brand-500 sm:px-6 sm:py-5"
    >
      <div className="flex min-w-0 items-center gap-4">
        <span className="hidden h-10 w-1.5 shrink-0 rounded-full bg-brand-500/70 transition-colors group-hover:bg-brand-500 sm:block" />
        <div className="min-w-0 space-y-1">
          <div className="truncate text-base font-bold sm:text-lg">{quiz.title}</div>
          <Badge tone="brand">
            {quiz.questionCount} {quiz.questionCount === 1 ? 'question' : 'questions'}
          </Badge>
        </div>
      </div>
      {actions}
    </Link>
  );
}
