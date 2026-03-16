const crypto = require('crypto');
const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Locality Sensitive Hashing (Step 51)
 * Senior Architecture: High Speed Similarity Detection
 * Used for: Duplicate voucher detection, similar product matching.
 */
class LSH {
  constructor(bands = 20, rows = 5) {
    this.bands = bands;
    this.rows = rows;
    this.buckets = Array.from({ length: bands }, () => new Map());
  }

  /**
   * Hash a vector (MinHash simulation)
   */
  getMinHash(text) {
    const signatures = [];
    const tokens = text.toLowerCase().split(/\s+/);
    
    for (let i = 0; i < this.bands * this.rows; i++) {
        let minHash = Infinity;
        tokens.forEach(token => {
            const h = crypto.createHash('md5').update(token + i).digest('hex').substring(0, 8);
            const val = parseInt(h, 16);
            if (val < minHash) minHash = val;
        });
        signatures.push(minHash);
    }
    return signatures;
  }

  /**
   * Add Item to LSH Buckets
   */
  add(id, text) {
    const signature = this.getMinHash(text);
    
    for (let b = 0; b < this.bands; b++) {
      const band = signature.slice(b * this.rows, (b + 1) * this.rows).join('|');
      const bucket = this.buckets[b];
      
      if (!bucket.has(band)) bucket.set(band, new Set());
      bucket.get(band).add(id);
    }
  }

  /**
   * Find Candidates (Super Logic: Near-neighbor in constant time)
   */
  findCandidates(text) {
    const signature = this.getMinHash(text);
    const candidates = new Set();

    for (let b = 0; b < this.bands; b++) {
      const band = signature.slice(b * this.rows, (b + 1) * this.rows).join('|');
      if (this.buckets[b].has(band)) {
          this.buckets[b].get(band).forEach(id => candidates.add(id));
      }
    }

    return Array.from(candidates);
  }
}

module.exports = LSH;
