const express = require('express');
const { logger } = require('@bylian/utils');
const pricingEngine = require('./services/pricingEngine');
const packagingEngine = require('./services/packagingEngine');

const app = express();
app.use(express.json());

/**
 * BYLIAN PRODUCT SERVICE - COMMERCIAL CORE
 * Requirement: Catalog Sovereignty & Dynamic Pricing
 */
app.get('/api/v1/products/:sku/price', (req, res) => {
  const { userId, discountCode } = req.query;
  const price = pricingEngine.calculate(req.params.sku, userId, discountCode);
  res.json({ sku: req.params.sku, price });
});

app.post('/api/v1/shipping/calculate-package', (req, res) => {
  const { items } = req.body;
  const spec = packagingEngine.optimize(items);
  res.json({ success: true, packaging: spec });
});

const PORT = 4002;
app.listen(PORT, () => {
  logger.info(`📦 Product Service (Commercial Core) online di port ${PORT}`);
});
