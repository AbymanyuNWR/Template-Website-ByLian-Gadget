const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Sparse Matrix (Step 92)
 * Senior Architecture: Large-scale Recommendation Storage
 * Usage: Million users x Thousand products (Most cells are zero)
 */
class SparseMatrix {
  constructor() {
    this.rows = new Map(); // Map<RowID, Map<ColID, Value>>
  }

  /**
   * Set Value at [r, c]
   */
  set(r, c, val) {
    if (val === 0) {
      if (this.rows.has(r)) {
        this.rows.get(r).delete(c);
        if (this.rows.get(r).size === 0) this.rows.delete(r);
      }
      return;
    }

    if (!this.rows.has(r)) this.rows.set(r, new Map());
    this.rows.get(r).set(c, val);
  }

  /**
   * Get Value at [r, c]
   */
  get(r, c) {
    if (!this.rows.has(r)) return 0;
    return this.rows.get(r).get(c) || 0;
  }

  /**
   * Get Row Vector
   */
  getRow(r) {
      return this.rows.get(r) || new Map();
  }

  /**
   * Space Efficiency Stats
   */
  getStats(totalRows, totalCols) {
    const nonZero = Array.from(this.rows.values()).reduce((sum, m) => sum + m.size, 0);
    const totalCells = totalRows * totalCols;
    const density = (nonZero / totalCells) * 100;
    
    return {
      activeDimensions: `${this.rows.size} rows`,
      nonZeroElements: nonZero,
      sparsity: (100 - density).toFixed(4) + '%',
      memoryOptimized: true
    };
  }
}

module.exports = SparseMatrix;
