import { createFileRoute } from '@tanstack/react-router';
import { CreateQuizPage } from '@/pages/create-quiz';

export const Route = createFileRoute('/create')({
  component: CreateQuizPage,
});
