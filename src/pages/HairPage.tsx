import React from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { TreatmentFinderQuiz } from '../components/TreatmentFinderQuiz';
import { ScrollReveal } from '../components/ScrollReveal';
import { HAIR_SERVICES, LUXURY_IMAGES, SALON_INFO, UNIFIED_PRICES } from '../data/salonData';
import { Sparkles, Check, HelpCircle, Phone, Calendar, MessageCircle } from 'lucide-react';

interface HairPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const HairPage: React.FC<HairPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div id="hair-services-page" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Hair Artistry & Therapy"
        scriptAccent="Silk, Shine & Strength"
        subtitle="Transform your tresses with Japanese rebonding, formaldehyde-safe keratin, nanoplastia botox, and custom balayage color."
        currentPageTitle="Hair Services"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.hairStyling}
      />

      {/* Hero Hair Deal 05 Callout Banner */}
      <section className="py-8 bg-[#f7f1e5] dark:bg-[#12100b] border-b border-[#dfd1b7] dark:border-[#2d2415]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20}>
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#fffaf0] via-[#fdf3dd] to-[#faf0d7] dark:from-[#1c170f] dark:via-[#241e13] dark:to-[#161410] border border-[#c89d3c]/60 dark:border-[#d4af37]/50 shadow-[0_8px_28px_rgba(166,119,32,0.12)] dark:shadow-[0_4px_30px_rgba(212,175,55,0.2)] flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#f5e7c4] dark:bg-[#382a13] text-[#7a530d] dark:text-[#faefd4] text-[10px] font-bold tracking-wider uppercase">
                  <Sparkles className="w-3 h-3 text-[#966917] dark:text-[#d4af37]" />
                  <span>Featured Hair Deal 05</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Haircut + Protein Restorative Treatment + Saloon Blow Dry
                </h3>
                <p className="text-xs text-[#4a3b2c] dark:text-[#b8ad9e] max-w-xl">
                  Refresh your cut, infuse deep protein building blocks into brittle strands, and step out with a gorgeous bouncy saloon finish.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
                <div className="text-center md:text-right">
                  <span className="text-[11px] text-[#6d5c4b] dark:text-[#8e8576] block">Special Deal Price</span>
                  <span className="font-serif text-3xl font-extrabold text-[#7a530d] dark:text-[#f5ecd2] gold-gradient-text whitespace-nowrap">
                    Rs. {UNIFIED_PRICES.haircutProteinBlowdry.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => onOpenBooking('Haircut + Protein Treatment + Blow Dry', 'Hair Services')}
                  className="px-6 py-3.5 rounded-xl font-semibold text-xs text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Hair Deal 05</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Hair Deals Grid (01 through 09) */}
      <section className="py-16 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20} className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-2">
              Complete Hair Menu
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              Jaynaan Hair Deals (01 to 09)
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light">
              Exact pricing scaled transparently by hair length: Shoulder Length, Mid-Back Length, and Waist Length.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HAIR_SERVICES.map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={idx}
                onBook={(title, cat) => onOpenBooking(title, 'Hair Services')}
              />
            ))}
          </div>

          {/* Important Hair Consultation Notice */}
          <ScrollReveal direction="up" distance={20} delay={0.15}>
            <div className="mt-12 p-6 rounded-2xl bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#2b271f] shadow-[0_8px_24px_rgba(36,27,18,0.06)] dark:shadow-none flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4a3b2c] dark:text-[#cfc5b5]">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#8f6314] dark:text-[#dfba73] shrink-0" />
                <div>
                  <strong className="text-[#1f1811] dark:text-[#f5ecd2] block font-semibold">Important Hair Advisory:</strong>
                  <span>Extra volume, previous black dye, henna-treated hair, or heavily processed hair may require a strand test and additional formulation charges.</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Jaynaan Beauty Saloon, I would like to consult about hair treatments and pricing.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#e9f8ee] dark:bg-[#121c16] border border-[#1c9c4d]/40 dark:border-[#25D366]/40 text-[#127a39] dark:text-[#25D366] hover:bg-[#daf3e3] dark:hover:bg-[#16291e] transition-colors shrink-0 font-semibold flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Hair Consultation</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Real Hair Transformation Slider */}
      <BeforeAfterSlider
        initialCategory="hair"
        onBookTreatment={(title) => onOpenBooking(title, 'Hair Services')}
      />

      {/* Hair Texture Diagnostic Quiz */}
      <TreatmentFinderQuiz
        onBookTreatment={(title, cat) => onOpenBooking(title, cat)}
      />

      {/* Hair FAQ Section */}
      <section className="py-16 bg-[#faf6ee] dark:bg-[#09090c] border-t border-[#dfd1b7] dark:border-[#1e1c18]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20} className="text-center mb-10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
              Hair Knowledge Base
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
              Frequently Asked Hair Questions
            </h3>
          </ScrollReveal>

          <div className="space-y-4 text-xs">
            <ScrollReveal direction="up" distance={15} delay={0.05}>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#111116] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none space-y-2">
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                  What is the difference between Keratin and Botox/Nanoplastia?
                </h4>
                <p className="text-[#4a3b2c] dark:text-[#a69c8e] leading-relaxed pl-6">
                  <strong>Keratin</strong> focuses on maximum smoothing, frizz reduction, and creating a sleek straight profile. <strong>Hair Botox / Nanoplastia</strong> is a deep cellular reconstructor loaded with amino acids that restores elasticity, repairs split ends, and adds intense mirror gloss without flattening natural volume.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={15} delay={0.1}>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#111116] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none space-y-2">
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                  How long does Japanese Rebonding or Extenso last?
                </h4>
                <p className="text-[#4a3b2c] dark:text-[#a69c8e] leading-relaxed pl-6">
                  Rebonding is a permanent straightening process on the treated hair shaft. It remains sleek until new untreated roots grow out (typically 6 to 9 months), after which only a root touch-up is needed.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={15} delay={0.15}>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#111116] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none space-y-2">
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                  How should I care for my hair after a chemical color or Keratin session?
                </h4>
                <p className="text-[#4a3b2c] dark:text-[#a69c8e] leading-relaxed pl-6">
                  We advise avoiding washing hair for 48-72 hours following a Keratin treatment, and always using sulfate-free and sodium chloride-free shampoo to preserve the treatment’s longevity.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
