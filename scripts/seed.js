const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('../services/product-service/models/Product');
const Branch = require('../services/branch-service/models/Branch');
const User = require('../services/auth-service/models/User');

/**
 * ByLian Gadget - Master Data Seeder
 * 22+ Years Architecture: Building a complete tested environment
 */
const seedAllData = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bylian-gadget';
    await mongoose.connect(MONGO_URI);
    console.log('🌱 ByLian DB Seeding In-Progress...');

    // 1. CLEANUP
    await Promise.all([
      Product.deleteMany(),
      Branch.deleteMany(),
      User.deleteMany()
    ]);

    // 2. BRANCHES (Java Core Presence)
    const branches = await Branch.create([
      { name: 'ByLian Tegal (Pusat)', city: 'Tegal', address: 'Jl. Ahmad Yani No. 12', location: { type: 'Point', coordinates: [109.1373, -6.8676] }, isCentral: true },
      { name: 'ByLian Jakarta Selatan', city: 'Jakarta', address: 'Mall Ambassador Lt. 2', location: { type: 'Point', coordinates: [106.8456, -6.2088] } },
      { name: 'ByLian Bandung Dago', city: 'Bandung', address: 'Jl. Ir. H. Juanda No. 88', location: { type: 'Point', coordinates: [107.6191, -6.9175] } }
    ]);

    // 3. PRODUCTS (High-Density Specs)
    const products = await Product.create([
      {
        name: 'iPhone 15 Pro Max',
        brand: 'Apple',
        price: 24999000,
        category: 'Smartphone',
        slug: 'iphone-15-pro-max',
        specifications: {
          processor: 'A17 Pro (3nm)',
          ram: '8GB',
          display: '6.7" OLED 120Hz',
          camera: '48MP + 12MP + 12MP'
        },
        branchStock: [
          { branch: branches[0]._id, stock: 12 },
          { branch: branches[1]._id, stock: 5 }
        ],
        aiWeightScore: 95
      },
      {
        name: 'MacBook Pro M3 Max 14"',
        brand: 'Apple',
        price: 42999000,
        category: 'Laptop',
        slug: 'macbook-pro-m3-max',
        specifications: {
          processor: 'M3 Max 14-core',
          ram: '36GB',
          display: '14.2" Liquid Retina XDR',
          storage: '1TB SSD'
        },
        branchStock: [
          { branch: branches[0]._id, stock: 3 },
          { branch: branches[2]._id, stock: 2 }
        ],
        aiWeightScore: 98
      }
    ]);

    // 4. ADMIN USER
    await User.create({
      name: 'Lian Utama (CEO)',
      email: 'admin@bylian.com',
      password: 'adminbylian2026',
      role: 'admin',
      isEmailVerified: true
    });

    console.log('✅ DATABASE SIAP: admin@bylian.com / adminbylian2026');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding Gagal:', err);
    process.exit(1);
  }
};

seedAllData();
