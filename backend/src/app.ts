import cors from 'cors';
import express, { type Express } from 'express';
import { quizzesRouter } from '@/modules/quizzes';
import { ROUTES } from '@/shared/constants';
import { errorHandler, notFoundHandler } from '@/shared/middleware/error-handler';

export const createApp = (): Express => {
  const app = express();

  app.use(cors({}));
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use(`/${ROUTES.QUIZZES._ROOT}`, quizzesRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
