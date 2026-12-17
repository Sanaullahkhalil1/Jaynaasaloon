import React, { useState } from 'react';
import { PageId, ServiceItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { ScrollReveal, ScrollStaggerContainer, ScrollStaggerItem } from '../components/ScrollReveal';
import {
  HAIR_SERVICES,
  MAKEUP_SERVICES,
  FACIAL_SERVICES,
  WAXING_SERVICES,
  BRIDAL_PACKAGES,
  LUXURY_IMAGES,
} from '../data/salonData';
import servicesHeroMaroonBrideImg from '../assets/images/services_hero_maroon_bride_1788259637522.jpg';
import { Sparkles, Search, SlidersHorizontal, ArrowRight } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allServices: ServiceItem[] = [
    ...BRIDAL_PACKAGES,
    ...MAKEUP_SERVICES,
    ...HAIR_SERVICES,
    ...FACIAL_SERVICES,
    ...WAXING_SERVICES,
  ];

  const filteredServices = allServices.filter((s) => {
    const matchesCat = activeCategory === 'all' || s.category === activeCategory;
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.dealCode && s.dealCode.toLowerCase().includes(searchQuery.toLowerCase())) ||
      s.inclusions.some((inc) => inc.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div id="services-page-container" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Services & Treatments Directory"
        scriptAccent="Artistry & Precision"
        subtitle="Explore our comprehensive menu of luxury hair therapies, bridal transformations, Korean glass facials, and grooming services."
        currentPageTitle="All Services"
        onNavigateHome={() => onNavigate('home')}
        bgImage={servicesHeroMaroonBrideImg}
      />

      <section className="py-14 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick Category Quick Links Banner */}
          <ScrollReveal direction="up" distance={20} className="mb-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => onNavigate('hair')}
                className="p-4 rounded-2xl bg-white dark:bg-[#13131a] hover:bg-[#fdf6e4] dark:hover:bg-[#1c1c27] border border-[#dfd1b7] dark:border-[#262423] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 text-left transition-all group shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none cursor-pointer"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#8f6314] dark:text-[#dfba73] font-bold block">01</span>
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#fbf8f2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] mt-0.5">
                  Hair Services
                </h4>
                <span className="text-[11px] text-[#6d5c4b] dark:text-[#8e8474]">Keratin, Color & Botox</span>
              </button>

              <button
                onClick={() => onNavigate('makeup')}
                className="p-4 rounded-2xl bg-white dark:bg-[#13131a] hover:bg-[#fdf6e4] dark:hover:bg-[#1c1c27] border border-[#dfd1b7] dark:border-[#262423] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 text-left transition-all group shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none cursor-pointer"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#8f6314] dark:text-[#dfba73] font-bold block">02</span>
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#fbf8f2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] mt-0.5">
                  Makeup & Bridal
                </h4>
                <span className="text-[11px] text-[#6d5c4b] dark:text-[#8e8474]">Barat, Mehndi & Party</span>
              </button>

              <button
                onClick={() => onNavigate('facial')}
                className="p-4 rounded-2xl bg-white dark:bg-[#13131a] hover:bg-[#fdf6e4] dark:hover:bg-[#1c1c27] border border-[#dfd1b7] dark:border-[#262423] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 text-left transition-all group shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none cursor-pointer"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#8f6314] dark:text-[#dfba73] font-bold block">03</span>
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#fbf8f2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] mt-0.5">
                  Facial & Skin
                </h4>
                <span className="text-[11px] text-[#6d5c4b] dark:text-[#8e8474]">Korean Glass & Hydra</span>
              </button>

              <button
                onClick={() => onNavigate('waxing')}
                className="p-4 rounded-2xl bg-white dark:bg-[#13131a] hover:bg-[#fdf6e4] dark:hover:bg-[#1c1c27] border border-[#dfd1b7] dark:border-[#262423] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 text-left transition-all group shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none cursor-pointer"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#8f6314] dark:text-[#dfba73] font-bold block">04</span>
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#fbf8f2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] mt-0.5">
                  Waxing & Spa
                </h4>
                <span className="text-[11px] text-[#6d5c4b] dark:text-[#8e8474]">Full Body Rica & Mani-Pedi</span>
              </button>
            </div>
          </ScrollReveal>

          {/* Search & Filter Bar */}
          <ScrollReveal direction="up" delay={0.1} distance={20} className="mb-10">
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#242220] shadow-[0_6px_20px_rgba(36,27,18,0.05)] dark:shadow-none flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Search Input */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-[#7c6a57] dark:text-[#8a8072] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search treatments (e.g. Keratin, Glass Skin)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#1a1a24] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#6d665a] focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                {[
                  { id: 'all', label: 'All Services' },
                  { id: 'bridal', label: 'Pre-Bridal Suites' },
                  { id: 'makeup', label: 'Makeup Deals' },
                  { id: 'hair', label: 'Hair & Color' },
                  { id: 'facial', label: 'Facial & Skin' },
                  { id: 'waxing', label: 'Waxing & Body' },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => setActiveCategory(pill.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition-all cursor-pointer ${
                      activeCategory === pill.id
                        ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                        : 'bg-[#f4ecdd] dark:bg-[#181822] text-[#4a3b2c] dark:text-[#b0a595] hover:text-[#1f1811] dark:hover:text-white'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Service Cards Grid */}
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service, idx) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onBook={onOpenBooking}
                  index={idx}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-[#111116] border border-[#dfd1b7] dark:border-[#211f29] rounded-3xl p-8 space-y-4">
              <Sparkles className="w-8 h-8 text-[#8f6314] dark:text-[#dfba73] mx-auto" />
              <h3 className="font-serif text-xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                No services found matching "{searchQuery}"
              </h3>
              <p className="text-xs text-[#5c4c3c] dark:text-[#9e9383]">
                Try clearing your search filters or browse all our saloon deals directly.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#d4af37] text-black cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
