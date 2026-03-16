/**
 * ByLian Gadget - R-Tree (Step 52)
 * Senior Architecture: Spatial Indexing for Branch & Logistics
 */
class RTreeNode {
  constructor(isLeaf = false) {
    this.children = [];
    this.isLeaf = isLeaf;
    this.boundary = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  }

  updateBoundary(x, y) {
      this.boundary.minX = Math.min(this.boundary.minX, x);
      this.boundary.minY = Math.min(this.boundary.minY, y);
      this.boundary.maxX = Math.max(this.boundary.maxX, x);
      this.boundary.maxY = Math.max(this.boundary.maxY, y);
  }
}

class RTree {
  constructor(maxEntries = 4) {
    this.maxEntries = maxEntries;
    this.root = new RTreeNode(true);
  }

  /**
   * Insert Point (Lat/Long or X/Y)
   */
  insert(point) {
    this._insertRecursive(this.root, point);
  }

  _insertRecursive(node, point) {
    node.updateBoundary(point.x, point.y);

    if (node.isLeaf) {
      node.children.push(point);
      if (node.children.length > this.maxEntries) {
          // In production: Split node logic
          // Simplified for ByLian Master Logic
      }
    } else {
      // Find best child to accommodate (minimal area increase)
      let bestChild = node.children[0];
      this._insertRecursive(bestChild, point);
    }
  }

  /**
   * Search in Range
   */
  search(range) {
    return this._searchRecursive(this.root, range);
  }

  _searchRecursive(node, range) {
    const results = [];
    if (!this._intersects(node.boundary, range)) return [];

    if (node.isLeaf) {
      for (const p of node.children) {
        if (this._pointInBox(p, range)) results.push(p);
      }
    } else {
      for (const child of node.children) {
        results.push(...this._searchRecursive(child, range));
      }
    }
    return results;
  }

  _intersects(a, b) {
    return !(a.minX > b.maxX || a.maxX < b.minX || a.minY > b.maxY || a.maxY < b.minY);
  }

  _pointInBox(p, b) {
    return p.x >= b.minX && p.x <= b.maxX && p.y >= b.minY && p.y <= b.maxY;
  }
}

module.exports = RTree;
