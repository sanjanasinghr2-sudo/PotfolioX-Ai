import { Request, Response } from 'express';
import { asyncHandler as catchAsync } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { ApiError as AppError } from '../../utils/ApiError';
import { Resume } from '../../domain/models/Resume';
import { generateContentWithGemini, GenerationType, recommendDesignWithGemini } from '../../application/services/generation.service';

export const suggestContent = catchAsync(async (req: Request, res: Response) => {
  const { type, context } = req.body;
  const resumeId = req.params.resumeId;

  if (!type) {
    throw new AppError(400, 'Generation type is required.');
  }

  const resume = await Resume.findOne({ _id: resumeId, user: (req.user as any)?.id });

  if (!resume || !resume.parsedData) {
    throw new AppError(404, 'Resume not found or not parsed yet.');
  }

  const generatedContent = await generateContentWithGemini(type as GenerationType, resume.parsedData, context);

  res.status(200).json(ApiResponse.success('Content generated successfully', { suggestion: generatedContent }));
});

export const recommendDesign = catchAsync(async (req: Request, res: Response) => {
  const resumeId = req.params.resumeId;
  let resume;

  if (resumeId && resumeId !== 'default') {
    resume = await Resume.findOne({ _id: resumeId, user: (req.user as any)?.id });
  } else {
    // Fallback to finding their active resume
    resume = await Resume.findOne({ user: (req.user as any)?.id, status: 'active' });
  }

  if (!resume || !resume.parsedData) {
    throw new AppError(404, 'No parsed active resume found to base recommendations on.');
  }

  const recommendations = await recommendDesignWithGemini(resume.parsedData);

  res.status(200).json(ApiResponse.success('Design recommended successfully', { recommendations }));
});
