const crypto = require('crypto');

/**
 * ByLian Gadget - Merkle Tree Integrity (Step 53)
 * Senior Architecture: Cryptographic Data Validation
 */
class MerkleTree {
  constructor(dataBlocks) {
    this.leaves = dataBlocks.map(block => this.hash(JSON.stringify(block)));
    this.root = this.buildTree(this.leaves);
  }

  hash(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  /**
   * Build Tree Recursively
   */
  buildTree(nodes) {
    if (nodes.length === 0) return null;
    if (nodes.length === 1) return nodes[0];

    const parents = [];
    for (let i = 0; i < nodes.length; i += 2) {
      if (i + 1 < nodes.length) {
        parents.push(this.hash(nodes[i] + nodes[i+1]));
      } else {
        // Odd node handling: Duplicate or promote
        parents.push(this.hash(nodes[i] + nodes[i]));
      }
    }

    return this.buildTree(parents);
  }

  /**
   * Verify Integrity
   */
  static verify(root, dataBlocks) {
      const newTree = new MerkleTree(dataBlocks);
      return newTree.root === root;
  }

  getRoot() {
      return this.root;
  }
}

module.exports = MerkleTree;
