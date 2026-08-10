import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';
import { JwtPayload } from '../../types';
import { IUserDocument } from '../../domain/models/User';
import { generateRandomToken, hashToken } from '../../utils';
import { TOKEN_EXPIRY } from '../../constants';

export class TokenService {
  static generateAccessToken(user: IUserDocument): string {
    const payload: JwtPayload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      type: 'access',
    };

    return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRY as SignOptions['expiresIn'],
    });
  }

  static generateRefreshToken(user: IUserDocument): string {
    const payload: JwtPayload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      type: 'refresh',
    };

    return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRY as SignOptions['expiresIn'],
    });
  }

  static generateRefreshTokenRememberMe(user: IUserDocument): string {
    const payload: JwtPayload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      type: 'refresh',
    };

    return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRY_REMEMBER as SignOptions['expiresIn'],
    });
  }

  static verifyAccessToken(token: string): JwtPayload {
    return jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
  }

  static verifyRefreshToken(token: string): JwtPayload {
    return jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtPayload;
  }

  static generateEmailVerificationToken(): {
    token: string;
    hashedToken: string;
    expires: Date;
  } {
    const token = generateRandomToken();
    const hashedToken = hashToken(token);
    const expires = new Date(Date.now() + TOKEN_EXPIRY.EMAIL_VERIFICATION);
    return { token, hashedToken, expires };
  }

  static generatePasswordResetToken(): {
    token: string;
    hashedToken: string;
    expires: Date;
  } {
    const token = generateRandomToken();
    const hashedToken = hashToken(token);
    const expires = new Date(Date.now() + TOKEN_EXPIRY.PASSWORD_RESET);
    return { token, hashedToken, expires };
  }

  static async storeRefreshToken(
    user: IUserDocument,
    refreshToken: string,
    rememberMe: boolean = false,
  ): Promise<void> {
    const hashedToken = hashToken(refreshToken);
    const expiresAt = new Date(
      Date.now() + (rememberMe ? TOKEN_EXPIRY.REFRESH_REMEMBER : TOKEN_EXPIRY.REFRESH),
    );

    // Clean up expired tokens
    user.refreshTokens = (user.refreshTokens || []).filter(
      (rt) => rt.expiresAt > new Date(),
    );

    // Add new token
    user.refreshTokens.push({
      token: hashedToken,
      expiresAt,
      createdAt: new Date(),
    });

    await user.save();
  }

  static async removeRefreshToken(
    user: IUserDocument,
    refreshToken: string,
  ): Promise<void> {
    const hashedToken = hashToken(refreshToken);
    user.refreshTokens = (user.refreshTokens || []).filter(
      (rt) => rt.token !== hashedToken,
    );
    await user.save();
  }

  static async revokeAllRefreshTokens(user: IUserDocument): Promise<void> {
    user.refreshTokens = [];
    await user.save();
  }

  static async validateStoredRefreshToken(
    user: IUserDocument,
    refreshToken: string,
  ): Promise<boolean> {
    const hashedToken = hashToken(refreshToken);
    const storedToken = (user.refreshTokens || []).find(
      (rt) => rt.token === hashedToken && rt.expiresAt > new Date(),
    );
    return !!storedToken;
  }
}
