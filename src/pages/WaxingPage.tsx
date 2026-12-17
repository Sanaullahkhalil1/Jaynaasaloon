import React from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { PriceListSection } from '../components/PriceListSection';
import { SalonTourHygiene } from '../components/SalonTourHygiene';
import { TreatmentFinderQuiz } from '../components/TreatmentFinderQuiz';
import { ScrollReveal } from '../components/ScrollReveal';
import { WAXING_SERVICES, LUXURY_IMAGES, UNIFIED_PRICES } from '../data/salonData';
import { Sparkles, ShieldCheck, Feather, Calendar, Phone } from 'lucide-react';

interface WaxingPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const WaxingPage: React.FC<WaxingPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div id="waxing-page-container" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Waxing & Body Grooming"
        scriptAccent="Silky Smooth Perfection"
        subtitle="Gentle, hygienic hair removal treatments utilizing premium Italian Rica Liposoluble Wax, traditional sugar wax, and precision facial threading."
        currentPageTitle="Waxing & Grooming"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.waxingSkin}
      />

      {/* Rica vs Sugar comparison strip */}
      <section className="py-8 bg-[#faf6ee] dark:bg-[#121218] border-b border-[#dfd1b7] dark:border-[#25232d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal direction="up" distance={20}>
              <div className="p-5 rounded-2xl bg-[#fffaf0] dark:bg-[#1a1711] border border-[#c89d3c]/55 dark:border-[#d4af37]/40 shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none flex items-start gap-4 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#f5e7c4] dark:bg-[#2b2214] text-[#8f6314] dark:text-[#dfba73] flex items-center justify-center shrink-0">
                  <Feather className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#f5ecd2]">
                    Italian Rica Wax (Rs. {UNIFIED_PRICES.fullBodyRicaWax.toLocaleString()} Full Body)
                  </h4>
                  <p className="text-xs text-[#4a3b2c] dark:text-[#a69c8e] mt-1 leading-relaxed font-light">
                    Liposoluble, colophony-free formula enriched with natural vegetable oils. Ideal for dry, sensitive skin for a smooth and gentle experience.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={20} delay={0.1}>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#161720] border border-[#dfd1b7] dark:border-[#2d2d3d] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none flex items-start gap-4 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#e0f2fe] dark:bg-[#20212e] text-[#0369a1] dark:text-[#a8e6fa] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#f5ecd2]">
                    Gentle Sugar Wax (Rs. {UNIFIED_PRICES.fullBodySugarWax.toLocaleString()} Full Body)
                  </h4>
                  <p className="text-xs text-[#4a3b2c] dark:text-[#a69c8e] mt-1 leading-relaxed font-light">
                    Time-tested, water-soluble natural sugar formula that gently adheres to hair for smooth, clean, economical results.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Waxing Combos Grid */}
      <section className="py-16 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20} className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
              Package Deals
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              Body Waxing Bundles
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light">
              Carefully assembled body waxing packages for maximum comfort and affordability.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WAXING_SERVICES.map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={idx}
                onBook={(title) => onOpenBooking(title, 'Waxing & Grooming')}
              />
            ))}
          </div>

          {/* Single Services Price List Component */}
          <div className="mt-16">
            <PriceListSection
              onBook={(title, cat) => onOpenBooking(title, cat)}
            />
          </div>
        </div>
      </section>

      {/* Waxing & Grooming Quiz */}
      <TreatmentFinderQuiz
        onBookTreatment={(title, cat) => onOpenBooking(title, cat)}
      />

      {/* Hygiene & Sanitization Standards */}
      <SalonTourHygiene onOpenBooking={() => onOpenBooking('Full Body Wax (Rica vs Sugar)', 'Waxing & Grooming')} />
    </div>
  );
};
