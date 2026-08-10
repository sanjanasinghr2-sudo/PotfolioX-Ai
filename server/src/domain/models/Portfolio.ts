import mongoose, { Document, Schema } from 'mongoose';

export interface IPortfolioTheme {
  preset: string;
  primaryColor: string;
  fontFamily: string;
  backgroundColor: string;
  buttonStyle: 'rounded' | 'square' | 'pill';
}

export interface IPortfolioAudioConfig {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  trackUrl: string | null;
  category: string;
}

export interface IPortfolioSection {
  id: string;
  type: 'Hero' | 'About' | 'Projects' | 'Skills' | 'Experience' | 'Education' | 'Contact' | 'Custom';
  isVisible: boolean;
  order: number;
  content: any;
}

export interface IPortfolio extends Document {
  user: mongoose.Types.ObjectId;
  resumeId?: mongoose.Types.ObjectId;
  slug: string;
  isPublished: boolean;
  theme: IPortfolioTheme;
  audioConfig: IPortfolioAudioConfig;
  sections: IPortfolioSection[];
  createdAt: Date;
  updatedAt: Date;
}

const themeSchema = new Schema<IPortfolioTheme>({
  preset: { type: String, default: 'Developer' },
  primaryColor: { type: String, default: '#6366f1' },
  fontFamily: { type: String, default: 'Inter' },
  backgroundColor: { type: String, default: '#0f0f13' },
  buttonStyle: { type: String, enum: ['rounded', 'square', 'pill'], default: 'rounded' },
}, { _id: false });

const audioConfigSchema = new Schema<IPortfolioAudioConfig>({
  musicEnabled: { type: Boolean, default: false },
  sfxEnabled: { type: Boolean, default: true },
  trackUrl: { type: String, default: null },
  category: { type: String, default: 'Lo-Fi' },
}, { _id: false });

const sectionSchema = new Schema<IPortfolioSection>({
  id: { type: String, required: true },
  type: { type: String, required: true },
  isVisible: { type: Boolean, default: true },
  order: { type: Number, required: true },
  content: { type: Schema.Types.Mixed },
}, { _id: false });

const portfolioSchema = new Schema<IPortfolio>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    resumeId: { type: Schema.Types.ObjectId, ref: 'Resume' },
    slug: { type: String, required: true, unique: true },
    isPublished: { type: Boolean, default: false },
    theme: { type: themeSchema, default: () => ({}) },
    audioConfig: { type: audioConfigSchema, default: () => ({}) },
    sections: { type: [sectionSchema], default: [] },
  },
  { timestamps: true }
);

export const Portfolio = mongoose.model<IPortfolio>('Portfolio', portfolioSchema);
