const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Hashed Hierarchical Timers (Step 88)
 * Senior Architecture: High-Precision Massive Task Scheduling
 */
class HashedWheelTimer {
  /**
   * @param {Number} tickMs - Resolution of one wheel step
   * @param {Number} wheelSize - Number of slots in the wheel
   */
  constructor(tickMs = 1000, wheelSize = 60) {
    this.tickMs = tickMs;
    this.wheelSize = wheelSize;
    this.wheel = Array.from({ length: wheelSize }, () => new Set());
    this.currentPos = 0;
    this.timer = null;
  }

  start() {
    this.timer = setInterval(() => this.tick(), this.tickMs);
    logger.info(`⏱️ TimerWheel: Beroperasi dengan resolusi ${this.tickMs}ms.`);
  }

  /**
   * Schedule new task
   * @param {Number} delayMs 
   * @param {Function} task 
   */
  schedule(delayMs, task) {
    const ticks = Math.floor(delayMs / this.tickMs);
    const rounds = Math.floor(ticks / this.wheelSize);
    const pos = (this.currentPos + ticks) % this.wheelSize;

    const taskObj = { rounds, task };
    this.wheel[pos].add(taskObj);
    
    logger.debug(`📅 Scheduled Task: Akan dieksekusi dalam ${rounds} putaran di slot ${pos}.`);
    return taskObj;
  }

  /**
   * ALGORITHM: HIERARCHICAL TICKING (Super Logic)
   */
  tick() {
    const currentBucket = this.wheel[this.currentPos];
    
    currentBucket.forEach(taskObj => {
      if (taskObj.rounds <= 0) {
        // Execute and remove
        taskObj.task();
        currentBucket.delete(taskObj);
      } else {
        // Decrement rounds
        taskObj.rounds--;
      }
    });

    this.currentPos = (this.currentPos + 1) % this.wheelSize;
  }

  stop() {
    clearInterval(this.timer);
  }
}

module.exports = HashedWheelTimer;
