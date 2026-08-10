import api from '@/api/axios';
import type { ApiResponse } from '@/types';

export const chatbotApi = {
  ask: async (portfolioId: string, message: string): Promise<ApiResponse<{ reply: string, references: string[] }>> => {
    const response = await api.post(`/chatbot/${portfolioId}/ask`, { message });
    return response.data;
  },
};
