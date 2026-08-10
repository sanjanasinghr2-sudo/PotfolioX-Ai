import { Router } from 'express';
import { suggestContent, recommendDesign } from '../controllers/generation.controller';
import { authenticate as requireAuth } from '../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/:resumeId/suggest', suggestContent);
router.post('/:resumeId/design-recommendations', recommendDesign);

export { router as generationRoutes };
