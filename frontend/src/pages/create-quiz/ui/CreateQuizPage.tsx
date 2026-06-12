import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import {
  AddQuestionButton,
  QuestionEditor,
  toCreatePayload,
  useCreateQuiz,
  useQuizFormStore,
  validateQuizForm,
} from '@/features/quiz-create';
import { Alert, Button, Card, Input, Label } from '@/shared/ui';

export function CreateQuizPage() {
  const navigate = useNavigate();
  const createQuiz = useCreateQuiz();
  const { title, questions, setTitle } = useQuizFormStore();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const state = useQuizFormStore.getState();
    const validationError = validateQuizForm(state);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);

    createQuiz.mutate(toCreatePayload(state), {
      onSuccess: (quiz) => {
        state.reset();
        void navigate({ to: '/quizzes/$id', params: { id: quiz.id } });
      },
      onError: (err) => setError((err as Error).message),
    });
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Create a quiz</h1>
        <p className="mt-1 text-muted">Add a title and as many questions as you need.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Alert tone="error">{error}</Alert>}

        <Card>
          <Label htmlFor="quiz-title">Quiz title</Label>
          <Input
            id="quiz-title"
            value={title}
            placeholder="e.g. General Knowledge"
            onChange={(e) => setTitle(e.target.value)}
          />
        </Card>

        {questions.map((question, index) => (
          <QuestionEditor
            key={question.key}
            question={question}
            index={index}
            canRemove={questions.length > 1}
          />
        ))}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-muted">Add question:</span>
          <AddQuestionButton type="boolean" label="True / False" />
          <AddQuestionButton type="input" label="Text" />
          <AddQuestionButton type="checkbox" label="Multiple choice" />
        </div>

        <div className="border-t border-line pt-4">
          <Button type="submit" size="lg" disabled={createQuiz.isPending}>
            {createQuiz.isPending ? 'Saving…' : 'Create quiz'}
          </Button>
        </div>
      </form>
    </section>
  );
}
