import { Link } from '@tanstack/react-router';
import { QuizRow, useQuizzes } from '@/entities/quiz';
import { DeleteQuizButton } from '@/features/quiz-delete';
import { Alert, Button, Card, Spinner } from '@/shared/ui';

export function QuizListPage() {
  const { data: quizzes, isLoading, isError, error } = useQuizzes();

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Quizzes</h1>
          <p className="mt-1 text-muted">Click a quiz to view its questions.</p>
        </div>
        <Link to="/create" className="shrink-0">
          <Button className="w-full sm:w-auto">+ New quiz</Button>
        </Link>
      </div>

      {isLoading && <Spinner label="Loading quizzes…" />}

      {isError && <Alert tone="error">Failed to load quizzes: {(error as Error).message}</Alert>}

      {quizzes && quizzes.length === 0 && (
        <Card className="flex flex-col items-center gap-4 py-14 text-center">
          <p className="text-muted">No quizzes yet.</p>
          <Link to="/create">
            <Button>Create your first quiz</Button>
          </Link>
        </Card>
      )}

      {quizzes && quizzes.length > 0 && (
        <div className="space-y-3">
          {quizzes.map((quiz) => (
            <QuizRow key={quiz.id} quiz={quiz} actions={<DeleteQuizButton quiz={quiz} />} />
          ))}
        </div>
      )}
    </section>
  );
}
