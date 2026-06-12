import type {
  Option as OptionRow,
  Prisma,
  Question as QuestionRow,
  QuestionType as QuestionTypeRow,
} from '@prisma/client';
import type { QuestionDto } from './quizzes.dto';
import type { QuestionResponse, QuestionType } from './quizzes.types';

type QuestionWithRelations = QuestionRow & { type: QuestionTypeRow; options: OptionRow[] };


export const toQuestionCreateInput = (
  question: QuestionDto,
  position: number,
): Prisma.QuestionCreateWithoutQuizInput => {

  const base = {
    title: question.title,
    position,
    type: { connect: { name: question.type } },
  };

  switch (question.type) {
    case 'boolean':
      return { ...base, correctBoolean: question.correctAnswers ?? null };

    case 'input':
      return { ...base, correctText: question.correctAnswers ?? null };

    case 'checkbox': {
      const correct = new Set(question.correctAnswers ?? []);
      return {
        ...base,
        options: {
          create: question.options.map((text, index) => ({
            text,
            isCorrect: correct.has(text),
            position: index,
          })),
        },
      };
    }
  }
};

/** Convert a stored Question row into the API response shape. */
export const toQuestionResponse = (row: QuestionWithRelations): QuestionResponse => {
  const type = row.type.name as QuestionType;

  switch (type) {
    case 'boolean':
      return { id: row.id, type, title: row.title, correctAnswers: row.correctBoolean ?? undefined };

    case 'input':
      return { id: row.id, type, title: row.title, correctAnswers: row.correctText ?? undefined };

    case 'checkbox': {
      const ordered = [...row.options].sort((a, b) => a.position - b.position);
      return {
        id: row.id,
        type,
        title: row.title,
        options: ordered.map((option) => option.text),
        correctAnswers: ordered.filter((option) => option.isCorrect).map((option) => option.text),
      };
    }
  }
};
