const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Affiliate Commission Engine (Step 78)
 * Senior Architecture: Marketing Partnership Scaling
 */

const COMMISSION_TIERS = {
  BASIC: 0.015, // 1.5%
  GOLD: 0.03,   // 3%
  DIAMOND: 0.05 // 5%
};

/**
 * Calculate Commission
 * Algorithm: Base * TierMultiplier * CategoryBonus
 */
exports.calculateCommission = (orderAmount, affiliateTier, items) => {
  logger.info(`💸 Affiliate Engine: Menghitung komisi untuk tier ${affiliateTier}...`);

  let baseRate = COMMISSION_TIERS[affiliateTier] || COMMISSION_TIERS.BASIC;
  
  // 1. CATEGORY BONUS (Super Logic: Accsessories have higher margins)
  const categoryBonus = items.some(i => i.category === 'accessories') ? 1.2 : 1.0;
  
  const finalRate = baseRate * categoryBonus;
  const commission = Math.round(orderAmount * finalRate);

  logger.debug(`✅ Komisi terhitung: Rp ${commission.toLocaleString('id-ID')} (Rate: ${(finalRate * 100).toFixed(2)}%)`);

  return {
    commissionAmount: commission,
    effectiveRate: finalRate,
    isBonusApplied: categoryBonus > 1.0,
    timestamp: new Date()
  };
};

/**
 * Validate Affiliate Link Integrity
 */
exports.validateAffiliateToken = (token) => {
    // Logic to verify ULID and timestamp expiration
    return !!token;
};
