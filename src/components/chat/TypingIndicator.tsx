import React from 'react';
import { motion } from 'framer-motion';

export function TypingIndicator() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex space-x-1.5 p-4 bg-white border border-neutral-100 rounded-[20px] rounded-tl-sm w-fit shadow-sm h-[48px] items-center"
    >
      <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce"></div>
    </motion.div>
  );
}
