/**
 * ByLian Gadget - Segment Tree (Step 69)
 * Senior Architecture: Fast Range Queries (Price/Stock)
 * Standard: O(log n) for range sum/min/max
 */
class SegmentTree {
  constructor(data, type = 'MIN') {
    this.n = data.length;
    this.tree = new Array(2 * this.n).fill(0);
    this.type = type;
    this.build(data);
  }

  build(data) {
    // 1. FILL LEAVES
    for (let i = 0; i < this.n; i++) {
        this.tree[this.n + i] = data[i];
    }
    // 2. BUILD PARENTS (Super Logic)
    for (let i = this.n - 1; i > 0; i--) {
        if (this.type === 'MIN') 
            this.tree[i] = Math.min(this.tree[2 * i], this.tree[2 * i + 1]);
        else if (this.type === 'SUM')
            this.tree[i] = this.tree[2 * i] + this.tree[2 * i + 1];
    }
  }

  /**
   * Range Query [left, right)
   */
  query(l, r) {
    let res = this.type === 'MIN' ? Infinity : 0;
    l += this.n;
    r += this.n;

    while (l < r) {
      if (l & 1) { // If left is odd
          res = this.aggregate(res, this.tree[l++]);
      }
      if (r & 1) { // If right is odd
          res = this.aggregate(res, this.tree[--r]);
      }
      l >>= 1; // move to parent
      r >>= 1;
    }
    return res;
  }

  aggregate(a, b) {
      if (this.type === 'MIN') return Math.min(a, b);
      if (this.type === 'SUM') return a + b;
      return a + b;
  }
}

module.exports = SegmentTree;
