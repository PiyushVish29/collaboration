import { NextFunction, Request, Response } from 'express';
import { searchService } from '../services/searchService';
import { sendSuccess } from '../utils/apiResponse';

const getUserId = (req: Request) => {
  if (!req.user?.id) {
    const error: any = new Error('Unauthorized');
    error.statusCode = 401;
    throw error;
  }

  return req.user.id;
};

export const searchController = {
  search: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const q = req.query.q as string | undefined;
      const scope = (req.query.scope as 'projects' | 'tasks' | 'all' | undefined) ?? 'all';

      if (!q) {
        const error: any = new Error('Search query is required');
        error.statusCode = 400;
        throw error;
      }

      const result = await searchService.search(getUserId(req), q, scope);
      res.json(sendSuccess('Search completed successfully', result));
    } catch (error) {
      next(error);
    }
  },
};
