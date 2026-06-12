import { Link } from '@tanstack/react-router';
import { QuestionView, useQuiz } from '@/entities/quiz';
import { Alert, Button, Spinner } from '@/shared/ui';

export function QuizDetailPage({ quizId }: { quizId: string }) {
  const { data: quiz, isLoading, isError, error } = useQuiz(quizId);

  if (isLoading) {
    return <Spinner label="Loading quiz…" />;
  }

  if (isError) {
    return (
      <section className="space-y-4">
        <Alert tone="error">{(error as Error).message}</Alert>
        <Link to="/quizzes">
          <Button variant="outline">← Back to quizzes</Button>
        </Link>
      </section>
    );
  }

  if (!quiz) return null;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{quiz.title}</h1>
          <p className="mt-1 text-muted">
            {quiz.questions.length} {quiz.questions.length === 1 ? 'question' : 'questions'} ·
            read-only
          </p>
        </div>
        <Link to="/quizzes" className="shrink-0">
          <Button variant="outline">← Back</Button>
        </Link>
      </div>

      <div className="space-y-3">
        {quiz.questions.map((question, index) => (
          <QuestionView key={question.id} question={question} index={index} />
        ))}
      </div>
    </section>
  );
}
