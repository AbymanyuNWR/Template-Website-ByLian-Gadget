const { logger } = require('@bylian/utils');
const Branch = require('../models/Branch');
const Redis = require('ioredis');

/**
 * ByLian Gadget - Inventory Audit Algorithm (Step 49)
 * Senior Architecture: Data Reconciliation & Auto-healing
 */
class InventoryAuditor {
  constructor() {
    this.redis = new Redis(process.env.REDIS_HOST);
  }

  /**
   * Run System Audit
   * Algorithm: Cross-check every branch product pair
   */
  async runAudit(branchId) {
    logger.info(`🔍 Memulai Audit Inventori Cabang: ${branchId}`);
    
    const discrepancies = [];
    const branch = await Branch.findById(branchId);
    
    if (!branch) return;

    // Simulate scanning products in this branch
    for (const prod of branch.inventory) {
      const redisKey = `stock:${branchId}:${prod.productId}`;
      const redisStock = parseInt(await this.redis.get(redisKey)) || 0;
      const mongoStock = prod.quantity;

      if (redisStock !== mongoStock) {
        discrepancies.push({
          productId: prod.productId,
          redis: redisStock,
          mongo: mongoStock,
          diff: redisStock - mongoStock
        });
      }
    }

    // AUTO-HEALING (Super Logic: Restore from Mongo)
    if (discrepancies.length > 0) {
      logger.warn(`⚠️ Terdeteksi ${discrepancies.length} selisih stok di ${branchId}. Melakukan auto-healing...`);
      for (const d of discrepancies) {
        await this.redis.set(`stock:${branchId}:${d.productId}`, d.mongo);
      }
    }

    return {
      success: true,
      auditedCount: branch.inventory.length,
      healedCount: discrepancies.length,
      report: discrepancies
    };
  }
}

module.exports = new InventoryAuditor();
