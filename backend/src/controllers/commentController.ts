import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { commentService } from '../services/commentService';
import { sendSuccess } from '../utils/apiResponse';

const commentCreateSchema = z.object({
  content: z.string().trim().min(1).max(4000),
  taskId: z.string().min(1),
}).strict();

const getUserId = (req: Request) => {
  if (!req.user?.id) {
    const error: any = new Error('Unauthorized');
    error.statusCode = 401;
    throw error;
  }

  return req.user.id;
};

const getRouteParamId = (req: Request) => {
  const id = req.params.id;
  return Array.isArray(id) ? id[0] : id;
};

export const commentController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = commentCreateSchema.parse(req.body);
      const result = await commentService.create(getUserId(req), data);
      res.status(201).json(sendSuccess('Comment created successfully', result));
    } catch (error) {
      next(error);
    }
  },

  listByTask: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await commentService.listByTask(getRouteParamId(req), getUserId(req), req.user?.role);
      res.json(sendSuccess('Comments retrieved successfully', result));
    } catch (error) {
      next(error);
    }
  },

  delete: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await commentService.delete(getRouteParamId(req), getUserId(req), req.user?.role);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  },
};
