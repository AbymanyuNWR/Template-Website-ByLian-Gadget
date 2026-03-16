/**
 * ByLian Gadget - Circular Buffer (Step 68)
 * Senior Architecture: High-Throughput Stream Handling
 */
class CircularBuffer {
  /**
   * @param {Number} capacity - Max items in memory
   */
  constructor(capacity = 5000) {
    this.capacity = capacity;
    this.buffer = new Array(capacity);
    this.head = 0;
    this.tail = 0;
    this.size = 0;
  }

  /**
   * Write to Buffer
   */
  write(item) {
    this.buffer[this.tail] = item;
    
    if (this.size === this.capacity) {
      this.head = (this.head + 1) % this.capacity; // Overwrite oldest
    } else {
      this.size++;
    }

    this.tail = (this.tail + 1) % this.capacity;
  }

  /**
   * Read All (Chronological)
   */
  readAll() {
    const result = [];
    let curr = this.head;
    for (let i = 0; i < this.size; i++) {
        result.push(this.buffer[curr]);
        curr = (curr + 1) % this.capacity;
    }
    return result;
  }

  getLoad() {
      return (this.size / this.capacity * 100).toFixed(1) + '%';
  }
}

module.exports = CircularBuffer;
