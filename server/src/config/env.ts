import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

interface EnvConfig {
  NODE_ENV: string;
  PORT: number;
  APP_NAME: string;
  MONGODB_URI: string;
  JWT_ACCESS_SECRET: string;
  JWT_REFRESH_SECRET: string;
  JWT_ACCESS_EXPIRY: string;
  JWT_REFRESH_EXPIRY: string;
  JWT_REFRESH_EXPIRY_REMEMBER: string;
  CLIENT_URL: string;
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  GOOGLE_CALLBACK_URL: string;
  SMTP_HOST: string;
  SMTP_PORT: number;
  SMTP_USER: string;
  SMTP_PASS: string;
  EMAIL_FROM: string;
  CLOUDINARY_CLOUD_NAME: string;
  CLOUDINARY_API_KEY: string;
  CLOUDINARY_API_SECRET: string;
  GEMINI_API_KEY: string;
  RATE_LIMIT_WINDOW_MS: number;
  RATE_LIMIT_MAX_REQUESTS: number;
  LOG_LEVEL: string;
}

const getEnv = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
};

const getEnvNumber = (key: string, defaultValue?: number): number => {
  const value = process.env[key];
  if (value) return parseInt(value, 10);
  if (defaultValue !== undefined) return defaultValue;
  throw new Error(`Missing environment variable: ${key}`);
};

export const env: EnvConfig = {
  NODE_ENV: getEnv('NODE_ENV', 'development'),
  PORT: getEnvNumber('PORT', 5000),
  APP_NAME: getEnv('APP_NAME', 'PortfoliX AI'),
  MONGODB_URI: getEnv('MONGODB_URI', 'mongodb://localhost:27017/portfolix-ai'),
  JWT_ACCESS_SECRET: getEnv('JWT_ACCESS_SECRET', 'dev-access-secret-change-in-production'),
  JWT_REFRESH_SECRET: getEnv('JWT_REFRESH_SECRET', 'dev-refresh-secret-change-in-production'),
  JWT_ACCESS_EXPIRY: getEnv('JWT_ACCESS_EXPIRY', '15m'),
  JWT_REFRESH_EXPIRY: getEnv('JWT_REFRESH_EXPIRY', '7d'),
  JWT_REFRESH_EXPIRY_REMEMBER: getEnv('JWT_REFRESH_EXPIRY_REMEMBER', '30d'),
  CLIENT_URL: getEnv('CLIENT_URL', 'http://localhost:5173'),
  GOOGLE_CLIENT_ID: getEnv('GOOGLE_CLIENT_ID', 'mock'),
  GOOGLE_CLIENT_SECRET: getEnv('GOOGLE_CLIENT_SECRET', 'mock'),
  GOOGLE_CALLBACK_URL: getEnv('GOOGLE_CALLBACK_URL', 'http://localhost:5000/api/v1/auth/google/callback'),
  SMTP_HOST: getEnv('SMTP_HOST', 'smtp.gmail.com'),
  SMTP_PORT: getEnvNumber('SMTP_PORT', 587),
  SMTP_USER: getEnv('SMTP_USER', 'mock'),
  SMTP_PASS: getEnv('SMTP_PASS', 'mock'),
  EMAIL_FROM: getEnv('EMAIL_FROM', 'PortfoliX AI <noreply@portfolix.ai>'),
  CLOUDINARY_CLOUD_NAME: getEnv('CLOUDINARY_CLOUD_NAME', 'mock'),
  CLOUDINARY_API_KEY: getEnv('CLOUDINARY_API_KEY', 'mock'),
  CLOUDINARY_API_SECRET: getEnv('CLOUDINARY_API_SECRET', 'mock'),
  GEMINI_API_KEY: getEnv('GEMINI_API_KEY', 'mock'),
  RATE_LIMIT_WINDOW_MS: getEnvNumber('RATE_LIMIT_WINDOW_MS', 900000),
  RATE_LIMIT_MAX_REQUESTS: getEnvNumber('RATE_LIMIT_MAX_REQUESTS', 100),
  LOG_LEVEL: getEnv('LOG_LEVEL', 'debug'),
};

export const isProduction = env.NODE_ENV === 'production';
export const isDevelopment = env.NODE_ENV === 'development';
