import api from '@/api/axios';
import type { ApiResponse } from '@/types';

export type GenerationType = 'about' | 'summary' | 'project' | 'experience' | 'skills' | 'objective';

export const generationApi = {
  suggestContent: async (resumeId: string, type: GenerationType, context?: string): Promise<ApiResponse<{ suggestion: string }>> => {
    const response = await api.post(`/generate/${resumeId}/suggest`, { type, context });
    return response.data;
  },

  recommendDesign: async (resumeId?: string): Promise<ApiResponse<{ recommendations: any }>> => {
    const id = resumeId || 'default';
    const response = await api.post(`/generate/${id}/design-recommendations`);
    return response.data;
  },
};
