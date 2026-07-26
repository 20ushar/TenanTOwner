import React from 'react';
import { Button } from '../ui/Button';
import { motion, Variants } from 'framer-motion';

interface QuickReplyButtonsProps {
  options: string[];
  onSelect?: (option: string) => void;
}

export function QuickReplyButtons({ options, onSelect }: QuickReplyButtonsProps) {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-wrap gap-2.5 mb-6"
    >
      {options.map((option, index) => (
        <motion.div key={index} variants={item}>
          <Button 
            variant="secondary" 
            className="rounded-[20px] !px-[18px] !py-[10px] h-auto text-[14px] font-medium shadow-sm border border-primary-200/60 bg-white text-primary-700 hover:bg-accent-50 hover:border-accent-300 hover:text-accent-700 active:bg-accent-100 transition-all duration-200"
            onClick={() => onSelect && onSelect(option)}
          >
            {option}
          </Button>
        </motion.div>
      ))}
    </motion.div>
  );
}
