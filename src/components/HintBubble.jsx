import React from 'react';
import { motion } from 'framer-motion';

export default function HintBubble({ children }) {
  return (
    <motion.div
      className="bg-purple-950/65 border border-purple-400/45 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold text-purple-100 flex items-center gap-2 text-left"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <span aria-hidden="true">💡</span>
      <span>{children}</span>
    </motion.div>
  );
}
