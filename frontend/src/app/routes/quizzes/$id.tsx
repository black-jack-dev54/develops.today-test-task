import { createFileRoute } from '@tanstack/react-router';
import { QuizDetailPage } from '@/pages/quiz-detail';

export const Route = createFileRoute('/quizzes/$id')({
  component: QuizDetail,
});

function QuizDetail() {
  const { id } = Route.useParams();
  return <QuizDetailPage quizId={id} />;
}
