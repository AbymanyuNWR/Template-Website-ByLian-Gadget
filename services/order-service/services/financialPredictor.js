const { logger } = require('@bylian/utils');
const Order = require('../models/Order');

/**
 * ByLian Gadget - Financial Health Predictor (Step 95)
 * Senior Architecture: CFO-level Intelligence Dashboard
 */
class FinancialPredictor {
  /**
   * Calculate Runway
   * @param {Number} currentCash - Kas tersedia di bank
   * @param {Number} operationalBurn - Pengeluaran rutin (Gaji, Server, Sewa)
   */
  async calculateRunway(currentCash, operationalBurn) {
    logger.info('📊 Financial Metrics: Menghitung Runway & Profitability...');

    try {
      const last30Days = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const orders = await Order.find({ 
        createdAt: { $gte: last30Days },
        status: 'selesai'
      });

      // 1. GROSS REVENUE & MARGIN (Super Logic)
      const monthlyRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
      const estimatedMargin = 0.15; // ByLian Average 15%
      const grossProfit = monthlyRevenue * estimatedMargin;

      // 2. NET BURN CALCULATION
      const netBurn = operationalBurn - grossProfit;
      
      const status = netBurn > 0 ? 'NEGATIVE_CASHFLOW' : 'PROFITABLE';
      const monthsRunway = netBurn > 0 ? (currentCash / netBurn).toFixed(1) : 'INFINITY';

      logger.info(`📈 Hasil Proyeksi: Stat: ${status} | Runway: ${monthsRunway} bulan`);

      return {
        metrics: {
          monthlyRevenue,
          grossProfit,
          monthlyBurn: operationalBurn,
          netBurn: Math.max(0, netBurn),
          currentCash
        },
        projections: {
          status,
          monthsRunway,
          advice: netBurn > 0 ? 
            'Pertimbangkan efisiensi biaya infrastruktur atau tingkatkan AOV via Bundling.' : 
            'Arus kas sehat. Siap untuk ekspansi ke cabang baru di Surabaya.'
        },
        period: 'Last 30 Days'
      };

    } catch (err) {
      logger.error(`❌ Kegagalan prediksi finansial: ${err.message}`);
      throw err;
    }
  }
}

module.exports = new FinancialPredictor();
