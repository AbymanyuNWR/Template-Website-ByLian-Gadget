/**
 * ByLian Gadget - Fibonacci Heap (Step 52)
 * Senior Architecture: High Performance Priority Queue
 * Used for: Logistics route optimization (Dijkstra)
 */
class FibonacciHeapNode {
    constructor(key, value) {
        this.key = key; // Priority (weight)
        this.value = value;
        this.degree = 0;
        this.parent = null;
        this.child = null;
        this.left = this;
        this.right = this;
        this.mark = false;
    }
}

class FibonacciHeap {
    constructor() {
        this.minNode = null;
        this.nodeCount = 0;
    }

    /**
     * O(1) Insertion
     */
    insert(key, value) {
        const node = new FibonacciHeapNode(key, value);
        if (this.minNode) {
            this.addToRootList(node);
            if (node.key < this.minNode.key) {
                this.minNode = node;
            }
        } else {
            this.minNode = node;
        }
        this.nodeCount++;
        return node;
    }

    addToRootList(node) {
        node.left = this.minNode;
        node.right = this.minNode.right;
        this.minNode.right = node;
        node.right.left = node;
    }

    /**
     * O(log n) Extract Min
     */
    extractMin() {
        const z = this.minNode;
        if (z) {
            if (z.child) {
                let firstChild = z.child;
                let current = firstChild;
                do {
                    let next = current.right;
                    this.addToRootList(current);
                    current.parent = null;
                    current = next;
                } while (current !== firstChild);
            }

            z.left.right = z.right;
            z.right.left = z.left;

            if (z === z.right) {
                this.minNode = null;
            } else {
                this.minNode = z.right;
                this.consolidate();
            }
            this.nodeCount--;
        }
        return z;
    }

    consolidate() {
        // Complex consolidation logic (simplified representation for performance)
        const A = new Array(Math.ceil(Math.log2(this.nodeCount)) + 2).fill(null);
        let start = this.minNode;
        let nodes = [];
        let curr = start;
        do {
            nodes.push(curr);
            curr = curr.right;
        } while (curr !== start);

        for (let w of nodes) {
            let x = w;
            let d = x.degree;
            while (A[d]) {
                let y = A[d];
                if (x.key > y.key) [x, y] = [y, x];
                this.link(y, x);
                A[d] = null;
                d++;
            }
            A[d] = x;
        }

        this.minNode = null;
        for (let i = 0; i < A.length; i++) {
            if (A[i]) {
                if (this.minNode) {
                    this.addToRootList(A[i]);
                    if (A[i].key < this.minNode.key) this.minNode = A[i];
                } else {
                    this.minNode = A[i];
                    A[i].left = A[i];
                    A[i].right = A[i];
                }
            }
        }
    }

    link(y, x) {
        y.left.right = y.right;
        y.right.left = y.left;
        y.parent = x;
        if (!x.child) {
            x.child = y;
            y.left = y;
            y.right = y;
        } else {
            y.left = x.child;
            y.right = x.child.right;
            x.child.right = y;
            y.right.left = y;
        }
        x.degree++;
        y.mark = false;
    }
}

module.exports = FibonacciHeap;
