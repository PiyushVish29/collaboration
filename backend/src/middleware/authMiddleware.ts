import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { authService } from '../services/authService';

interface JwtPayload {
  sub: string;
  role: string;
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    const error: any = new Error('Unauthorized');
    error.statusCode = 401;
    return next(error);
  }

  const token = header.split(' ')[1];

  try {
    const payload = jwt.verify(token, env.jwtSecret) as JwtPayload;
    const user = authService.findById(payload.sub);

    if (!user) {
      const error: any = new Error('Unauthorized');
      error.statusCode = 401;
      return next(error);
    }

    req.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    next();
  } catch {
    const error: any = new Error('Invalid or expired token');
    error.statusCode = 401;
    next(error);
  }
};
