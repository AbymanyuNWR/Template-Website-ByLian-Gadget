const express = require('express');
const { logger } = require('@bylian/utils');
const aiRoutes = require('./routes/aiRoutes');

const app = express();
app.use(express.json());

/**
 * BYLIAN AI SERVICE - SINGULARITY GATEWAY
 * Requirement: Algorithmic Sovereignty & Intelligence Lattice
 */
app.use('/api/v1/ai', aiRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ACTIVE', tier: 'DECACORN_AI' });
});

const PORT = 4005;
app.listen(PORT, () => {
  logger.info(`🧠 AI Service (Singularity Gateway) online di port ${PORT}`);
});
