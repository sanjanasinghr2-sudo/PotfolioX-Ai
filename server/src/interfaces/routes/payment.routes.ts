import { Router } from 'express';
import { createCheckoutSession, getSubscriptionStatus, simulateWebhookFulfillment, getInvoices } from '../controllers/payment.controller';
import { authenticate as requireAuth } from '../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.get('/status', getSubscriptionStatus);
router.post('/checkout', createCheckoutSession);
router.post('/webhook/simulate', simulateWebhookFulfillment);
router.get('/invoices', getInvoices);

export { router as paymentRoutes };
