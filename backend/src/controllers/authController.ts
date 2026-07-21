import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../services/authService';
import { sendSuccess } from '../utils/apiResponse';

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['admin', 'member']).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const authController = {
  signup: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = signupSchema.parse(req.body);
      const result = await authService.register(data);
      res.status(201).json(sendSuccess('User registered successfully', result));
    } catch (error) {
      next(error);
    }
  },

  login: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = loginSchema.parse(req.body);
      const result = await authService.login(data);
      res.json(sendSuccess('Login successful', result));
    } catch (error) {
      next(error);
    }
  },

  me: (req: Request, res: Response) => {
    res.json(sendSuccess('Authenticated user', req.user));
  },

  admin: (_req: Request, res: Response) => {
    res.json(sendSuccess('Admin access granted'));
  },
};
