import { Request, Response } from 'express';
import { Portfolio } from '../../domain/models/Portfolio';
import { asyncHandler as catchAsync } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { ApiError as AppError } from '../../utils/ApiError';
import { seoService } from '../../application/services/seo.service';

export const getMyPortfolio = catchAsync(async (req: Request, res: Response) => {
  let portfolio = await Portfolio.findOne({ user: (req.user as any)?.id });

  if (!portfolio) {
    // Create a default empty portfolio if one doesn't exist
    portfolio = await Portfolio.create({
      user: (req.user as any)?.id,
      slug: `user-${(req.user as any)?.id}-${Date.now()}`,
      theme: {
        preset: 'Developer',
        primaryColor: '#6366f1',
        fontFamily: 'Inter',
        backgroundColor: '#0f0f13',
        buttonStyle: 'rounded',
      },
      sections: [
        { id: 'hero-1', type: 'Hero', isVisible: true, order: 0, content: { title: 'Hi, I am a Developer', subtitle: 'Welcome to my portfolio.' } },
        { id: 'about-1', type: 'About', isVisible: true, order: 1, content: { description: 'I build things for the web.' } },
      ],
    });
  }

  res.status(200).json(ApiResponse.success('Portfolio fetched', { portfolio }));
});

export const savePortfolio = catchAsync(async (req: Request, res: Response) => {
  const { theme, sections, isPublished } = req.body;

  const portfolio = await Portfolio.findOneAndUpdate(
    { user: (req.user as any)?.id },
    { theme, sections, isPublished },
    { new: true, runValidators: true }
  );

  if (!portfolio) {
    throw new AppError(404, 'Portfolio not found');
  }

  res.status(200).json(ApiResponse.success('Portfolio auto-saved', { portfolio }));
});

// --- SEO ENDPOINTS ---

export const getPortfolioSEO = catchAsync(async (req: Request, res: Response) => {
  const portfolio = await Portfolio.findOne({ slug: req.params.slug });
  if (!portfolio) throw new AppError(404, 'Portfolio not found');

  const seoData = {
    metaTags: seoService.generateMetaTags(portfolio),
    openGraph: seoService.generateOpenGraph(portfolio),
    structuredData: seoService.generateStructuredData(portfolio),
    seoScore: seoService.calculateSEOScore(portfolio)
  };

  res.status(200).json(ApiResponse.success('SEO data generated successfully', { seo: seoData }));
});

export const getPortfolioSitemap = catchAsync(async (req: Request, res: Response) => {
  const portfolio = await Portfolio.findOne({ slug: req.params.slug });
  if (!portfolio) throw new AppError(404, 'Portfolio not found');

  const sitemap = seoService.generateSitemap(portfolio);
  res.header('Content-Type', 'application/xml');
  res.header('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
  res.status(200).send(sitemap);
});

export const getPortfolioRobots = catchAsync(async (req: Request, res: Response) => {
  const portfolio = await Portfolio.findOne({ slug: req.params.slug });
  if (!portfolio) throw new AppError(404, 'Portfolio not found');

  const robots = seoService.generateRobotsTxt(portfolio);
  res.header('Content-Type', 'text/plain');
  res.header('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
  res.status(200).send(robots);
});
