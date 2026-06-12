import { v4 as uid } from 'uuid';
import { create } from 'zustand';
import type { CreateQuizPayload, NewQuestion, QuestionType } from '@/entities/quiz';

export interface DraftOption {
  key: string;
  value: string;
  correct: boolean;
}

export interface DraftQuestion {
  key: string;
  type: QuestionType;
  title: string;
  booleanAnswer: boolean;
  inputAnswer: string;
  options: DraftOption[];
}

interface QuizFormState {
  title: string;
  questions: DraftQuestion[];
  setTitle: (title: string) => void;
  addQuestion: (type: QuestionType) => void;
  removeQuestion: (key: string) => void;
  patchQuestion: (key: string, patch: Partial<Omit<DraftQuestion, 'key'>>) => void;
  addOption: (questionKey: string) => void;
  removeOption: (questionKey: string, optionKey: string) => void;
  patchOption: (questionKey: string, optionKey: string, patch: Partial<Omit<DraftOption, 'key'>>) => void;
  reset: () => void;
}

const makeQuestion = (type: QuestionType): DraftQuestion => ({
  key: uid(),
  type,
  title: '',
  booleanAnswer: true,
  inputAnswer: '',
  options:
    type === 'checkbox'
      ? [
          { key: uid(), value: '', correct: false },
          { key: uid(), value: '', correct: false },
        ]
      : [],
});

export const useQuizFormStore = create<QuizFormState>((set) => ({
  title: '',
  questions: [makeQuestion('boolean')],

  setTitle: (title) => set({ title }),

  addQuestion: (type) =>
    set((state) => ({ questions: [...state.questions, makeQuestion(type)] })),

  removeQuestion: (key) =>
    set((state) => ({ questions: state.questions.filter((q) => q.key !== key) })),

  patchQuestion: (key, patch) =>
    set((state) => ({
      questions: state.questions.map((q) => {
        if (q.key !== key) return q;
        const next = { ...q, ...patch };
       
        if (patch.type === 'checkbox' && next.options.length === 0) {
          next.options = [
            { key: uid(), value: '', correct: false },
            { key: uid(), value: '', correct: false },
          ];
        }
        return next;
      }),
    })),

  addOption: (questionKey) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.key === questionKey
          ? { ...q, options: [...q.options, { key: uid(), value: '', correct: false }] }
          : q,
      ),
    })),

  removeOption: (questionKey, optionKey) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.key === questionKey
          ? { ...q, options: q.options.filter((o) => o.key !== optionKey) }
          : q,
      ),
    })),

  patchOption: (questionKey, optionKey, patch) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.key === questionKey
          ? {
              ...q,
              options: q.options.map((o) => (o.key === optionKey ? { ...o, ...patch } : o)),
            }
          : q,
      ),
    })),

  reset: () => set({ title: '', questions: [makeQuestion('boolean')] }),
}));

export function toCreatePayload(state: Pick<QuizFormState, 'title' | 'questions'>): CreateQuizPayload {
  const questions: NewQuestion[] = state.questions.map((q) => {
    switch (q.type) {
      case 'boolean':
        return { type: 'boolean', title: q.title.trim(), correctAnswers: q.booleanAnswer };
      case 'input':
        return {
          type: 'input',
          title: q.title.trim(),
          correctAnswers: q.inputAnswer.trim() || undefined,
        };
      case 'checkbox': {
        const options = q.options.map((o) => o.value.trim()).filter(Boolean);
        const correctAnswers = q.options
          .filter((o) => o.correct && o.value.trim())
          .map((o) => o.value.trim());
        return {
          type: 'checkbox',
          title: q.title.trim(),
          options,
          correctAnswers: correctAnswers.length ? correctAnswers : undefined,
        };
      }
    }
  });

  return { title: state.title.trim(), questions };
}
