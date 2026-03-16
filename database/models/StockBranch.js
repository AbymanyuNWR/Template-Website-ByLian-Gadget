/**
 * ByLian Gadget - Hardened StockBranch Model
 * Focus: Localized High-Velocity Inventory
 */
class StockBranch {
  constructor(data) {
    this.branchId = data.branchId;
    this.sku = data.sku;
    this.quantity = data.quantity || 0;
    this.reserved = data.reserved || 0;
    this.lastInventoryAudit = data.lastInventoryAudit || new Date();
  }

  getAvailableStock() {
    return Math.max(0, this.quantity - this.reserved);
  }

  /**
   * SUPER LOGIC: Atomic Reservation
   */
  reserve(amount) {
    if (this.getAvailableStock() < amount) {
      throw new Error(`Stock insufficient at branch ${this.branchId}`);
    }
    this.reserved += amount;
    return true;
  }
}

module.exports = StockBranch;
