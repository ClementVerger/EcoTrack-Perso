import { Request, Response } from 'express';
import type { ApiResponse } from '../types/index.js';

export function notFoundHandler(_req: Request, res: Response): void {
  const body: ApiResponse = {
    status: 'error',
    message: 'Route not found',
  };
  res.status(404).json(body);
}
