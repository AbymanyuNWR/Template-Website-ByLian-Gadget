const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - SLA Monitoring Engine (Step 63)
 * Senior Architecture: Customer Success Operations
 */
class SLAMonitor {
  constructor() {
    this.SLA_THRESHOLD_MINS = 15; // ByLian Gold Standard
  }

  /**
   * Monitor Chat Response
   * Algorithm: Calculating ΔT between user message and agent reply.
   */
  checkSLA(ticket) {
    logger.debug(`🕒 Mencatat SLA untuk Tiket: ${ticket.id}`);

    const createdTime = new Date(ticket.createdAt).getTime();
    const firstReplyTime = ticket.firstReplyAt ? new Date(ticket.firstReplyAt).getTime() : Date.now();
    
    const diffMinutes = (firstReplyTime - createdTime) / (1000 * 60);

    const status = {
      ticketId: ticket.id,
      responseTime: diffMinutes.toFixed(1) + 'm',
      isBreached: diffMinutes > this.SLA_THRESHOLD_MINS,
      tier: diffMinutes <= 5 ? 'EXCELLENT' : diffMinutes <= 15 ? 'GOOD' : 'ESCALATE'
    };

    if (status.isBreached) {
      logger.error(`🚨 SLA BREACH: Tiket ${ticket.id} terlambat ${status.responseTime}! Melakukan eskalasi ke Lead Tegal.`);
      this.triggerEscalation(status);
    } else {
      logger.info(`✅ SLA Met: Respons dalam ${status.responseTime}.`);
    }

    return status;
  }

  triggerEscalation(status) {
      // Mocking escalation to Slack/PagerDuty
      logger.info(`📢 Escalation: Mengirim notifikasi ke kanal #support-leads-tegal.`);
  }
}

module.exports = new SLAMonitor();
