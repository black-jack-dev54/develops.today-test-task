import { z } from 'zod';


const booleanQuestionSchema = z.object({
  type: z.literal('boolean'),
  title: z.string().trim().min(1, 'Question title is required'),
  correctAnswers: z.boolean().optional(),
});

const inputQuestionSchema = z.object({
  type: z.literal('input'),
  title: z.string().trim().min(1, 'Question title is required'),
  correctAnswers: z.string().trim().min(1).optional(),
});

const checkboxQuestionSchema = z.object({
  type: z.literal('checkbox'),
  title: z.string().trim().min(1, 'Question title is required'),
  options: z.array(z.string().trim().min(1)).min(2, 'Provide at least two options'),
  correctAnswers: z.array(z.string().trim().min(1)).optional(),
});

export const questionSchema = z
  .discriminatedUnion('type', [
    booleanQuestionSchema,
    inputQuestionSchema,
    checkboxQuestionSchema,
  ])
  .superRefine((question, ctx) => {
    if (
      question.type === 'checkbox' &&
      question.correctAnswers &&
      !question.correctAnswers.every((answer) => question.options.includes(answer))
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'correctAnswers must be a subset of options',
        path: ['correctAnswers'],
      });
    }
  });

export const createQuizSchema = z.object({
  title: z.string().trim().min(1, 'Quiz title is required').max(200),
  questions: z.array(questionSchema).min(1, 'A quiz needs at least one question'),
});

export const quizIdParamsSchema = z.object({
  id: z.string().min(1),
});

export type CreateQuizDto = z.infer<typeof createQuizSchema>;
export type QuestionDto = z.infer<typeof questionSchema>;
