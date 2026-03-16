const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

/**
 * Analytics Service Routes
 * Focus: Real-time Operational Visibility
 */
router.post('/events', analyticsController.ingestEvent);
router.get('/stats', analyticsController.getStats);
router.post('/segment-clustering', analyticsController.runSegmentation);

module.exports = router;
