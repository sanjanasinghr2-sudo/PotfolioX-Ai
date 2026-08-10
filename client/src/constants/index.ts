// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password/:token',
  VERIFY_EMAIL: '/verify-email/:token',
  AUTH_CALLBACK: '/auth/callback',
  DASHBOARD: '/dashboard',
  BUILDER: '/builder',
  RESUME: '/resume',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  ADMIN: '/admin',
} as const;

// User Roles
export const UserRole = {
  USER: 'user',
  ADMIN: 'admin',
  SUPERADMIN: 'superadmin',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

// API
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION: '/auth/resend-verification',
    ME: '/auth/me',
    GOOGLE: '/auth/google',
  },
} as const;

// Password requirements
export const PASSWORD_REQUIREMENTS = [
  { key: 'length', label: 'At least 8 characters', regex: /.{8,}/ },
  { key: 'uppercase', label: 'One uppercase letter', regex: /[A-Z]/ },
  { key: 'lowercase', label: 'One lowercase letter', regex: /[a-z]/ },
  { key: 'number', label: 'One number', regex: /\d/ },
  { key: 'special', label: 'One special character', regex: /[@$!%*?&]/ },
] as const;

// App
export const APP_NAME = 'PortfoliX AI';
export const APP_DESCRIPTION = 'AI-Powered Portfolio Builder';
