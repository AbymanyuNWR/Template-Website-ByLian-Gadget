const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Internal Logistics Optimizer (Step 52)
 * Senior Architecture: Dijkstra-lite Route Finder
 */

const JAVA_GRAPH = {
  'Tegal': { 'Semarang': 160, 'Cirebon': 75 },
  'Jakarta': { 'Cirebon': 210, 'Bandung': 150 },
  'Bandung': { 'Jakarta': 150, 'Cirebon': 130 },
  'Cirebon': { 'Tegal': 75, 'Bandung': 130, 'Jakarta': 210 },
  'Semarang': { 'Tegal': 160, 'Surabaya': 350, 'Solo': 100 },
  'Solo': { 'Semarang': 100, 'Surabaya': 260 },
  'Surabaya': { 'Semarang': 350, 'Solo': 260 }
};

/**
 * Optimized Route Finder (Dijkstra Implementation)
 * Finds the shortest stock transfer path in KM between Java branches.
 */
exports.findShortestTransferRoute = (start, end) => {
  logger.info(`🚚 Logistics Optimization: Mencari rute tercepat ${start} -> ${end}`);

  let distances = {};
  let prev = {};
  let nodes = new Set();

  for (let node in JAVA_GRAPH) {
    distances[node] = Infinity;
    prev[node] = null;
    nodes.add(node);
  }
  distances[start] = 0;

  while (nodes.size > 0) {
    let closestNode = Array.from(nodes).reduce((a, b) => distances[a] < distances[b] ? a : b);
    
    if (closestNode === end) break;
    nodes.delete(closestNode);

    for (let neighbor in JAVA_GRAPH[closestNode]) {
      let alt = distances[closestNode] + JAVA_GRAPH[closestNode][neighbor];
      if (alt < distances[neighbor]) {
        distances[neighbor] = alt;
        prev[neighbor] = closestNode;
      }
    }
  }

  // Backtrack path
  let path = [];
  let curr = end;
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }

  return {
    path,
    totalDistanceKm: distances[end],
    estimatedHours: (distances[end] / 60).toFixed(1), // Assume 60km/h average in Java
    message: `Rute logistik internal optimal ditemukan melalui ${path.length} titik transit.`
  };
};
