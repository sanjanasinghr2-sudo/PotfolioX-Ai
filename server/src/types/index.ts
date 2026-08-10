import { UserRole, AuthProvider } from '../constants';
import { IUserDocument } from '../domain/models/User';

// User Document Interface
export interface IUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  password?: string;
  avatar?: string;
  role: UserRole;
  provider: AuthProvider;
  googleId?: string;
  isEmailVerified: boolean;
  emailVerificationToken?: string;
  emailVerificationExpires?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  refreshTokens?: IRefreshToken[];
  lastLogin?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  __v?: number;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IRefreshToken {
  token: string;
  expiresAt: Date;
  createdAt: Date;
}

// Auth Payloads
export interface RegisterPayload {
  name: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  password: string;
  confirmPassword: string;
}

// JWT Payload
export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  type: string;
}

// Auth Tokens Response
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}



// Google Profile
export interface GoogleProfile {
  id: string;
  displayName: string;
  emails: Array<{ value: string; verified: boolean }>;
  photos: Array<{ value: string }>;
}

// API Response
export interface ApiResponseData<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: any[];
}

// Pagination
export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

// User Response (sanitized — no password)
export interface UserResponse {
  _id: string;
  name: string;
  username: string;
  email: string;
  avatar?: string;
  role: UserRole;
  provider: AuthProvider;
  isEmailVerified: boolean;
  lastLogin?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
