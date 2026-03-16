const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Topological Sort (Step 53)
 * Senior Architecture: Dependency Resolution Logic
 * Standard: Kahn's Algorithm O(V + E)
 */
class DependencyResolver {
  /**
   * Solve Dependencies
   * @param {Array} nodes - ['A', 'B', 'C']
   * @param {Array} edges - [['A', 'B']] - A must be before B
   */
  resolve(nodes, edges) {
    logger.info(`🔗 Resolver: Menghitung urutan eksekusi untuk ${nodes.length} komponen...`);

    const inDegree = {};
    const adj = {};

    nodes.forEach(n => {
      inDegree[n] = 0;
      adj[n] = [];
    });

    edges.forEach(([u, v]) => {
      adj[u].push(v);
      inDegree[v]++;
    });

    // 1. COLLECT DEGREES (Super Logic: Queue-based sort)
    const queue = nodes.filter(n => inDegree[n] === 0);
    const order = [];

    while (queue.length > 0) {
      const u = queue.shift();
      order.push(u);

      adj[u].forEach(v => {
        inDegree[v]--;
        if (inDegree[v] === 0) queue.push(v);
      });
    }

    if (order.length !== nodes.length) {
      logger.error('🚨 CRITICAL: Terdeteksi Circular Dependency pada sistem!');
      throw new Error('CIRCULAR_DEPENDENCY_DETECTED');
    }

    logger.info(`✅ Resolver: Urutan optimal ditemukan: ${order.join(' -> ')}`);
    return order;
  }
}

module.exports = new DependencyResolver();
