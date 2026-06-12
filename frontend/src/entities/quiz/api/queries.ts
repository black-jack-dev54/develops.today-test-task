import { useQuery } from '@tanstack/react-query';
import { quizzesApi } from './quizzes-api';

export const quizKeys = {
  all: ['quizzes'] as const,
  detail: (id: string) => ['quizzes', id] as const,
};

export function useQuizzes() {
  return useQuery({
    queryKey: quizKeys.all,
    queryFn: quizzesApi.list,
  });
}

export function useQuiz(id: string) {
  return useQuery({
    queryKey: quizKeys.detail(id),
    queryFn: () => quizzesApi.getById(id),
  });
}
