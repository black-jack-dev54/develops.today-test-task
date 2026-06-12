import { ERROR_MESSAGES } from '@/shared/constants';

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'HttpError';
  }

  static notFound(message: string = ERROR_MESSAGES.NOT_FOUND) {
    return new HttpError(404, message);
  }

  static badRequest(message: string = ERROR_MESSAGES.BAD_REQUEST, details?: unknown) {
    return new HttpError(400, message, details);
  }
}
