import React, { ReactNode, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Logo } from '../ui/Logo';

interface ChatContainerProps {
  children: ReactNode;
  headerContent?: ReactNode;
  footerContent?: ReactNode;
  showTagline?: boolean;
  isSuccessState?: boolean;
}

export function ChatContainer({ children, headerContent, footerContent, showTagline = false, isSuccessState = false }: ChatContainerProps) {
  const scrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [children, footerContent]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col h-[100dvh] sm:h-[85vh] w-full max-w-xl mx-auto bg-[#fafafa] relative sm:rounded-[24px] sm:shadow-[0_8px_40px_rgb(0,0,0,0.08)] sm:border sm:border-neutral-200/60 overflow-hidden"
    >
      {/* Header */}
      <header className="bg-neutral-200 backdrop-blur-xl border-b border-neutral-300/60 px-5 py-4 flex flex-col z-20 shrink-0 sticky top-0 shadow-sm">
        <div className="flex flex-col items-center justify-center pt-2">
          <Logo className="mb-1" />
          {showTagline && (
            <motion.p 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="text-[12px] text-neutral-600 font-medium tracking-wide mt-2"
            >
              Trust &bull; Live &bull; Repeat
            </motion.p>
          )}
        </div>
        {headerContent && (
          <div className="mt-4">
            {headerContent}
          </div>
        )}
      </header>

      {/* Chat Area */}
      <main ref={scrollRef} className="flex-1 overflow-y-auto p-5 pb-8 flex flex-col scroll-smooth">
        {!isSuccessState && <div className="flex-1"></div>}
        {children}
      </main>
      
      {/* Footer Content */}
      {footerContent && (
        <div className="bg-white/90 backdrop-blur-lg border-t border-neutral-200/60 z-20 shrink-0 pb-[max(env(safe-area-inset-bottom),1rem)] sm:pb-0">
          {footerContent}
        </div>
      )}
    </motion.div>
  );
}
