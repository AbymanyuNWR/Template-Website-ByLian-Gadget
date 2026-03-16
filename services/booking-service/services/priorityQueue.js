/**
 * ByLian Gadget - Fibonacci Heap (Step 52)
 * Senior Architecture: High-Priority Booking Management
 */
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.degree = 0;
    this.parent = null;
    this.child = null;
    this.mark = false;
    this.next = this;
    this.prev = this;
  }
}

class FibonacciHeap {
  constructor() {
    this.min = null;
    this.count = 0;
  }

  /**
   * Insert O(1)
   */
  insert(key, value) {
    const node = new Node(key, value);
    if (this.min) {
        node.next = this.min.next;
        node.prev = this.min;
        this.min.next.prev = node;
        this.min.next = node;
        if (key < this.min.key) this.min = node;
    } else {
        this.min = node;
    }
    this.count++;
    return node;
  }

  /**
   * Extract Min O(log n)
   */
  extractMin() {
    const z = this.min;
    if (z) {
      if (z.child) {
        let child = z.child;
        do {
          const next = child.next;
          // Add to root list
          child.prev = this.min;
          child.next = this.min.next;
          this.min.next.prev = child;
          this.min.next = child;
          child.parent = null;
          child = next;
        } while (child !== z.child);
      }
      z.prev.next = z.next;
      z.next.prev = z.prev;

      if (z === z.next) {
        this.min = null;
      } else {
        this.min = z.next;
        this._consolidate();
      }
      this.count--;
    }
    return z;
  }

  _consolidate() {
    const A = new Array(Math.ceil(Math.log2(this.count)) + 2).fill(null);
    let curr = this.min;
    let nodes = [];
    if (curr) {
        let start = curr;
        do {
            nodes.push(curr);
            curr = curr.next;
        } while (curr !== start);
    }

    nodes.forEach(w => {
        let x = w;
        let d = x.degree;
        while (A[d]) {
            let y = A[d];
            if (x.key > y.key) {
                let temp = x; x = y; y = temp;
            }
            this._link(y, x);
            A[d] = null;
            d++;
        }
        A[d] = x;
    });

    this.min = null;
    A.forEach(y => {
        if (y) {
            if (!this.min) {
                this.min = y; y.next = y; y.prev = y;
            } else {
                y.prev = this.min;
                y.next = this.min.next;
                this.min.next.prev = y;
                this.min.next = y;
                if (y.key < this.min.key) this.min = y;
            }
        }
    });
  }

  _link(y, x) {
      y.prev.next = y.next;
      y.next.prev = y.prev;
      y.parent = x;
      if (!x.child) {
          x.child = y; y.next = y; y.prev = y;
      } else {
          y.prev = x.child;
          y.next = x.child.next;
          x.child.next.prev = y;
          x.child.next = y;
      }
      x.degree++;
      y.mark = false;
  }
}

module.exports = FibonacciHeap;
