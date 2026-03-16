const { logger } = require('@bylian/utils');
const Redis = require('ioredis');

/**
 * ByLian Gadget - Idempotency Controller (Step 48)
 * Senior Architecture: Duplicate Transaction Prevention
 */
class IdempotencyHandler {
  constructor() {
    this.redis = new Redis(process.env.REDIS_HOST);
  }

  /**
   * Wrap Action with Idempotency
   * @param {String} key - Uniq token (e.g. Idempotency-Key header)
   * @param {Function} action - Logic to execute
   */
  async execute(key, action) {
    if (!key) return await action(); // No key, process normally

    const lockKey = `idempotency:${key}`;
    
    // 1. CHECK FOR EXISTING RESULT
    const cachedResult = await this.redis.get(lockKey);
    if (cachedResult) {
      logger.warn(`♻️ Idempotency: Mendeteksi request duplikat untuk key ${key}. Mengembalikan hasil cache.`);
      return JSON.parse(cachedResult);
    }

    // 2. ATOMIC LOCKING (Super Logic: SET NX to prevent race conditions)
    const acquired = await this.redis.set(lockKey, 'PROCESSING', 'NX', 'EX', 300); // 5 min lock
    
    if (!acquired) {
      throw new Error('REQUEST_IN_PROGRESS: Transaksi ini sedang diproses.');
    }

    try {
      const result = await action();
      
      // 3. STORE FINAL RESULT
      await this.redis.set(lockKey, JSON.stringify(result), 'EX', 86400); // Keep result for 24h
      
      return result;
    } catch (err) {
      // 4. CLEANUP ON FAILURE (Allow retry)
      await this.redis.del(lockKey);
      throw err;
    }
  }
}

module.exports = new IdempotencyHandler();
