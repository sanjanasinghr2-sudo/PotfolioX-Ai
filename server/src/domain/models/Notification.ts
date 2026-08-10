import mongoose, { Document, Schema } from 'mongoose';

export interface INotification extends Document {
  user: mongoose.Types.ObjectId;
  type: 'system' | 'billing' | 'alert' | 'success';
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
}

const notificationSchema = new Schema<INotification>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['system', 'billing', 'alert', 'success'], default: 'system' },
  title: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  actionUrl: { type: String }
}, { timestamps: true });

export const Notification = mongoose.model<INotification>('Notification', notificationSchema);
