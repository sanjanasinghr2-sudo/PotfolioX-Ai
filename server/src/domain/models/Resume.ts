import mongoose, { Document, Schema } from 'mongoose';
import { IParsedResumeData } from './ParsedResumeData';

export interface IResumeAnalysis {
  atsScore: number;
  grammarScore: number;
  formattingScore: number;
  recruiterScore: number;
  keywordAnalysis: Array<{ keyword: string; count: number; relevance: 'high' | 'medium' | 'low' }>;
  missingSkills: string[];
}

export interface IResume extends Document {
  user: mongoose.Types.ObjectId;
  fileName: string;
  originalName: string;
  url: string;
  publicId: string;
  format: string;
  size: number;
  status: 'active' | 'archived';
  atsScore?: number;
  parsedData?: IParsedResumeData;
  analysis?: IResumeAnalysis;
  createdAt: Date;
  updatedAt: Date;
}

const resumeSchema = new Schema<IResume>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    fileName: { type: String, required: true },
    originalName: { type: String, required: true },
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    format: { type: String, required: true },
    size: { type: Number, required: true },
    status: { type: String, enum: ['active', 'archived'], default: 'active' },
    atsScore: { type: Number, min: 0, max: 100 },
    parsedData: { type: Schema.Types.Mixed },
    analysis: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

// Auto-archive previous active resumes on new upload
resumeSchema.pre('save', async function (next) {
  if (this.isNew && this.status === 'active') {
    await mongoose.model('Resume').updateMany(
      { user: this.user, _id: { $ne: this._id }, status: 'active' },
      { $set: { status: 'archived' } }
    );
  }
  next();
});

export const Resume = mongoose.model<IResume>('Resume', resumeSchema);
