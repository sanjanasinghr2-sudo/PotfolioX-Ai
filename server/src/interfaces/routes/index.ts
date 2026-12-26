import { Router } from 'express';
import authRoutes from './auth.routes';
import { resumeRoutes } from './resume.routes';
import { generationRoutes } from './generation.routes';
import { portfolioRoutes } from './portfolio.routes';
import { chatbotRoutes } from './chatbot.routes';
import { paymentRoutes } from './payment.routes';
import adminRoutes from './admin.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/resumes', resumeRoutes);
router.use('/generate', generationRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/chatbot', chatbotRoutes);
router.use('/payments', paymentRoutes);
router.use('/admin', adminRoutes);

// Health check
router.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'PortfoliX AI API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export default router;
