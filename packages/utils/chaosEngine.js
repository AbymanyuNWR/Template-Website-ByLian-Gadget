const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Chaos Engineering Engine (Step 49)
 * Senior Architecture: Proactive Failure Inoculation
 */
class ChaosEngine {
  constructor() {
    this.isActive = false;
    this.failureProbabilities = {
      LATENCY: 0.1, // 10% chance of 2-5s delay
      CRASH: 0.02,   // 2% chance of process.exit() simulation
      DROPPED_PKT: 0.05 // 5% chance of returning 500
    };
  }

  /**
   * Inject Chaos (Super Logic: Middleware for failure simulation)
   */
  async inject(serviceName, action) {
    if (!this.isActive) return await action();

    const dice = Math.random();

    // 1. LATENCY INJECTION
    if (dice < this.failureProbabilities.LATENCY) {
      const delay = Math.floor(Math.random() * 3000) + 2000;
      logger.warn(`🌩️ CHAOS [${serviceName}]: Menyuntikkan latensi ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    // 2. ERROR INJECTION
    if (dice < (this.failureProbabilities.LATENCY + this.failureProbabilities.DROPPED_PKT)) {
       logger.error(`🌩️ CHAOS [${serviceName}]: Menyuntikkan kegagalan paket (500 Internal Error).`);
       throw new Error(`CHAOS_FAILURE: Gangguan jaringan disimulasikan pada ${serviceName}`);
    }

    return await action();
  }

  activate() {
    this.isActive = true;
    logger.warn('🚨 CHAOS ENGINE ACTIVATED: Sistem ByLian kini dalam mode simulasi bencana.');
  }

  deactivate() {
    this.isActive = false;
    logger.info('🟢 Chaos Engine Deactivated: Sistem kembali ke mode stabil.');
  }
}

module.exports = new ChaosEngine();
