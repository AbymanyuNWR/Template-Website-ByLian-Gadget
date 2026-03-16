/**
 * ByLian Gadget - Emotional Color Engine (Step 3)
 * Visual Sovereignty: Mood-based Theming
 */
export const getEmotionalTokens = (engagementLevel = 'neutral') => {
  const hour = new Date().getHours();
  let baseHue = 220; // Default Navy/Blue

  // 1. TIME-BASED MOOD (Super Logic)
  if (hour >= 18 || hour < 6) baseHue = 260; // Evening: Purple/Deep
  if (hour >= 6 && hour < 12) baseHue = 30; // Morning: Warm/Gold

  // 2. ENGAGEMENT MODIFICATION
  const saturation = engagementLevel === 'high' ? '80%' : '50%';
  const lightness = hour >= 18 || hour < 6 ? '15%' : '95%';

  return {
    '--theme-primary': `hsl(${baseHue}, ${saturation}, 60%)`,
    '--theme-bg': `hsl(${baseHue}, ${saturation}, ${lightness})`,
    '--theme-glow': `hsla(${baseHue}, ${saturation}, 50%, 0.3)`,
    '--theme-text': lightness === '15%' ? '#f8fafc' : '#0f172a'
  };
};

export const applyEmotionalTheme = (tokens) => {
  const root = document.documentElement;
  Object.entries(tokens).forEach(([key, val]) => {
    root.style.setProperty(key, val);
  });
};
