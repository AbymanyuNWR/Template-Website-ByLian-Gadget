const mongoose = require('mongoose');

/**
 * ByLian Gadget - Product Schema (Enterprise Grade)
 * Senior Architect Implementation
 */
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nama produk wajib diisi'],
    trim: true,
    index: true
  },
  slug: { type: String, unique: true },
  brand: { type: String, required: true },
  category: {
    type: String,
    enum: ['Smartphone', 'Laptop', 'Tablet', 'Audio', 'Gaming', 'Aksesoris'],
    required: true
  },
  price: {
    type: Number,
    required: [true, 'Harga produk wajib diisi'],
    min: [0, 'Harga tidak bisa negatif']
  },
  
  // TECHNICAL SPECIFICATIONS (Super Detail)
  specifications: {
    processor: String,
    ram: String,
    storage: String,
    display: String,
    battery: String,
    camera: String,
    dimensions: String,
    weight: String
  },

  // MEDIA & VIRTUAL FEATURES
  images: [String],
  virtualDemoUrl: String, // URL for 3D/Video interactive demo
  
  // INVENTORY PER BRANCH (Java Cities)
  branchStock: [{
    branch: { type: mongoose.Schema.ObjectId, ref: 'Branch' },
    stock: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: Date.now }
  }],

  // AI & DISCOVERY RANKING
  viewCount: { type: Number, default: 0 },
  totalSales: { type: Number, default: 0 },
  aiWeightScore: { type: Number, default: 0 }, // For the weighted recommendation algorithm
  ratingsAverage: {
    type: Number,
    default: 4.5,
    min: [1, 'Rating minimal 1'],
    max: [5, 'Rating maksimal 5'],
    set: val => Math.round(val * 10) / 10
  }

}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// TEXT INDEX for Indonesian Search Optimization (Super Logic fallback)
productSchema.index({ name: 'text', brand: 'text', category: 'text' }, {
  weights: { name: 10, brand: 5, category: 2 },
  name: "ProductSearchIndex"
});

module.exports = mongoose.model('Product', productSchema);
