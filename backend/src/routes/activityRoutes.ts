import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { activityController } from '../controllers/activityController';

const router = Router();

router.get('/', authMiddleware, activityController.list);

export default router;
