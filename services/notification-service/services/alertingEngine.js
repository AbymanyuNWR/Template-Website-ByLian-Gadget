const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Adaptive Alerting Engine (Step 3)
 * Senior Architecture: Dynamic Anomaly Detection
 */
class AdaptiveAlerting {
  constructor() {
    this.history = [];
    this.WINDOW_SIZE = 60; // 1 hour of minute-by-minute data
    this.THROSHOLD_SIGMA = 3; // 3-Sigma rule for anomalies
  }

  /**
   * Monitor Metric (e.g. RPM - Requests Per Minute)
   */
  pushMetric(val) {
    this.history.push(val);
    if (this.history.length > this.WINDOW_SIZE) {
        this.history.shift();
    }

    this.analyze();
  }

  /**
   * ALGORITHM: ANOMALY DETECTION (Super Logic)
   */
  analyze() {
    if (this.history.length < 10) return;

    const mean = this.history.reduce((a, b) => a + b) / this.history.length;
    const variance = this.history.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / this.history.length;
    const stdDev = Math.sqrt(variance);

    const latest = this.history[this.history.length - 1];
    const zScore = (latest - mean) / (stdDev || 1);

    logger.debug(`🔬 Alerting Check: Latest: ${latest} | Mean: ${mean.toFixed(1)} | Z-Score: ${zScore.toFixed(2)}`);

    if (Math.abs(zScore) > this.THROSHOLD_SIGMA) {
      logger.error(`🚨 ANOMALY DETECTED: Metrik menyimpang drastis! Z-Score: ${zScore.toFixed(2)}. Memicu notifikasi darurat.`);
      this.triggerAlert(latest, mean, zScore);
    }
  }

  triggerAlert(value, expected, sigma) {
      // Mocking alert to Slack/PagerDuty
      logger.info('📢 High Priority Alert: [ANOMALY_TRAFFIC] Sistem ByLian mengalami lonjakan/drop tak wajar.');
  }
}

module.exports = new AdaptiveAlerting();
