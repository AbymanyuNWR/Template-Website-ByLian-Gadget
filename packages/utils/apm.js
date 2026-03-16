const { v4: uuidv4 } = require('uuid');
const { logger } = require('./index');

/**
 * ByLian Gadget - APM Tracing Interceptor (Step 4)
 * Senior Architecture: Full-mesh Observability
 */
class APMInterceptor {
  /**
   * Middleware for Express
   */
  middleware(req, res, next) {
    // 1. TRACE PROPAGATION (Super Logic)
    // Pull from header or generate new if root request
    req.traceId = req.headers['x-bylian-trace-id'] || `TRC-${uuidv4().substring(0, 8)}`;
    req.startTime = Date.now();

    // 2. LOG CONTEXT INJECTION (Senior standards)
    logger.info(`🌐 [REQUEST_START] ${req.method} ${req.url} | TID: ${req.traceId}`);

    // Capture response finish
    res.on('finish', () => {
      const duration = Date.now() - req.startTime;
      logger.info(`✅ [REQUEST_END] ${req.method} ${req.url} | TID: ${req.traceId} | Status: ${res.statusCode} | Duration: ${duration}ms`);
      
      if (duration > 1000) {
        logger.warn(`🐌 SLOW_REQUEST: TID ${req.traceId} melebihi budget latensi!`);
      }
    });

    // Pass downstream
    res.setHeader('x-bylian-trace-id', req.traceId);
    next();
  }

  /**
   * Helper for Inter-service Calls
   */
  getHeaders(req) {
      return { 'x-bylian-trace-id': req?.traceId || uuidv4() };
  }
}

module.exports = new APMInterceptor();
