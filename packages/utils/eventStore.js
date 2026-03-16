const { logger } = require('@bylian/utils');
const mongoose = require('mongoose');

/**
 * ByLian Gadget - Event Sourcing Ledger (Step 58)
 * Senior Architecture: Immutable History & Auditability
 */
const EventSchema = new mongoose.Schema({
  entityId: { type: String, required: true, index: true },
  entityType: { type: String, required: true }, // [ORDER, USER, PRODUCT]
  eventType: { type: String, required: true }, // [CREATED, UPDATED, STATUS_CHANGE]
  data: { type: Object, required: true },
  traceId: String,
  timestamp: { type: Date, default: Date.now }
});

const EventStore = mongoose.model('SystemEvent', EventSchema);

class EventLedger {
  /**
   * Append Event
   */
  async append(entityId, entityType, eventType, data, traceId) {
    logger.info(`📜 Ledger: Mendokumentasikan [${eventType}] untuk ${entityType}:${entityId}`);

    try {
      const event = await EventStore.create({
        entityId,
        entityType,
        eventType,
        data,
        traceId,
        timestamp: new Date()
      });

      return event;
    } catch (err) {
      logger.error(`❌ Gagal menulis ke Ledger: ${err.message}`);
      // In production, write to emergency text log if DB fails
      throw err;
    }
  }

  /**
   * Replay History (Reconstruct state)
   */
  async getHistory(entityId) {
    return await EventStore.find({ entityId }).sort({ timestamp: 1 });
  }
}

module.exports = new EventLedger();
