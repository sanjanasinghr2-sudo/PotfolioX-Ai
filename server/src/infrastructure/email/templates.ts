import { env } from '../../config/env';

const baseStyles = `
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  max-width: 600px;
  margin: 0 auto;
  background-color: #0f0f23;
  color: #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
`;

const headerStyles = `
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4);
  padding: 32px;
  text-align: center;
`;

const bodyStyles = `
  padding: 32px;
`;

const buttonStyles = `
  display: inline-block;
  padding: 14px 32px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #ffffff;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  margin: 24px 0;
`;

const footerStyles = `
  padding: 24px 32px;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
  border-top: 1px solid #1e293b;
`;

export const verificationEmailTemplate = (name: string, verificationUrl: string): string => {
  return `
    <div style="${baseStyles}">
      <div style="${headerStyles}">
        <h1 style="margin: 0; color: #ffffff; font-size: 28px;">✉️ Verify Your Email</h1>
        <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">${env.APP_NAME}</p>
      </div>
      <div style="${bodyStyles}">
        <h2 style="color: #f1f5f9; margin-top: 0;">Welcome, ${name}! 👋</h2>
        <p style="line-height: 1.7; color: #cbd5e1;">
          Thank you for creating an account with <strong>${env.APP_NAME}</strong>. 
          To complete your registration and activate your account, please verify your email address by clicking the button below.
        </p>
        <div style="text-align: center;">
          <a href="${verificationUrl}" style="${buttonStyles}">Verify Email Address</a>
        </div>
        <p style="color: #94a3b8; font-size: 13px; line-height: 1.6;">
          If the button doesn't work, copy and paste this link into your browser:<br/>
          <a href="${verificationUrl}" style="color: #818cf8; word-break: break-all;">${verificationUrl}</a>
        </p>
        <p style="color: #94a3b8; font-size: 13px;">
          This link will expire in <strong>24 hours</strong>. If you didn't create an account, please ignore this email.
        </p>
      </div>
      <div style="${footerStyles}">
        <p style="margin: 0;">© ${new Date().getFullYear()} ${env.APP_NAME}. All rights reserved.</p>
      </div>
    </div>
  `;
};

export const passwordResetEmailTemplate = (name: string, resetUrl: string): string => {
  return `
    <div style="${baseStyles}">
      <div style="${headerStyles}">
        <h1 style="margin: 0; color: #ffffff; font-size: 28px;">🔐 Reset Your Password</h1>
        <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">${env.APP_NAME}</p>
      </div>
      <div style="${bodyStyles}">
        <h2 style="color: #f1f5f9; margin-top: 0;">Hi ${name},</h2>
        <p style="line-height: 1.7; color: #cbd5e1;">
          We received a request to reset the password associated with your account. 
          Click the button below to set a new password.
        </p>
        <div style="text-align: center;">
          <a href="${resetUrl}" style="${buttonStyles}">Reset Password</a>
        </div>
        <p style="color: #94a3b8; font-size: 13px; line-height: 1.6;">
          If the button doesn't work, copy and paste this link into your browser:<br/>
          <a href="${resetUrl}" style="color: #818cf8; word-break: break-all;">${resetUrl}</a>
        </p>
        <p style="color: #94a3b8; font-size: 13px;">
          This link will expire in <strong>1 hour</strong>. If you didn't request a password reset, please ignore this email — your password will remain unchanged.
        </p>
      </div>
      <div style="${footerStyles}">
        <p style="margin: 0;">© ${new Date().getFullYear()} ${env.APP_NAME}. All rights reserved.</p>
      </div>
    </div>
  `;
};
