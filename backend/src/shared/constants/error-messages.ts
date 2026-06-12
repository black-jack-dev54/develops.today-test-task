/**
 * Centralized human-readable error messages, so the text lives in one place
 * instead of being scattered as string literals across controllers/middleware.
 */
export const ERROR_MESSAGES = {
  /** Generic 404 (e.g. Prisma record not found / HttpError default). */
  NOT_FOUND: 'Resource not found',
  /** Unmatched route (Express fallthrough). */
  ROUTE_NOT_FOUND: 'Not Found',
  /** Quiz does not exist. */
  QUIZ_NOT_FOUND: 'Quiz not found',
  /** Generic 400. */
  BAD_REQUEST: 'Bad request',
  /** Request payload failed schema validation. */
  VALIDATION_FAILED: 'Validation failed',
  /** Unhandled 500. */
  INTERNAL: 'Internal Server Error',
} as const;

export type ErrorMessage = (typeof ERROR_MESSAGES)[keyof typeof ERROR_MESSAGES];
