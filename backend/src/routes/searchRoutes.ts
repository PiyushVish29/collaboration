import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { searchController } from '../controllers/searchController';

const router = Router();

router.get('/', authMiddleware, searchController.search);

export default router;
