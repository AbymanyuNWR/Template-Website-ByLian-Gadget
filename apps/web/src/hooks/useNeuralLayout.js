import { useState, useEffect } from 'react';

/**
 * ByLian Gadget - Neural Layout Engine (Step 1)
 * Visual Sovereignty: Dynamics-based Component Focus
 */
export const useNeuralLayout = (elementId) => {
  const [layoutState, setLayoutState] = useState({
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    glowOpacity: 0
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const el = document.getElementById(elementId);
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dist = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );

      // 1. DYNAMIC FOCUS RADIUS (Super Logic)
      const maxDist = 500;
      const proximity = Math.max(0, 1 - dist / maxDist);

      // 2. NEURAL ADJUSTMENT
      if (proximity > 0) {
        const rotY = (e.clientX - centerX) / 20 * proximity;
        const rotX = -(e.clientY - centerY) / 20 * proximity;
        
        setLayoutState({
          scale: 1 + (0.05 * proximity),
          rotateX: rotX,
          rotateY: rotY,
          glowOpacity: proximity * 0.3
        });
      } else {
        setLayoutState({ scale: 1, rotateX: 0, rotateY: 0, glowOpacity: 0 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [elementId]);

  return layoutState;
};
