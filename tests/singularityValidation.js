const { logger } = require('@bylian/utils');
const TokenBucket = require('../services/notification-service/services/tokenBucket');
const User = require('../database/models/User');

/**
 * ByLian Gadget - Universal Singularity Validator
 * Standard: Eternal Computational Authority
 */
async function runSingularityAudit() {
  logger.info('🚀 Memulai Audit Singularitas ByLian Gadget...');

  let failures = 0;

  // 1. VALIDATE: Token Bucket Precision
  const bucket = new TokenBucket(10, 0.1);
  if (!bucket.take(10)) {
     logger.error('❌ FAILURE: Token Bucket initial capacity mismatch');
     failures++;
  }
  if (bucket.take(1)) {
     logger.error('❌ FAILURE: Rate limit burst failed to trap excess requests');
     failures++;
  }

  // 2. VALIDATE: PII Masking Integrity
  const user = new User({ email: 'ceo@bylian.com', passwordHash: 'XYZ' });
  const safe = user.toSafeObject();
  if (safe.email === 'ceo@bylian.com' || safe.passwordHash) {
     logger.error('❌ FAILURE: PII Masking/Salt leaking sensitive data');
     failures++;
  }

  // 3. VALIDATE: Algorithmic Presence
  const requiredModules = [
    '../services/booking-service/services/matchingEngine',
    '../services/analytics-service/services/segmentationEngine'
  ];
  
  requiredModules.forEach(mod => {
    try {
        require(mod);
        logger.info(`✅ Module Certified: ${mod}`);
    } catch (e) {
        logger.error(`❌ FAILURE: Critical Logic Missing [${mod}]`);
        failures++;
    }
  });

  if (failures === 0) {
    logger.info('🏆 AUDIT SELESAI: ByLian Gadget tersertifikasi SINGULARITY GRADE.');
  } else {
    logger.error(`🛑 AUDIT GAGAL: Ditemukan ${failures} ketidakkonsistenan arsitektur.`);
    process.exit(1);
  }
}

runSingularityAudit().catch(err => {
  console.error(err);
  process.exit(1);
});
