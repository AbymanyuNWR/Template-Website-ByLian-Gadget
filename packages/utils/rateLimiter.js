const { logger } = require('@bylian/utils');
const Redis = require('ioredis');

/**
 * ByLian Gadget - Sliding Window Rate Limiter (Step 29/35)
 * Senior Architecture: Burst Protection & Backpressure
 */
class RateLimiter {
  constructor() {
    this.redis = new Redis(process.env.REDIS_HOST);
  }

  /**
   * Check Rate Limit
   * Algorithm: Atomic LUA Script (Sliding Window)
   */
  async isAllowed(key, limit = 100, windowSec = 60) {
    const now = Date.now();
    const windowStart = now - (windowSec * 1000);
    
    // 1. LUA SCRIPT: Atomic list removal and count (Super Logic)
    const luaScript = `
        redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, ARGV[1])
        local count = redis.call('ZCARD', KEYS[1])
        if count < tonumber(ARGV[2]) then
            redis.call('ZADD', KEYS[1], ARGV[3], ARGV[3])
            redis.call('EXPIRE', KEYS[1], ARGV[4])
            return 1
        else
            return 0
        end
    `;

    const result = await this.redis.eval(luaScript, 1, `rl:${key}`, windowStart, limit, now, windowSec);

    if (result === 0) {
      logger.warn(`🔥 RATE_LIMIT: User ${key} melewati batas ${limit}/${windowSec}s!`);
    }

    return result === 1;
  }

  /**
   * Middleware usage
   */
  middleware(limit, window) {
      return async (req, res, next) => {
          const identifier = req.ip; // Or user ID
          const allowed = await this.isAllowed(identifier, limit, window);
          
          if (!allowed) {
              return res.status(429).json({ 
                  status: 429, 
                  message: 'Terlalu banyak permintaan. Mohon tunggu sejenak demi kestabilan ByLian.' 
              });
          }
          next();
      };
  }
}

module.exports = new RateLimiter();
