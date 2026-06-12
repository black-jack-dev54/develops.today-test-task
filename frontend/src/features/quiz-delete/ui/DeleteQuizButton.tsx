import type { QuizSummary } from '@/entities/quiz';
import { Button } from '@/shared/ui';
import { useDeleteQuiz } from '../api/use-delete-quiz';


export function DeleteQuizButton({ quiz }: { quiz: QuizSummary }) {
  const deleteQuiz = useDeleteQuiz();

  const handleDelete = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (window.confirm(`Delete "${quiz.title}"?`)) {
      deleteQuiz.mutate(quiz.id);
    }
  };

  return (
    <Button variant="danger" size="sm" onClick={handleDelete} disabled={deleteQuiz.isPending}>
      Delete
    </Button>
  );
}
