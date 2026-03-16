const { logger } = require('@bylian/utils');
const crypto = require('crypto');

/**
 * ByLian Gadget - Automated Secret Rotator (Step 33)
 * Senior Architecture: Dynamic Security Perimeter
 */
class SecretRotator {
  constructor() {
    this.currentSecret = process.env.JWT_ACCESS_SECRET || 'bylian_primary_secret';
    this.oldSecret = null; // Used for graceful transition
  }

  /**
   * Rotate Secret
   */
  rotate() {
    logger.warn('🔑 Secret Rotator: Memulai rotasi kunci keamanan JWT...');

    // 1. PROMOTE CURRENT TO OLD
    this.oldSecret = this.currentSecret;

    // 2. GENERATE NEW SECRET (Super Logic: High entropy)
    this.currentSecret = crypto.randomBytes(64).toString('hex');
    
    logger.info('✅ Rotasi sukses. Kunci lama masih berlaku untuk validasi token lama (Grace Period).');
    
    return {
      active: this.currentSecret,
      legacy: this.oldSecret,
      timestamp: new Date()
    };
  }

  /**
   * Dual-Key Validation
   */
  validate(token, verifyFn) {
      try {
          // Attempt with current secret first
          return verifyFn(token, this.currentSecret);
      } catch (err) {
          // Fallback to old secret for mid-rotation tokens
          if (this.oldSecret) {
              logger.debug('🗝️ Token Validated via Legacy Key.');
              return verifyFn(token, this.oldSecret);
          }
          throw err;
      }
  }
}

module.exports = new SecretRotator();
