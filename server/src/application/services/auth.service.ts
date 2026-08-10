import User, { IUserDocument } from '../../domain/models/User';
import { TokenService } from './token.service';
import { EmailService } from './email.service';
import { ApiError, hashToken } from '../../utils';
import { RegisterPayload, LoginPayload, AuthTokens } from '../../types';
import { AuthProvider, ERROR_MESSAGES, SUCCESS_MESSAGES } from '../../constants';
import { logger } from '../../infrastructure/logger';

export class AuthService {
  /**
   * Register a new user with local credentials
   */
  static async register(payload: RegisterPayload): Promise<{
    user: IUserDocument;
    message: string;
  }> {
    const { name, username, email, password, confirmPassword } = payload;

    if (password !== confirmPassword) {
      throw ApiError.badRequest(ERROR_MESSAGES.PASSWORD_MISMATCH);
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ email: email.toLowerCase() });
    if (existingEmail) {
      throw ApiError.conflict(ERROR_MESSAGES.USER_EXISTS);
    }

    // Check if username already exists
    const existingUsername = await User.findOne({ username: username.toLowerCase() });
    if (existingUsername) {
      throw ApiError.conflict(ERROR_MESSAGES.USERNAME_EXISTS);
    }

    // Generate email verification token
    const { token: verificationToken, hashedToken, expires } =
      TokenService.generateEmailVerificationToken();

    // Create user
    const user = await User.create({
      name,
      username: username.toLowerCase(),
      email: email.toLowerCase(),
      password,
      provider: AuthProvider.LOCAL,
      emailVerificationToken: hashedToken,
      emailVerificationExpires: expires,
    });

    // Send verification email (non-blocking)
    EmailService.sendVerificationEmail(email, name, verificationToken).catch((err) => {
      logger.error('Failed to send verification email:', err);
    });

    logger.info(`New user registered: ${email}`);

