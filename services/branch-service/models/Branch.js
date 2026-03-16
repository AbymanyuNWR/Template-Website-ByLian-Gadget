const mongoose = require('mongoose');

/**
 * Branch Schema - ByLian Gadget
 * Represents physical stores in Java (Tegal, Jakarta, etc.)
 */
const branchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nama cabang wajib diisi'],
    unique: true
  },
  city: {
    type: String,
    required: [true, 'Kota wajib diisi'],
    enum: ['Tegal', 'Jakarta', 'Bandung', 'Semarang', 'Surabaya', 'Yogyakarta', 'Solo', 'Malang']
  },
  address: {
    type: String,
    required: [true, 'Alamat lengkap wajib diisi']
  },
  location: {
    // GeoJSON for Maps Search
    type: {
      type: String,
      default: 'Point',
      enum: ['Point']
    },
    coordinates: [Number], // [longitude, latitude]
  },
  phone: String,
  operatingHours: {
    open: { type: String, default: '09:00' },
    close: { type: String, default: '21:00' }
  },
  isCentral: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

branchSchema.index({ location: '2dsphere' });

const Branch = mongoose.model('Branch', branchSchema);
module.exports = Branch;
