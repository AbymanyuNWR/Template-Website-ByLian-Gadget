const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Custom L7 WAF (Step 34)
 * Senior Architecture: Edge Security Hardening
 */
class WAFMiddleware {
  constructor() {
    this.BLACKLIST_PATTERNS = [
      /<script.*?>/gi, // Simple XSS
      /union\s+select/gi, // SQL Injection
      /OR\s+1=1/gi, // SQL Injection
      /\.\.\//g,    // Path Traversal
      /eval\(.*?\)/gi // JS Injection
    ];
  }

  /**
   * Intercept Request
   */
  intercept(req, res, next) {
    const payload = JSON.stringify({
      body: req.body,
      query: req.query,
      params: req.params
    });

    // 1. SCAN FOR MALICIOUS PATTERNS (Super Logic)
    for (const pattern of this.BLACKLIST_PATTERNS) {
      if (pattern.test(payload)) {
        logger.error(`🛡️ WAF BLOCKED: Ancaman terdeteksi dari IP ${req.ip} menggunakan pola: ${pattern}`);
        return res.status(403).json({
          status: 403,
          message: 'Akses ditolak oleh sistem keamanan ByLian (WAF Alert). Aktivitas Anda telah dicatat.'
        });
      }
    }

    next();
  }
}

module.exports = new WAFMiddleware();
