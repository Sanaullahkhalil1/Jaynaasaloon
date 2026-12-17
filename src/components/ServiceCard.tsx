import React, { useState } from 'react';
import { ServiceItem } from '../types';
import { Check, Sparkles, Calendar, MessageCircle, ChevronDown, ZoomIn, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { SmoothImage } from './SmoothImage';
import { motion, AnimatePresence } from 'motion/react';

interface ServiceCardProps {
  service: ServiceItem;
  onBook: (serviceTitle: string, category: string) => void;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onBook, index = 0 }) => {
  const [showAllInclusions, setShowAllInclusions] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getPriceDisplay = () => {
    if (service.tieredPrice) {
      return (
        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#6d5c4b] dark:text-[#9c9384]">
              {service.priceLabel || 'Starting from:'}
            </span>
            <span className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#f5f3ef] gold-gradient-text whitespace-nowrap shrink-0">
              Rs. {service.tieredPrice.shoulder.toLocaleString()}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="px-1.5 sm:px-2 py-1.5 rounded-lg bg-[#f7f1e5] dark:bg-[#0b0b10] border border-[#e0d1b5] dark:border-[#24211c]">
              <span className="block text-[9px] uppercase tracking-wider text-[#6d5c4b] dark:text-[#8f8576]">Shoulder</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#2c2217] dark:text-[#f5ecd2] whitespace-nowrap">
                Rs. {service.tieredPrice.shoulder.toLocaleString()}
              </span>
            </div>
            <div className="px-1.5 sm:px-2 py-1.5 rounded-lg bg-[#f7f1e5] dark:bg-[#0b0b10] border border-[#e0d1b5] dark:border-[#24211c]">
              <span className="block text-[9px] uppercase tracking-wider text-[#6d5c4b] dark:text-[#8f8576]">Mid-Back</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#2c2217] dark:text-[#f5ecd2] whitespace-nowrap">
                Rs. {service.tieredPrice.mid.toLocaleString()}
              </span>
            </div>
            <div className="px-1.5 sm:px-2 py-1.5 rounded-lg bg-[#f7f1e5] dark:bg-[#0b0b10] border border-[#e0d1b5] dark:border-[#24211c]">
              <span className="block text-[9px] uppercase tracking-wider text-[#6d5c4b] dark:text-[#8f8576]">Waist</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#2c2217] dark:text-[#f5ecd2] whitespace-nowrap">
                Rs. {service.tieredPrice.waist.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      );
    }

    if (service.customPriceLabel) {
      return (
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-0.5">
          <span className="text-xs text-[#6d5c4b] dark:text-[#9c9384] shrink-0">
            {service.priceLabel || 'Investment:'}
          </span>
          <span className="font-serif text-sm sm:text-base font-bold text-[#8f6314] dark:text-[#dfba73] leading-snug text-right">
            {service.customPriceLabel}
          </span>
        </div>
      );
    }

    if (service.price !== undefined) {
      return (
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs text-[#6d5c4b] dark:text-[#9c9384]">
            {service.priceLabel || 'Investment:'}
          </span>
          <div className="text-right">
            <span className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#f5f3ef] gold-gradient-text whitespace-nowrap">
              Rs. {service.price.toLocaleString()}
            </span>
            {service.highlightBadge && (
              <span className="block text-[10px] text-[#8f6314] dark:text-[#dfba73] font-medium uppercase tracking-wider mt-0.5">
                {service.highlightBadge}
              </span>
            )}
          </div>
        </div>
      );
    }

    return null;
  };

  const inclusionsToShow = showAllInclusions
    ? service.inclusions
    : service.inclusions.slice(0, 4);

  return (
    <>
      <motion.div
        id={`service-card-${service.id}`}
        initial={{ opacity: 0, y: 20, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{
          duration: 0.45,
          delay: Math.min((index % 6) * 0.06, 0.3),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative flex flex-col bg-white dark:bg-[#111116] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_8px_28px_rgba(36,27,18,0.06)] dark:shadow-none rounded-2xl overflow-hidden gold-card-hover group"
      >
        {/* Image Banner */}
        <div
          className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#efe7d8] dark:bg-[#181820] cursor-pointer"
          onClick={() => setIsModalOpen(true)}
        >
          <SmoothImage
            src={service.image}
            alt={service.title}
            wrapperClassName="w-full h-full"
            className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-700`}
            loading="lazy"
          />
          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-black/30 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/25 dark:from-[#111116]/50 to-transparent pointer-events-none" />

          {/* Deal Code Badge */}
          {service.dealCode && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#08080a]/85 border border-[#d4af37]/60 backdrop-blur-md text-[10px] font-semibold text-[#f5ecd2] tracking-wider uppercase shadow-sm">
              {service.dealCode}
            </div>
          )}

          {/* Popular Tag */}
          {service.popular && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#d4af37] to-[#aa8228] text-black text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 shadow-md">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Popular</span>
            </div>
          )}

          {/* Before & After Transformation Pill */}
          {(service.id === 'hair-deal-06' || service.id === 'hair-deal-07' || service.id === 'hair-deal-08') && (
            <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/85 border border-[#d4af37]/60 text-[10px] font-medium text-[#f5ecd2] backdrop-blur-md flex items-center gap-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
              <span>Before &amp; After Result</span>
            </div>
          )}

          {/* Zoom Hint Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsModalOpen(true);
            }}
            className="absolute bottom-2.5 right-2.5 p-1.5 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white/80 hover:text-[#d4af37] backdrop-blur-md transition-all opacity-80 group-hover:opacity-100 flex items-center gap-1 text-[10px] cursor-pointer"
            title="View full image"
            aria-label="View full image"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 flex-1 flex flex-col space-y-4">
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1f1811] dark:text-[#f5f3ef] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] transition-colors leading-snug">
              {service.title}
            </h3>

            <p className="text-xs text-[#5c4c3c] dark:text-[#a69c8e] mt-1.5 line-clamp-2 leading-relaxed font-light">
              {service.description}
            </p>

            {/* Free Gift / Promotional Addon Banner */}
            {service.freeGift && (
              <div className="mt-3 px-3 py-1.5 rounded-lg bg-[#fbf3e0] dark:bg-[#241c10] border border-[#d4af37]/50 dark:border-[#d4af37]/40 text-[#5c3d08] dark:text-[#f5ecd2] text-[11px] font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37] shrink-0" />
                <span>{service.freeGift}</span>
              </div>
            )}

            {/* Inclusions List */}
            <div className="mt-4 pt-3 border-t border-[#efe5d2] dark:border-[#1e1d21]">
              <span className="text-[10px] uppercase tracking-wider text-[#6d5c4b] dark:text-[#8a8072] font-semibold block mb-2">
                Package Inclusions:
              </span>
              <ul className="space-y-1.5 text-xs text-[#3b2e21] dark:text-[#ded8ce]">
                {inclusionsToShow.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                    <span className="leading-tight">{inc}</span>
                  </li>
                ))}
              </ul>

              {service.inclusions.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllInclusions(!showAllInclusions)}
                  className="mt-2 text-[11px] text-[#8f6314] dark:text-[#dfba73] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>{showAllInclusions ? 'Show Less' : `+${service.inclusions.length - 4} More Inclusions`}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${showAllInclusions ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>
          </div>

          {/* Pricing & Booking Footer */}
          <div className="mt-auto pt-4 border-t border-[#efe5d2] dark:border-[#1e1d21] space-y-3">
            {getPriceDisplay()}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onBook(service.title, service.category)}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#e7c77c] via-[#d4af37] to-[#b38b2f] text-black font-semibold text-xs flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-95 transition-all duration-300 shadow-[0_2px_12px_rgba(212,175,55,0.25)] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Now</span>
              </button>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Assalamualaikum Jaynaan Beauty Saloon, I would like to book or inquire about: ${service.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-[#edf8f1] hover:bg-[#dcf2e4] dark:bg-[#14151c] dark:hover:bg-[#1f202b] border border-[#1c9c4d]/35 dark:border-[#2b2b3b] text-[#136e35] dark:text-[#d6cfc2] dark:hover:text-white font-medium text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all duration-300"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#136e35] dark:text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Image Zoom Lightbox Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            id={`image-modal-${service.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-black/75 dark:bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              className="relative max-w-2xl w-full bg-white dark:bg-[#111116] border border-[#d4af37]/50 rounded-3xl overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.45)] dark:shadow-[0_10px_50px_rgba(0,0,0,0.9)] flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 sm:p-5 flex items-center justify-between border-b border-[#e3d5ba] dark:border-[#242220] bg-[#faf6ee] dark:bg-[#0c0c10]">
                <div>
                  {service.dealCode && (
                    <span className="text-[10px] text-[#8f6314] dark:text-[#dfba73] uppercase tracking-wider font-semibold block mb-0.5">
                      {service.dealCode}
                    </span>
                  )}
                  <h4 className="font-serif text-base sm:text-lg font-bold text-[#1f1811] dark:text-[#f5f3ef]">
                    {service.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-9 h-9 rounded-full bg-[#efe5d2] hover:bg-[#e5d6ba] dark:bg-white/10 dark:hover:bg-white/20 text-[#2c2217] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative flex-1 overflow-auto bg-[#f5efe4] dark:bg-[#0b0b0f] flex items-center justify-center p-3 sm:p-4 min-h-[260px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-auto h-auto max-h-[65vh] max-w-full object-contain rounded-xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-4 bg-[#faf6ee] dark:bg-[#0e0e13] border-t border-[#e3d5ba] dark:border-[#242220] flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[#4a3b2c] dark:text-[#a69c8e] font-light text-center sm:text-left">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    onBook(service.title, service.category);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#e7c77c] via-[#d4af37] to-[#b38b2f] text-black font-semibold text-xs transition-all hover:brightness-110 active:scale-95 cursor-pointer shrink-0"
                >
                  Book This Treatment
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
