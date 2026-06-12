export type QuestionType = 'boolean' | 'input' | 'checkbox';

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  options?: string[];
  correctAnswers?: string[] | boolean | string;
}

export interface QuizDetail {
  id: string;
  title: string;
  createdAt: string;
  questions: Question[];
}

export interface QuizSummary {
  id: string;
  title: string;
  questionCount: number;
  createdAt: string;
}

export type NewQuestion =
  | { type: 'boolean'; title: string; correctAnswers?: boolean }
  | { type: 'input'; title: string; correctAnswers?: string }
  | { type: 'checkbox'; title: string; options: string[]; correctAnswers?: string[] };

export interface CreateQuizPayload {
  title: string;
  questions: NewQuestion[];
}
