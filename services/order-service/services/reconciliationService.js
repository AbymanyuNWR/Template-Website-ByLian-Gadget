const { logger } = require('@bylian/utils');
const Order = require('../models/Order');

/**
 * ByLian Gadget - Revenue Reconciliation Engine
 * Senior Architecture: Financial Data Integrity Logic
 */

/**
 * Reconcile Daily Transactions
 * Algorithm: Cross-reference internal DB vs External Gateway Data (Mocked here as input)
 */
exports.reconcilePayments = async (externalTransations) => {
  logger.info('📊 Memulai rekonsiliasi finansial harian ByLian...');
  
  const results = {
    matched: 0,
    discrepancies: [],
    totalInternal: 0,
    totalExternal: 0
  };

  try {
    // 1. Fetch relevant internal orders (Last 24 hours)
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const internalOrders = await Order.find({ 
      createdAt: { $gte: yesterday },
      status: { $ne: 'dibatalkan' }
    });

    results.totalInternal = internalOrders.reduce((sum, o) => sum + o.totalAmount, 0);

    // 2. Algorithm: Matrix Mapping
    const internalMap = new Map(internalOrders.map(o => [o.stripeSessionId, o]));

    externalTransations.forEach(ext => {
      results.totalExternal += ext.amount;
      const internal = internalMap.get(ext.id);

      if (internal) {
        if (internal.totalAmount === ext.amount) {
          results.matched++;
        } else {
          results.discrepancies.push({
            id: ext.id,
            type: 'AMOUNT_MISMATCH',
            internal: internal.totalAmount,
            external: ext.amount,
            message: `Selisih nominal terdeteksi pada invoice ${internal.invoiceId}`
          });
        }
      } else {
        results.discrepancies.push({
          id: ext.id,
          type: 'MISSING_INTERNAL',
          external: ext.amount,
          message: 'Transaksi eksternal tidak ditemukan di database ByLian.'
        });
      }
    });

    logger.info(`✅ Rekonsiliasi selesai. ${results.matched} cocok, ${results.discrepancies.length} selisih.`);
    
    return {
      status: results.discrepancies.length === 0 ? 'CLEAN' : 'FLAGGED',
      summary: results,
      timestamp: new Date(),
      advice: results.discrepancies.length > 0 ? 'Harap verifikasi manual pada Dashboard Stripe.' : 'Laporan keuangan sinkron.'
    };

  } catch (err) {
    logger.error(`❌ Kegagalan mesin rekonsiliasi: ${err.message}`);
    throw err;
  }
};
