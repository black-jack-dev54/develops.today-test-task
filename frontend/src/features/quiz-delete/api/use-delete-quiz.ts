import { useMutation, useQueryClient } from '@tanstack/react-query';
import { quizKeys, quizzesApi, type QuizSummary } from '@/entities/quiz';


export function useDeleteQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => quizzesApi.remove(id),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: quizKeys.all });
      const previous = queryClient.getQueryData<QuizSummary[]>(quizKeys.all);
      queryClient.setQueryData<QuizSummary[]>(quizKeys.all, (old) =>
        (old ?? []).filter((quiz) => quiz.id !== id),
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      
      if (context?.previous) {
        queryClient.setQueryData(quizKeys.all, context.previous);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: quizKeys.all });
    },
  });
}
