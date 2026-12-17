import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { DealCard } from '../components/DealCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { PackageBuilder } from '../components/PackageBuilder';
import { ScrollReveal } from '../components/ScrollReveal';
import { MAKEUP_SERVICES, BRIDAL_PACKAGES, LUXURY_IMAGES, SALON_INFO } from '../data/salonData';
import { Sparkles, Crown, Gift, Calendar, Phone, MessageCircle } from 'lucide-react';

interface MakeupPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const MakeupPage: React.FC<MakeupPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [activeTab, setActiveTab] = useState<'bridal_deals' | 'bridal_prep_packages'>('bridal_deals');

  return (
    <div id="makeup-bridal-page" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Makeup & Bridal Artistry"
        scriptAccent="Royal Grace for Your Big Day"
        subtitle="Haute couture Pakistani bridal looks, HD contouring, Dupatta & Jewelry setting, and signature group makeup deals."
        currentPageTitle="Makeup & Bridal"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.heroBridal}
      />

      {/* Free Gift Promo Ribbon */}
      <section className="py-6 bg-gradient-to-r from-[#fff8e7] via-[#fdf1d4] to-[#fff8e7] dark:from-[#211b11] dark:via-[#332712] dark:to-[#211b11] border-b border-[#c89d3c]/50 dark:border-[#d4af37]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={15} className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#d4af37] text-black flex items-center justify-center font-bold shadow-md shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#8f6314] dark:text-[#f5ecd2] block">
                  Exclusive Saloon Promotion
                </span>
                <p className="text-xs text-[#4a3b2c] dark:text-[#ded7cb]">
                  Select Bridal &amp; Party Deals include a <strong className="text-[#1f1811] dark:text-white">FREE 01 Party Makeup with Hair Styling</strong>!
                </p>
              </div>
            </div>

            <button
              onClick={() => onOpenBooking('Party Makeup Package for 6 + 1 Free with Hair Do', 'Makeup & Bridal')}
              className="px-5 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e7c77c] dark:bg-[#f3e7c4] dark:hover:bg-white text-black font-semibold text-xs transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              Claim Bridal / Group Offer
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* Tabs Selector */}
      <section className="py-12 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20} className="flex justify-center mb-12">
            <div className="p-1.5 rounded-2xl bg-white dark:bg-[#15151e] border border-[#dfd1b7] dark:border-[#2c2a38] shadow-sm dark:shadow-none inline-flex flex-wrap justify-center items-center gap-2">
              <button
                onClick={() => setActiveTab('bridal_deals')}
                className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'bridal_deals'
                    ? 'bg-[#d4af37] text-black shadow-md'
                    : 'text-[#4a3b2c] dark:text-[#a89e90] hover:text-[#1f1811] dark:hover:text-white'
                }`}
              >
                <Crown className="w-4 h-4 shrink-0" />
                <span>Makeup Deals (01 to 08)</span>
              </button>

              <button
                onClick={() => setActiveTab('bridal_prep_packages')}
                className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'bridal_prep_packages'
                    ? 'bg-[#d4af37] text-black shadow-md'
                    : 'text-[#4a3b2c] dark:text-[#a89e90] hover:text-[#1f1811] dark:hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Pre-Bridal Packages (Silver to Diamond)</span>
              </button>
            </div>
          </ScrollReveal>

          {activeTab === 'bridal_deals' ? (
            <div>
              <ScrollReveal direction="up" distance={20} className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
                  Wedding &amp; Party Menu
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Signature Makeup Deals
                </h2>
                <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384] mt-2">
                  Barat, Valima, Engagement, Nikkah, Mehndi, and our popular Party Makeup Package for 6 + 1 Free with Hair Do.
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MAKEUP_SERVICES.map((service, idx) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    index={idx}
                    onBook={(title) => onOpenBooking(title, 'Makeup & Bridal')}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div>
              <ScrollReveal direction="up" distance={20} className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
                  Head-to-Toe Pampering Suites
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Bridal Skin & Body Packages
                </h2>
                <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384] mt-2">
                  Comprehensive grooming packages curated to prepare your skin, body, and hair weeks before your ceremony.
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {BRIDAL_PACKAGES.map((pkg, idx) => (
                  <DealCard
                    key={pkg.id}
                    deal={pkg}
                    index={idx}
                    featured={idx === 3 || idx === 1}
                    onBook={(title) => onOpenBooking(title, 'Bridal Packages')}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Consultation CTA */}
          <ScrollReveal direction="up" distance={20} delay={0.1}>
            <div className="mt-16 p-8 rounded-3xl bg-white dark:bg-[#14141c] border border-[#c89d3c]/50 dark:border-[#d4af37]/35 shadow-[0_8px_28px_rgba(36,27,18,0.07)] dark:shadow-none flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Need a Custom Bridal Date Consultation?
                </h3>
                <p className="text-xs text-[#5c4c3c] dark:text-[#a89f91] max-w-xl">
                  Discuss your outfit color palette, jewelry setting, skin prep timeline, and bridesmaid slots with our senior aesthetic consultants in University Town.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Jaynaan Beauty Saloon, I would like to inquire and consult about bridal makeup slots and packages.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#e9f8ee] dark:bg-[#121c16] border border-[#1c9c4d]/40 dark:border-[#25D366]/40 text-[#127a39] dark:text-[#25D366] hover:bg-[#daf3e3] dark:hover:bg-[#16291e] transition-colors text-xs font-semibold flex items-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Bridal Desk</span>
                </a>

                <button
                  onClick={() => onOpenBooking('Custom Bridal Suite', 'Makeup & Bridal')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] text-black font-semibold text-xs transition-all shadow-md cursor-pointer"
                >
                  Book Bridal Consultation
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Real Bridal HD Transformation Comparison Slider */}
      <BeforeAfterSlider
        initialCategory="bridal"
        onBookTreatment={(title) => onOpenBooking(title, 'Makeup & Bridal')}
      />

      {/* Interactive Bridal Event Package Estimator */}
      <PackageBuilder
        onOpenBooking={(title, cat) => onOpenBooking(title, cat || 'Makeup & Bridal')}
      />
    </div>
  );
};
