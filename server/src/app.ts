import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import { corsOptions } from './config/cors';
import { configurePassport } from './config/passport';
import { generalLimiter } from './interfaces/middleware/rateLimiter.middleware';
import { errorHandler, notFoundHandler } from './interfaces/middleware/error.middleware';
import routes from './interfaces/routes';
import { morganStream } from './infrastructure/logger';

const app = express();

// Security middleware
app.use(helmet());
app.use(cors(corsOptions));

// Rate limiting
app.use(generalLimiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Cookie parser
app.use(cookieParser());

// HTTP logging
app.use(morgan('short', { stream: morganStream }));

// Passport
configurePassport();
app.use(passport.initialize());

// API routes
app.use('/api/v1', routes);

// Root route
app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'PortfoliX AI API Server',
    version: '1.0.0',
    docs: '/api/v1/health',
  });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
