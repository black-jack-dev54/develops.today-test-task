import type { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { ERROR_MESSAGES } from '@/shared/constants';
import { HttpError } from '@/shared/utils/http-error';

export const notFoundHandler = (req: Request, res: Response) => {
  res
    .status(404)
    .json({ error: ERROR_MESSAGES.ROUTE_NOT_FOUND, message: `Cannot ${req.method} ${req.path}` });
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
 
  _next: NextFunction,
) => {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({ error: err.message, details: err.details });
    return;
  }

 
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
    res.status(404).json({ error: ERROR_MESSAGES.NOT_FOUND });
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json({ error: ERROR_MESSAGES.INTERNAL });
};
