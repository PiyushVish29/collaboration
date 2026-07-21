import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { projectService } from '../services/projectService';
import { sendSuccess } from '../utils/apiResponse';

const projectCreateSchema = z
  .object({
    name: z.string().trim().min(1).max(120),
    description: z.string().trim().max(2000).optional().nullable(),
    visibility: z.enum(['private', 'team', 'public']).optional(),
    status: z.enum(['planning', 'active', 'on_hold', 'completed']).optional(),
    color: z.string().trim().max(30).optional().nullable(),
  })
  .strict();

const projectUpdateSchema = z
  .object({
    name: z.string().trim().min(1).max(120).optional(),
    description: z.string().trim().max(2000).optional().nullable(),
    visibility: z.enum(['private', 'team', 'public']).optional(),
    status: z.enum(['planning', 'active', 'on_hold', 'completed']).optional(),
    color: z.string().trim().max(30).optional().nullable(),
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

export const projectController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = projectCreateSchema.parse(req.body);
      const result = await projectService.create(getUserId(req), data);
      res.status(201).json(sendSuccess('Project created successfully', result));
    } catch (error) {
      next(error);
    }
  },

  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const status = req.query.status as string | undefined;
      const visibility = req.query.visibility as string | undefined;
      const sortBy = (req.query.sortBy as string | undefined) ?? 'createdAt';
      const sortOrder = (req.query.sortOrder as string | undefined) === 'asc' ? 1 : -1;

      const result = await projectService.list(getUserId(req), {
        page: Number.isFinite(page) ? page : 1,
        limit: Number.isFinite(limit) ? limit : 10,
        status,
        visibility,
        sortBy,
        sortOrder,
      });

      res.json(sendSuccess('Projects retrieved successfully', result));
    } catch (error) {
      next(error);
    }
  },

  getById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await projectService.getById(getRouteParamId(req), getUserId(req), req.user?.role);
      res.json(sendSuccess('Project retrieved successfully', result));
    } catch (error) {
      next(error);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = projectUpdateSchema.parse(req.body);
      const result = await projectService.update(getRouteParamId(req), getUserId(req), req.user?.role, data);
      res.json(sendSuccess('Project updated successfully', result));
    } catch (error) {
      next(error);
    }
  },

  destroy: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await projectService.delete(getRouteParamId(req), getUserId(req), req.user?.role);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  },
};
