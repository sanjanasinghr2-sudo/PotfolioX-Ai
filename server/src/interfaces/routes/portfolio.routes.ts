import { Router } from 'express';
import { getMyPortfolio, savePortfolio, getPortfolioSEO, getPortfolioSitemap, getPortfolioRobots } from '../controllers/portfolio.controller';
import { authenticate as requireAuth } from '../middleware/auth.middleware';

const router = Router();

// Public SEO routes (No auth required)
router.get('/:slug/seo', getPortfolioSEO);
router.get('/:slug/sitemap.xml', getPortfolioSitemap);
router.get('/:slug/robots.txt', getPortfolioRobots);

// Protected routes
router.use(requireAuth);
router.get('/me', getMyPortfolio);
router.put('/me', savePortfolio);

export { router as portfolioRoutes };
