import { Request, Response, NextFunction } from 'express';
import { getHealthStatus } from './health.service.js';
import type { ApiResponse } from '../../shared/types/index.js';
import type { HealthStatus } from './health.service.js';

export async function healthCheck(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const health = await getHealthStatus();
    const statusCode = health.status === 'ok' ? 200 : 503;

    const body: ApiResponse<HealthStatus> = {
      status: health.status === 'ok' ? 'success' : 'error',
      data: health,
    };

    res.status(statusCode).json(body);
  } catch (err) {
    next(err);
  }
}
