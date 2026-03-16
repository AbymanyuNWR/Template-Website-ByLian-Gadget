const crypto = require('crypto');

/**
 * ByLian Gadget - Advanced Bloom Filter (Step 51)
 * Senior Architecture: Probabilistic Data Structures for Scalability
 */
class BloomFilter {
  /**
   * @param {Number} size - Ukuran bit array
   * @param {Number} hashCount - Jumlah fungsi hash
   */
  constructor(size = 1000000, hashCount = 7) {
    this.size = size;
    this.hashCount = hashCount;
    this.bitArray = Buffer.alloc(Math.ceil(size / 8), 0);
  }

  /**
   * Menambahkan item ke filter
   */
  add(string) {
    const hashes = this.getHashes(string);
    hashes.forEach(hash => {
      const bitPos = hash % this.size;
      const bytePos = Math.floor(bitPos / 8);
      const bitInByte = bitPos % 8;
      this.bitArray[bytePos] |= (1 << bitInByte);
    });
  }

  /**
   * Mengecek apakah item MUNGKIN ada (Probabilistik)
   * Jika return false: Pasti tidak ada.
   * Jika return true: Mungkin ada (True positive atau False positive).
   */
  mightContain(string) {
    const hashes = this.getHashes(string);
    for (const hash of hashes) {
      const bitPos = hash % this.size;
      const bytePos = Math.floor(bitPos / 8);
      const bitInByte = bitPos % 8;
      if (!(this.bitArray[bytePos] & (1 << bitInByte))) {
        return false;
      }
    }
    return true;
  }

  getHashes(string) {
    const hashes = [];
    for (let i = 0; i < this.hashCount; i++) {
        // Double hashing simulation for efficiency
        const hash = crypto.createHash('md5')
            .update(string + i)
            .digest('hex')
            .substring(0, 8);
        hashes.push(parseInt(hash, 16));
    }
    return hashes;
  }

  /**
   * Get False Positive Probability
   */
  getFalsePositiveRate(n) {
      return Math.pow(1 - Math.exp(-this.hashCount * n / this.size), this.hashCount);
  }
}

module.exports = BloomFilter;
