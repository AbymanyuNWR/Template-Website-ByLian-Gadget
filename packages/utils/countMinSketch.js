const crypto = require('crypto');

/**
 * ByLian Gadget - Count-Min Sketch (Step 51)
 * Senior Architecture: Sub-linear Space Frequency Estimation
 * Used for: Trending products, keyword frequency without massive memory load.
 */
class CountMinSketch {
  /**
   * @param {Number} width - Number of counters (w = e/epsilon)
   * @param {Number} depth - Number of hash functions (d = ln(1/delta))
   */
  constructor(width = 1000, depth = 7) {
    this.width = width;
    this.depth = depth;
    this.table = Array.from({ length: depth }, () => new Uint32Array(width).fill(0));
  }

  /**
   * Record occurrence
   */
  update(item, count = 1) {
    for (let i = 0; i < this.depth; i++) {
        const hash = this.hash(item, i);
        this.table[i][hash % this.width] += count;
    }
  }

  /**
   * Estimate frequency
   * Return: Minimal value across all rows (guaranteed upper bound)
   */
  estimate(item) {
    let min = Infinity;
    for (let i = 0; i < this.depth; i++) {
        const hash = this.hash(item, i);
        const val = this.table[i][hash % this.width];
        if (val < min) min = val;
    }
    return min;
  }

  hash(item, seed) {
    const h = crypto.createHash('md5')
        .update(item + seed)
        .digest('hex')
        .substring(0, 8);
    return parseInt(h, 16);
  }

  /**
   * Get Confidence Metrics
   */
  getStats() {
      return {
          capacity: this.width * this.depth * 4 / 1024 + ' KB',
          width: this.width,
          depth: this.depth
      };
  }
}

module.exports = CountMinSketch;
