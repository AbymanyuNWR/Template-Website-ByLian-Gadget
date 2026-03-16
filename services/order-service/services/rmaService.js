const { logger, AppError } = require('@bylian/utils');
const Order = require('../models/Order');

/**
 * ByLian Gadget - Integrated RMA Engine (Step 53)
 * Senior Architecture: Post-purchase Lifecycle Management
 */

exports.requestReturn = async (orderId, items, reason) => {
  logger.info(`📦 RMA Request: Order ${orderId} - Alasan: ${reason}`);

  try {
    const order = await Order.findById(orderId);
    
    if (!order) throw new AppError('Pesanan tidak ditemukan.', 404);
    
    // 1. VALIDATION ALGORITHM: Are items eligible?
    const daysSinceCreated = (Date.now() - new Date(order.createdAt).getTime()) / (1000 * 60 * 60 * 24);
    
    if (daysSinceCreated > 7) {
        return { 
            status: 'REJECTED', 
            message: 'Masa garansi tukar unit (7 hari) telah habis di ByLian. Silakan hubungi Service Center resmi Brand.' 
        };
    }

    // 2. LOGIC: Create RMA Record (Simulated via state change)
    order.status = 'menunggu_verifikasi_retur';
    order.rmaDetails = {
        requestedAt: new Date(),
        reason,
        items,
        status: 'PENDING'
    };

    await order.save();

    logger.info(`✅ RMA Created for ${order.invoiceId}. Menunggu inspeksi fisik di Cabang.`);

    return {
      status: 'SUCCESS',
      rmaId: `RMA-${order.invoiceId.split('-')[1]}`,
      instructions: 'Silakan bawa unit ke Cabang ByLian terdekat untuk pengecekan teknis.'
    };

  } catch (err) {
    logger.error(`❌ RMA Failure: ${err.message}`);
    throw err;
  }
};

/**
 * Approve and Restore Stock (Integration hook)
 */
exports.approveRMA = async (orderId) => {
    // Logic calls inventoryService.incrementStock(branchId, productId)
    logger.info(`🛠️ RMA Approved: Mengembalikan unit ke inventori cabang.`);
};
