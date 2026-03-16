import React from 'react';
import { motion } from 'framer-motion';

/**
 * ByLian Gadget - Atomic Button
 * Visual Sovereignty: Tactical Interaction
 */
const Button = ({ children, variant = 'primary', ...props }) => {
  const baseStyles = "px-6 py-3 rounded-xl font-bold transition-all duration-200 transform";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20",
    glow: "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:brightness-110 shadow-neon",
    outline: "border-2 border-slate-700 text-slate-300 hover:border-blue-500"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant] || variants.primary}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
