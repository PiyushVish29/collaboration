import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { taskController } from '../controllers/taskController';

const router = Router();

router.post('/', authMiddleware, taskController.create);
router.get('/', authMiddleware, taskController.list);
router.get('/:id', authMiddleware, taskController.getById);
router.patch('/:id', authMiddleware, taskController.update);
router.delete('/:id', authMiddleware, taskController.destroy);

export default router;
