import Joi from 'joi';
import { VALIDATION } from '../../constants';

export const registerSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(VALIDATION.NAME_MIN)
    .max(VALIDATION.NAME_MAX)
    .required()
    .messages({
      'string.min': `Name must be at least ${VALIDATION.NAME_MIN} characters`,
      'string.max': `Name cannot exceed ${VALIDATION.NAME_MAX} characters`,
      'any.required': 'Name is required',
    }),
  username: Joi.string()
    .trim()
    .min(VALIDATION.USERNAME_MIN)
    .max(VALIDATION.USERNAME_MAX)
    .pattern(/^[a-zA-Z0-9_]+$/)
    .required()
    .messages({
      'string.min': `Username must be at least ${VALIDATION.USERNAME_MIN} characters`,
      'string.max': `Username cannot exceed ${VALIDATION.USERNAME_MAX} characters`,
      'string.pattern.base': 'Username can only contain letters, numbers, and underscores',
      'any.required': 'Username is required',
    }),
  email: Joi.string()
    .trim()
    .email()
    .max(VALIDATION.EMAIL_MAX)
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required',
    }),
  password: Joi.string()
    .min(VALIDATION.PASSWORD_MIN)
    .max(VALIDATION.PASSWORD_MAX)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .required()
    .messages({
      'string.min': `Password must be at least ${VALIDATION.PASSWORD_MIN} characters`,
      'string.max': `Password cannot exceed ${VALIDATION.PASSWORD_MAX} characters`,
      'string.pattern.base':
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
      'any.required': 'Password is required',
    }),
  confirmPassword: Joi.string()
    .valid(Joi.ref('password'))
    .required()
    .messages({
      'any.only': 'Passwords do not match',
      'any.required': 'Please confirm your password',
    }),
});

export const loginSchema = Joi.object({
  email: Joi.string()
    .trim()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required',
    }),
  password: Joi.string()
    .required()
    .messages({
      'any.required': 'Password is required',
    }),
  rememberMe: Joi.boolean().default(false),
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string()
    .trim()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required',
    }),
});

export const resetPasswordSchema = Joi.object({
  password: Joi.string()
    .min(VALIDATION.PASSWORD_MIN)
    .max(VALIDATION.PASSWORD_MAX)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .required()
    .messages({
      'string.min': `Password must be at least ${VALIDATION.PASSWORD_MIN} characters`,
      'string.pattern.base':
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
      'any.required': 'Password is required',
    }),
  confirmPassword: Joi.string()
    .valid(Joi.ref('password'))
    .required()
    .messages({
      'any.only': 'Passwords do not match',
      'any.required': 'Please confirm your password',
    }),
});

export const tokenParamSchema = Joi.object({
  token: Joi.string().required().messages({
    'any.required': 'Token is required',
  }),
});
