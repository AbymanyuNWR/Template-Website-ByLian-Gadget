const express = require('express');
const { logger } = require('@bylian/utils');
const routeOptimizer = require('./services/routeOptimizer');
const wavePickingEngine = require('./services/wavePickingEngine');
const inventoryService = require('./services/inventoryService');

const app = express();
app.use(express.json());

/**
 * BYLIAN BRANCH SERVICE - LOGISTICS CORE
 * Requirement: Territorial Sovereignty & High-Velocity Inventory
 */
app.post('/api/v1/logistics/optimize-route', (req, res) => {
  const { locations } = req.body;
  const optimized = routeOptimizer.calculate(locations);
  res.json({ success: true, route: optimized });
});

app.post('/api/v1/inventory/wave-pick', (req, res) => {
  const { orders } = req.body;
  const plan = wavePickingEngine.generatePlan(orders);
  res.json({ success: true, plan });
});

app.get('/api/v1/inventory/:sku', async (req, res) => {
  const stock = await inventoryService.getGlobalStock(req.params.sku);
  res.json({ sku: req.params.sku, stock });
});

const PORT = 4004;
app.listen(PORT, () => {
  logger.info(`🚚 Branch Service (Logistics Core) online di port ${PORT}`);
});
