const mongoose = require('mongoose');

/**
 * Order Schema - ByLian Gadget
 * Handles complex e-commerce transactions including Branch Pickup.
 */
const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: { type: mongoose.Schema.ObjectId, ref: 'Product', required: true },
    name: String,
    price: Number,
    quantity: { type: Number, default: 1 },
    branchId: String // Which branch the item is being picked up from
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  commissionAmount: { // Platform 8%
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  deliveryMethod: {
    type: String,
    enum: ['pickup_cabang', 'kurir_ekspres'],
    required: true
  },
  pickupDetails: {
    branchId: String,
    scheduledAt: Date,
    verificationCode: String // For agent to verify pickup
  },
  status: {
    type: String,
    enum: ['menunggu_pembayaran', 'proses', 'siap_diambil', 'selesai', 'dibatalkan'],
    default: 'menunggu_pembayaran'
  },
  invoiceId: String
}, {
  timestamps: true
});

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
