import type { NextFunction, Request, Response } from 'express';
import type { CreateQuizDto } from './quizzes.dto';
import { quizzesService } from './quizzes.service';

type IdParams = { id: string };


class QuizzesController {
  public async create(
    req: Request<unknown, unknown, CreateQuizDto>,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const quiz = await quizzesService.create(req.body);
      res.status(201).json(quiz);
    } catch (error) {
      next(error);
    }
  }

  public async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const quizzes = await quizzesService.list();
      res.json(quizzes);
    } catch (error) {
      next(error);
    }
  }

  public async getById(req: Request<IdParams>, res: Response, next: NextFunction) {
    try {
      const quiz = await quizzesService.getById(req.params.id);
      res.json(quiz);
    } catch (error) {
      next(error);
    }
  }

  public async remove(req: Request<IdParams>, res: Response, next: NextFunction) {
    try {
      await quizzesService.remove(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export const quizzesController = new QuizzesController();
