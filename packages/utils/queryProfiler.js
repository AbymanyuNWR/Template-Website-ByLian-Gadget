const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - DB Query Profiler (Step 11)
 * Senior Architecture: Performance Bottleneck Identification
 */
class QueryProfiler {
  constructor(thresholdMs = 100) {
    this.THRESHOLD = thresholdMs;
  }

  /**
   * Mongoose Global Plugin
   */
  plugin(schema) {
    const profiler = this;
    
    schema.pre(['find', 'findOne', 'update', 'save'], function() {
      this._startTime = Date.now();
    });

    schema.post(['find', 'findOne', 'update', 'save'], function() {
      const duration = Date.now() - this._startTime;
      const modelName = this.model ? this.model.modelName : 'Unknown';
      
      if (duration > profiler.THRESHOLD) {
        logger.warn(`🐌 SLOW_QUERY: Model [${modelName}] mendeteksi query lambat (${duration}ms). Segera periksa index database!`);
      } else {
        logger.debug(`⚡ Query [${modelName}] OK: ${duration}ms`);
      }
    });
  }
}

module.exports = new QueryProfiler();
