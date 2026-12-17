import React from 'react';
import { SINGLE_SERVICES_RATES, SALON_INFO } from '../data/salonData';
import { Sparkles, Phone, MessageCircle } from 'lucide-react';

interface PriceListSectionProps {
  onBook: (serviceTitle: string, category: string) => void;
}

export const PriceListSection: React.FC<PriceListSectionProps> = ({ onBook }) => {
  return (
    <div id="single-services-pricing" className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#101015] border border-[#dfd1b7] dark:border-[#2d2922] shadow-[0_12px_35px_rgba(36,27,18,0.08)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#e5d7be] dark:border-[#211f1c]">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
            A La Carte Menu
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
            Single Waxing &amp; Threading Services
          </h3>
          <p className="text-xs text-[#5c4c3c] dark:text-[#9e9383] mt-1 font-light">
            Quick, precise facial and body grooming services performed with gentle, hygienic care.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${SALON_INFO.phone}`}
            className="px-3.5 py-2 rounded-xl bg-[#f7f1e5] hover:bg-[#efe5d2] dark:bg-[#171720] dark:hover:bg-[#1f1f2b] border border-[#d8c7a6] dark:border-[#2b2b3a] text-xs text-[#2c2217] dark:text-[#ded8ce] dark:hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37]" />
            <span>Call to Inquire</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-6">
        {SINGLE_SERVICES_RATES.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-[#faf6ee] dark:hover:bg-[#181822] transition-colors border-b border-[#efe5d2] dark:border-[#1b1a20]"
          >
            <div className="flex items-center gap-3 min-w-0 pr-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#966917] dark:bg-[#d4af37] shrink-0" />
              <div className="min-w-0">
                <span className="text-sm font-medium text-[#1f1811] dark:text-[#f0ebe2] block truncate">
                  {item.name}
                </span>
                <span className="text-[10px] text-[#6d5c4b] dark:text-[#8a8072] uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-serif text-base font-bold text-[#8f6314] dark:text-[#dfba73] whitespace-nowrap">
                Rs. {item.price.toLocaleString()}
              </span>
              <button
                type="button"
                onClick={() => onBook(item.name, 'Waxing & Grooming')}
                className="px-3 py-1 rounded-lg text-[11px] font-semibold bg-[#fbf3e0] dark:bg-[#262117] hover:bg-[#d4af37] text-[#7a520c] dark:text-[#f5ecd2] hover:text-black transition-all border border-[#d4af37]/50 dark:border-[#d4af37]/40 cursor-pointer"
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 rounded-2xl bg-[#fbf3e0] dark:bg-[#191510] border border-[#d4af37]/45 dark:border-[#d4af37]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4a3b2c] dark:text-[#d1c7b7]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0" />
          <span>
            <strong className="text-[#1f1811] dark:text-[#f5ecd2]">Saloon Notice:</strong> Extra hair volume, henna-treated, or chemically-treated hair may incur additional charges.
          </span>
        </div>
        <a
          href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Assalamualaikum Jaynaan Beauty Saloon, I would like to get a personalized quote for my hair/skin requirements.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8f6314] dark:text-[#dfba73] hover:underline font-medium shrink-0 flex items-center gap-1"
        >
          <span>Ask on WhatsApp</span>
          <MessageCircle className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
