const express = require('express');
const mongoose = require('mongoose');
const { db: dbConfig } = require('@bylian/config');
const { logger } = require('@bylian/utils');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(express.json());

app.use('/api/v1/orders', orderRoutes);

const PORT = 4003;
app.listen(PORT, async () => {
  await mongoose.connect(dbConfig.mongoUri);
  logger.info(`🚀 Order Service running on port ${PORT}`);
});
