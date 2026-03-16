const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - AI Inventory Prediction Engine
 * Senior Architecture: Predictive Depletion Algorithm
 */

/**
 * Forecast Depletion (Algorithm: Weighted Moving Average)
 * @param {Array} history - Past 7 days sales: [{ date, quantity }]
 * @param {Number} currentStock - Current Redis-synced stock
 */
exports.predictDepletionDate = (history, currentStock) => {
  if (!history || history.length < 3) return { status: 'INS_DATA', message: 'Data histori belum cukup untuk prediksi akurat.' };

  try {
    // 1. Calculate Weighted Sales Velocity
    // Most recent day has 40% weight, decreasing to 5% for the oldest day
    const weights = [0.4, 0.25, 0.15, 0.1, 0.05, 0.03, 0.02];
    let weightedVelocity = 0;
    let totalWeightUsed = 0;

    history.slice(-7).reverse().forEach((day, index) => {
      weightedVelocity += day.quantity * weights[index];
      totalWeightUsed += weights[index];
    });

    const normalizedVelocity = weightedVelocity / totalWeightUsed; // Units per day

    // 2. Estimate Days Remaining
    const daysLeft = currentStock / normalizedVelocity;
    const predictionDate = new Date();
    predictionDate.setDate(predictionDate.getDate() + Math.ceil(daysLeft));

    logger.info(`🔮 AI Prediction: Stok diprediksi habis dalam ${daysLeft.toFixed(1)} hari (${predictionDate.toDateString()})`);

    return {
      status: 'SUCCESS',
      velocity: normalizedVelocity.toFixed(2),
      daysRemaining: Math.ceil(daysLeft),
      forecastDate: predictionDate,
      riskLevel: daysLeft < 3 ? 'CRITICAL' : daysLeft < 7 ? 'HIGH' : 'LOW'
    };

  } catch (err) {
    logger.error(`❌ Gagal menghitung prediksi stok: ${err.message}`);
    return { status: 'ERROR', message: 'Gagal melakukan komputasi prediksi.' };
  }
};

/**
 * Identify Top Selling in Region (Java)
 */
exports.getHotZoneRanking = (branchesData) => {
    // Sorting logic to identify which Java cities need urgent inventory redistribution
    return branchesData.sort((a, b) => b.salesVelocity - a.salesVelocity);
};
