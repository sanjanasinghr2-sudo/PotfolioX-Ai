import api from './axios';
import { API_ENDPOINTS } from '@/constants';
import type {
  RegisterPayload,
  LoginPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  AuthResponse,
  ApiResponse,
  User,
} from '@/types';

export const authApi = {
  register: async (data: RegisterPayload): Promise<ApiResponse<{ user: User }>> => {
    const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, data);
    return response.data;
  },

  login: async (data: LoginPayload): Promise<AuthResponse> => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, data);
    return response.data;
  },

  logout: async (): Promise<ApiResponse> => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    return response.data;
  },

  refreshToken: async (): Promise<AuthResponse> => {
    const response = await api.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN);
    return response.data;
  },

  forgotPassword: async (data: ForgotPasswordPayload): Promise<ApiResponse> => {
    const response = await api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, data);
    return response.data;
  },

  resetPassword: async (token: string, data: ResetPasswordPayload): Promise<ApiResponse> => {
    const response = await api.post(`${API_ENDPOINTS.AUTH.RESET_PASSWORD}/${token}`, data);
    return response.data;
  },

  verifyEmail: async (token: string): Promise<ApiResponse> => {
    const response = await api.get(`${API_ENDPOINTS.AUTH.VERIFY_EMAIL}/${token}`);
    return response.data;
  },

  resendVerification: async (email: string): Promise<ApiResponse> => {
    const response = await api.post(API_ENDPOINTS.AUTH.RESEND_VERIFICATION, { email });
    return response.data;
  },

  getMe: async (): Promise<ApiResponse<{ user: User }>> => {
    const response = await api.get(API_ENDPOINTS.AUTH.ME);
    return response.data;
  },

  getGoogleAuthUrl: (): string => {
    const baseUrl = import.meta.env.VITE_API_URL || '/api/v1';
    return `${baseUrl}${API_ENDPOINTS.AUTH.GOOGLE}`;
  },
};
