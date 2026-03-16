const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - K-Means Clustering (Step 61)
 * Senior Architecture: Data-driven Customer Segmentation
 */
class KMeans {
  /**
   * Cluster Data Points
   * @param {Array} data - Array of [spending, visitCount, etc]
   * @param {Number} k - Number of clusters
   */
  cluster(data, k = 3, iterations = 10) {
    logger.info(`📊 Clustering: Mensegmentasi ${data.length} data ke ${k} grup...`);

    // 1. INITIALIZE CENTROIDS (Random)
    let centroids = data.slice(0, k);
    let clusters = Array.from({ length: k }, () => []);

    for (let i = 0; i < iterations; i++) {
      clusters = Array.from({ length: k }, () => []);

      // 2. ASSIGN PHASE (Super Logic)
      data.forEach(point => {
        let minDist = Infinity;
        let bestIndex = 0;
        centroids.forEach((c, idx) => {
          const dist = this.euclideanDistance(point, c);
          if (dist < minDist) {
            minDist = dist;
            bestIndex = idx;
          }
        });
        clusters[bestIndex].push(point);
      });

      // 3. UPDATE PHASE (Recalculate Centroids)
      centroids = clusters.map(cluster => {
        if (cluster.length === 0) return data[Math.floor(Math.random() * data.length)];
        const sum = cluster.reduce((a, b) => a.map((v, i) => v + b[i]));
        return sum.map(v => v / cluster.length);
      });
    }

    logger.info(`✅ Clustering DONE. Segmentasi berhasil dipetakan.`);
    return { centroids, clusters };
  }

  euclideanDistance(a, b) {
    return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
  }
}

module.exports = new KMeans();
