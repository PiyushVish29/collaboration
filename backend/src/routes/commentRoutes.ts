import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { commentController } from '../controllers/commentController';

const router = Router();

router.post('/', authMiddleware, commentController.create);
router.get('/task/:id', authMiddleware, commentController.listByTask);
router.delete('/:id', authMiddleware, commentController.delete);

export default router;
