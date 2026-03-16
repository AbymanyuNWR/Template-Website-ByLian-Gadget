const { logger } = require('@bylian/utils');
const Order = require('../models/Order');

/**
 * ByLian Gadget - Data Warehouse Connector (Step 31/32)
 * Senior Architecture: ETL (Extract, Transform, Load) Pipeline
 */
class DWHConnector {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.batchSize = 100;
  }

  /**
   * Extract & Transform Orders for Analytics
   */
  async syncOrdersToDWH() {
    logger.info('🛰️ DWH Connector: Memulai sinkronisasi data transaksi harian...');
    
    try {
      const startTime = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const orders = await Order.find({ createdAt: { $gte: startTime } });

      if (orders.length === 0) {
        logger.info('ℹ️ DWH Connector: Tidak ada data baru untuk disinkronisasi.');
        return;
      }

      // 1. ALGORITHM: FLATTENING & CLEANING (Super Logic)
      const sanitizedData = orders.map(order => ({
        dwh_id: `DW-${order._id}`,
        timestamp: order.createdAt,
        gmv: order.totalAmount,
        net_revenue: order.totalAmount - (order.taxAmount || 0),
        tax: order.taxAmount || 0,
        branch_city: order.branchCity || 'Tegal',
        platform: order.source || 'WEB_FRONTEND',
        categories: order.items.map(i => i.category).join('|'),
        user_tier: order.userTier || 'BRONZE'
      }));

      // 2. BATCH UPLOAD (Simulated)
      await this.pushToExternalDWH(sanitizedData);
      
      logger.info(`✅ DWH Connector: Berhasil sinkronisasi ${sanitizedData.length} baris data.`);
    } catch (err) {
      logger.error(`❌ DWH Connector Failure: ${err.message}`);
      // In production, triggers alert to data engineering team
    }
  }

  async pushToExternalDWH(data) {
    // Mocking REST call to Google BigQuery / AWS Redshift
    return new Promise(resolve => setTimeout(resolve, 500));
  }
}

module.exports = new DWHConnector(process.env.DWH_ENDPOINT);
