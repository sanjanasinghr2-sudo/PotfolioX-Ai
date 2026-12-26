import { Request, Response } from 'express';
import { asyncHandler as catchAsync } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { Subscription } from '../../domain/models/Subscription';
import { ApiError as AppError } from '../../utils/ApiError';

// In a real production app, we would use the 'stripe' and 'razorpay' SDKs here.
// For now, we simulate the payment intent creation and webhook fulfillment.

export const createCheckoutSession = catchAsync(async (req: Request, res: Response) => {
  const { plan, provider } = req.body; // plan: 'pro' | 'enterprise', provider: 'stripe' | 'razorpay'
  const userId = (req.user as any)?.id;

  if (!plan || !provider) {
    return res.status(400).json(ApiResponse.error('Plan and provider are required'));
  }

  // SIMULATION: Create a mock checkout session URL
  const checkoutUrl = `https://mock-${provider}.com/checkout/session_mock_${Date.now()}`;

  res.status(200).json(ApiResponse.success('Checkout session created', { url: checkoutUrl }));
});

export const getSubscriptionStatus = catchAsync(async (req: Request, res: Response) => {
  let subscription = await Subscription.findOne({ user: (req.user as any)?.id });

  if (!subscription) {
    // Grant free tier by default
    subscription = await Subscription.create({
      user: (req.user as any)?.id,
      plan: 'free',
    });
  }

  res.status(200).json(ApiResponse.success('Subscription fetched', { subscription }));
});

export const simulateWebhookFulfillment = catchAsync(async (req: Request, res: Response) => {
  // SIMULATION: This route mimics a Stripe/Razorpay webhook saying payment was successful.
  const { plan, provider } = req.body;
  const userId = (req.user as any)?.id;

  let subscription = await Subscription.findOne({ user: userId });
  if (subscription) {
    subscription.plan = plan;
    subscription.provider = provider;
    subscription.status = 'active';
    subscription.currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // Add 30 days
    await subscription.save();
  }

  res.status(200).json(ApiResponse.success('Subscription upgraded successfully', { subscription }));
});

export const getInvoices = catchAsync(async (req: Request, res: Response) => {
  const userId = (req.user as any)?.id;
  const subscription = await Subscription.findOne({ user: userId });

  const invoices: Array<{ id: string; amount: number; currency: string; status: string; date: string; plan: string }> = [];
  if (subscription && subscription.plan !== 'free' && subscription.status === 'active') {
    invoices.push({
      id: `INV-${subscription.plan.toUpperCase()}-${subscription._id.toString().slice(-6)}`,
      amount: subscription.plan === 'pro' ? 12 : 49,
      currency: 'USD',
      status: 'paid',
      date: ((subscription as any).updatedAt || (subscription as any).startDate || new Date()).toISOString(),
      plan: subscription.plan,
    });
  }

  res.status(200).json(ApiResponse.success('Invoices fetched', { invoices }));
});
