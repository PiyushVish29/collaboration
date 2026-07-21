import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { dashboardController } from '../controllers/dashboardController';

const router = Router();

router.get('/overview', authMiddleware, dashboardController.overview);

export default router;
