import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { askPortfolioChatbot } from '../../application/services/chatbot.service';

export const handleChat = asyncHandler(async (req: Request, res: Response) => {
  const portfolioId = Array.isArray(req.params.portfolioId) ? req.params.portfolioId[0] : req.params.portfolioId;
  const { message } = req.body;

  if (!message) {
    return res.status(400).json(ApiResponse.error('Message is required'));
  }

  const { reply, references } = await askPortfolioChatbot(portfolioId, message);

  res.status(200).json(ApiResponse.success('Message processed', { reply, references }));
});
