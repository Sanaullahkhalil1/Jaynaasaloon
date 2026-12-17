import React from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { TreatmentFinderQuiz } from '../components/TreatmentFinderQuiz';
import { ScrollReveal } from '../components/ScrollReveal';
import { FACIAL_SERVICES, LUXURY_IMAGES, UNIFIED_PRICES } from '../data/salonData';
import { Sparkles, Check, Droplets, ShieldCheck, Calendar, Phone } from 'lucide-react';

interface FacialPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const FacialPage: React.FC<FacialPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div id="facial-skin-page" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Facial & Skin Care Rituals"
        scriptAccent="Luminous, Translucent Radiance"
        subtitle="Experience gentle hydro-dermabrasion, antioxidant glutathione infusion, Korean glass skin rituals, and spa mani-pedi treatments."
        currentPageTitle="Facial & Skin Care"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.facialSpa}
      />

      {/* Specialty Facials Highlight */}
      <section className="py-10 bg-[#faf6ee] dark:bg-[#121218] border-b border-[#dfd1b7] dark:border-[#24222a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Korean Glass Skin feature */}
            <ScrollReveal direction="up" distance={20}>
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#fffaf0] to-[#fdf4e0] dark:from-[#1b1710] dark:to-[#121118] border border-[#c89d3c]/60 dark:border-[#d4af37]/45 shadow-[0_8px_24px_rgba(166,119,32,0.1)] dark:shadow-none flex flex-col justify-between space-y-4 h-full">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#f5e7c4] dark:bg-[#2a2214] text-[#7a530d] dark:text-[#f5ecd2] text-[10px] font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3 h-3 text-[#966917] dark:text-[#d4af37]" />
                    <span>Signature Korean Glow</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    Korean Glass Skin Facial
                  </h3>
                  <p className="text-xs text-[#4a3b2c] dark:text-[#b8ad9e] mt-1 font-light leading-relaxed">
                    Glass bleach, triple-action botanical extraction, lifting massage, and the concentrated glass serum peel-off mask for poreless, glass-like reflection.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#e6d8bd] dark:border-[#26242a]">
                  <span className="font-serif text-2xl font-bold text-[#8f6314] dark:text-[#dfba73] whitespace-nowrap">
                    Rs. {UNIFIED_PRICES.koreanGlassFacial.toLocaleString()}
                  </span>
                  <button
                    onClick={() => onOpenBooking('Korean Glass Skin Facial', 'Facial & Skin Care')}
                    className="px-5 py-2.5 rounded-xl font-semibold text-xs text-black bg-[#d4af37] hover:bg-[#e7c77c] transition-colors cursor-pointer"
                  >
                    Book Korean Facial
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Hydra Facial Machine Feature */}
            <ScrollReveal direction="up" distance={20} delay={0.1}>
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#eef8fc] to-[#f7fcfe] dark:from-[#10171a] dark:to-[#121218] border border-[#0ea5e9]/40 dark:border-[#3887a6]/45 shadow-[0_8px_24px_rgba(14,165,233,0.08)] dark:shadow-none flex flex-col justify-between space-y-4 h-full">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#e0f2fe] dark:bg-[#122830] text-[#075985] dark:text-[#a8e6fa] text-[10px] font-bold uppercase tracking-wider mb-2">
                    <Droplets className="w-3 h-3 text-[#0284c7] dark:text-[#5fcbf5]" />
                    <span>Hydro-Dermabrasion Glow</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    Hydra Facial Machine Therapy
                  </h3>
                  <p className="text-xs text-[#4a3b2c] dark:text-[#b8ad9e] mt-1 font-light leading-relaxed">
                    Multi-step vortex suction to vacuum blackheads and impurities while simultaneously infusing hyaluronic acid and peptides.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#cce7f3] dark:border-[#26242a]">
                  <span className="font-serif text-2xl font-bold text-[#0369a1] dark:text-[#5fcbf5] whitespace-nowrap">
                    Rs. {UNIFIED_PRICES.hydraFacialMachine.toLocaleString()}
                  </span>
                  <button
                    onClick={() => onOpenBooking('Hydra Facial Machine Therapy', 'Facial & Skin Care')}
                    className="px-5 py-2.5 rounded-xl font-semibold text-xs text-white dark:text-black bg-[#0284c7] hover:bg-[#0369a1] dark:bg-[#5fcbf5] dark:hover:bg-[#7dd7f8] transition-colors cursor-pointer"
                  >
                    Book Hydra Facial
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Main Facial Deals Grid */}
      <section className="py-16 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20} className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
              Facial &amp; Spa Menu
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              Facials, Skin Treatments &amp; Mani-Pedi
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light">
              Tailored for sun exposure rejuvenation, pigmentation control, and pre-event brightness.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACIAL_SERVICES.map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={idx}
                onBook={(title) => onOpenBooking(title, 'Facial & Skin Care')}
              />
            ))}
          </div>

          {/* Mani Pedi & Skin Hygiene Card */}
          <ScrollReveal direction="up" distance={20} delay={0.15}>
            <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#13131a] border border-[#dfd1b7] dark:border-[#26242a] shadow-[0_8px_24px_rgba(36,27,18,0.06)] dark:shadow-none grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#4a3b2c] dark:text-[#cfc5b5]">
              <div className="space-y-1.5">
                <span className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                  Sanitized Implements
                </span>
                <p className="text-[#5c4c3c] dark:text-[#9c9384] leading-relaxed">
                  All stainless steel cuticle nippers and nail pushers are thoroughly cleaned using sanitizing &amp; disinfecting solutions before every treatment.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                  Targeted Skin Analysis
                </span>
                <p className="text-[#5c4c3c] dark:text-[#9c9384] leading-relaxed">
                  Not sure whether Tea Tree or Rice Facial is best? Our aestheticians inspect skin hydration and sensitivity before applying active masks.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                  Post-Facial Care
                </span>
                <p className="text-[#5c4c3c] dark:text-[#9c9384] leading-relaxed">
                  We recommend avoiding direct sun exposure and heavy base makeup for 24 hours to let active serums absorb completely.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Real Korean Glass Skin & Hydra Facial Before/After Results */}
      <BeforeAfterSlider
        initialCategory="skin"
        onBookTreatment={(title) => onOpenBooking(title, 'Facial & Skin Care')}
      />

      {/* Skin Diagnostics & Treatment Finder */}
      <TreatmentFinderQuiz
        onBookTreatment={(title, cat) => onOpenBooking(title, cat)}
      />
    </div>
  );
};
