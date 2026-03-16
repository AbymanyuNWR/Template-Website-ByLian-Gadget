const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

/**
 * AI Service Routes
 * Focus: High-Velocity Decision Making
 */
router.get('/recommendations/:userId', aiController.getRecommendations);
router.post('/segment', aiController.segmentUser);
router.post('/sentiment', aiController.analyzeSentiment);

module.exports = router;
