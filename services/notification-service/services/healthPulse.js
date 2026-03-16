const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - System Health Pulse Aggregator (Step 8/9)
 * Senior Architecture: Unified Mesh Observability
 */
class HealthPulseAggregator {
  constructor() {
    this.serviceHealthMap = new Map();
  }

  /**
   * Register or Update Pulse
   * @param {String} serviceName 
   * @param {Object} metrics - { cpu, memory, errorRate, p99Latency }
   */
  updatePulse(serviceName, metrics) {
    logger.debug(`💓 Receiving Pulse from [${serviceName}]`);

    // 1. SCORING ALGORITHM (Super Logic)
    let score = 100;
    
    // Penalize high CPU
    if (metrics.cpu > 70) score -= (metrics.cpu - 70) * 0.5;
    if (metrics.cpu > 90) score -= 20;

    // Penalize Error Rates
    if (metrics.errorRate > 1) score -= (metrics.errorRate * 10); // 1% error = -10 points

    // Penalize Latency (Standard budget 500ms)
    if (metrics.p99Latency > 500) score -= Math.min(30, (metrics.p99Latency - 500) / 10);

    const healthStatus = score > 80 ? 'EXCELLENT' : score > 50 ? 'STABLE' : 'CRITICAL';
    
    this.serviceHealthMap.set(serviceName, {
      score: Math.max(0, Math.round(score)),
      status: healthStatus,
      lastCheck: new Date(),
      metrics
    });

    if (healthStatus === 'CRITICAL') {
      logger.error(`🚨 SYSTEM PULSE ALERT: [${serviceName}] is in CRITICAL state (Score: ${score})!`);
    }

    return this.serviceHealthMap.get(serviceName);
  }

  /**
   * Get Holistic Global Health
   */
  getGlobalHealth() {
    const services = Array.from(this.serviceHealthMap.values());
    if (services.length === 0) return { globalScore: 100, status: 'UNKNOWN' };

    const totalScore = services.reduce((sum, s) => sum + s.score, 0);
    const globalScore = Math.round(totalScore / services.length);

    return {
      globalScore,
      status: globalScore > 75 ? 'HEALTHY' : 'DEGRADED',
      activeServices: this.serviceHealthMap.size,
      details: Object.fromEntries(this.serviceHealthMap)
    };
  }
}

module.exports = new HealthPulseAggregator();
