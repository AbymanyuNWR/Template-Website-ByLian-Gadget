import { logger } from '@bylian/utils';

/**
 * ByLian Gadget - Cognitive Load Controller (Step 2)
 * Visual Sovereignty: Adaptive UI Complexity
 */
class CognitiveLoadController {
  constructor() {
    this.interactionDepth = 0;
    this.lastActionTime = Date.now();
    this.state = 'NORMAL'; // NORMAL, BUSY, OVERLOAD
  }

  /**
   * Record User Interaction
   */
  trackAction() {
    const now = Date.now();
    const gap = now - this.lastActionTime;
    
    // Rapid firing clicks/taps suggest confusion or haste
    if (gap < 300) {
        this.interactionDepth++;
    } else {
        this.interactionDepth = Math.max(0, this.interactionDepth - 1);
    }

    this.lastActionTime = now;
    this._evaluateLoad();
  }

  /**
   * ALGORITHM: LOAD EVALUATION (Super Logic)
   */
  _evaluateLoad() {
    if (this.interactionDepth > 10) {
      if (this.state !== 'OVERLOAD') {
        this.state = 'OVERLOAD';
        this.triggerSimplification();
      }
    } else if (this.interactionDepth > 5) {
      this.state = 'BUSY';
    } else {
      this.state = 'NORMAL';
    }
  }

  triggerSimplification() {
    logger.info('🧠 CognitiveController: User terdeteksi overload. Menyederhanakan UI untuk fokus...');
    // In production: Dispatch event to hide promotional banners, slow down animations
    document.dispatchEvent(new CustomEvent('ui-simplify-engagement', { detail: { level: 'HIGH' } }));
  }

  getRecommendedComplexity() {
    return {
        showAnimations: this.state !== 'OVERLOAD',
        showSidebars: this.state === 'NORMAL',
        themeIntensity: this.state === 'NORMAL' ? 'ULTRA' : 'MINIMAL'
    };
  }
}

export default new CognitiveLoadController();
