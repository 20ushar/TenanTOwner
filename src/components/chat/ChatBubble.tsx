import React from 'react';
import { motion } from 'framer-motion';

interface ChatBubbleProps {
  variant: 'bot' | 'user';
  message: string;
  time?: string;
}

export function ChatBubble({ variant, message, time }: ChatBubbleProps) {
  const isBot = variant === 'bot';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-4`}
    >
      <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} max-w-[85%]`}>
        <div 
          className={`
            px-[18px] py-[12px] rounded-[20px] text-[15px] leading-relaxed shadow-sm
            ${isBot 
              ? 'bg-primary-50 text-neutral-800 border border-primary-100 rounded-tl-sm' 
              : 'bg-accent-600 text-white rounded-tr-sm'}
          `}
        >
          {message}
        </div>
        {time && (
          <span className="text-[11px] text-neutral-400 mt-1.5 px-1 font-medium">
            {time}
          </span>
        )}
      </div>
    </motion.div>
  );
}
