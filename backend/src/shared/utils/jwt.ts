import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

export function signJwt(payload: object, options?: jwt.SignOptions): string {
  return jwt.sign(payload, JWT_SECRET, options);
}
