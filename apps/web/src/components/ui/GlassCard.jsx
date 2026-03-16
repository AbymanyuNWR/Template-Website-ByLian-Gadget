import React from 'react';
import { motion } from 'framer-motion';
import { hover3DTilt } from '../lib/animations';
import '../styles/premium-ui.css';

/**
 * ByLian Gadget - Premium GlassCard
 * Used for product displays, categories, and highlights.
 */
const GlassCard = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      {...hover3DTilt}
      className={`glass-panel p-6 ${className}`}
      style={{ perspective: 1000 }}
      {...props}
    >
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Subtle Inner Glow */}
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

export default GlassCard;
