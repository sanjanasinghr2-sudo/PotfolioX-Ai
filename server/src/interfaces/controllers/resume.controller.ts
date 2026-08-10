import { Request, Response } from 'express';
import { Resume } from '../../domain/models/Resume';
import { cloudinary } from '../../config/cloudinary';
import { parseResume as parseResumeService } from '../../application/services/resume-parser.service';
import { ragService } from '../../application/services/rag.service';
import { ApiError as AppError } from '../../utils/ApiError';
import { asyncHandler as catchAsync } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';

export const uploadResume = catchAsync(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new AppError(400, 'Please upload a file');
  }

  // Cloudinary returns file details in req.file
  const file = req.file as Express.Multer.File & { filename: string; path: string };
  const format = file.mimetype.split('/')[1] || 'pdf';

  let parsedData = undefined;
  try {
    parsedData = await parseResumeService(file.path, format);
  } catch (error) {
    console.error('Auto-parsing on upload failed:', error);
  }

  const resume = await Resume.create({
    user: (req.user as any)?.id,
    fileName: file.filename || file.originalname,
    originalName: file.originalname,
    url: file.path,
    publicId: file.filename || file.originalname,
    format,
    size: file.size,
    status: 'active',
    parsedData,
  });

  res.status(201).json(ApiResponse.success('Resume uploaded successfully', { resume }));
});

export const getResumes = catchAsync(async (req: Request, res: Response) => {
  const resumes = await Resume.find({ user: (req.user as any)?.id }).sort({ createdAt: -1 });
  res.status(200).json(ApiResponse.success('Resumes fetched successfully', { resumes }));
});

export const deleteResume = catchAsync(async (req: Request, res: Response) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: (req.user as any)?.id });

  if (!resume) {
    throw new AppError(404, 'Resume not found');
  }

  // Delete from Cloudinary
  try {
    await cloudinary.uploader.destroy(resume.publicId, { resource_type: 'raw' });
  } catch (error) {
    // Log error but proceed to delete from DB
    console.error('Error deleting from Cloudinary:', error);
  }

  await resume.deleteOne();

  // If we deleted the active resume, make the most recent archived one active
  if (resume.status === 'active') {
    const latestArchived = await Resume.findOne({ user: (req.user as any)?.id, status: 'archived' }).sort({ createdAt: -1 });
    if (latestArchived) {
      latestArchived.status = 'active';
      await latestArchived.save();
    }
  }

  res.status(200).json(ApiResponse.success('Resume deleted successfully'));
});

export const parseResume = catchAsync(async (req: Request, res: Response) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: (req.user as any)?.id });

  if (!resume) {
    throw new AppError(404, 'Resume not found');
  }

  // Parse the resume
  const parsedData = await parseResumeService(resume.url, resume.format);

  // We are NOT saving automatically as requested. 
  // We just return it to the frontend for the user to approve.
  res.status(200).json(ApiResponse.success('Resume parsed successfully', { parsedData }));
});

export const saveParsedResume = catchAsync(async (req: Request, res: Response) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: (req.user as any)?.id });

  if (!resume) {
    throw new AppError(404, 'Resume not found');
  }

  resume.parsedData = req.body.parsedData;
  await resume.save();

  // Generate RAG Embeddings asynchronously so it doesn't block UI entirely if it's slow
  ragService.processDocument(resume._id.toString(), JSON.stringify(resume.parsedData, null, 2), resume.originalName)
    .catch(err => console.error('RAG Processing failed:', err));

  res.status(200).json(ApiResponse.success('Parsed data saved successfully', { resume }));
});

export const analyzeResume = catchAsync(async (req: Request, res: Response) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: (req.user as any)?.id });

  if (!resume) {
    throw new AppError(404, 'Resume not found');
  }

  // Mock Analysis (In production, this would use an AI service)
  const analysis = {
    atsScore: Math.floor(Math.random() * 20) + 75,
    grammarScore: Math.floor(Math.random() * 15) + 85,
    formattingScore: Math.floor(Math.random() * 15) + 80,
    recruiterScore: Math.floor(Math.random() * 25) + 70,
    keywordAnalysis: [
      { keyword: 'React', count: 5, relevance: 'high' as const },
      { keyword: 'Node.js', count: 3, relevance: 'high' as const },
      { keyword: 'TypeScript', count: 4, relevance: 'high' as const },
      { keyword: 'MongoDB', count: 2, relevance: 'medium' as const },
      { keyword: 'HTML', count: 1, relevance: 'low' as const },
    ],
    missingSkills: ['AWS', 'Docker', 'GraphQL', 'CI/CD'],
  };

  resume.analysis = analysis;
  resume.atsScore = analysis.atsScore; // Update the root level atsScore too
  await resume.save();

  res.status(200).json(ApiResponse.success('Resume analyzed successfully', { analysis, resume }));
});
