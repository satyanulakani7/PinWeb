import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config.js';
import { logger } from './logger.js';
import apiRoutes from './routes/api.js';
import { requestLogger } from './middleware/request-logger.js';
import { errorHandler } from './middleware/error-handler.js';

import path from 'path';
import fs from 'fs';

const app = express();

// Security headers
app.use(helmet());

// CORS — allow configured frontend origin(s) + Vercel previews
const allowedOrigins = config.FRONTEND_URL
  ? config.FRONTEND_URL.split(',').map((s) => s.trim())
  : ['*'];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser requests (curl, server-to-server, mobile)
      if (!origin) return callback(null, true);
      // Allow wildcard or exact matches
      if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // Allow Vercel preview or production deployments
      if (/^https:\/\/.*\.vercel\.app$/.test(origin)) {
        return callback(null, true);
      }
      // Allow localhost in development
      if (/^https?:\/\/localhost(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
    maxAge: 86400,
  })
);

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30, // 30 requests per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many requests. Please wait a moment and try again.',
    },
  },
});

// Stricter rate limit for resolve endpoint
const resolveLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 10, // 10 resolves per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many requests. Please wait a moment and try again.',
    },
  },
});

// Body parsing
app.use(express.json({ limit: '1mb' }));

// Request logging
app.use(requestLogger);

// Apply general rate limit
app.use('/api', apiLimiter);

// Apply stricter limit to resolve
app.use('/api/pinterest/resolve', resolveLimiter);

// API routes
app.use('/api', apiRoutes);

// Serve frontend static build if present (enables single-service all-in-one deployment)
const possibleDistPaths = [
  path.resolve(process.cwd(), '../frontend/dist'),
  path.resolve(process.cwd(), 'frontend/dist'),
  path.resolve(__dirname, '../../frontend/dist'),
  path.resolve(__dirname, '../frontend/dist'),
];
const frontendDistPath = possibleDistPaths.find((p) => fs.existsSync(p));
if (frontendDistPath) {
  logger.info({ path: frontendDistPath }, 'Serving static frontend build');
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

// Global error handler
app.use(errorHandler);

// Start server
app.listen(config.PORT, () => {
  logger.info(
    {
      port: config.PORT,
      env: config.NODE_ENV,
      frontendUrl: config.FRONTEND_URL,
    },
    `🚀 PinDown backend running on port ${config.PORT}`
  );
});

export default app;
