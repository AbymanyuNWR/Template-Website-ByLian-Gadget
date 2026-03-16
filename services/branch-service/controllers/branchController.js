const Branch = require('../models/Branch');
const { AppError, logger } = require('@bylian/utils');
const inventoryService = require('../services/inventoryService');

/**
 * ByLian Gadget - Masters of Logistics
 * Senior Architecture: Geospatial & Atomic Operations
 */

/**
 * Find Nearest Branch (The "Super Logic" Geolocation Algorithm)
 * Uses MongoDB $near with maxDistance in Meters
 */
exports.getNearestBranches = async (req, res, next) => {
  try {
    const { lng, lat, maxDistance = 50000 } = req.query; // Default 50km radius

    if (!lng || !lat) {
      return next(new AppError('Koordinat GPS (longitude & latitude) diperlukan', 400));
    }

    const branches = await Branch.find({
      location: {
        $near: {
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseInt(maxDistance)
        }
      }
    }).limit(5);

    logger.info(`📍 Geolocation: Memukan ${branches.length} cabang dalam radius ${maxDistance/1000}km.`);

    res.status(200).json({
      status: 'success',
      results: branches.length,
      data: { branches }
    });
  } catch (err) {
    logger.error(`❌ Gagal mencari cabang terdekat: ${err.message}`);
    next(new AppError('Terjadi kesalahan saat mencari lokasi cabang', 500));
  }
};

/**
 * Check Real-time Stock per Cabang (Atomic Redis Call)
 */
exports.checkBranchStock = async (req, res, next) => {
  try {
    const { branchId, productId } = req.params;
    
    // Algorithm hits Redis for sub-millisecond inventory view
    const stock = await inventoryService.getStock(productId, branchId);
    
    res.status(200).json({
      status: 'success',
      data: {
        productId,
        branchId,
        stock,
        isAvailable: stock > 0,
        message: stock > 0 ? 'Stok tersedia, siap di-pickup!' : 'Maaf, stok di cabang ini sedang kosong.'
      }
    });
  } catch (err) {
    next(new AppError('Gagal melakukan pengecekan stok real-time', 500));
  }
};

/**
 * Get All Branches with Java Regions Filter
 */
exports.getAllBranches = async (req, res, next) => {
  try {
    // Advanced filtering for Java cities
    const filter = {};
    if (req.query.kota) filter.city = req.query.kota;

    const branches = await Branch.find(filter).sort('-isCentral city');

    res.status(200).json({
      status: 'success',
      data: { branches }
    });
  } catch (err) {
    next(err);
  }
};
