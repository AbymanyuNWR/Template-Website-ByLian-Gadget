const crypto = require('crypto');
const { logger } = require('./index');

/**
 * ByLian Gadget - Consistent Hashing Utility (Step 22)
 * Senior Architecture: Distributed Cluster Balance
 */
class ConsistentHasher {
  constructor(nodes = [], replicas = 20) {
    this.replicas = replicas;
    this.ring = new Map();
    this.keys = [];

    nodes.forEach(node => this.addNode(node));
  }

  /**
   * Add Node to Ring (with Virtual Replicas)
   */
  addNode(node) {
    for (let i = 0; i < this.replicas; i++) {
      const hash = this.hash(`${node}:${i}`);
      this.ring.set(hash, node);
      this.keys.push(hash);
    }
    this.keys.sort((a, b) => a.localeCompare(b));
    logger.debug(`🏗️ ConsistentHash: Menambah node ${node} ke distribusi cluster.`);
  }

  /**
   * Get Targeted Node for a Key
   */
  getNode(key) {
    if (this.keys.length === 0) return null;

    const hash = this.hash(key);
    const pos = this.findNearestPos(hash);
    
    return this.ring.get(this.keys[pos]);
  }

  hash(key) {
    return crypto.createHash('md5').update(key).digest('hex');
  }

  findNearestPos(hash) {
    let low = 0;
    let high = this.keys.length - 1;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (this.keys[mid] >= hash) high = mid - 1;
      else low = mid + 1;
    }

    return low % this.keys.length;
  }
}

// Example: const cluster = new ConsistentHasher(['redis-node-1', 'redis-node-2', 'redis-node-3']);
module.exports = ConsistentHasher;
