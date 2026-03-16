const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Apriori Bundle Optimizer (Step 64)
 * Senior Architecture: Collaborative Filtering & Upselling
 */
class AprioriOptimizer {
  /**
   * Analyze Transactions
   * @param {Array} transactions - List of orders with item IDs
   * @param {Number} minSupport - Minimal threshold for a pair
   */
  findAssociations(transactions, minSupport = 0.05) {
    logger.info(`🛍️ Apriori: Menganalisis ${transactions.length} transaksi untuk bundling...`);

    const itemFreq = {};
    const pairFreq = {};

    // 1. COUNT FREQUENCIES (Super Logic: Single pass & Pair pass)
    transactions.forEach(tx => {
      const items = [...new Set(tx)]; // Unique items in tx
      
      items.forEach(itm => {
          itemFreq[itm] = (itemFreq[itm] || 0) + 1;
      });

      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const pair = [items[i], items[j]].sort().join(':');
          pairFreq[pair] = (pairFreq[pair] || 0) + 1;
        }
      }
    });

    // 2. FILTER BY SUPPORT
    const totalTx = transactions.length;
    const strongAssociations = Object.entries(pairFreq)
      .map(([pair, count]) => ({
          pair: pair.split(':'),
          support: count / totalTx
      }))
      .filter(p => p.support >= minSupport)
      .sort((a, b) => b.support - a.support);

    logger.info(`✅ Apriori: Ditemukan ${strongAssociations.length} asosiasi produk yang kuat.`);

    return strongAssociations;
  }
}

module.exports = new AprioriOptimizer();
