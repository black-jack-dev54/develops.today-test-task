export type QuestionType = 'boolean' | 'input' | 'checkbox';

export interface QuestionResponse {
  id: string;
  type: QuestionType;
  title: string;
  options?: string[];
  correctAnswers?: string[] | boolean | string;
}


export interface QuizDetailResponse {
  id: string;
  title: string;
  createdAt: string;
  questions: QuestionResponse[];
}


export interface QuizSummaryResponse {
  id: string;
  title: string;
  questionCount: number;
  createdAt: string;
}
