import api from '@/api/axios';
import type { ApiResponse } from '@/types';

export interface IPortfolioTheme {
  preset: string;
  primaryColor: string;
  fontFamily: string;
  backgroundColor: string;
  buttonStyle: 'rounded' | 'square' | 'pill';
}

export interface IPortfolioSection {
  id: string;
  type: 'Hero' | 'About' | 'Projects' | 'Skills' | 'Experience' | 'Education' | 'Contact' | 'Custom';
  isVisible: boolean;
  order: number;
  content: any;
}

export interface IPortfolio {
  _id: string;
  slug: string;
  isPublished: boolean;
  theme: IPortfolioTheme;
  sections: IPortfolioSection[];
}

export const portfolioApi = {
  getMyPortfolio: async (): Promise<ApiResponse<{ portfolio: IPortfolio }>> => {
    const response = await api.get('/portfolio/me');
    return response.data;
  },
  
  savePortfolio: async (data: Partial<IPortfolio>): Promise<ApiResponse<{ portfolio: IPortfolio }>> => {
    const response = await api.put('/portfolio/me', data);
    return response.data;
  },
};
