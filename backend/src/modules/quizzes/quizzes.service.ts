import type { Prisma } from '@prisma/client';
import { ERROR_MESSAGES } from '@/shared/constants';
import { prisma } from '@/shared/db/prisma';
import { HttpError } from '@/shared/utils/http-error';
import type { CreateQuizDto } from './quizzes.dto';
import { toQuestionCreateInput, toQuestionResponse } from './quizzes.mapper';
import type { QuizDetailResponse, QuizSummaryResponse } from './quizzes.types';


const QUIZ_DETAIL_INCLUDE = {
  questions: {
    orderBy: { position: 'asc' },
    include: {
      type: true,
      options: { orderBy: { position: 'asc' } },
    },
  },
} satisfies Prisma.QuizInclude;

type QuizWithRelations = Prisma.QuizGetPayload<{ include: typeof QUIZ_DETAIL_INCLUDE }>;


class QuizzesService {
  public async create(dto: CreateQuizDto): Promise<QuizDetailResponse> {
    const quiz = await prisma.quiz.create({
      data: {
        title: dto.title,
        questions: {
          create: dto.questions.map((question, index) => toQuestionCreateInput(question, index)),
        },
      },
      include: QUIZ_DETAIL_INCLUDE,
    });

    return this.toDetail(quiz);
  }

  public async list(): Promise<QuizSummaryResponse[]> {
    const quizzes = await prisma.quiz.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        createdAt: true,
        _count: { select: { questions: true } },
      },
    });

    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      questionCount: quiz._count.questions,
      createdAt: quiz.createdAt.toISOString(),
    }));
  }

  public async getById(id: string): Promise<QuizDetailResponse> {
    const quiz = await prisma.quiz.findUnique({
      where: { id },
      include: QUIZ_DETAIL_INCLUDE,
    });

    if (!quiz) {
      throw HttpError.notFound(ERROR_MESSAGES.QUIZ_NOT_FOUND);
    }

    return this.toDetail(quiz);
  }

  public async remove(id: string): Promise<void> {
    // delete throws P2025 when the record is missing — translated to 404 by the
    // central error handler.
    await prisma.quiz.delete({ where: { id } });
  }

  /** Build the detail response from a fully-loaded quiz aggregate. */
  private toDetail(quiz: QuizWithRelations): QuizDetailResponse {
    return {
      id: quiz.id,
      title: quiz.title,
      createdAt: quiz.createdAt.toISOString(),
      questions: quiz.questions.map(toQuestionResponse),
    };
  }
}

export const quizzesService = new QuizzesService();
