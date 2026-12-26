import { Router } from 'express';
import { getAdminStats, getAdminUsers } from '../controllers/admin.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.get('/stats', getAdminStats);
router.get('/users', getAdminUsers);

export default router;
