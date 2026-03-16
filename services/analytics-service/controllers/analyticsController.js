const streamProcessor = require('../services/streamProcessor');
const segmentationEngine = require('../services/segmentationEngine');
const { logger } = require('@bylian/utils');

/**
 * Analytics Controller - Decacorn Grade
 * Monitoring system pulse and user behavior in real-time.
 */
class AnalyticsController {
  /**
   * Endpoint: Ingest Telemetry Event
   */
  async ingestEvent(req, res) {
    const event = req.body;
    streamProcessor.process(event);
    res.status(202).json({ success: true, status: 'INGESTED' });
  }

  /**
   * Endpoint: Get Real-time Statistics
   */
  async getStats(req, res) {
    const stats = streamProcessor.getRealTimeMetrics();
    res.json({ success: true, stats });
  }

  /**
   * Endpoint: Cluster Behaviors
   */
  async runSegmentation(req, res) {
    const { dataPoints } = req.body;
    const segments = segmentationEngine.cluster(dataPoints);
    res.json({ success: true, segments });
  }
}

module.exports = new AnalyticsController();
