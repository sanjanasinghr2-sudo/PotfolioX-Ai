import mongoose, { Document, Schema } from 'mongoose';

export interface IDocumentChunk extends Document {
  resumeId: mongoose.Types.ObjectId;
  text: string;
  embedding: number[];
  metadata: {
    source: string;
    chunkIndex: number;
  };
}

const documentChunkSchema = new Schema<IDocumentChunk>({
  resumeId: { type: Schema.Types.ObjectId, ref: 'Resume', required: true, index: true },
  text: { type: String, required: true },
  embedding: { type: [Number], required: true },
  metadata: { type: Schema.Types.Mixed },
});

export const DocumentChunk = mongoose.model<IDocumentChunk>('DocumentChunk', documentChunkSchema);
