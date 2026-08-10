import { sendEmail } from '../../infrastructure/email/sender';
import {
  verificationEmailTemplate,
  passwordResetEmailTemplate,
} from '../../infrastructure/email/templates';
import { env } from '../../config/env';
import { logger } from '../../infrastructure/logger';

export class EmailService {
  static async sendVerificationEmail(
    email: string,
    name: string,
    token: string,
  ): Promise<void> {
    const verificationUrl = `${env.CLIENT_URL}/verify-email/${token}`;

    await sendEmail({
      to: email,
      subject: `Verify your email — ${env.APP_NAME}`,
      html: verificationEmailTemplate(name, verificationUrl),
      text: `Welcome to ${env.APP_NAME}! Please verify your email by visiting: ${verificationUrl}`,
    });

    logger.info(`Verification email sent to ${email}`);
  }

  static async sendPasswordResetEmail(
    email: string,
    name: string,
    token: string,
  ): Promise<void> {
    const resetUrl = `${env.CLIENT_URL}/reset-password/${token}`;

    await sendEmail({
      to: email,
      subject: `Reset your password — ${env.APP_NAME}`,
      html: passwordResetEmailTemplate(name, resetUrl),
      text: `Reset your password by visiting: ${resetUrl}. This link expires in 1 hour.`,
    });

    logger.info(`Password reset email sent to ${email}`);
  }
}
