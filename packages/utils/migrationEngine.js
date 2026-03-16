const { logger } = require('@bylian/utils');
const mongoose = require('mongoose');

/**
 * ByLian Gadget - Migration Engine with Auto-Rollback (Step 57)
 * Senior Architecture: Zero-Downtime Data Evolution
 */
class MigrationEngine {
  constructor() {
    this.MigrationModel = mongoose.model('Migration', new mongoose.Schema({
      version: Number,
      name: String,
      status: String, // [PENDING, APPLIED, FAILED]
      appliedAt: Date
    }));
  }

  /**
   * Execute Migration Task
   */
  async migrate(version, name, upLogic, downLogic) {
    logger.info(`📋 Migration [v${version}]: Memulai migrasi "${name}"...`);

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // 1. EXECUTE "UP" LOGIC (Super Logic: Transactional)
      await upLogic(session);

      // 2. MARK AS APPLIED
      await this.MigrationModel.create([{
        version,
        name,
        status: 'APPLIED',
        appliedAt: new Date()
      }], { session });

      await session.commitTransaction();
      logger.info(`✅ Migration [v${version}]: Sukses diterapkan.`);
    } catch (err) {
      // 3. AUTO-ROLLBACK (Super Logic: Safety First)
      logger.error(`🚨 MIGRATION FAILED [v${version}]: ${err.message}. Melakukan rollback otomatis!`);
      await session.abortTransaction();
      
      try {
          await downLogic(); // Manual cleanup if needed outside transaction
          logger.warn(`⏪ Rollback manual untuk v${version} selesai.`);
      } catch (rollbackErr) {
          logger.error(`😱 CRITICAL: Gagal melakukan rollback untuk v${version}! Segera cek database manual.`);
      }

      throw err;
    } finally {
      session.endSession();
    }
  }
}

module.exports = new MigrationEngine();
