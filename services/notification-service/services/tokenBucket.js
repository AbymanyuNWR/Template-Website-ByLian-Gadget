/**
 * ByLian Gadget - Token Bucket Algorithm (Step 92)
 * Senior Architecture: High-Precision Rate Limiting
 */
class TokenBucket {
  /**
   * @param {number} capacity - Max tokens in bucket
   * @param {number} fillRate - Tokens per millisecond
   */
  constructor(capacity, fillRate) {
    this.capacity = capacity;
    this.fillRate = fillRate;
    this.tokens = capacity;
    this.lastFillTime = Date.now();
  }

  /**
   * Attempt to consume tokens
   * @param {number} tokens - Number of tokens to consume
   * @returns {boolean} - True if consumed, false if limited
   */
  take(tokens = 1) {
    this._refill();

    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return true;
    }

    return false;
  }

  _refill() {
    const now = Date.now();
    const elapsed = now - this.lastFillTime;
    const newTokens = elapsed * this.fillRate;

    this.tokens = Math.min(this.capacity, this.tokens + newTokens);
    this.lastFillTime = now;
  }

  getAvailable() {
    this._refill();
    return Math.floor(this.tokens);
  }
}

module.exports = TokenBucket;
