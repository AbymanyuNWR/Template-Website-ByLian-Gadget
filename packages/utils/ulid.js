const crypto = require('crypto');

/**
 * ByLian Gadget - ULID Generator (Step 52)
 * Senior Architecture: Chronological Distributed Identity
 * Standard: Universally Unique Lexicographically Sortable Identifier
 */
class ULIDGenerator {
  constructor() {
    this.ENCODING = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // Crockford's Base32
  }

  /**
   * Generate ULID
   * Form: [Time: 10 chars] + [Random: 16 chars]
   */
  generate() {
    const now = Date.now();
    return this.encodeTime(now, 10) + this.encodeRandom(16);
  }

  encodeTime(now, len) {
    let str = "";
    for (let i = len; i > 0; i--) {
      const mod = now % 32;
      str = this.ENCODING.charAt(mod) + str;
      now = (now - mod) / 32;
    }
    return str;
  }

  encodeRandom(len) {
    let str = "";
    const randomBytes = crypto.randomBytes(len);
    for (let i = 0; i < len; i++) {
      str += this.ENCODING.charAt(randomBytes[i] % 32);
    }
    return str;
  }

  /**
   * Parse Timestamp from ULID
   */
  getTimestamp(ulid) {
    const timePart = ulid.substring(0, 10);
    let time = 0;
    for (let i = 0; i < 10; i++) {
        time = (time * 32) + this.ENCODING.indexOf(timePart.charAt(i));
    }
    return new Date(time);
  }
}

module.exports = new ULIDGenerator();
