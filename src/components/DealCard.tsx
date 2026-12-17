import React from 'react';
import { ServiceItem } from '../types';
import { Check, Sparkles, Calendar, MessageCircle, Crown } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { SmoothImage } from './SmoothImage';
import { motion } from 'motion/react';

interface DealCardProps {
  deal: ServiceItem;
  onBook: (title: string, category: string) => void;
  featured?: boolean;
  index?: number;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, onBook, featured = false, index = 0 }) => {
  return (
    <motion.div
      id={`deal-card-${deal.id}`}
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 6) * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 group ${
        featured
          ? 'bg-gradient-to-b from-[#fffaf0] via-[#fdf5e4] to-[#f8ecd2] dark:from-[#1c1810] dark:via-[#14120e] dark:to-[#0c0c10] border-2 border-[#d4af37] shadow-[0_8px_35px_rgba(181,134,40,0.18)] dark:shadow-[0_0_35px_rgba(212,175,55,0.2)]'
          : 'bg-white dark:bg-[#111116] border border-[#dfd1b7] dark:border-[#2d2922] hover:border-[#b58628] dark:hover:border-[#d4af37]/60 shadow-[0_8px_28px_rgba(36,27,18,0.06)] dark:shadow-none'
      }`}
    >
      {/* Top Banner Tag */}
      {featured && (
        <div className="bg-gradient-to-r from-[#d4af37] via-[#f3e7c4] to-[#b38b2f] text-black font-bold text-[11px] uppercase tracking-[0.2em] text-center py-1.5 flex items-center justify-center gap-1.5 shadow-sm">
          <Crown className="w-3.5 h-3.5" />
          <span>Signature Luxury Experience</span>
        </div>
      )}

      {/* Luxury Deal Image Banner */}
      {deal.image && (
        <div className="relative h-48 w-full overflow-hidden bg-[#efe7d8] dark:bg-[#16161f]">
          <SmoothImage
            src={deal.image}
            alt={deal.title}
            wrapperClassName="w-full h-full"
            className={`w-full h-full object-cover ${deal.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-700`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/25 dark:from-[#111116] dark:via-transparent dark:to-black/30 pointer-events-none" />
          {deal.highlightBadge && (
            <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#08080c]/90 border border-[#d4af37]/70 text-[#f5ecd2] shadow-md">
              {deal.highlightBadge}
            </span>
          )}
        </div>
      )}

      {/* Card Body - cleanly stacked without awkward empty space, CTA anchored at bottom */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col space-y-5">
        <div className="space-y-4">
          {/* Header Row */}
          <div>
            {deal.dealCode && (
              <span className="text-[10px] font-semibold text-[#8f6314] dark:text-[#dfba73] uppercase tracking-[0.2em] block mb-1">
                {deal.dealCode}
              </span>
            )}
            <div className="flex items-start justify-between gap-2.5">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2] leading-tight">
                {deal.title}
              </h3>
              {!deal.image && deal.highlightBadge && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#fbf3e0] dark:bg-[#2a2214] border border-[#c89d3c] dark:border-[#d4af37]/50 text-[#7a520c] dark:text-[#f5ecd2] shrink-0 whitespace-nowrap">
                  {deal.highlightBadge}
                </span>
              )}
            </div>
            <p className="text-xs text-[#5c4c3c] dark:text-[#a39989] mt-2 font-light leading-relaxed">
              {deal.description}
            </p>
          </div>

          {/* Promotional Free Gift */}
          {deal.freeGift && (
            <div className="px-3.5 py-2 rounded-xl bg-[#fbf3e0] dark:bg-[#261f12] border border-[#d4af37]/60 text-[#5c3d08] dark:text-[#faefd4] text-xs font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0" />
              <span>{deal.freeGift}</span>
            </div>
          )}

          {/* Price block — keeps Rs. and amount on a single unbroken line */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#f7f1e5] dark:bg-[#09090d]/85 border border-[#e3d5ba] dark:border-[#211e19] flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#6d5c4b] dark:text-[#8f8576] uppercase tracking-wider font-medium whitespace-nowrap shrink-0">
              {deal.priceLabel || 'Package Value'}
            </span>
            <div className="text-right shrink-0">
              {deal.price !== undefined ? (
                <span className="font-serif text-xl sm:text-2xl font-extrabold text-[#1f1811] dark:text-[#f5f3ef] gold-gradient-text whitespace-nowrap inline-block">
                  Rs. {deal.price.toLocaleString()}
                </span>
              ) : deal.customPriceLabel ? (
                <span className="font-serif text-sm sm:text-base font-bold text-[#8f6314] dark:text-[#dfba73] whitespace-nowrap">
                  {deal.customPriceLabel}
                </span>
              ) : null}
            </div>
          </div>

          {/* Inclusions checklist */}
          <div className="space-y-2.5">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6d5c4b] dark:text-[#8a8070] font-bold block">
              Everything Included:
            </span>
            <ul className="space-y-2 text-xs text-[#3b2e21] dark:text-[#e0dad0]">
              {deal.inclusions.map((inc, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/50 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-[#8f6314] dark:text-[#dfba73]" />
                  </div>
                  <span className="leading-snug">{inc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTAs anchored to bottom cleanly */}
        <div className="mt-auto pt-4 border-t border-[#efe5d2] dark:border-[#1e1c19] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onBook(deal.title, deal.category)}
            className="w-full py-3 px-4 rounded-xl font-semibold text-xs text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 active:scale-95 transition-all duration-300 shadow-[0_2px_15px_rgba(212,175,55,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Package</span>
          </button>

          <a
            href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
              `Assalamualaikum Jaynaan Beauty Saloon, I would like to book or ask about the deal: ${deal.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl font-medium text-xs text-[#136e35] dark:text-[#e0dad0] bg-[#edf8f1] hover:bg-[#dcf2e4] dark:bg-[#171720] dark:hover:bg-[#20202d] border border-[#1c9c4d]/35 dark:border-[#2b2b3b] flex items-center justify-center gap-1.5 active:scale-95 transition-all duration-300"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#136e35] dark:text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};
