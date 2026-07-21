import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { projectController } from '../controllers/projectController';

const router = Router();

router.post('/', authMiddleware, projectController.create);
router.get('/', authMiddleware, projectController.list);
router.get('/:id', authMiddleware, projectController.getById);
router.patch('/:id', authMiddleware, projectController.update);
router.delete('/:id', authMiddleware, projectController.destroy);

export default router;
