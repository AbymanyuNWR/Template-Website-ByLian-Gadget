const { logger } = require('@bylian/utils');
const DistributedLock = require('@bylian/utils/distributedLock');

/**
 * ByLian Gadget - Referral Anti-Fraud Engine (Step 85)
 * Senior Architecture: Protecting Marketing Spend
 */
exports.processReferral = async (referrerId, newUserId, metadata) => {
  logger.info(`🔗 Referral Attempt: Referrer ${referrerId} -> New User ${newUserId}`);

  const lock = new DistributedLock(process.env.REDIS_HOST);
  
  try {
    return await lock.executeLocked(`referral:${referrerId}`, async () => {
      // 1. ALGORITHM: MULTI-STAGE FRAUD CHECK
      
      // A. Device Fingerprint Collision
      if (metadata.deviceId && metadata.referrerDeviceId === metadata.deviceId) {
          logger.warn('🚫 Fraud Detected: Perangkat yang sama terdeteksi untuk akun berbeda.');
          return { status: 'REJECTED', reason: 'FRAUD_DEVICE_COLLISION' };
      }

      // B. Geographic Anomaly (Tegal vs Outside)
      if (metadata.ipRegion !== 'Jawa Tengah' && metadata.isPusatCampaign) {
          logger.warn('🚫 Fraud Detected: Lokasi IP di luar target kampanye Tegal.');
          // Logic to flag but not necessarily reject
      }

      // C. Velocity check (Max 5 referrals per hour)
      const hourlyCount = await getHourlyReferralCount(referrerId); // Mock helper
      if (hourlyCount >= 5) {
          logger.error('🚫 Fraud Detected: Kecepatan referral tidak wajar (High Velocity).');
          return { status: 'REJECTED', reason: 'VELOCITY_LIMIT_EXCEEDED' };
      }

      // 2. REWARD LOGIC (Indonesian Context: ByLian Points)
      const rewardPoints = 25000; // Rp 25.000 equivalent
      
      logger.info(`✅ Referral Approved: Menghadiahi ${rewardPoints} poin ke ${referrerId}`);
      
      return {
        status: 'APPROVED',
        pointsAwarded: rewardPoints,
        message: 'Terima kasih telah merekomendasikan ByLian Gadget!'
      };
    });
  } catch (err) {
    logger.error(`❌ Referral Engine Error: ${err.message}`);
    return { status: 'ERROR', message: 'Gagal memproses referral.' };
  }
};

/**
 * Mock helper for hourly count
 */
async function getHourlyReferralCount(referrerId) {
    // In production, hits Redis-based counter
    return 0; 
}
