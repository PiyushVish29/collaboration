import express from 'express';
import morgan from 'morgan';
import { env } from './config/env';
import logger from './utils/logger';
import { sendSuccess } from './utils/apiResponse';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './routes/authRoutes';
import projectRoutes from './routes/projectRoutes';
import taskRoutes from './routes/taskRoutes';
import commentRoutes from './routes/commentRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import searchRoutes from './routes/searchRoutes';
import activityRoutes from './routes/activityRoutes';
import { connectDatabase } from './config/database';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        name: string;
        email: string;
        role: string;
      };
    }
  }
}

const app = express();

app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.json(sendSuccess('Server is healthy'));
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/activities', activityRoutes);
app.use(errorHandler);

connectDatabase().then(() => {
  app.listen(env.port, () => {
    logger.info(`Server running on port ${env.port}`);
  });
});
