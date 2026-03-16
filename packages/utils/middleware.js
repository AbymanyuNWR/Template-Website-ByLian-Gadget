const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const { logger } = require('./index');

/**
 * ByLian Gadget - Enterprise Security Suite (Step 9)
 * Senior Architecture: Defense-in-depth Middleware
 */

// 1. SLIDING WINDOW RATE LIMITER
exports.standardLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Terlalu banyak permintaan dari IP ini (ByLian Shield Anti-DDoS). Silakan coba lagi dalam 15 menit.'
  },
  handler: (req, res, next, options) => {
    logger.warn(`🚫 Rate limit exceeded for IP: ${req.ip}`);
    res.status(options.statusCode).send(options.message);
  }
});

// 2. BRUTE FORCE PROTECTION for Auth
exports.authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // 5 login attempts
    message: {
        status: 429,
        message: 'Akun terproteksi. Terlalu banyak percobaan login. Silakan hubungi support ByLian Tegal.'
    }
});

// 3. HARDENED HEADERS (Helmet Config)
exports.applySecurityHeaders = (app) => {
    app.use(helmet());
    app.use(helmet.contentSecurityPolicy({
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            imgSrc: ["'self'", "data:", "https://res.cloudinary.com"],
            connectSrc: ["'self'", "wss://socket.bylian.com"]
        }
    }));
    logger.info('🛡️ ByLian Security Headers applied: Protection active.');
};
