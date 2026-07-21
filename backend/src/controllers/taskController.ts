import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { taskService } from '../services/taskService';
import { sendSuccess } from '../utils/apiResponse';

const taskCreateSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    description: z.string().trim().max(4000).optional().nullable(),
    projectId: z.string().min(1),
    assigneeId: z.string().min(1).optional().nullable(),
    status: z.enum(['backlog', 'todo', 'in_progress', 'review', 'done']).optional(),
    priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
    dueDate: z.string().datetime({ offset: true }).optional().nullable(),
  })
  .strict();

const taskUpdateSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    description: z.string().trim().max(4000).optional().nullable(),
    projectId: z.string().min(1).optional(),
    assigneeId: z.string().min(1).optional().nullable(),
    status: z.enum(['backlog', 'todo', 'in_progress', 'review', 'done']).optional(),
    priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
    dueDate: z.string().datetime({ offset: true }).optional().nullable(),
  })
  .partial()
  .strict();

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

export const taskController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = taskCreateSchema.parse(req.body);
      const result = await taskService.create(getUserId(req), data);
      res.status(201).json(sendSuccess('Task created successfully', result));
    } catch (error) {
      next(error);
    }
  },

  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const projectId = req.query.projectId as string | undefined;
      const status = req.query.status as string | undefined;
      const priority = req.query.priority as string | undefined;
      const assigneeId = req.query.assigneeId as string | undefined;
      const search = req.query.search as string | undefined;
      const sortBy = (req.query.sortBy as string | undefined) ?? 'createdAt';
      const sortOrder = (req.query.sortOrder as string | undefined) === 'asc' ? 1 : -1;

      const result = await taskService.list(getUserId(req), {
        page: Number.isFinite(page) ? page : 1,
        limit: Number.isFinite(limit) ? limit : 10,
        projectId,
        status,
        priority,
        assigneeId,
        search,
        sortBy,
        sortOrder,
      });

      res.json(sendSuccess('Tasks retrieved successfully', result));
    } catch (error) {
      next(error);
    }
  },

  getById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await taskService.getById(getRouteParamId(req), getUserId(req), req.user?.role);
      res.json(sendSuccess('Task retrieved successfully', result));
    } catch (error) {
      next(error);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = taskUpdateSchema.parse(req.body);
      const result = await taskService.update(getRouteParamId(req), getUserId(req), req.user?.role, data);
      res.json(sendSuccess('Task updated successfully', result));
    } catch (error) {
      next(error);
    }
  },

  destroy: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await taskService.delete(getRouteParamId(req), getUserId(req), req.user?.role);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  },
};
