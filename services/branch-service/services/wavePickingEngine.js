const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Wave Picking Optimizer (Step 59)
 * Senior Architecture: Warehouse Operational Excellence
 */
class WavePickingEngine {
  /**
   * Optimize Picking Path
   * Algorithm: Grouping orders and sorting by Warehouse Coordinate (Aisle/Shelf/Bin)
   */
  optimizeWave(orders) {
    logger.info(`📦 Wave Picking: Mengoptimasi jalur untuk ${orders.length} pesanan...`);

    // 1. EXTRACT ALL ITEMS FROM ORDERS
    const allItems = orders.flatMap(order => 
      order.items.map(item => ({
        ...item,
        orderId: order._id,
        invoiceId: order.invoiceId
      }))
    );

    // 2. SORT BY WAREHOUSE LOCATION (Super Logic: Travel Minimization)
    // Location format: "A-12-B" (Aisle-Shelf-Bin)
    const sortedItems = allItems.sort((a, b) => {
      const locA = a.warehouseLocation || 'Z-99-Z';
      const locB = b.warehouseLocation || 'Z-99-Z';
      return locA.localeCompare(locB);
    });

    // 3. GROUP INTO WAVES (Max 20 items per picker)
    const waves = [];
    for (let i = 0; i < sortedItems.length; i += 20) {
      waves.push(sortedItems.slice(i, i + 20));
    }

    logger.info(`✅ Wave Picking: ${sortedItems.length} item dikelompokkan menjadi ${waves.length} gelombang pengambilan.`);

    return {
      totalItems: sortedItems.length,
      waveCount: waves.length,
      optimizedPath: waves.map((wave, index) => ({
        waveId: `WAVE-${Date.now()}-${index}`,
        pickerAssigned: null,
        stops: wave.map(item => ({
          location: item.warehouseLocation,
          product: item.name,
          order: item.invoiceId
        }))
      }))
    };
  }
}

module.exports = new WavePickingEngine();
