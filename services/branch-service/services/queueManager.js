const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Branch Queue Management (Step 48)
 * Senior Architecture: Operational Load Balancing
 */
class QueueManager {
  constructor() {
    this.branchQueues = new Map(); // branchId -> Array of active pickups
  }

  /**
   * Assign Ticket to Pickup Order
   * Algorithm: Priority-based slot assignment
   */
  assignTicket(order) {
    const branchId = order.branchId;
    if (!this.branchQueues.has(branchId)) {
        this.branchQueues.set(branchId, []);
    }

    const queue = this.branchQueues.get(branchId);
    
    // Calculate estimated start (Super Logic: 5 min per small order, 15 per large)
    const currentWait = queue.reduce((acc, q) => acc + (q.orderSize > 2 ? 15 : 5), 0);
    
    const ticket = {
      orderId: order._id,
      invoiceId: order.invoiceId,
      position: queue.length + 1,
      estimatedWaitMinutes: currentWait,
      status: 'AWAITING_PICKUP',
      assignedAt: new Date()
    };

    queue.push(ticket);
    logger.info(`🎫 Tiket Antrian Dibuat: ${order.invoiceId} di cabang ${branchId}. Estimasi: ${currentWait}m`);

    return ticket;
  }

  /**
   * Process Complete (User picked up)
   */
  processComplete(branchId, orderId) {
    const queue = this.branchQueues.get(branchId) || [];
    const updated = queue.filter(q => q.orderId !== orderId);
    this.branchQueues.set(branchId, updated);
    
    logger.info(`✅ Antrian Selesai: Order ${orderId} telah di-pickup.`);
  }

  /**
   * Get Branch Density Sinyal
   */
  getDensity(branchId) {
    const len = this.branchQueues.get(branchId)?.length || 0;
    if (len > 20) return 'HIGH (Harap antre)';
    if (len > 5) return 'MEDIUM';
    return 'LOW (Siap langsung ambil)';
  }
}

module.exports = new QueueManager();
