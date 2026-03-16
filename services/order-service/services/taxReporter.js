const { logger } = require('@bylian/utils');
const Order = require('../models/Order');

/**
 * ByLian Gadget - Automated Tax Reporter (Step 41)
 * Senior Architecture: Fiscal Compliance Automation
 */
class TaxReporter {
  /**
   * Generate Monthly PPN Report
   * @param {Number} month - 1-12
   * @param {Number} year
   */
  async generateMonthlyReport(month, year) {
    logger.info(`📋 Tax Reporter: Menghasilkan laporan PPN untuk periode ${month}/${year}...`);

    try {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);

      const reconciledOrders = await Order.find({
        status: 'selesai',
        createdAt: { $gte: start, $lte: end }
      });

      // 1. ALGORITHM: TAX AGGREGATION (Super Logic)
      const aggregation = reconciledOrders.reduce((acc, order) => {
        acc.totalGmv += order.totalAmount;
        acc.totalTax += order.taxAmount || 0;
        acc.orderCount++;
        return acc;
      }, { totalGmv: 0, totalTax: 0, orderCount: 0 });

      // 2. COMPLIANCE MAPPING
      const report = {
        entity: 'CV. ByLian Teknologi Tegal',
        period: `${month}-${year}`,
        generatedAt: new Date(),
        summary: aggregation,
        details: reconciledOrders.map(o => ({
            invoice: o.invoiceId,
            date: o.createdAt,
            taxable_base: o.totalAmount - (o.taxAmount || 0),
            ppn_11: o.taxAmount || 0
        }))
      };

      logger.info(`✅ Tax Reporter: Laporan berhasil dibuat. Total PPN Terkumpul: Rp ${aggregation.totalTax.toLocaleString('id-ID')}`);
      
      return report;
    } catch (err) {
      logger.error(`❌ Gagal menghasilkan laporan pajak: ${err.message}`);
      throw err;
    }
  }
}

module.exports = new TaxReporter();
