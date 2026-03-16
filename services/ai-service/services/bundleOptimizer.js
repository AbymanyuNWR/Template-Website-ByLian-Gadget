const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - AI Smart Bundle Optimizer (Step 59)
 * Senior Architecture: Market Basket Analysis Logic
 */

/**
 * Suggest Dynamic Bundle
 * Algorithm: Finding high-confidence associations between products (e.g., iPhone + Case).
 */
exports.optimizeBundles = (currentProductId, globalPurchasePatterns) => {
  logger.info(`📦 AI Bundle: Mencari kombinasi optimal untuk produk ID: ${currentProductId}`);

  try {
    // 1. DATA MAPPING (Mocked market basket results)
    // pattern: { itemId, associatedWith: [{ itemId, confidence }] }
    const pattern = globalPurchasePatterns.find(p => p.itemId === currentProductId);

    if (!pattern || !pattern.associatedWith.length) {
      return { status: 'NO_PATTERN', message: 'Belum ada data pola pembelian yang kuat untuk produk ini.' };
    }

    // 2. BUNDLE CALCULATION (Super Logic: Pricing Strategy)
    const primaryItem = { id: currentProductId, price: 20000000 }; // Example
    const suggestedAddon = pattern.associatedWith[0]; // Take top match
    
    const bundleDiscount = 0.07; // 7% Bundle Discount
    const totalOriginal = primaryItem.price + suggestedAddon.price;
    const bundlePrice = Math.round((totalOriginal * (1 - bundleDiscount)) / 5000) * 5000;

    logger.info(`✅ AI Bundle: Menemukan pasangan ideal (${suggestedAddon.name}) dengan confidence ${(suggestedAddon.confidence * 100).toFixed(0)}%`);

    return {
      status: 'SUCCESS',
      bundleName: `ByLian Premium Pack: ${suggestedAddon.category} Edition`,
      items: [
          { id: currentProductId, role: 'MAIN' },
          { id: suggestedAddon.itemId, role: 'ADDON', name: suggestedAddon.name }
      ],
      pricing: {
          original: totalOriginal,
          bundle: bundlePrice,
          savings: totalOriginal - bundlePrice
      },
      message: 'Beli paket ini dan hemat Rp ' + (totalOriginal - bundlePrice).toLocaleString('id-ID')
    };

  } catch (err) {
    logger.error(`❌ Gagal optimasi bundle: ${err.message}`);
    return { status: 'ERROR' };
  }
};
