const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - DB Connection Guard (Step 23)
 * Senior Architecture: Resource Exhaustion Prevention
 */
class DBConnectionGuard {
  constructor(poolSize = 100) {
    this.MAX_POOL_SIZE = poolSize;
    this.activeConnections = 0;
    this.waitingQueue = [];
  }

  /**
   * Acquire Connection Slot
   */
  async acquire() {
    // 1. ALGORITHM: ADAPTIVE THROTTLING
    if (this.activeConnections >= this.MAX_POOL_SIZE) {
      logger.warn(`🗄️ DB_GUARD: Pool penuh (${this.activeConnections}/${this.MAX_POOL_SIZE}). Mengantrekan request...`);
      
      return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          this.waitingQueue = this.waitingQueue.filter(q => q.timeout !== timeout);
          reject(new Error('DB_TIMEOUT: Server terlalu sibuk untuk melayani koneksi database baru.'));
        }, 5000); // 5s timeout

        this.waitingQueue.push({ resolve, timeout });
      });
    }

    this.activeConnections++;
    logger.debug(`🗄️ DB_GUARD: Koneksi diberikan (${this.activeConnections}/${this.MAX_POOL_SIZE})`);
    return true;
  }

  /**
   * Release Connection Slot
   */
  release() {
    this.activeConnections = Math.max(0, this.activeConnections - 1);
    
    if (this.waitingQueue.length > 0) {
      const { resolve, timeout } = this.waitingQueue.shift();
      clearTimeout(timeout);
      this.activeConnections++;
      resolve(true);
      logger.info('🗄️ DB_GUARD: Slot tersedia. Memproses antrean database.');
    }
  }

  getStatus() {
      return {
          capacity: this.MAX_POOL_SIZE,
          active: this.activeConnections,
          queued: this.waitingQueue.length,
          load: ((this.activeConnections / this.MAX_POOL_SIZE) * 100).toFixed(1) + '%'
      };
  }
}

module.exports = DBConnectionGuard;
