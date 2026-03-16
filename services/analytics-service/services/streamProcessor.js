const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Analytics Stream Processor (Step 96)
 * Senior Architecture: High-Velocity Metric Aggregation
 */
class StreamProcessor {
  constructor(windowSizeMs = 60000) {
    this.windowSize = windowSizeMs;
    this.events = []; // Circular-buffer like behavior
    this.metrics = {
      tps: 0,
      avgLatency: 0,
      totalRequests: 0
    };
  }

  /**
   * Push Event to Window
   */
  ingest(event) {
    const now = Date.now();
    this.events.push({ ...event, ts: now });
    this._purgeOld(now);
    this._calculateMetrics();
  }

  _purgeOld(now) {
    const cutoff = now - this.windowSize;
    while (this.events.length > 0 && this.events[0].ts < cutoff) {
      this.events.shift();
    }
  }

  /**
   * ALGORITHM: SLIDING WINDOW AGGREGATION (Super Logic)
   */
  _calculateMetrics() {
    if (this.events.length === 0) return;

    const total = this.events.length;
    const sumLatency = this.events.reduce((acc, e) => acc + (e.latency || 0), 0);

    this.metrics.tps = total / (this.windowSize / 1000);
    this.metrics.avgLatency = sumLatency / total;
    this.metrics.totalRequests += 1; // Persistent total
    
    logger.debug(`📊 Analytics: TPS ${this.metrics.tps.toFixed(2)} | Avg Latency ${this.metrics.avgLatency.toFixed(1)}ms`);
  }

  getCurrentMetrics() {
    return this.metrics;
  }
}

module.exports = StreamProcessor;
