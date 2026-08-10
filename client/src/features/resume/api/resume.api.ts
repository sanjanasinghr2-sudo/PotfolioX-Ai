import api from '@/api/axios';
import type { ApiResponse } from '@/types';

export interface IParsedResumeData {
  name: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  skills: string[];
  languages: string[];
  certifications: string[];
  achievements: string[];
  education: Array<{ degree: string; institution: string; year: string; details: string; }>;
  experience: Array<{ role: string; company: string; duration: string; description: string; }>;
  projects: Array<{ title: string; link: string; description: string; }>;
}

export interface IResumeAnalysis {
  atsScore: number;
  grammarScore: number;
  formattingScore: number;
  recruiterScore: number;
  keywordAnalysis: Array<{ keyword: string; count: number; relevance: 'high' | 'medium' | 'low' }>;
  missingSkills: string[];
}

export interface Resume {
  _id: string;
  fileName: string;
  originalName: string;
  url: string;
  format: string;
  size: number;
  status: 'active' | 'archived';
  atsScore?: number;
  parsedData?: IParsedResumeData;
  analysis?: IResumeAnalysis;
  createdAt: string;
}

export const resumeApi = {
  uploadResume: async (file: File, onUploadProgress?: (progressEvent: any) => void): Promise<ApiResponse<{ resume: Resume }>> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });
    return response.data;
  },

  getResumes: async (): Promise<ApiResponse<{ resumes: Resume[] }>> => {
    const response = await api.get('/resumes');
    return response.data;
  },

  deleteResume: async (id: string): Promise<ApiResponse> => {
    const response = await api.delete(`/resumes/${id}`);
    return response.data;
  },

  parseResume: async (id: string): Promise<ApiResponse<{ parsedData: IParsedResumeData }>> => {
    const response = await api.post(`/resumes/${id}/parse`);
    return response.data;
  },

  saveParsedResume: async (id: string, parsedData: IParsedResumeData): Promise<ApiResponse<{ resume: Resume }>> => {
    const response = await api.put(`/resumes/${id}/parse`, { parsedData });
    return response.data;
  },

  analyzeResume: async (id: string): Promise<ApiResponse<{ analysis: IResumeAnalysis; resume: Resume }>> => {
    const response = await api.post(`/resumes/${id}/analyze`);
    return response.data;
  }
};
