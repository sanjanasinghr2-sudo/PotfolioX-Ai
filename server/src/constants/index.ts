// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// User Roles
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
}

// Auth Providers
export enum AuthProvider {
  LOCAL = 'local',
  GOOGLE = 'google',
}

// Token Types
export enum TokenType {
  ACCESS = 'access',
  REFRESH = 'refresh',
  EMAIL_VERIFICATION = 'email_verification',
  PASSWORD_RESET = 'password_reset',
}

// Cookie Names
export const COOKIE_NAMES = {
  REFRESH_TOKEN: 'refreshToken',
  ACCESS_TOKEN: 'accessToken',
} as const;

// Token Expiry (in milliseconds)
export const TOKEN_EXPIRY = {
  ACCESS: 15 * 60 * 1000, // 15 minutes
  REFRESH: 7 * 24 * 60 * 60 * 1000, // 7 days
  REFRESH_REMEMBER: 30 * 24 * 60 * 60 * 1000, // 30 days
  EMAIL_VERIFICATION: 24 * 60 * 60 * 1000, // 24 hours
  PASSWORD_RESET: 60 * 60 * 1000, // 1 hour
} as const;

// Bcrypt
export const BCRYPT_SALT_ROUNDS = 12;

// Validation
export const VALIDATION = {
  NAME_MIN: 2,
  NAME_MAX: 50,
  USERNAME_MIN: 3,
  USERNAME_MAX: 30,
  PASSWORD_MIN: 8,
  PASSWORD_MAX: 128,
  EMAIL_MAX: 255,
} as const;

// Rate Limiting
export const RATE_LIMIT = {
  AUTH_WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  AUTH_MAX_REQUESTS: 10, // 10 requests per window
  GENERAL_WINDOW_MS: 15 * 60 * 1000,
  GENERAL_MAX_REQUESTS: 100,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Authentication required. Please log in.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  USER_NOT_FOUND: 'User not found.',
  USER_EXISTS: 'A user with this email already exists.',
  USERNAME_EXISTS: 'This username is already taken.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  INVALID_TOKEN: 'Invalid or expired token.',
  TOKEN_EXPIRED: 'Token has expired. Please request a new one.',
  EMAIL_NOT_VERIFIED: 'Please verify your email address first.',
  EMAIL_ALREADY_VERIFIED: 'Email is already verified.',
  ACCOUNT_DISABLED: 'Your account has been disabled.',
  PASSWORD_MISMATCH: 'Passwords do not match.',
  RATE_LIMIT_EXCEEDED: 'Too many requests. Please try again later.',
  INTERNAL_ERROR: 'An unexpected error occurred. Please try again.',
  VALIDATION_ERROR: 'Validation failed.',
  GOOGLE_AUTH_FAILED: 'Google authentication failed.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  REGISTERED: 'Registration successful. Please check your email to verify your account.',
  LOGGED_IN: 'Login successful.',
  LOGGED_OUT: 'Logged out successfully.',
  TOKEN_REFRESHED: 'Token refreshed successfully.',
  EMAIL_VERIFIED: 'Email verified successfully.',
  PASSWORD_RESET_SENT: 'Password reset email sent successfully.',
  PASSWORD_RESET: 'Password reset successful. You can now log in with your new password.',
  VERIFICATION_SENT: 'Verification email sent successfully.',
} as const;
