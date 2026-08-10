import type { IPortfolioTheme } from '../api/portfolio.api';

export const THEME_PRESETS: IPortfolioTheme[] = [
  {
    preset: 'Developer',
    primaryColor: '#6366f1', // Indigo
    fontFamily: 'Inter',
    backgroundColor: '#0f0f13',
    buttonStyle: 'rounded',
  },
  {
    preset: 'Cyberpunk',
    primaryColor: '#f0f', // Neon Pink
    fontFamily: 'Roboto',
    backgroundColor: '#050505',
    buttonStyle: 'square',
  },
  {
    preset: 'Glassmorphism',
    primaryColor: '#0ea5e9', // Sky Blue
    fontFamily: 'Inter',
    backgroundColor: '#020617', // Slate 950
    buttonStyle: 'rounded',
  },
  {
    preset: 'Space',
    primaryColor: '#22d3ee', // Cyan
    fontFamily: 'Outfit',
    backgroundColor: '#000000',
    buttonStyle: 'pill',
  },
  {
    preset: 'Corporate',
    primaryColor: '#2563eb', // Blue
    fontFamily: 'Inter',
    backgroundColor: '#ffffff',
    buttonStyle: 'square',
  },
  {
    preset: 'Luxury',
    primaryColor: '#d4af37', // Gold
    fontFamily: 'Playfair Display',
    backgroundColor: '#111111',
    buttonStyle: 'pill',
  },
  {
    preset: 'Gaming',
    primaryColor: '#10b981', // Emerald
    fontFamily: 'Outfit',
    backgroundColor: '#18181b', // Zinc 900
    buttonStyle: 'rounded',
  },
  {
    preset: 'Minimal',
    primaryColor: '#171717', // Neutral 900
    fontFamily: 'Inter',
    backgroundColor: '#fafafa', // Neutral 50
    buttonStyle: 'rounded',
  }
];
