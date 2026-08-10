import { Notification } from '../../domain/models/Notification';
import { getIO } from '../../socket';
import { logger } from '../../infrastructure/logger';

export const notificationService = {
  
  // 1. Database & Real-Time Socket Notification
  sendInAppNotification: async (
    userId: string, 
    data: { type: 'system' | 'billing' | 'alert' | 'success'; title: string; message: string; actionUrl?: string }
  ) => {
    try {
      // Save to database
      const notification = await Notification.create({
        user: userId,
        ...data
      });

      // Emit via Socket.io
      const io = getIO();
      io.to(`user_${userId}`).emit('new_notification', notification);
      
      return notification;
    } catch (error) {
      logger.error('Error sending in-app notification:', error);
    }
  },

  // 2. Email Mock Service
  sendEmailNotification: async (email: string, subject: string, body: string) => {
    logger.info(`[MOCK EMAIL] Sent to ${email} | Subject: ${subject}`);
    // Real implementation would use nodemailer / SendGrid
    return true;
  },

  // 3. Push Notification Mock Service
  sendPushNotification: async (userId: string, title: string, body: string) => {
    logger.info(`[MOCK PUSH] Sent to User ${userId} | Title: ${title}`);
    // Real implementation would use Firebase Cloud Messaging (FCM) or Web Push API
    return true;
  }
};
