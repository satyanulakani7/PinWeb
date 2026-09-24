import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types.js';
import { logger } from '../logger.js';

/**
 * Global error handler.
 * Converts AppErrors to structured responses.
 * Never exposes stack traces or internal details to clients.
 */
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
      },
    });
    return;
  }

  // Log unexpected errors
  logger.error({ error: err.message, stack: err.stack }, 'Unhandled error');

  // Never expose internal error details
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Something went wrong. Please try again.',
    },
  });
}
