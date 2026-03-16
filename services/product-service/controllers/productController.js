const Product = require('../models/Product');
const { AppError, formatIDR } = require('@bylian/utils');

/**
 * Get All Products with Advanced Filtering
 * Handles Category, Price Range, and Pagination
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, brand, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;
    
    // 1. Build Query
    const queryObj = {};
    if (category) queryObj.category = category;
    if (brand) queryObj.brand = brand;
    if (minPrice || maxPrice) {
      queryObj.price = {};
      if (minPrice) queryObj.price.$gte = Number(minPrice);
      if (maxPrice) queryObj.price.$lte = Number(maxPrice);
    }

    // 2. Sorting
    let sortStr = '-createdAt';
    if (sort === 'price_asc') sortStr = 'price';
    if (sort === 'price_desc') sortStr = '-price';

    // 3. Execution
    const skip = (page - 1) * limit;
    const products = await Product.find(queryObj)
      .sort(sortStr)
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(queryObj);

    res.status(200).json({
      status: 'success',
      results: products.length,
      total,
      data: { products }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get Product Detail by Slug
 */
exports.getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });

    if (!product) {
      return next(new AppError('Produk tidak ditemukan', 404));
    }

    res.status(200).json({
      status: 'success',
      data: { product }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Search Products (Elasticsearch Proxy)
 * If ES is not available, falls back to MongoDB Text Search
 */
exports.searchProducts = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return next(new AppError('Kata kunci pencarian tidak boleh kosong', 400));

    // Simple MongoDB Text Search for MVP logic
    const results = await Product.find(
      { $text: { $search: q } },
      { score: { $meta: "textScore" } }
    ).sort({ score: { $meta: "textScore" } });

    res.status(200).json({
      status: 'success',
      data: { results }
    });
  } catch (err) {
    next(err);
  }
};
