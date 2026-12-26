import { Request, Response } from 'express';
import User from '../../domain/models/User';
import { Portfolio } from '../../domain/models/Portfolio';
import { Resume } from '../../domain/models/Resume';
import { Subscription } from '../../domain/models/Subscription';
import { asyncHandler as catchAsync } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';

export const getAdminStats = catchAsync(async (_req: Request, res: Response) => {
  const [totalUsers, totalPortfolios, totalResumes, activeSubscriptions] = await Promise.all([
    User.countDocuments(),
    Portfolio.countDocuments(),
    Resume.countDocuments(),
    Subscription.countDocuments({ status: 'active' }),
  ]);

  const stats = {
    totalUsers,
    totalPortfolios,
    totalResumes,
    activeSubscriptions,
    uptime: process.uptime(),
    nodeVersion: process.version,
    memoryUsage: process.memoryUsage(),
  };

  res.status(200).json(ApiResponse.success('Admin stats fetched', { stats }));
});

export const getAdminUsers = catchAsync(async (_req: Request, res: Response) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 }).limit(50);
  res.status(200).json(ApiResponse.success('Admin users fetched', { users }));
});
