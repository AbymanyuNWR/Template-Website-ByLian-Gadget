const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Graph Recommendation Engine (Step 61/86)
 * Senior Architecture: Relationship-based Intelligence
 */
class GraphRecommender {
  constructor() {
    this.adjacencyMatrix = {}; // Map of ProductID -> { NeighborID: Weight }
  }

  /**
   * Add Relationship (User bought both A and B)
   */
  addEdge(p1, p2, weight = 1) {
    if (!this.adjacencyMatrix[p1]) this.adjacencyMatrix[p1] = {};
    if (!this.adjacencyMatrix[p2]) this.adjacencyMatrix[p2] = {};

    this.adjacencyMatrix[p1][p2] = (this.adjacencyMatrix[p1][p2] || 0) + weight;
    this.adjacencyMatrix[p2][p1] = (this.adjacencyMatrix[p2][p1] || 0) + weight;
  }

  /**
   * Get Recommendations for a Product
   * Algorithm: Neighborhood sorting + Weight calculation
   */
  recommend(productId, limit = 5) {
    logger.info(`🧠 Graph AI: Menghitung rekomendasi untuk produk ${productId}...`);

    const neighbors = this.adjacencyMatrix[productId];
    if (!neighbors) return [];

    // 1. ALGORITHM: RANKING BY WEIGHT (Super Logic)
    const sorted = Object.entries(neighbors)
      .map(([id, weight]) => ({ id, weight }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, limit);

    logger.debug(`✅ Graph AI: Ditemukan ${sorted.length} relasi kuat.`);
    
    return sorted;
  }

  /**
   * Matrix Density
   */
  getDiagnostics() {
      const keys = Object.keys(this.adjacencyMatrix);
      const edgeCount = keys.reduce((sum, k) => sum + Object.keys(this.adjacencyMatrix[k]).length, 0) / 2;
      return { nodes: keys.length, edges: edgeCount };
  }
}

module.exports = new GraphRecommender();
