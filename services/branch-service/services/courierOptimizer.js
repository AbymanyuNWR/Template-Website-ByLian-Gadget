const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Courier Route Optimizer (Step 51)
 * Senior Architecture: Last-mile Logistics Intelligence
 */
class CourierOptimizer {
  constructor() {
    this.MAX_CAPACITY_KG = 30; // Max load per motorcycle courier
  }

  /**
   * Assign Orders to Courier
   * Algorithm: Greedy Bin Packing for weight + Proximity sorting
   */
  optimizeCourierLoad(courierId, availableOrders) {
    logger.info(`🚚 Courier Optimization: Menyusun rute untuk Kurir ${courierId}`);

    let currentLoad = 0;
    const assignedOrders = [];

    // 1. ALGORITHM: WEIGHT-BASED BIN PACKING
    const sortedByWeight = availableOrders.sort((a, b) => b.totalWeight - a.totalWeight);

    for (const order of sortedByWeight) {
        if (currentLoad + order.totalWeight <= this.MAX_CAPACITY_KG) {
            assignedOrders.push(order);
            currentLoad += order.totalWeight;
        }
    }

    // 2. ROUTE SORTING (By distance/coordinates)
    const optimizedPath = assignedOrders.sort((a, b) => a.lat - b.lat);

    logger.info(`✅ Courier ${courierId} ditugaskan ${assignedOrders.length} paket. Total beban: ${currentLoad.toFixed(1)}kg`);

    return {
      courierId,
      totalLoadKg: currentLoad,
      utilization: ((currentLoad / this.MAX_CAPACITY_KG) * 100).toFixed(0) + '%',
      stops: optimizedPath.map(o => ({
          orderId: o.id,
          address: o.shippingAddress,
          customer: o.customerName
      })),
      estimatedReturn: new Date(Date.now() + (assignedOrders.length * 30 * 60000)) // 30 mins per stop
    };
  }
}

module.exports = new CourierOptimizer();
