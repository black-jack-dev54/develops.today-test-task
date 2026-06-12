import type { DraftQuestion } from './quiz-form-store';

export function validateQuizForm(state: { title: string; questions: DraftQuestion[] }): string | null {
  if (!state.title.trim()) return 'Quiz title is required.';
  if (state.questions.length === 0) return 'Add at least one question.';

  for (const [i, q] of state.questions.entries()) {
    if (!q.title.trim()) return `Question ${i + 1} needs a title.`;
    if (q.type === 'checkbox') {
      const filled = q.options.filter((o) => o.value.trim());
      if (filled.length < 2) return `Question ${i + 1} needs at least two options.`;
    }
  }
  return null;
}
