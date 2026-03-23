import { Request, Response, NextFunction } from 'express';
import { AppError, ValidationError } from '../errors/index.js';
import { config } from '../../config/index.js';
import type { ApiResponse } from '../types/index.js';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  // ValidationError must be checked before AppError (subclass)
  if (err instanceof ValidationError) {
    const body: ApiResponse = {
      status: 'error',
      message: err.message,
      errors: err.errors,
    };
    res.status(err.statusCode).json(body);
    return;
  }

  if (err instanceof AppError) {
    const body: ApiResponse = {
      status: 'error',
      message: err.message,
    };
    res.status(err.statusCode).json(body);
    return;
  }

  if (config.NODE_ENV !== 'production') {
    console.error(err);
  }

  const body: ApiResponse = {
    status: 'error',
    message: 'Internal server error',
  };
  res.status(500).json(body);
}
