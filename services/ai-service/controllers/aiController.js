const recommendationService = require('../services/recommendationService');
const kMeansSegmentator = require('../services/kMeansSegmentator');
const sentimentService = require('../services/sentimentService');
const { logger } = require('@bylian/utils');

/**
 * AI Controller - Decacorn Grade
 * Unifying deep intelligence across the platform.
 */
class AIController {
  /**
   * Endpoint: Get personalized recommendations
   */
  async getRecommendations(req, res) {
    try {
      const { userId } = req.params;
      const suggestions = await recommendationService.getRecommendations(userId);
      res.json({ success: true, data: suggestions });
    } catch (err) {
      logger.error(`AI_RECOM_FAIL: ${err.message}`);
      res.status(500).json({ error: 'Recommendation Engine failed to converge.' });
    }
  }

  /**
   * Endpoint: Segment user otonomically
   */
  async segmentUser(req, res) {
    const { userData } = req.body;
    const segment = kMeansSegmentator.predict(userData);
    res.json({ success: true, cluster: segment });
  }

  /**
   * Endpoint: Analyze sentiment of review
   */
  async analyzeSentiment(req, res) {
    const { text } = req.body;
    const result = sentimentService.analyze(text);
    res.json({ success: true, analysis: result });
  }
}

module.exports = new AIController();
