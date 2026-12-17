import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { DealCard } from '../components/DealCard';
import { PackageBuilder } from '../components/PackageBuilder';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  HAIR_SERVICES,
  MAKEUP_SERVICES,
  BRIDAL_PACKAGES,
  FACIAL_SERVICES,
  WAXING_SERVICES,
  LUXURY_IMAGES,
  UNIFIED_PRICES,
} from '../data/salonData';
import { Sparkles, Gift, Tag, Calendar, Phone, MessageCircle } from 'lucide-react';

interface DealsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const DealsPage: React.FC<DealsPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [filter, setFilter] = useState<'all' | 'bridal' | 'makeup' | 'hair' | 'facial' | 'waxing'>('all');

  return (
    <div id="deals-page-container" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Exclusive Deals & Packages"
        scriptAccent="Luxury Within Reach"
        subtitle="Discover special promotions, free party makeup bonuses, hair length deals, and comprehensive pre-bridal suites."
        currentPageTitle="Deals & Packages"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.bridalJewels}
      />

      {/* Promos Banner */}
      <section className="py-6 bg-[#fdf6e4] dark:bg-[#16130d] border-b border-[#dfd1b7] dark:border-[#2e2617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={15} className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center md:text-left">
              <div className="w-10 h-10 rounded-full bg-[#d4af37] text-black flex items-center justify-center font-bold shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-[#1f1811] dark:text-[#f5ecd2]">
                  Group Wedding Party Special (6 + 1 FREE)
                </h4>
                <p className="text-xs text-[#4a3b2c] dark:text-[#a69c8e]">
                  Book 6 Party Makeups with Hair Styling (Rs. {UNIFIED_PRICES.partySixPlusOne.toLocaleString()}) and receive 1 Extra Party Makeup completely FREE.
                </p>
              </div>
            </div>

            <button
              onClick={() => onOpenBooking('Party Makeup Package for 6 + 1 Free with Hair Do', 'Makeup & Bridal')}
              className="px-6 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e7c77c] text-black font-semibold text-xs transition-colors shrink-0 cursor-pointer"
            >
              Claim 6+1 Deal
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="py-12 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20} className="flex justify-center mb-10">
            <div className="p-1.5 rounded-2xl bg-white dark:bg-[#14141d] border border-[#dfd1b7] dark:border-[#262432] shadow-sm dark:shadow-none inline-flex flex-wrap justify-center gap-2">
              {[
                { id: 'all', label: 'All Saloon Deals' },
                { id: 'bridal', label: 'Pre-Bridal Suites' },
                { id: 'makeup', label: 'Makeup Deals (01 to 08)' },
                { id: 'hair', label: 'Hair Deals (01 to 09)' },
                { id: 'facial', label: 'Skin & Facial Deals' },
                { id: 'waxing', label: 'Waxing Combos' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#d4af37] text-black shadow-md'
                      : 'text-[#4a3b2c] dark:text-[#a89e90] hover:text-[#1f1811] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Pre-Bridal Suites Section */}
          {(filter === 'all' || filter === 'bridal') && (
            <div className="mb-16">
              <ScrollReveal direction="up" distance={15} className="flex items-center gap-3 mb-6">
                <span className="w-3 h-3 rounded-full bg-[#d4af37]" />
                <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Pre-Bridal Luxury Suites
                </h3>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {BRIDAL_PACKAGES.map((pkg, idx) => (
                  <DealCard
                    key={pkg.id}
                    deal={pkg}
                    index={idx}
                    featured={idx === 3 || idx === 1}
                    onBook={onOpenBooking}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Makeup & Party Deals */}
          {(filter === 'all' || filter === 'makeup') && (
            <div className="mb-16">
              <ScrollReveal direction="up" distance={15} className="flex items-center gap-3 mb-6">
                <span className="w-3 h-3 rounded-full bg-[#d4af37]" />
                <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Bridal &amp; Party Makeup Deals
                </h3>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MAKEUP_SERVICES.map((srv, idx) => (
                  <ServiceCard key={srv.id} service={srv} index={idx} onBook={onOpenBooking} />
                ))}
              </div>
            </div>
          )}

          {/* Hair Deals */}
          {(filter === 'all' || filter === 'hair') && (
            <div className="mb-16">
              <ScrollReveal direction="up" distance={15} className="flex items-center gap-3 mb-6">
                <span className="w-3 h-3 rounded-full bg-[#d4af37]" />
                <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Hair Smoothing & Color Deals
                </h3>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {HAIR_SERVICES.map((srv, idx) => (
                  <ServiceCard key={srv.id} service={srv} index={idx} onBook={onOpenBooking} />
                ))}
              </div>
            </div>
          )}

          {/* Skin & Facial Deals */}
          {(filter === 'all' || filter === 'facial') && (
            <div className="mb-16">
              <ScrollReveal direction="up" distance={15} className="flex items-center gap-3 mb-6">
                <span className="w-3 h-3 rounded-full bg-[#d4af37]" />
                <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Facial & Mani-Pedi Bundles
                </h3>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {FACIAL_SERVICES.map((srv, idx) => (
                  <ServiceCard key={srv.id} service={srv} index={idx} onBook={onOpenBooking} />
                ))}
              </div>
            </div>
          )}

          {/* Waxing Deals */}
          {(filter === 'all' || filter === 'waxing') && (
            <div className="mb-16">
              <ScrollReveal direction="up" distance={15} className="flex items-center gap-3 mb-6">
                <span className="w-3 h-3 rounded-full bg-[#d4af37]" />
                <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Body Waxing Combos
                </h3>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {WAXING_SERVICES.map((srv, idx) => (
                  <ServiceCard key={srv.id} service={srv} index={idx} onBook={onOpenBooking} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Custom Event Package Builder */}
      <PackageBuilder
        onOpenBooking={(title, cat) => onOpenBooking(title, cat || 'Custom Deals')}
      />

      {/* Real Saloon Transformations */}
      <BeforeAfterSlider
        onBookTreatment={(title) => onOpenBooking(title, 'Saloon Deals')}
      />
    </div>
  );
};
