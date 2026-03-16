const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Logistics ETA Engine
 * Senior Architecture: Dynamic Operations Scheduling
 */

/**
 * Calculate Pickup ETA
 * Algorithm: T = (D / V) + (Q * P) + B
 * D: Distance, V: Velocity (Mock), Q: Queue Length, P: Processing Time per unit, B: Buffer
 */
exports.calculatePickupETA = (branchInfo, orderSize) => {
  logger.debug(`🚚 Menghitung ETA Logistik untuk Cabang: ${branchInfo.name}`);

  try {
    const queueLength = branchInfo.currentOrderQueue || 0;
    const processingTimePerUnit = 15; // 15 mins
    const safetyBuffer = 10; // 10 mins

    // 1. Base processing time
    let estimatedMinutes = (queueLength * 5) + (orderSize * processingTimePerUnit) + safetyBuffer;

    // 2. Branch-specific logic (e.g., Tegal HQ has faster equipment)
    if (branchInfo.isCentral) {
        estimatedMinutes *= 0.8; // 20% faster
    }

    // 3. Operating hours check (Indonesian WIB context)
    const now = new Date();
    const currentHour = now.getHours();
    
    let advice = 'Siap diambil hari ini';
    if (currentHour > 19) {
        estimatedMinutes += (12 * 60); // Add 12 hours if almost closing
        advice = 'Siap diambil besok pagi pukul 09:00 WIB';
    }

    const etaDate = new Date(Date.now() + estimatedMinutes * 60000);

    return {
      estimatedMinutes: Math.ceil(estimatedMinutes),
      etaDate,
      advice,
      queueStatus: queueLength > 10 ? 'Padat' : 'Lancar',
      branch: branchInfo.name
    };

  } catch (err) {
    logger.error(`❌ Gagal menghitung ETA: ${err.message}`);
    return { estimatedMinutes: 120, advice: 'Estimasi standar 2 jam.' };
  }
};
