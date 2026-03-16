const { logger } = require('@bylian/utils');
const Redis = require('ioredis');

/**
 * ByLian Gadget - Multi-Layer Caching (Step 16)
 * Senior Architecture: High Performance Data Access
 */
class CacheOrchestrator {
  constructor() {
    this.l1 = new Map(); // Local Memory Cache (Super fast)
    this.l2 = new Redis(process.env.REDIS_HOST); // Shared Redis Cache
    this.l1TTL = 60000; // 1 Minute
  }

  /**
   * Smart Get (L1 -> L2 -> Origin)
   */
  async get(key, originFetcher, ttl = 3600) {
    // 1. TRY L1 (MEMORY)
    const cachedL1 = this.l1.get(key);
    if (cachedL1 && cachedL1.expiry > Date.now()) {
      logger.debug(`⚡ Cache L1 Hit: ${key}`);
      return cachedL1.value;
    }

    // 2. TRY L2 (REDIS)
    const cachedL2 = await this.l2.get(key);
    if (cachedL2) {
      logger.debug(`🚀 Cache L2 Hit: ${key}`);
      const parsed = JSON.parse(cachedL2);
      
      // Update L1 for future fast access
      this.l1.set(key, { value: parsed, expiry: Date.now() + this.l1TTL });
      return parsed;
    }

    // 3. FETCH FROM ORIGIN (DB)
    logger.info(`🔍 Cache Miss: ${key}. Fetching from origin...`);
    const data = await originFetcher();

    // 4. POPULATE CACHES
    if (data) {
      await this.l2.set(key, JSON.stringify(data), 'EX', ttl);
      this.l1.set(key, { value: data, expiry: Date.now() + this.l1TTL });
    }

    return data;
  }

  /**
   * Invalidate (Flush both layers)
   */
  async invalidate(key) {
    logger.info(`🗑️ Invaliding Cache: ${key}`);
    this.l1.delete(key);
    await this.l2.del(key);
  }
}

module.exports = new CacheOrchestrator();
