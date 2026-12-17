import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    // Check initial scroll position
    toggleVisibility();

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="back-to-top-btn"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top of page"
          title="Back to Top"
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 dark:bg-[#121219]/90 backdrop-blur-md border border-[#c89d3c] dark:border-[#d4af37]/45 text-[#8f6314] dark:text-[#d4af37] flex items-center justify-center shadow-[0_6px_22px_rgba(36,27,18,0.16)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_12px_rgba(212,175,55,0.25)] hover:bg-gradient-to-tr hover:from-[#e7c77c] hover:via-[#d4af37] hover:to-[#b88c2c] hover:text-[#09090c] hover:border-[#e7c77c] hover:shadow-[0_6px_25px_rgba(212,175,55,0.45)] transition-all duration-300 group cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.2] transition-transform duration-200 group-hover:-translate-y-0.5" />
          <span className="sr-only">Back to Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
