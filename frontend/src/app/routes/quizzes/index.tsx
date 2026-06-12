import { createFileRoute } from '@tanstack/react-router';
import { QuizListPage } from '@/pages/quiz-list';

export const Route = createFileRoute('/quizzes/')({
  component: QuizListPage,
});
