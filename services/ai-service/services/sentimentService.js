const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Brand Sentiment Pipeline (Step 81/87)
 * Senior Architecture: Market Perception Tracking
 */
class SentimentAnalyzer {
  constructor() {
    this.POSITIVE_WEIGHTS = ['keren', 'puas', 'cepat', 'asli', 'rekomendasi', 'mantap', 'premium'];
    this.NEGATIVE_WEIGHTS = ['kecewa', 'lambat', 'rusak', 'palsu', 'mahal', 'buruk', 'parah'];
  }

  /**
   * Analyze Sentiment
   * Algorithm: Simple Weight-based Scoring (V1)
   */
  async analyze(text) {
    const raw = text.toLowerCase();
    let score = 0;

    // 1. SCORING ALGORITHM
    this.POSITIVE_WEIGHTS.forEach(word => {
        if (raw.includes(word)) score += 1;
    });

    this.NEGATIVE_WEIGHTS.forEach(word => {
        if (raw.includes(word)) score -= 1.5; // Negative weight has higher impact
    });

    const sentiment = score > 1 ? 'POSITIVE' : score < -1 ? 'NEGATIVE' : 'NEUTRAL';

    logger.debug(`🎭 Sentiment Result: ${sentiment} (Score: ${score}) untuk teks: "${text.substring(0, 30)}..."`);

    return {
      text: text,
      score,
      sentiment,
      isAlertRequired: sentiment === 'NEGATIVE'
    };
  }

  /**
   * Batch Process Feedback
   */
  async processBatch(feedbacks) {
      const results = await Promise.all(feedbacks.map(f => this.analyze(f.content)));
      const stats = results.reduce((acc, r) => {
          acc[r.sentiment]++;
          return acc;
      }, { POSITIVE: 0, NEGATIVE: 0, NEUTRAL: 0 });

      logger.info(`📊 Perceptual Stats: P:${stats.POSITIVE} | N:${stats.NEGATIVE} | Neu:${stats.NEUTRAL}`);
      return stats;
  }
}

module.exports = new SentimentAnalyzer();
