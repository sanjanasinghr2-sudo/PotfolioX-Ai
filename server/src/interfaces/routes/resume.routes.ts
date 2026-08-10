import { Router } from 'express';
import { uploadResume, getResumes, deleteResume, parseResume, saveParsedResume, analyzeResume } from '../controllers/resume.controller';
import { authenticate as requireAuth } from '../middleware/auth.middleware';
import { uploadResume as uploadMiddleware } from '../../config/cloudinary';

const router = Router();

router.use(requireAuth);

router.post('/upload', uploadMiddleware.single('file'), uploadResume);
router.get('/', getResumes);
router.delete('/:id', deleteResume);
router.post('/:id/parse', parseResume);
router.put('/:id/parse', saveParsedResume);
router.post('/:id/analyze', analyzeResume);

export { router as resumeRoutes };
