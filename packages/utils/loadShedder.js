const { logger } = require('@bylian/utils');
const os = require('os');

/**
 * ByLian Gadget - Load Shedding Controller (Step 20)
 * Senior Architecture: Adaptive System Survival
 */
class LoadShedder {
  constructor() {
    this.CRITICAL_CPU_LIMIT = 85; // 85% CPU
    this.CRITICAL_MEM_LIMIT = 90; // 90% Memory
    this.isDegradedMode = false;
  }

  /**
   * Evaluate System Health & Shed Load
   */
  evaluateLoad() {
    const cpuLoad = os.loadavg()[0] * 10; // CPU load last 1 min (approx %)
    const memUsage = (1 - (os.freemem() / os.totalmem())) * 100;

    const shouldShed = cpuLoad > this.CRITICAL_CPU_LIMIT || memUsage > this.CRITICAL_MEM_LIMIT;

    if (shouldShed && !this.isDegradedMode) {
      this.activateDegradedMode();
    } else if (!shouldShed && this.isDegradedMode) {
      this.deactivateDegradedMode();
    }

    return {
      status: this.isDegradedMode ? 'DEGRADED' : 'OPTIMAL',
      metrics: { cpu: cpuLoad.toFixed(1), mem: memUsage.toFixed(1) }
    };
  }

  /**
   * Super Logic: Automatic Feature Toggling
   */
  activateDegradedMode() {
    this.isDegradedMode = true;
    logger.error('🌋 LOAD SHEDDING ACTIVE: Beban sistem kritis! Menonaktifkan fitur non-esensial (Rekomendasi, AI Chat, Background Stats).');
    // In production, this sets a flag in Redis/Config checked by other services
  }

  deactivateDegradedMode() {
    this.isDegradedMode = false;
    logger.info('🟢 LOAD RECOVERED: Beban sistem kembali normal. Mengaktifkan kembali seluruh fitur ByLian.');
  }

  /**
   * Middleware check
   */
  handleRequest(featureName, res, next) {
      if (this.isDegradedMode && featureName !== 'CHECKOUT' && featureName !== 'PAYMENT') {
          logger.warn(`🛑 Shedding Load: Feature [${featureName}] ditangguhkan demi kestabilan checkout.`);
          return res.status(503).json({ 
              status: 503, 
              message: 'Sistem sedang sangat sibuk. Kami mengutamakan proses checkout demi kenyamanan Anda.' 
          });
      }
      next();
  }
}

module.exports = new LoadShedder();
