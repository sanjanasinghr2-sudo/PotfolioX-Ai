import { Router } from 'express';
import { authenticate as requireAuth } from '../middleware/auth.middleware';
import { handleChat } from '../controllers/chatbot.controller';

const router = Router();

// This route can be public because it represents the public portfolio assistant
router.post('/:portfolioId/ask', handleChat);

export { router as chatbotRoutes };
