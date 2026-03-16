/**
 * ByLian Gadget - Skip List (Step 51)
 * Senior Architecture: High Performance In-Memory Range Search
 * Alternative to Red-Black Trees for concurrent-safe access.
 */
class SkipNode {
  constructor(key, value, level) {
    this.key = key;
    this.value = value;
    this.next = new Array(level).fill(null);
  }
}

class SkipList {
  constructor(maxLevel = 16) {
    this.maxLevel = maxLevel;
    this.level = 0;
    this.header = new SkipNode(-Infinity, null, maxLevel);
  }

  randomLevel() {
    let lvl = 1;
    while (Math.random() < 0.5 && lvl < this.maxLevel) lvl++;
    return lvl;
  }

  /**
   * Insert item O(log n)
   */
  insert(key, value) {
    const update = new Array(this.maxLevel).fill(null);
    let curr = this.header;

    for (let i = this.level - 1; i >= 0; i--) {
        while (curr.next[i] && curr.next[i].key < key) {
            curr = curr.next[i];
        }
        update[i] = curr;
    }

    const lvl = this.randomLevel();
    if (lvl > this.level) {
        for (let i = this.level; i < lvl; i++) {
            update[i] = this.header;
        }
        this.level = lvl;
    }

    const newNode = new SkipNode(key, value, lvl);
    for (let i = 0; i < lvl; i++) {
        newNode.next[i] = update[i].next[i];
        update[i].next[i] = newNode;
    }
  }

  /**
   * Search item O(log n)
   */
  search(key) {
    let curr = this.header;
    for (let i = this.level - 1; i >= 0; i--) {
        while (curr.next[i] && curr.next[i].key < key) {
            curr = curr.next[i];
        }
    }
    curr = curr.next[0];
    return curr && curr.key === key ? curr.value : null;
  }

  /**
   * Range search [start, end]
   */
  rangeSearch(start, end) {
      const results = [];
      let curr = this.header;
      for (let i = this.level - 1; i >= 0; i--) {
          while (curr.next[i] && curr.next[i].key < start) {
              curr = curr.next[i];
          }
      }
      curr = curr.next[0];
      while (curr && curr.key <= end) {
          results.push(curr.value);
          curr = curr.next[0];
      }
      return results;
  }
}

module.exports = SkipList;
