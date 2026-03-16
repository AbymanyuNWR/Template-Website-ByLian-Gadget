/**
 * ByLian Gadget - UI Animation Orchestrator
 * Visual Sovereignty Tier
 */

export const pageTransitions = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] }
};

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: 'spring', damping: 20, stiffness: 100 }
  }
};

export const hover3DTilt = {
  whileHover: { 
    rotateX: 5, 
    rotateY: 5, 
    scale: 1.02,
    transition: { duration: 0.3 } 
  },
  whileTap: { scale: 0.98 }
};

export const shimmerTransition = {
  animate: {
    backgroundPosition: ['-200% 0', '200% 0'],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};
