const { logger } = require('@bylian/utils');
const Redis = require('ioredis');

/**
 * ByLian Gadget - Distributed Lock Manager (Step 82)
 * Senior Architecture: Mutual Exclusion in Cluster
 */
class DistributedLock {
  constructor() {
    this.redis = new Redis(process.env.REDIS_HOST);
  }

  /**
   * Acquire Lock
   * @param {String} resource - resource name
   * @param {Number} ttl - Lock duration in MS
   */
  async lock(resource, ttl = 5000) {
    const lockKey = `lock:${resource}`;
    const token = Math.random().toString(36).substring(7);

    logger.debug(`🔒 Attempting Lock: ${resource}`);

    // 1. ATOMIC ACQUISITION (Super Logic: SET NX PX)
    const acquired = await this.redis.set(lockKey, token, 'PX', ttl, 'NX');

    if (acquired) {
      logger.info(`✅ Lock ACQUIRED: ${resource}`);
      return { resource, token };
    } else {
      logger.warn(`🚫 Lock FAILED: ${resource} sedang dikunci process lain.`);
      return null;
    }
  }

  /**
   * Release Lock (Atomic Safe Release)
   */
  async unlock(lock) {
    if (!lock) return;

    const luaScript = `
        if redis.call("get", KEYS[1]) == ARGV[1] then
            return redis.call("del", KEYS[1])
        else
            return 0
        end
    `;

    const result = await this.redis.eval(luaScript, 1, `lock:${lock.resource}`, lock.token);
    
    if (result === 1) {
      logger.info(`🔓 Lock RELEASED: ${lock.resource}`);
    } else {
      logger.error(`❌ Lock UNLOCK FAILED: Token mismatch for ${lock.resource}. Lock may have expired.`);
    }

    return result === 1;
  }
}

module.exports = new DistributedLock();
