const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Resilient Retry Agent (Step 51)
 * Senior Architecture: Network-to-Network Reliability
 */
class RetryPolicy {
  /**
   * Execute with Exponential Backoff
   * @param {Function} action 
   * @param {Number} maxRetries 
   */
  async execute(action, maxRetries = 3) {
    let attempt = 0;
    let delay = 1000; // Start at 1s

    while (attempt < maxRetries) {
      try {
        return await action();
      } catch (err) {
        attempt++;
        if (attempt >= maxRetries) throw err;

        // 1. EXPONENTIAL BACKOFF + JITTER (Super Logic)
        // Formulas: delay = (2^attempt * 1000) + random_jitter
        const jitter = Math.random() * 500;
        const sleepTime = delay + jitter;
        
        logger.warn(`🔄 RETRY [Attempt ${attempt}/${maxRetries}]: Gagal (${err.message}). Menunggu ${Math.round(sleepTime)}ms...`);
        
        await new Promise(resolve => setTimeout(resolve, sleepTime));
        delay *= 2; // Double the delay
      }
    }
  }
}

module.exports = new RetryPolicy();
