import { useMutation, useQueryClient } from '@tanstack/react-query';
import { quizKeys, quizzesApi, type CreateQuizPayload } from '@/entities/quiz';

export function useCreateQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateQuizPayload) => quizzesApi.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: quizKeys.all });
    },
  });
}
