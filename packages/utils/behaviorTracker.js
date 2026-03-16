const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - User Behavior Engine (Step 34)
 * Senior Architecture: Event Stream Tracking
 */
class BehaviorTracker {
  constructor() {
    this.buffer = [];
    this.limit = 50; 
  }

  /**
   * Track Event (Super Logic: Buffered flushing to prevent DB load)
   */
  async track(userId, eventType, metadata) {
    const event = {
      userId,
      event: eventType,
      path: metadata.path,
      productId: metadata.productId,
      timestamp: new Date(),
      device: metadata.userAgent,
      region: metadata.region || 'Tegal'
    };

    this.buffer.push(event);
    
    logger.debug(`📍 Event Logged: ${eventType} by ${userId}`);

    if (this.buffer.length >= this.limit) {
      await this.flush();
    }
  }

  /**
   * Persist Buffer to Analytic Store (Elasticsearch/ClickHouse)
   */
  async flush() {
    const dataToPersist = [...this.buffer];
    this.buffer = [];
    
    try {
      logger.info(`💾 Behavior Engine: Melakukan flushing ${dataToPersist.length} event ke Analytic Store.`);
      // Mocking persistence call
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (err) {
      logger.error('❌ Gagal flushing behavior buffer.');
      this.buffer = [...dataToPersist, ...this.buffer]; // Restore on fail
    }
  }
}

module.exports = new BehaviorTracker();
