import mongoose, { Document, Schema } from 'mongoose';

export interface ISubscription extends Document {
  user: mongoose.Types.ObjectId;
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'canceled' | 'past_due';
  provider: 'stripe' | 'razorpay' | 'none';
  providerSubscriptionId?: string;
  providerCustomerId?: string;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  usage: {
    aiGenerations: number;
    portfolios: number;
  };
}

const subscriptionSchema = new Schema<ISubscription>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  plan: { type: String, enum: ['free', 'pro', 'enterprise'], default: 'free' },
  status: { type: String, enum: ['active', 'canceled', 'past_due'], default: 'active' },
  provider: { type: String, enum: ['stripe', 'razorpay', 'none'], default: 'none' },
  providerSubscriptionId: { type: String },
  providerCustomerId: { type: String },
  currentPeriodEnd: { type: Date, default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }, // +30 days
  cancelAtPeriodEnd: { type: Boolean, default: false },
  usage: {
    aiGenerations: { type: Number, default: 0 },
    portfolios: { type: Number, default: 0 },
  }
}, { timestamps: true });

export const Subscription = mongoose.model<ISubscription>('Subscription', subscriptionSchema);
