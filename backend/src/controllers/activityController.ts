import { NextFunction, Request, Response } from 'express';
import { activityService } from '../services/activityService';
import { sendSuccess } from '../utils/apiResponse';

const getUserId = (req: Request) => {
  if (!req.user?.id) {
    const error: any = new Error('Unauthorized');
    error.statusCode = 401;
    throw error;
  }

  return req.user.id;
};

export const activityController = {
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const limit = Number(req.query.limit ?? 20);
      const result = await activityService.listForUser(getUserId(req), Number.isFinite(limit) ? limit : 20);
      res.json(sendSuccess('Activities retrieved successfully', result));
    } catch (error) {
      next(error);
    }
  },
};
