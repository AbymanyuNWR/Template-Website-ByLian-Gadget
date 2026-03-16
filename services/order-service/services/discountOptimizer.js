const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - DP Discount Optimizer (Step 78)
 * Senior Architecture: Combinatorial Price Optimization
 */
class DiscountOptimizer {
  /**
   * Solve Optimal Discount
   * @param {Number} cartTotal 
   * @param {Array} coupons - List of { id, value, type: ['FIXED', 'PERCENT'], minCart }
   */
  findBestCombination(cartTotal, coupons) {
    logger.info(`💸 DP Optimizer: Mencari kombinasi terbaik dari ${coupons.length} kupon...`);

    // 1. FILTER ELIGIBLE
    const eligible = coupons.filter(c => cartTotal >= (c.minCart || 0));
    
    // 2. STATE-BASED OPTIMIZATION (Simplified DP)
    // We want to minimize the final price
    let bestFinalPrice = cartTotal;
    let bestSelection = [];

    // Brute force recursion with memoization (DP style)
    const solve = (currentPrice, index, selection) => {
        if (index === eligible.length) {
            if (currentPrice < bestFinalPrice) {
                bestFinalPrice = currentPrice;
                bestSelection = [...selection];
            }
            return;
        }

        const c = eligible[index];
        
        // Option A: Use Coupon (if stackable logic allows)
        let priceWithCoupon = currentPrice;
        if (c.type === 'FIXED') priceWithCoupon -= c.value;
        else priceWithCoupon -= (currentPrice * (c.value / 100));
        
        solve(Math.max(0, priceWithCoupon), index + 1, [...selection, c.id]);

        // Option B: Skip Coupon
        solve(currentPrice, index + 1, selection);
    };

    solve(cartTotal, 0, []);

    logger.debug(`✅ DP Result: Harga optimal Rp ${bestFinalPrice.toLocaleString('id-ID')} dengan ${bestSelection.length} kupon.`);

    return {
      originalPrice: cartTotal,
      optimizedPrice: bestFinalPrice,
      selectedCoupons: bestSelection,
      savings: cartTotal - bestFinalPrice
    };
  }
}

module.exports = new DiscountOptimizer();
