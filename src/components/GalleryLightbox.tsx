import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../types';
import { X, ChevronLeft, ChevronRight, Calendar, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
  onBook: (title: string, category: string) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  item,
  items,
  onClose,
  onSelect,
  onBook,
}) => {
  const hasMultiple = items.length > 1;
  const currentIndex = item ? items.findIndex((i) => i.id === item.id) : -1;

  const handleNext = useCallback(() => {
    if (!item || !hasMultiple) return;
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  }, [item, hasMultiple, currentIndex, items, onSelect]);

  const handlePrev = useCallback(() => {
    if (!item || !hasMultiple) return;
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  }, [item, hasMultiple, currentIndex, items, onSelect]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') handleNext();
      if (hasMultiple && e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, hasMultiple, onClose, handleNext, handlePrev]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          id="gallery-lightbox-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/80 dark:bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            className="relative max-w-5xl w-full bg-white dark:bg-[#101015] border border-[#d4af37]/50 dark:border-[#d4af37]/40 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.45)] dark:shadow-[0_0_50px_rgba(0,0,0,0.9)] flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 md:bg-[#efe5d2] hover:bg-[#e5d6ba] dark:bg-black/75 border border-[#c89d3c]/50 dark:border-white/25 text-[#1f1811] dark:text-white hover:text-[#8f6314] dark:hover:text-[#d4af37] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous & Next Navigation Buttons (only rendered when multiple items exist in filter) */}
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/75 border border-white/25 text-white hover:text-[#d4af37] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 md:right-[340px] z-20 w-10 h-10 rounded-full bg-black/75 border border-white/25 text-white hover:text-[#d4af37] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Large Image Preview Area */}
            <div className="flex-1 bg-[#f3ece0] dark:bg-[#0b0b10] flex items-center justify-center overflow-hidden min-h-[260px] md:min-h-[480px]">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>

            {/* Sidebar Info & Booking CTA */}
            <div className="w-full md:w-80 p-6 flex flex-col justify-between bg-white dark:bg-[#13131a] border-t md:border-t-0 md:border-l border-[#e3d5ba] dark:border-[#26242b] space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 pr-8 md:pr-10">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#fbf3e0] dark:bg-[#d4af37]/20 border border-[#c89d3c] dark:border-[#d4af37]/40 text-[#7a520c] dark:text-[#f5ecd2] text-[10px] uppercase font-bold tracking-wider">
                    {item.category}
                  </span>
                  {hasMultiple && (
                    <span className="text-xs text-[#6d5c4b] dark:text-[#807669]">
                      {currentIndex + 1} of {items.length}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#f5f3ef] leading-tight">
                  {item.title}
                </h3>

                <p className="text-xs text-[#4a3b2c] dark:text-[#b8ad9e] leading-relaxed font-light">
                  {item.caption}
                </p>

                <div className="p-3 rounded-xl bg-[#fbf3e0] dark:bg-[#1c1912] border border-[#c89d3c]/50 dark:border-[#d4af37]/30 text-xs text-[#7a520c] dark:text-[#dfba73] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Available by reservation at University Town studio.</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#efe5d2] dark:border-[#26242b]">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBook(item.title, item.category);
                  }}
                  className="w-full py-3 px-4 rounded-xl font-semibold text-xs text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_2px_15px_rgba(212,175,55,0.35)] cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Look</span>
                </button>
                <p className="text-[11px] text-[#6d5c4b] dark:text-[#7d7467] text-center">
                  Call {SALON_INFO.phoneDisplay} for custom timing
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
