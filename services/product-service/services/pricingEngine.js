const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Dynamic Pricing Engine (Unicorn Phase)
 * Senior Architecture: Supply/Demand Response Algorithm
 */

const CONFIG = {
  MIN_MARGIN: 0.05, // Never drop below 5% margin
  MAX_SURGE: 0.15,  // Never increase more than 15%
  STOCK_CRITICAL_THRESHOLD: 10,
  VELOCITY_HIGH_THRESHOLD: 5 // units/day
};

/**
 * Calculate New Price
 * Algorithm: Price_new = Base * (1 + Demand_Surge - Supply_Glut)
 */
exports.calculateDynamicPrice = (product, salesVelocity, currentStock) => {
  logger.info(`🏷️ Dynamic Pricing: Menghitung ulang harga untuk ${product.name}`);

  try {
    const basePrice = product.basePrice || product.price;
    let multiplier = 1.0;

    // 1. SUPPLY LOGIC: Low Stock -> Price Up (Scarcity)
    if (currentStock < CONFIG.STOCK_CRITICAL_THRESHOLD) {
        const scarcityBonus = (1 - (currentStock / CONFIG.STOCK_CRITICAL_THRESHOLD)) * 0.08;
        multiplier += scarcityBonus;
        logger.debug(`📈 Scarcity: Stok rendah (${currentStock}), menaikkan harga ${scarcityBonus.toFixed(2)}x`);
    }

    // 2. DEMAND LOGIC: High Velocity -> Price Up
    if (salesVelocity > CONFIG.VELOCITY_HIGH_THRESHOLD) {
        const demandBonus = Math.min((salesVelocity / CONFIG.VELOCITY_HIGH_THRESHOLD) * 0.05, 0.10);
        multiplier += demandBonus;
        logger.debug(`📊 Demand: Penjualan cepat (${salesVelocity}/hari), menaikkan harga ${demandBonus.toFixed(2)}x`);
    }

    // 3. SUPPLY GLUT: High Stock + Low Velocity -> Price Down (Discount)
    if (currentStock > 100 && salesVelocity < 1) {
        const discount = 0.05;
        multiplier -= discount;
        logger.debug(`📉 Glut: Stok berlebih, memberikan diskon ${discount * 100}%`);
    }

    // 4. GUARDRAILS (Super Logic: Safety Limits)
    multiplier = Math.max(1 - 0.10, Math.min(multiplier, 1 + CONFIG.MAX_SURGE));
    
    const finalPrice = Math.round((basePrice * multiplier) / 1000) * 1000; // Round to nearest 1000 IDR

    return {
      originalPrice: basePrice,
      dynamicPrice: finalPrice,
      changePercent: ((finalPrice - basePrice) / basePrice * 100).toFixed(2),
      reason: multiplier > 1 ? 'Stok terbatas & peminat tinggi' : multiplier < 1 ? 'Promo stok berlebih' : 'Harga stabil',
      timestamp: new Date()
    };

  } catch (err) {
    logger.error(`❌ Gagal menghitung harga dinamis: ${err.message}`);
    return { dynamicPrice: product.price, reason: 'Fallback harga normal' };
  }
};
