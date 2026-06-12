import type { QuestionType } from '@/entities/quiz';
import { Button } from '@/shared/ui';
import { useQuizFormStore } from '../model/quiz-form-store';


export function AddQuestionButton({ type, label }: { type: QuestionType; label: string }) {
  const addQuestion = useQuizFormStore((s) => s.addQuestion);

  return (
    <Button variant="outline" size="sm" onClick={() => addQuestion(type)}>
      + {label}
    </Button>
  );
}
