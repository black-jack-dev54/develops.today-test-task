import { request } from '@/shared/api';
import type { CreateQuizPayload, QuizDetail, QuizSummary } from '../model/types';

export const quizzesApi = {
  list: () => request<QuizSummary[]>('/quizzes'),
  getById: (id: string) => request<QuizDetail>(`/quizzes/${id}`),
  create: (payload: CreateQuizPayload) => request<QuizDetail>('/quizzes', { method: 'POST', body: JSON.stringify(payload) }),
  remove: (id: string) => request<void>(`/quizzes/${id}`, { method: 'DELETE' }),
};
