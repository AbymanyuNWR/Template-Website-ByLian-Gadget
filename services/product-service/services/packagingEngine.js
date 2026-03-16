const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Sustainability Packaging Engine (Step 56)
 * Senior Architecture: Corporate Social Responsibility (CSR) Logic
 */
class PackagingEngine {
  /**
   * Suggest Packaging
   * @param {Object} product - Product details (Fragility, Size)
   */
  suggestPackaging(product) {
    logger.info(`🌿 Sustainability: Mendesain kemasan untuk ${product.name}`);

    // 1. MATERIAL SCORING (Super Logic)
    // Categories: PLASTIC (Low), RECYCLED_PAPER (Medium), BIO_DEGRADABLE (High)
    const options = [
        { type: 'BYLIAN_BIO_LITE', ecoScore: 90, cost: 5000, protection: 'LOW' },
        { type: 'BYLIAN_KRAFT_PRO', ecoScore: 70, cost: 8000, protection: 'MEDIUM' },
        { type: 'BYLIAN_PREMIUM_ARMOR', ecoScore: 40, cost: 15000, protection: 'EXTREME' }
    ];

    // 2. DECISION MATRIX
    let selected;
    if (product.isFragile || product.price > 15000000) {
        selected = options.find(o => o.protection === 'EXTREME');
    } else if (product.category === 'accessories') {
        selected = options.find(o => o.protection === 'LOW');
    } else {
        selected = options.find(o => o.protection === 'MEDIUM');
    }

    logger.debug(`✅ Kemasan terpilih: ${selected.type} (Eco-Score: ${selected.ecoScore})`);

    return {
      productId: product.id,
      selectedPackaging: selected.type,
      ecoImpact: selected.ecoScore >= 70 ? 'POSITIVE' : 'NEUTRAL',
      packagingCost: selected.cost,
      advice: selected.ecoScore < 50 ? 
        'Kemasan standar tinggi karena nilai barang. Gunakan skema recycle ByLian.' : 
        'Selamat! Transaksi ini mendukung kampanye ByLian Eco-Friendly.'
    };
  }
}

module.exports = new PackagingEngine();
