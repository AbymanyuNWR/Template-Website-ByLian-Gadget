/**
 * ByLian Gadget - Hardened Order Model
 * Singularity Engineering: Transaction Sovereignty
 */
class Order {
  constructor(data) {
    this.orderId = data.orderId;
    this.userId = data.userId;
    this.items = data.items || [];
    this.total = data.total;
    this.status = data.status || 'PENDING'; // PENDING, PAID, SHIPPED, COMPLETED, CANCELLED
    this.history = data.history || [{ 
      status: 'PENDING', 
      timestamp: new Date(),
      note: 'Order created'
    }];
  }

  /**
   * SUPER LOGIC: Immutable State Transition
   */
  transitionTo(newStatus, note = '') {
    const allowed = {
      'PENDING': ['PAID', 'CANCELLED'],
      'PAID': ['SHIPPED', 'CANCELLED'],
      'SHIPPED': ['COMPLETED'],
      'CANCELLED': [],
      'COMPLETED': []
    };

    if (!allowed[this.status].includes(newStatus)) {
      throw new Error(`Invalid state transition from ${this.status} to ${newStatus}`);
    }

    this.status = newStatus;
    this.history.push({
      status: newStatus,
      timestamp: new Date(),
      note
    });
  }
}

module.exports = Order;
