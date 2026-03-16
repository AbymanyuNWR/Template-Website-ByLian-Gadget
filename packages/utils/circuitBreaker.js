const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Enterprise Circuit Breaker (Step 46)
 * Senior Architecture: Cascading Failure Prevention
 */
class CircuitBreaker {
  constructor(serviceName, options = {}) {
    this.serviceName = serviceName;
    this.failureThreshold = options.failureThreshold || 5; // failures
    this.recoveryTimeout = options.recoveryTimeout || 30000; // 30 seconds

    this.state = 'CLOSED'; // [CLOSED, OPEN, HALF_OPEN]
    this.failureCount = 0;
    this.nextAttempt = Date.now();
  }

  /**
   * Execute Action with Protection
   */
  async execute(action) {
    this.evaluateState();

    if (this.state === 'OPEN') {
      logger.warn(`🛑 CircuitBreaker [${this.serviceName}]: Request rejected (State: OPEN).`);
      throw new Error(`SERVICE_UNAVAILABLE: ${this.serviceName} sedang dalam masa pemulihan.`);
    }

    try {
      const result = await action();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure(error);
      throw error;
    }
  }

  evaluateState() {
    if (this.state === 'OPEN' && Date.now() > this.nextAttempt) {
      this.state = 'HALF_OPEN';
      logger.info(`🟠 CircuitBreaker [${this.serviceName}]: Entering HALF_OPEN state. Testing service...`);
    }
  }

  onSuccess() {
    this.failureCount = 0;
    if (this.state === 'HALF_OPEN') {
      this.state = 'CLOSED';
      logger.info(`🟢 CircuitBreaker [${this.serviceName}]: Service recovered. State: CLOSED.`);
    }
  }

  onFailure(error) {
    this.failureCount++;
    logger.error(`⚠️ CircuitBreaker [${this.serviceName}]: Failure #${this.failureCount} - ${error.message}`);

    if (this.failureCount >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.recoveryTimeout;
      logger.error(`🚨 CircuitBreaker [${this.serviceName}]: THRESHOLD EXCEEDED. State: OPEN for ${this.recoveryTimeout/1000}s.`);
    }
  }

  getStatus() {
    return {
      service: this.serviceName,
      state: this.state,
      failures: this.failureCount,
      nextRetryIn: this.state === 'OPEN' ? Math.round((this.nextAttempt - Date.now()) / 1000) : 0
    };
  }
}

module.exports = CircuitBreaker;
