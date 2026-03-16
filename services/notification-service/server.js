const express = require('express');
const { logger } = require('@bylian/utils');
const TokenBucket = require('./services/tokenBucket');

const app = express();
app.use(express.json());

// 1. RATE LIMIT CONFIG: 100 notifications/sec capacity, refills 0.1 tokens/ms
const globalRateLimiter = new TokenBucket(100, 0.1);

/**
 * Endpoint: Send Notification
 * Super Logic: Rate-limited multi-channel delivery
 */
app.post('/api/notify', async (req, res) => {
  const { userId, type, message, channels = ['push'] } = req.body;

  if (!globalRateLimiter.take()) {
    logger.warn(`🛑 Notification Service: Rate limit exceeded for User [${userId}]`);
    return res.status(429).json({ error: 'Too many notifications. System protecting throughput.' });
  }

  logger.info(`🔔 Notify: Sending [${type}] to User [${userId}] via [${channels.join(', ')}]`);

  // Simulation of async delivery
  try {
    const deliveryPromises = channels.map(channel => _dispatch(channel, userId, message));
    await Promise.all(deliveryPromises);
    
    res.json({ success: true, trackingId: `NTFY-${Date.now()}` });
  } catch (err) {
    logger.error(`❌ Notification Failure: ${err.message}`);
    res.status(500).json({ success: false, error: 'Failed to deliver to some channels.' });
  }
});

async function _dispatch(channel, userId, message) {
  // Mock delivery logic
  return new Promise(resolve => setTimeout(resolve, 50));
}

const PORT = process.env.PORT || 3007;
app.listen(PORT, () => {
  logger.info(`🚀 Notification Service online di port ${PORT} (Anti-Spam Shield Enabled)`);
});
