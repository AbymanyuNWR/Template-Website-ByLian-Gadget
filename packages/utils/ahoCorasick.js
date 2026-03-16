const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Aho-Corasick Multi-Matcher (Step 56/79)
 * Senior Architecture: High Speed Content Filtering
 */
class AhoCorasickNode {
  constructor() {
    this.children = {};
    this.fail = null;
    this.outputs = [];
  }
}

class AhoCorasick {
  constructor(patterns = []) {
    this.root = new AhoCorasickNode();
    this.buildTrie(patterns);
    this.buildFailLinks();
  }

  buildTrie(patterns) {
    patterns.forEach(p => {
      let curr = this.root;
      for (const char of p.toLowerCase()) {
        if (!curr.children[char]) curr.children[char] = new AhoCorasickNode();
        curr = curr.children[char];
      }
      curr.outputs.push(p);
    });
  }

  /**
   * ALGORITHM: FAILURE LINKS BFS (Super Logic)
   */
  buildFailLinks() {
    const queue = [];
    for (const char in this.root.children) {
      const child = this.root.children[char];
      child.fail = this.root;
      queue.push(child);
    }

    while (queue.length > 0) {
      const u = queue.shift();
      for (const char in u.children) {
        const v = u.children[char];
        let f = u.fail;
        while (f && !f.children[char]) f = f.fail;
        v.fail = f ? f.children[char] : this.root;
        v.outputs = v.outputs.concat(v.fail.outputs);
        queue.push(v);
      }
    }
  }

  /**
   * Search for all patterns in one pass
   */
  search(text) {
    let curr = this.root;
    const results = [];
    
    for (let i = 0; i < text.length; i++) {
      const char = text[i].toLowerCase();
      while (curr && !curr.children[char]) curr = curr.fail;
      curr = curr ? curr.children[char] : this.root;
      
      if (curr.outputs.length > 0) {
        curr.outputs.forEach(p => results.push({ pattern: p, pos: i - p.length + 1 }));
      }
    }
    return results;
  }
}

module.exports = AhoCorasick;
