const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Fraud Detection Matrix
 * Senior Architecture: Multi-factor Scoring Algorithm
 */

const FRAUD_WEIGHTS = {
  VELOCITY: 30,       // Frequency of orders (High weighting)
  GEO_ANOMALY: 25,    // Mismatch between IP and Shipping/Pickup
  VALUE_SURGE: 20,    // Unusually high order amount
  TIME_ANOMALY: 15,   // Late night transactions (1 AM - 4 AM)
  ACCOUNT_AGE: 10     // New account vs Long-term member
};

/**
 * Analyze Transaction Risk
 */
exports.evaluateOrderRisk = (orderData, userHistory) => {
  let riskScore = 0;
  const auditLogs = [];

  // 1. Velocity Check
  if (userHistory.recentOrderCount > 3) {
    riskScore += FRAUD_WEIGHTS.VELOCITY;
    auditLogs.push('Sinyal: Frekuensi pesanan mencurigakan dalam 1 jam terakhir.');
  }

  // 2. Amount Surge Check
  const avgOrder = userHistory.averageOrderValue || 0;
  if (orderData.totalAmount > avgOrder * 3 && avgOrder > 0) {
    riskScore += FRAUD_WEIGHTS.VALUE_SURGE;
    auditLogs.push('Sinyal: Nilai transaksi melonjak 3x lipat nilai rata-rata.');
  }

  // 3. Time anomaly (WIB)
  const hour = new Date().getHours();
  if (hour >= 1 && hour <= 4) {
    riskScore += FRAUD_WEIGHTS.TIME_ANOMALY;
    auditLogs.push('Sinyal: Waktu transaksi di luar jam operasional wajar (1-4 AM).');
  }

  // 4. Result Logic
  const isHighRisk = riskScore >= 50;
  const recommendation = isHighRisk ? 'PENDING_ADMIN_APPROVAL' : 'AUTO_APPROVE';

  logger.info(`🛡️ Fraud Check: Score ${riskScore}/100 -> ${recommendation}`);

  return {
    riskScore,
    isHighRisk,
    recommendation,
    auditLogs,
    message: isHighRisk ? 'Pesanan Anda sedang dalam tinjauan keamanan rutin.' : 'Transaksi aman.'
  };
};
