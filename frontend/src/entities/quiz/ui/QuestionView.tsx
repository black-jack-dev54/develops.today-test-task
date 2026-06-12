import { Badge, Card } from '@/shared/ui';
import { cn } from '@/shared/lib/cn';
import type { Question } from '../model/types';

const TYPE_LABEL: Record<Question['type'], string> = {
  boolean: 'True / False',
  input: 'Text answer',
  checkbox: 'Multiple choice',
};

export function QuestionView({ question, index }: { question: Question; index: number }) {
  return (
    <Card className="space-y-3">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-bold sm:text-lg">
          <span className="text-brand-500">{index + 1}.</span> {question.title}
        </h3>
        <Badge tone="brand">{TYPE_LABEL[question.type]}</Badge>
      </div>
      <AnswerView question={question} />
    </Card>
  );
}

function AnswerView({ question }: { question: Question }) {
  switch (question.type) {
    case 'boolean': {
      const answer = question.correctAnswers as boolean | undefined;
      return (
        <p className="text-sm text-muted">
          Correct answer:{' '}
          <span className="font-semibold text-ink">
            {answer === undefined ? '—' : answer ? 'True' : 'False'}
          </span>
        </p>
      );
    }
    case 'input': {
      const answer = question.correctAnswers as string | undefined;
      return (
        <p className="text-sm text-muted">
          Expected answer: <span className="font-semibold text-ink">{answer || '—'}</span>
        </p>
      );
    }
    case 'checkbox': {
      const correct = new Set((question.correctAnswers as string[] | undefined) ?? []);
      return (
        <div className="flex flex-wrap gap-2">
          {(question.options ?? []).map((option) => {
            const isCorrect = correct.has(option);
            return (
              <span
                key={option}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm',
                  isCorrect
                    ? 'bg-brand-500/15 font-semibold text-brand-600 dark:text-brand-300'
                    : 'bg-elevated text-muted',
                )}
              >
                {isCorrect && '✓'} {option}
              </span>
            );
          })}
        </div>
      );
    }
  }
}
