const express = require('express');
const { logger } = require('@bylian/utils');
const StreamProcessor = require('./services/streamProcessor');
const segmentationEngine = require('./services/segmentationEngine');

const app = express();
app.use(express.json());

const processor = new StreamProcessor();

/**
 * Endpoint: Event Ingestion
 * Super Logic: Non-blocking stream processing
 */
app.post('/api/events', (req, res) => {
  const { type, data, latency } = req.body;
  
  processor.ingest({ type, data, latency });
  
  res.status(202).send(); // Accepted
});

/**
 * Endpoint: Real-time Stats
 */
app.get('/api/stats', (req, res) => {
  res.json(processor.getCurrentMetrics());
});

/**
 * Endpoint: Run Segmentation
 */
app.post('/api/analyze/segmentation', (req, res) => {
  const { userData, k } = req.body;
  const results = segmentationEngine.cluster(userData, k);
  res.json({ success: true, results });
});

const PORT = process.env.PORT || 3009;
app.listen(PORT, () => {
  logger.info(`🚀 Analytics Service online di port ${PORT} (Algorithmic Processing Ready)`);
});
