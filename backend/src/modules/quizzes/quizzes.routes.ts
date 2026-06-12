import { Router } from 'express';
import { ROUTES } from '@/shared/constants';
import { validate } from '@/shared/middleware/validate';
import { quizzesController } from './quizzes.controller';
import { createQuizSchema, quizIdParamsSchema } from './quizzes.dto';

const { QUIZZES } = ROUTES;

export const quizzesRouter = Router();

quizzesRouter.post(
  QUIZZES.CREATE, 
  validate(createQuizSchema), 
  quizzesController.create
);
quizzesRouter.get(
  QUIZZES.GET_ALL, 
  quizzesController.list
);
quizzesRouter.get(
  `/${QUIZZES.GET_BY_ID}`,
  validate(quizIdParamsSchema, 'params'),
  quizzesController.getById,
);
quizzesRouter.delete(
  `/${QUIZZES.DELETE_BY_ID}`,
  validate(quizIdParamsSchema, 'params'),
  quizzesController.remove,
);
