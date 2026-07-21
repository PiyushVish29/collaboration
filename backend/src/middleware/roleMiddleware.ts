import { Request, Response, NextFunction } from 'express';

export const requireRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;

    if (!userRole || !roles.includes(userRole)) {
      const error: any = new Error('Forbidden');
      error.statusCode = 403;
      return next(error);
    }

    next();
  };
};
