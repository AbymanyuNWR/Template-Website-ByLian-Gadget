const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Memory Leak Sentinel (Step 12)
 * Senior Architecture: Long-term Runtime Stability
 */
class MemorySentinel {
  constructor() {
    this.memoryHistory = [];
    this.DANGER_THRESHOLD_MB = 1000; // 1GB heap limit simulation
  }

  /**
   * Monitor Heap pulse
   */
  pulse() {
    const memory = process.memoryUsage();
    const heapUsedMB = Math.round(memory.heapUsed / 1024 / 1024);

    this.memoryHistory.push(heapUsedMB);
    if (this.memoryHistory.length > 50) this.memoryHistory.shift();

    // 1. ALGORITHM: LEAK DETECTION (Super Logic: Continuous upward trend)
    this.analyzeTrend();

    if (heapUsedMB > this.DANGER_THRESHOLD_MB) {
        logger.error(`🔥 MEMORY ALERT: Penggunaan Heap (${heapUsedMB}MB) melewati batas kritis!`);
    }
  }

  analyzeTrend() {
      if (this.memoryHistory.length < 20) return;

      const firstHalf = this.memoryHistory.slice(0, 10).reduce((a,b)=>a+b) / 10;
      const secondHalf = this.memoryHistory.slice(-10).reduce((a,b)=>a+b) / 10;

      // If average memory is growing significantly without drops
      if (secondHalf > firstHalf * 1.5) {
          logger.warn(`🚱 SENSING LEAK: Terdeteksi pola kebocoran memori (Growth: ${((secondHalf/firstHalf - 1)*100).toFixed(0)}%). Segera profiling NodeJS.`);
      }
  }
}

module.exports = new MemorySentinel();
