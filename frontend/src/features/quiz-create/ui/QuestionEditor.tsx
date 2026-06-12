import { Button, Card, Checkbox, Input, Label, Select, type SelectOption } from '@/shared/ui';
import type { QuestionType } from '@/entities/quiz';
import { type DraftQuestion, useQuizFormStore } from '../model/quiz-form-store';

const TYPE_OPTIONS: SelectOption<QuestionType>[] = [
  { value: 'boolean', label: 'True / False' },
  { value: 'input', label: 'Text answer' },
  { value: 'checkbox', label: 'Multiple choice' },
];

const BOOLEAN_OPTIONS: SelectOption[] = [
  { value: 'true', label: 'True' },
  { value: 'false', label: 'False' },
];


export function QuestionEditor({
  question,
  index,
  canRemove,
}: {
  question: DraftQuestion;
  index: number;
  canRemove: boolean;
}) {
  const { patchQuestion, removeQuestion, addOption, removeOption, patchOption } = useQuizFormStore();

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">
          <span className="text-brand-500">Q{index + 1}</span>
        </h3>
        {canRemove && (
          <Button variant="danger" size="sm" onClick={() => removeQuestion(question.key)}>
            Remove
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex-1">
          <Label htmlFor={`title-${question.key}`}>Question</Label>
          <Input
            id={`title-${question.key}`}
            value={question.title}
            placeholder="Enter the question text"
            onChange={(e) => patchQuestion(question.key, { title: e.target.value })}
          />
        </div>
        <div className="sm:w-52">
          <Label htmlFor={`type-${question.key}`}>Type</Label>
          <Select<QuestionType>
            id={`type-${question.key}`}
            value={question.type}
            options={TYPE_OPTIONS}
            title="Question type"
            onChange={(type) => patchQuestion(question.key, { type })}
          />
        </div>
      </div>

      {question.type === 'boolean' && (
        <div className="sm:w-52">
          <Label htmlFor={`bool-${question.key}`}>Correct answer</Label>
          <Select
            id={`bool-${question.key}`}
            value={question.booleanAnswer ? 'true' : 'false'}
            options={BOOLEAN_OPTIONS}
            title="Correct answer"
            onChange={(v) => patchQuestion(question.key, { booleanAnswer: v === 'true' })}
          />
        </div>
      )}

      {question.type === 'input' && (
        <div>
          <Label htmlFor={`input-${question.key}`}>Expected answer (optional)</Label>
          <Input
            id={`input-${question.key}`}
            value={question.inputAnswer}
            placeholder="e.g. Paris"
            onChange={(e) => patchQuestion(question.key, { inputAnswer: e.target.value })}
          />
        </div>
      )}

      {question.type === 'checkbox' && (
        <div className="space-y-2">
          <Label>Options (tick the correct ones)</Label>
          {question.options.map((option) => (
            <div key={option.key} className="flex items-center gap-3">
              <Checkbox
                checked={option.correct}
                title="Mark as correct"
                onChange={(correct) => patchOption(question.key, option.key, { correct })}
              />
              <Input
                value={option.value}
                placeholder="Option text"
                onChange={(e) => patchOption(question.key, option.key, { value: e.target.value })}
              />
              <Button
                variant="ghost"
                size="sm"
                disabled={question.options.length <= 2}
                onClick={() => removeOption(question.key, option.key)}
                aria-label="Remove option"
              >
                ✕
              </Button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => addOption(question.key)}>
            + Add option
          </Button>
        </div>
      )}
    </Card>
  );
}
