import { Request, Response, NextFunction } from 'express';
import * as authService from './auth.service.js';
import type { ApiResponse } from '../../shared/types/index.js';
import { LoginInput } from './auth.validator.js';

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const input = req.body as LoginInput;
    const result = await authService.login(input);
    const body: ApiResponse<typeof result> = {
      status: 'success',
      data: result,
    };
    res.status(200).json(body);
  } catch (err) {
    next(err);
  }
}
