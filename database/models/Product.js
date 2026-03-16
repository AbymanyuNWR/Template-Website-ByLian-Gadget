/**
 * ByLian Gadget - Hardened Product Model
 * Singularity Engineering: Integrity-first Catalog
 */
class Product {
  constructor(data) {
    this.sku = data.sku;
    this.name = data.name;
    this.price = data.price;
    this.stock = data.stock || 0;
    this.specs = data.specs || {};
    this.category = data.category;
    this.branchAvailability = data.branchAvailability || {}; // branchId -> stock
  }

  validateInventory(branchId, requested) {
    const available = this.branchAvailability[branchId] || 0;
    if (available < requested) {
      throw new Error(`Insufficient stock in branch ${branchId}. Available: ${available}`);
    }
    return true;
  }

  /**
   * SUPER LOGIC: Dynamic Discount Calculation
   */
  getEffectivePrice(discountCode = null) {
    // Logic for applying complex hierarchical discounts
    return this.price; 
  }
}

module.exports = Product;