    return {
      user,
      message: SUCCESS_MESSAGES.REGISTERED,
    };
  }

  /**
   * Login with email and password
   */
  static async login(payload: LoginPayload): Promise<{
    user: IUserDocument;
    tokens: AuthTokens;
    message: string;
  }> {
    const { email, password, rememberMe } = payload;

    // Find user with password field
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      throw ApiError.unauthorized(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    if (!user.isActive) {
      throw ApiError.forbidden(ERROR_MESSAGES.ACCOUNT_DISABLED);
    }

    // Check if it's a Google-only account
    if (user.provider === AuthProvider.GOOGLE && !user.password) {
      throw ApiError.badRequest(
        'This account uses Google sign-in. Please log in with Google.',
      );
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw ApiError.unauthorized(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    // Email verification check removed - allow unverified users to sign in
    // if (!user.isEmailVerified) {
    //   throw ApiError.forbidden(ERROR_MESSAGES.EMAIL_NOT_VERIFIED);
    // }

    // Generate tokens
    const accessToken = TokenService.generateAccessToken(user);
    const refreshToken = rememberMe
      ? TokenService.generateRefreshTokenRememberMe(user)
      : TokenService.generateRefreshToken(user);

    // Store refresh token
    await TokenService.storeRefreshToken(user, refreshToken, rememberMe);

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    logger.info(`User logged in: ${email}`);

    return {
      user,
      tokens: { accessToken, refreshToken },
      message: SUCCESS_MESSAGES.LOGGED_IN,
    };
  }

  /**
   * Handle Google OAuth login/registration
   */
  static async googleAuth(user: IUserDocument): Promise<{
    tokens: AuthTokens;
  }> {
    const accessToken = TokenService.generateAccessToken(user);
    const refreshToken = TokenService.generateRefreshToken(user);

    await TokenService.storeRefreshToken(user, refreshToken);

    user.lastLogin = new Date();
    await user.save();

    return { tokens: { accessToken, refreshToken } };
  }

  /**
   * Refresh access token using refresh token
   */
  static async refreshToken(currentRefreshToken: string): Promise<{
    tokens: AuthTokens;
    user: IUserDocument;
  }> {
    // Verify refresh token JWT
    let decoded;
    try {
      decoded = TokenService.verifyRefreshToken(currentRefreshToken);
    } catch {
      throw ApiError.unauthorized(ERROR_MESSAGES.INVALID_TOKEN);
    }

    // Find user
    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      throw ApiError.unauthorized(ERROR_MESSAGES.INVALID_TOKEN);
    }

    // Validate stored token (reuse detection)
    const isValid = await TokenService.validateStoredRefreshToken(user, currentRefreshToken);
    if (!isValid) {
      // Potential token theft — revoke all tokens
      await TokenService.revokeAllRefreshTokens(user);
      logger.warn(`Refresh token reuse detected for user: ${user.email}`);
      throw ApiError.unauthorized('Security alert: All sessions have been terminated.');
    }

    // Rotate: remove old, issue new
    await TokenService.removeRefreshToken(user, currentRefreshToken);

    const newAccessToken = TokenService.generateAccessToken(user);
    const newRefreshToken = TokenService.generateRefreshToken(user);

    await TokenService.storeRefreshToken(user, newRefreshToken);

    return {
      tokens: { accessToken: newAccessToken, refreshToken: newRefreshToken },
      user,
    };
  }

  /**
   * Logout — revoke specific refresh token
   */
  static async logout(user: IUserDocument, refreshToken: string): Promise<void> {
    await TokenService.removeRefreshToken(user, refreshToken);
    logger.info(`User logged out: ${user.email}`);
  }

  /**
   * Verify email with token
   */
  static async verifyEmail(token: string): Promise<IUserDocument> {
    const hashedToken = hashToken(token);

    const user = await User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpires: { $gt: new Date() },
    });

    if (!user) {
      throw ApiError.badRequest(ERROR_MESSAGES.INVALID_TOKEN);
    }

    if (user.isEmailVerified) {
      throw ApiError.badRequest(ERROR_MESSAGES.EMAIL_ALREADY_VERIFIED);
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    logger.info(`Email verified for user: ${user.email}`);

    return user;
  }

  /**
   * Forgot password — send reset email
   */
  static async forgotPassword(email: string): Promise<void> {
    const user = await User.findOne({ email: email.toLowerCase() });

    // Don't reveal whether user exists
    if (!user) {
      return;
    }

    if (user.provider === AuthProvider.GOOGLE && !user.password) {
      return; // Google-only accounts can't reset password
    }

    const { token, hashedToken, expires } = TokenService.generatePasswordResetToken();

    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = expires;
    await user.save();

    await EmailService.sendPasswordResetEmail(user.email, user.name, token);
  }

  /**
   * Reset password with token
   */
  static async resetPassword(
    token: string,
    newPassword: string,
    confirmPassword: string,
  ): Promise<void> {
    if (newPassword !== confirmPassword) {
      throw ApiError.badRequest(ERROR_MESSAGES.PASSWORD_MISMATCH);
    }

    const hashedToken = hashToken(token);

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: new Date() },
    }).select('+password');

    if (!user) {
      throw ApiError.badRequest(ERROR_MESSAGES.INVALID_TOKEN);
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;

    // Revoke all refresh tokens (force re-login)
    user.refreshTokens = [];

    await user.save();

    logger.info(`Password reset for user: ${user.email}`);
  }

  /**
   * Resend verification email
   */
  static async resendVerificationEmail(email: string): Promise<void> {
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return; // Don't reveal whether user exists
    }

    if (user.isEmailVerified) {
      throw ApiError.badRequest(ERROR_MESSAGES.EMAIL_ALREADY_VERIFIED);
    }

    const { token, hashedToken, expires } = TokenService.generateEmailVerificationToken();

    user.emailVerificationToken = hashedToken;
    user.emailVerificationExpires = expires;
    await user.save();

    await EmailService.sendVerificationEmail(user.email, user.name, token);
  }

  /**
   * Get current user profile
   */
  static async getCurrentUser(userId: string): Promise<IUserDocument> {
    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound(ERROR_MESSAGES.USER_NOT_FOUND);
    }

    return user;
  }
}
