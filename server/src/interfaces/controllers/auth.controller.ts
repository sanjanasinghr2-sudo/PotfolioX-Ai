import { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import { AuthService } from '../../application/services/auth.service';
import { ApiResponse, asyncHandler, ApiError } from '../../utils';
import { AuthRequest } from '../middleware/auth.middleware';
import { env, isProduction } from '../../config/env';
import { COOKIE_NAMES, HTTP_STATUS, SUCCESS_MESSAGES, TOKEN_EXPIRY } from '../../constants';

const setRefreshTokenCookie = (res: Response, refreshToken: string, rememberMe = false): void => {
  res.cookie(COOKIE_NAMES.REFRESH_TOKEN, refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    maxAge: rememberMe ? TOKEN_EXPIRY.REFRESH_REMEMBER : TOKEN_EXPIRY.REFRESH,
    path: '/',
  });
};

const clearRefreshTokenCookie = (res: Response): void => {
  res.clearCookie(COOKIE_NAMES.REFRESH_TOKEN, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    path: '/',
  });
};

export class AuthController {
  /**
   * POST /api/v1/auth/register
   */
  static register = asyncHandler(async (req: Request, res: Response) => {
    const { user, message } = await AuthService.register(req.body);

    ApiResponse.created(res, message, {
      user: user.toJSON(),
    });
  });

  /**
   * POST /api/v1/auth/login
   */
  static login = asyncHandler(async (req: Request, res: Response) => {
    const { user, tokens, message } = await AuthService.login(req.body);

    setRefreshTokenCookie(res, tokens.refreshToken, req.body.rememberMe);

    ApiResponse.success(res, message, {
      user: user.toJSON(),
      accessToken: tokens.accessToken,
    });
  });

  /**
   * POST /api/v1/auth/logout
   */
  static logout = asyncHandler(async (req: Request, res: Response) => {
    const refreshToken = req.cookies[COOKIE_NAMES.REFRESH_TOKEN];
    const authReq = req as AuthRequest;

    if (authReq.user && refreshToken) {
      await AuthService.logout(authReq.user as any, refreshToken);
    }

    clearRefreshTokenCookie(res);

    ApiResponse.success(res, SUCCESS_MESSAGES.LOGGED_OUT);
  });

  /**
   * POST /api/v1/auth/refresh-token
   */
  static refreshToken = asyncHandler(async (req: Request, res: Response) => {
    const refreshToken = req.cookies[COOKIE_NAMES.REFRESH_TOKEN];

    if (!refreshToken) {
      throw ApiError.unauthorized('No refresh token provided');
    }

    const { tokens, user } = await AuthService.refreshToken(refreshToken);

    setRefreshTokenCookie(res, tokens.refreshToken);

    ApiResponse.success(res, SUCCESS_MESSAGES.TOKEN_REFRESHED, {
      user: user.toJSON(),
      accessToken: tokens.accessToken,
    });
  });

  /**
   * GET /api/v1/auth/verify-email/:token
   */
  static verifyEmail = asyncHandler(async (req: Request, res: Response) => {
    const token = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token;
    await AuthService.verifyEmail(token);

    ApiResponse.success(res, SUCCESS_MESSAGES.EMAIL_VERIFIED);
  });

  /**
   * POST /api/v1/auth/forgot-password
   */
  static forgotPassword = asyncHandler(async (req: Request, res: Response) => {
    await AuthService.forgotPassword(req.body.email);

    // Always return success (don't reveal whether user exists)
    ApiResponse.success(res, SUCCESS_MESSAGES.PASSWORD_RESET_SENT);
  });

  /**
   * POST /api/v1/auth/reset-password/:token
   */
  static resetPassword = asyncHandler(async (req: Request, res: Response) => {
    const token = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token;
    await AuthService.resetPassword(
      token,
      req.body.password,
      req.body.confirmPassword,
    );

    clearRefreshTokenCookie(res);

    ApiResponse.success(res, SUCCESS_MESSAGES.PASSWORD_RESET);
  });

  /**
   * POST /api/v1/auth/resend-verification
   */
  static resendVerification = asyncHandler(async (req: Request, res: Response) => {
    await AuthService.resendVerificationEmail(req.body.email);

    ApiResponse.success(res, SUCCESS_MESSAGES.VERIFICATION_SENT);
  });

  /**
   * GET /api/v1/auth/me
   */
  static getMe = asyncHandler(async (req: Request, res: Response) => {
    const authReq = req as AuthRequest;
    const user = await AuthService.getCurrentUser(authReq.user!._id as string);

    ApiResponse.success(res, 'User profile retrieved', {
      user: user.toJSON(),
    });
  });

  /**
   * GET /api/v1/auth/google
   */
  static googleAuth = (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate('google', {
      scope: ['profile', 'email'],
      accessType: 'offline',
      prompt: 'consent',
    })(req, res, next);
  };

  /**
   * GET /api/v1/auth/google/callback
   */
  static googleCallback = (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate('google', {
      session: false,
      failureRedirect: `${env.CLIENT_URL}/login?error=google_auth_failed`,
    })(req, res, async () => {
      try {
        const user = (req as any).user;

        if (!user) {
          return res.redirect(`${env.CLIENT_URL}/login?error=google_auth_failed`);
        }

        const { tokens } = await AuthService.googleAuth(user);

        setRefreshTokenCookie(res, tokens.refreshToken);

        // Redirect to frontend with access token
        res.redirect(
          `${env.CLIENT_URL}/auth/callback?token=${tokens.accessToken}`,
        );
      } catch (error) {
        next(error);
      }
    });
  };
}
