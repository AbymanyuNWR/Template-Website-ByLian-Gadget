const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const morgan = require('morgan');
const { env, app: appConfig, db: dbConfig, logging } = require('@bylian/config');
const { logger, AppError } = require('@bylian/utils');
const zkpValidator = require('@bylian/utils/zkpValidator');
const iamService = require('./services/iamService');

/**
 * ByLian Gadget - Auth Service Engine
 * High-performance, secure authentication entry point.
 */
const app = express();

// 1. GLOBAL MIDDLEWARE
app.use(helmet()); // Set security HTTP headers
app.use(cors({ origin: true, credentials: true })); // Handle CORS with credentials
app.use(express.json({ limit: '10kb' })); // Body parser, reading data from body into req.body
app.use(cookieParser()); // Parse cookies for Refresh Tokens
app.use(mongoSanitize()); // Data sanitization against NoSQL query injection
app.use(xss()); // Data sanitization against XSS
app.use(hpp()); // Prevent HTTP Parameter Pollution
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } })); // Performance logging

// 2. DATABASE CONNECTIVITY
const connectDB = async () => {
  try {
    await mongoose.connect(dbConfig.mongoUri, {
      maxPoolSize: 10, // Connection pool for high traffic
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    logger.info('✅ Auth Service: MongoDB Connected Successfully');
  } catch (err) {
    logger.error(`❌ MongoDB Connection Error: ${err.message}`);
    process.exit(1);
  }
};

// 3. ROUTES
const authRoutes = require('./routes/authRoutes');
app.use('/api/v1/auth', authRoutes);

// 4. HEALTHCHECK
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    service: 'auth-service',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 4. ERROR HANDLING (Global)
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  logger.error(`[Error] ${err.message}`, { stack: err.stack, requestId: req.id });

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    ...(env === 'development' && { stack: err.stack })
  });
});

// 5. BOOTSTRAP SCRIPT
const PORT = process.env.PORT || 4001;
const server = app.listen(PORT, async () => {
  await connectDB();
  logger.info(`🚀 Auth Service running on port ${PORT} in ${env} mode`);
});

// 6. GRACEFUL SHUTDOWN
process.on('SIGTERM', () => {
  logger.info('SIGTERM RECEIVED. Shutting down gracefully...');
  server.close(() => {
    mongoose.connection.close(false, () => {
      logger.info('Process terminated!');
    });
  });
});
