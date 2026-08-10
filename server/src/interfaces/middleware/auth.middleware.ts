import { Response, NextFunction, Request } from 'express';
import { TokenService } from '../../application/services/token.service';
import User from '../../domain/models/User';
import { ApiError } from '../../utils';
import { ERROR_MESSAGES, UserRole } from '../../constants';
import { logger } from '../../infrastructure/logger';

export interface AuthRequest extends Request {
  user?: any;
}

/**
 * Authenticate JWT access token
 */
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw ApiError.unauthorized(ERROR_MESSAGES.UNAUTHORIZED);
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      throw ApiError.unauthorized(ERROR_MESSAGES.UNAUTHORIZED);
    }

    const decoded = TokenService.verifyAccessToken(token);

    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      throw ApiError.unauthorized(ERROR_MESSAGES.UNAUTHORIZED);
    }

    (req as AuthRequest).user = user;
    next();
  } catch (error: any) {
    if (error instanceof ApiError) {
      return next(error);
    }
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(ApiError.unauthorized(ERROR_MESSAGES.INVALID_TOKEN));
    }
    next(error);
  }
};


/**
 * Role-based authorization middleware
 */
export const authorize = (...roles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const authReq = req as AuthRequest;
    if (!authReq.user) {
      return next(ApiError.unauthorized(ERROR_MESSAGES.UNAUTHORIZED));
    }

    if (!roles.includes(authReq.user.role as UserRole)) {
      logger.warn(
        `Unauthorized access attempt by ${authReq.user.email} (role: ${authReq.user.role}) to restricted route`,
      );
      return next(ApiError.forbidden(ERROR_MESSAGES.FORBIDDEN));
    }

    next();
  };
};
