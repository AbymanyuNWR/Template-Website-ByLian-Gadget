/**
 * ByLian Gadget - Succinct Bit Vector (Step 52)
 * Senior Architecture: Space-Efficient Data Theory
 * Used for: Global filtering, fast membership checks with minimal RAM.
 */
class SuccinctBitVector {
  constructor(size) {
    this.size = size;
    this.buffer = Buffer.alloc(Math.ceil(size / 8), 0);
    this.rankBlocks = null; // Pre-calculated ranks for O(1)
  }

  set(i) {
    this.buffer[i >> 3] |= (1 << (i & 7));
  }

  get(i) {
    return (this.buffer[i >> 3] & (1 << (i & 7))) ? 1 : 0;
  }

  /**
   * ALGORITHM: RANK (Super Logic)
   * Count number of set bits up to index i in O(1) after pre-calc.
   */
  buildRank() {
    this.rankBlocks = new Uint32Array(this.buffer.length + 1);
    let count = 0;
    for (let i = 0; i < this.buffer.length; i++) {
        this.rankBlocks[i] = count;
        count += this.popcount(this.buffer[i]);
    }
    this.rankBlocks[this.buffer.length] = count;
  }

  rank(i) {
    if (!this.rankBlocks) this.buildRank();
    const byteIdx = i >> 3;
    const bitIdx = i & 7;
    
    let res = this.rankBlocks[byteIdx];
    // Count remaining bits in the current byte
    const currentByte = this.buffer[byteIdx] & ((1 << (bitIdx + 1)) - 1);
    res += this.popcount(currentByte);
    
    return res;
  }

  popcount(v) {
    v = v - ((v >> 1) & 0x55);
    v = (v & 0x33) + ((v >> 2) & 0x33);
    return ((v + (v >> 4) & 0x0F) * 0x01) & 0xFF;
  }

  getEfficiency() {
      return (this.buffer.length / (this.size / 8) * 100).toFixed(2) + '%';
  }
}

module.exports = SuccinctBitVector;
