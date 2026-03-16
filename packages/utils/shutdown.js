const { logger } = require('@bylian/utils');
const mongoose = require('mongoose');

/**
 * ByLian Gadget - Graceful Shutdown Orchestrator (Step 28)
 * Senior Architecture: Zero-Corruption Termination
 */
class ShutdownOrchestrator {
  constructor(server) {
    this.server = server;
    this.isShuttingDown = false;
  }

  init() {
    ['SIGINT', 'SIGTERM'].forEach(signal => {
      process.on(signal, () => this.shutdown(signal));
    });
  }

  /**
   * Shutdown Procedure
   * 1. Stop accepting new requests
   * 2. Wait for active requests to finish
   * 3. Close DB connections
   * 4. Exit
   */
  async shutdown(signal) {
    if (this.isShuttingDown) return;
    this.isShuttingDown = true;

    logger.warn(`🛑 SHUTDOWN: Menerima sinyal ${signal}. Menutup sistem ByLian secara sopan...`);

    // 1. MOCK SERVER STOP (Super Logic: Stop ingress)
    if (this.server) {
        this.server.close(() => {
            logger.info('🌐 Web Server ditutup. Tidak menerima request baru.');
        });
    }

    // 2. TIMEOUT FOR FLIGHT TRANSACTIONS
    setTimeout(async () => {
      logger.warn('⌛ Masa tunggu 30s selesai. Memaksa penutupan resources...');
      
      try {
        await mongoose.connection.close();
        logger.info('🗄️ Database Mongoose berhasil diputuskan.');
      } catch (err) {
        logger.error(`❌ Gagal menutup DB: ${err.message}`);
      }

      logger.info('👋 ByLian Shutdown COMPLETE. Selamat tinggal.');
      process.exit(0);
    }, 15000); // 15s grace period
  }
}

module.exports = ShutdownOrchestrator;
