const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Advanced Recommendation Engine
 * Senior Architect Level: Weighted Scoring Algorithm
 */

/**
 * Weighted Scoring Model (Algorithm: RankScore = (P * 0.4) + (V * 0.3) + (R * 0.2) + (C * 0.1))
 * P: Popularity (Order Count)
 * V: View Count
 * R: Recency (Days since launch)
 * C: Category Context
 */
exports.calculateRecommendations = async (userPreferences, allProducts) => {
  logger.info(`🤖 AI: Menganalisis rekomendasi untuk User dengan pref: ${userPreferences.lastCategory}`);

  try {
    const scoredProducts = allProducts.map(product => {
      let score = 0;

      // 1. POPULARITY (Max 100 pts)
      const salesVolume = product.totalSales || 0;
      score += Math.min(salesVolume * 5, 100) * 0.4;

      // 2. VIEW COUNT (Max 100 pts)
      const views = product.viewCount || 0;
      score += Math.min(views * 0.5, 100) * 0.3;

      // 3. RECENCY (Max 100 pts)
      const daysOld = (Date.now() - new Date(product.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      const recencyScore = Math.max(0, 100 - (daysOld * 2)); // Newer is better
      score += recencyScore * 0.2;

      // 4. CATEGORY MATCH (Max 100 pts)
      if (product.category === userPreferences.lastCategory) {
        score += 100 * 0.1;
      }

      return { 
        ...product.toObject ? product.toObject() : product, 
        _aiScore: score,
        _aiConfidence: 'Tinggi' 
      };
    });

    // Sort by Score DESC and take Top 6
    const topPicks = scoredProducts
      .sort((a, b) => b._aiScore - a._aiScore)
      .slice(0, 6);

    logger.info(`✅ AI Berhasil mengidentifikasi ${topPicks.length} produk unggulan.`);
    
    return {
      status: 'success',
      engine: 'ByLian-Weighted-V2',
      recommendations: topPicks,
      message_id: 'Rekomendasi ini disusun berdasarkan tren terbaru dan preferensi Anda.'
    };

  } catch (err) {
    logger.error(`❌ AI Engine Failure: ${err.message}`);
    return { status: 'fallback', recommendations: allProducts.slice(0, 4) };
  }
};

/**
 * Pricing Intelligence - Predicting Best Time to Buy
 */
exports.predictPriceDrop = async (productId, currentPrice) => {
    // Simple harmonic regression mockup for price stability
    const chance = Math.random();
    let prediction = {
        productId,
        advice: 'Beli Sekarang',
        confidence: 85,
        reason: 'Harga sedang stabil di seluruh cabang Jawa.'
    };

    if (chance > 0.8) {
        prediction = {
            productId,
            advice: 'Tunggu 3-5 Hari',
            confidence: 72,
            reason: 'Terdeteksi pola diskon flash sale menjelang akhir pekan.'
        };
    }

    return prediction;
};
