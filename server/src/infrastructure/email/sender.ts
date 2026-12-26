import nodemailer from 'nodemailer';
import { env, isDevelopment } from '../../config/env';
import { logger } from '../logger';

let transporter: nodemailer.Transporter;

const createTransporter = async (): Promise<nodemailer.Transporter> => {
  if (transporter) return transporter;

  const isMockEmail =
    !env.SMTP_USER ||
    !env.SMTP_PASS ||
    env.SMTP_USER === 'mock' ||
    env.SMTP_USER.includes('your-email') ||
    env.SMTP_PASS.includes('your-app-password');

  if (isDevelopment && isMockEmail) {
    // Use Ethereal for dev testing when no SMTP creds configured
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    logger.info(`Dev email transport created. Preview URL base: https://ethereal.email`);
    return transporter;
  }

  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });

  return transporter;
};

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export const sendEmail = async (options: SendEmailOptions): Promise<void> => {
  try {
    const transport = await createTransporter();

    const mailOptions = {
      from: env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    };

    const info = await transport.sendMail(mailOptions);

    if (isDevelopment) {
      logger.info(`Email preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }

    logger.info(`Email sent to ${options.to}: ${options.subject}`);
  } catch (error) {
    logger.error('Failed to send email:', error);
    throw error;
  }
};
