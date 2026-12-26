import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { env } from './env';

const isPlaceholder = (value: string | undefined, prefix: 'cloud_name' | 'api_key' | 'api_secret') => {
  if (!value) return true;

  const normalized = value.trim().toLowerCase();
  if (normalized === 'mock') return true;
  if (normalized.includes('your_') || normalized.includes('your-')) return true;
  if (normalized.includes('cloudinary') && normalized.includes('name')) return true;
  if (prefix === 'api_key' && normalized.includes('api_key')) return true;
  if (prefix === 'api_secret' && normalized.includes('api_secret')) return true;
  return false;
};

export const isCloudinaryConfigured =
  !isPlaceholder(env.CLOUDINARY_CLOUD_NAME, 'cloud_name') &&
  !isPlaceholder(env.CLOUDINARY_API_KEY, 'api_key') &&
  !isPlaceholder(env.CLOUDINARY_API_SECRET, 'api_secret');

let storage: multer.StorageEngine;

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
  });

  storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
      return {
        folder: 'portfolix_resumes',
        allowed_formats: ['pdf', 'doc', 'docx'],
        resource_type: 'raw',
        public_id: `${(req.user as any)?.id || 'anon'}_${Date.now()}_${file.originalname.replace(/[^a-zA-Z0-9]/g, '_')}`,
      };
    },
  });
} else {
  const uploadDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
      cb(null, `${Date.now()}_${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`);
    },
  });
}

export const uploadResume = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (_req, file, cb) => {
    const allowedMimeTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowedMimeTypes.includes(file.mimetype) || file.originalname.toLowerCase().endsWith('.pdf') || file.originalname.toLowerCase().endsWith('.docx')) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF and DOCX are allowed.'));
    }
  },
});

export { cloudinary };
