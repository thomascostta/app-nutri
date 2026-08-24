import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { loadEnv } from '../config/env';
import { UnauthorizedError } from '../utils/errors';

export type AuthPayload = {
  sub: string;
  email: string;
};

declare global {
  namespace Express {
    interface Request {
      auth?: AuthPayload;
    }
  }
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing bearer token');
    }
    const token = header.slice(7);
    const { JWT_SECRET } = loadEnv();
    const payload = jwt.verify(token, JWT_SECRET) as AuthPayload;
    if (!payload.sub || !payload.email) {
      throw new UnauthorizedError('Invalid token payload');
    }
    req.auth = { sub: payload.sub, email: payload.email };
    next();
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      next(err);
      return;
    }
    next(new UnauthorizedError('Invalid or expired token'));
  }
}
