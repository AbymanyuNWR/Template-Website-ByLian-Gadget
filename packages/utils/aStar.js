/**
 * ByLian Gadget - A* Pathfinding (Step 54)
 * Senior Architecture: Intelligent Logistics & Warehouse Ops
 */
class AStar {
  /**
   * Find path from start to goal
   * @param {Object} graph - { node: { neighbor: weight } }
   * @param {Function} heuristic - function(node, target) -> estimate cost
   */
  solve(graph, start, goal, heuristic) {
    const openSet = new Set([start]);
    const cameFrom = new Map();
    
    const gScore = new Map(); // Cost from start
    gScore.set(start, 0);

    const fScore = new Map(); // Estimated total cost
    fScore.set(start, heuristic(start, goal));

    while (openSet.size > 0) {
      // 1. SELECT NODE WITH LOWEST F-SCORE
      let current = Array.from(openSet).reduce((a, b) => 
          (fScore.get(a) || Infinity) < (fScore.get(b) || Infinity) ? a : b
      );

      if (current === goal) return this.reconstructPath(cameFrom, current);

      openSet.delete(current);
      const neighbors = graph[current] || {};

      for (let neighbor in neighbors) {
        const tentativeGScore = gScore.get(current) + neighbors[neighbor];

        if (tentativeGScore < (gScore.get(neighbor) || Infinity)) {
          cameFrom.set(neighbor, current);
          gScore.set(neighbor, tentativeGScore);
          fScore.set(neighbor, tentativeGScore + heuristic(neighbor, goal));
          
          if (!openSet.has(neighbor)) openSet.add(neighbor);
        }
      }
    }
    return null; // No path
  }

  reconstructPath(cameFrom, current) {
    const path = [current];
    while (cameFrom.has(current)) {
      current = cameFrom.get(current);
      path.unshift(current);
    }
    return path;
  }
}

module.exports = new AStar();
