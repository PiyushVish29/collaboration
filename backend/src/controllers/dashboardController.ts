import { NextFunction, Request, Response } from 'express';
import { dashboardService } from '../services/dashboardService';
import { sendSuccess } from '../utils/apiResponse';

const getUserId = (req: Request) => {
  if (!req.user?.id) {
    const error: any = new Error('Unauthorized');
    error.statusCode = 401;
    throw error;
  }

  return req.user.id;
};

export const dashboardController = {
  overview: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await dashboardService.getOverview(getUserId(req));
      res.json(sendSuccess('Dashboard overview retrieved successfully', result));
    } catch (error) {
      next(error);
    }
  },
};
