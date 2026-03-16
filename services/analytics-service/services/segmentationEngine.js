const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Segmentation Engine (Step 61)
 * Senior Architecture: Autonomous User Behavior Clustering
 */
class SegmentationEngine {
  /**
   * K-Means Clustering O(I * K * N)
   * @param {Array} points - [[spending, frequency]]
   * @param {Number} k - Number of clusters
   */
  cluster(points, k = 3) {
    if (points.length < k) return [];
    
    logger.info(`🧠 Segmentation: Mengelompokkan ${points.length} pengguna ke ${k} segmen teknis...`);

    // 1. INITIALIZE CENTROIDS (Random)
    let centroids = points.slice(0, k);
    let clusters = Array.from({ length: k }, () => []);

    for (let iteration = 0; iteration < 10; iteration++) {
      clusters = Array.from({ length: k }, () => []);

      // 2. ASSIGNMENT STEP (Super Logic)
      points.forEach(p => {
        let minDist = Infinity;
        let index = 0;
        centroids.forEach((c, i) => {
          const d = this._distance(p, c);
          if (d < minDist) {
            minDist = d;
            index = i;
          }
        });
        clusters[index].push(p);
      });

      // 3. UPDATE STEP (Calculate New Means)
      centroids = clusters.map((cluster, i) => {
        if (cluster.length === 0) return centroids[i];
        const mean = cluster[0].map((_, j) => 
            cluster.reduce((sum, p) => sum + p[j], 0) / cluster.length
        );
        return mean;
      });
    }

    logger.info('✅ Segmentation: Klasterisasi perilaku selesai.');
    return { centroids, clusters };
  }

  _distance(a, b) {
    return Math.sqrt(a.reduce((acc, val, i) => acc + Math.pow(val - b[i], 2), 0));
  }
}

module.exports = new SegmentationEngine();
