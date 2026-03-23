import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../errors/index.js';

type ValidationTarget = 'body' | 'params' | 'query';

// Stores validated & coerced data from Zod parsing
const VALIDATED_KEY = Symbol('validated');

export function validate(schema: z.ZodType, target: ValidationTarget = 'body') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      next(new ValidationError(fieldErrors as Record<string, string[]>));
      return;
    }
    if (target === 'body') {
      req.body = result.data;
    } else {
      // Express 5: req.query and req.params are read-only getters.
      // Store validated data in a separate property.
      (req as any)[VALIDATED_KEY] = {
        ...((req as any)[VALIDATED_KEY] ?? {}),
        [target]: result.data,
      };
    }
    next();
  };
}

/** Retrieve Zod-validated & coerced query from the request. */
export function validatedQuery<T>(req: Request): T {
  return ((req as any)[VALIDATED_KEY]?.query ?? req.query) as T;
}

/** Retrieve Zod-validated params from the request. */
export function validatedParams<T>(req: Request): T {
  return ((req as any)[VALIDATED_KEY]?.params ?? req.params) as T;
}
