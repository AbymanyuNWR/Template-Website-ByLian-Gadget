const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Binary Serializer Protocol (Step 10/31)
 * Senior Architecture: High-Efficiency Data Packing
 * Targeted at inter-service communication to bypass JSON overhead.
 */
class BinaryPacker {
  /**
   * Pack JSON to Binary
   * Format: [Type: 1b] [Length: 4b] [Data: nb]
   */
  pack(obj) {
    const payload = JSON.stringify(obj);
    const buf = Buffer.alloc(5 + payload.length);
    
    buf.writeUInt8(0x01, 0); // Logic Type: JSON_BINARY
    buf.writeUInt32BE(payload.length, 1);
    buf.write(payload, 5);
    
    logger.debug(`📦 Packer: Mengemas ${payload.length} bytes ke format biner ByLian.`);
    return buf;
  }

  /**
   * Unpack Binary to JSON
   */
  unpack(buffer) {
    if (buffer[0] !== 0x01) throw new Error('INVALID_BINARY_FORMAT');
    
    const length = buffer.readUInt32BE(1);
    const data = buffer.toString('utf8', 5, 5 + length);
    
    return JSON.parse(data);
  }

  getCompressionRatio(original) {
      const packed = this.pack(original);
      const ratio = (packed.length / JSON.stringify(original).length * 100).toFixed(1);
      return `${ratio}% dari ukuran asli.`;
  }
}

module.exports = new BinaryPacker();
