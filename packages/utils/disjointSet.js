/**
 * ByLian Gadget - Disjoint Set Union (Step 53)
 * Senior Architecture: Fraud Detection & Cluster Analysis
 */
class DSU {
  constructor(size) {
    this.parent = Array.from({ length: size }, (_, i) => i);
    this.rank = new Array(size).fill(0);
  }

  /**
   * Find set with Path Compression O(alpha(n))
   */
  find(i) {
    if (this.parent[i] === i) return i;
    return this.parent[i] = this.find(this.parent[i]);
  }

  /**
   * Union by Rank O(alpha(n))
   */
  union(i, j) {
    let rootI = this.find(i);
    let rootJ = this.find(j);

    if (rootI !== rootJ) {
      if (this.rank[rootI] < this.rank[rootJ]) {
        this.parent[rootI] = rootJ;
      } else if (this.rank[rootI] > this.rank[rootJ]) {
        this.parent[rootJ] = rootI;
      } else {
        this.parent[rootI] = rootJ;
        this.rank[rootJ]++;
      }
      return true;
    }
    return false;
  }

  isConnected(i, j) {
    return this.find(i) === this.find(j);
  }
}

module.exports = DSU;
