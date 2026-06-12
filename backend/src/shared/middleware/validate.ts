import type { NextFunction, Request, Response } from 'express';
import {
  ZodError,
  type ZodTypeAny,
  type z
} from 'zod';
import { ERROR_MESSAGES } from '@/shared/constants';
import { HttpError } from '@/shared/utils/http-error';

type Source = 'body' | 'params' | 'query';


export const validate =
  <T extends ZodTypeAny>(schema: T, source: Source = 'body') =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[source]) as z.infer<T>;
      Object.assign(req[source] as object, parsed);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(HttpError.badRequest(ERROR_MESSAGES.VALIDATION_FAILED, error.flatten()));
        return;
      }
      next(error);
    }
  };
