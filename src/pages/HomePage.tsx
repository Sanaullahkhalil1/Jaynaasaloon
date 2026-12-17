import React, { useState, useRef, useEffect } from 'react';
import { PageId } from '../types';
import { SALON_INFO, LUXURY_IMAGES, HAIR_SERVICES, MAKEUP_SERVICES, BRIDAL_PACKAGES } from '../data/salonData';
import { ServiceCard } from '../components/ServiceCard';
import { DealCard } from '../components/DealCard';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { PackageBuilder } from '../components/PackageBuilder';
import { TreatmentFinderQuiz } from '../components/TreatmentFinderQuiz';
import { SalonTourHygiene } from '../components/SalonTourHygiene';
import { InstagramFeedWall } from '../components/InstagramFeedWall';
import { ScrollReveal } from '../components/ScrollReveal';
import { SmoothImage } from '../components/SmoothImage';
import { motion } from 'motion/react';
import {
  Sparkles,
  Calendar,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  Crown,
  Star,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const heroImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = heroImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setHeroLoaded(true);
    }
  }, []);

  // Top featured highlights
  const featuredHair = HAIR_SERVICES.find((s) => s.id === 'hair-deal-05') || HAIR_SERVICES[4];
  const featuredBridal = BRIDAL_PACKAGES.find((s) => s.id === 'bridal-pkg-diamond') || BRIDAL_PACKAGES[3];
  const featuredParty = MAKEUP_SERVICES.find((s) => s.id === 'makeup-deal-01') || MAKEUP_SERVICES[0];

  return (
    <div id="home-page-container" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc] overflow-x-hidden">
      {/* 1. HERO SECTION: Full Cover Saloon Interior Background + Centered Luxury Content */}
      <section
        id="hero-section"
        className="relative min-h-[85vh] sm:min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden border-b border-[#24211a] py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-[#1b1711] via-[#121116] to-[#09090c]"
      >
        {/* FULL COVER BACKGROUND SALOON INTERIOR IMAGE */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#171510]">
          <img
            ref={heroImgRef}
            src="/assets/salon_hero_interior.jpg"
            alt="Jaynaan Beauty Saloon Studio Sanctuary Interior"
            loading="eager"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onLoad={() => setHeroLoaded(true)}
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              if (img.src !== LUXURY_IMAGES.salonInterior) {
                img.src = LUXURY_IMAGES.salonInterior;
              }
              setHeroLoaded(true);
            }}
            className={`w-full h-full object-cover object-center transform scale-100 filter brightness-[0.88] contrast-[1.08] transition-opacity duration-700 ${
              heroLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Luxury Scrim for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/85 via-[#07070a]/78 to-[#09090c]" />

          {/* Warm Golden Atmospheric Highlights */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#d4af37]/15 blur-[160px] rounded-full" />
          <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#09090c] via-[#09090c]/80 to-transparent" />
        </div>

        {/* Hero Content Container */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 sm:space-y-8 flex flex-col items-center"
          >
            {/* Sanctuary Location Badge */}
            <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#18140e]/95 border border-[#d4af37]/70 text-xs sm:text-sm text-[#f5ecd2] backdrop-blur-md shadow-[0_0_25px_rgba(212,175,55,0.3)]">
              <Sparkles className="w-4 h-4 text-[#dfba73]" />
              <span className="tracking-[0.22em] uppercase font-bold text-[11px] sm:text-xs">
                Peshawar’s Luxury Beauty Sanctuary
              </span>
            </div>

            {/* Slogan & Main Brand Headline */}
            <div className="space-y-2 max-w-4xl">
              <p className="font-script text-3xl sm:text-5xl md:text-6xl text-[#dfba73] drop-shadow-md font-normal">
                "Beauty is Our Passion"
              </p>

              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#fbf8f2] uppercase leading-[1.05]">
                JAYNAAN
                <span className="gold-gradient-text font-serif italic text-2xl sm:text-4xl md:text-5xl font-normal lowercase tracking-normal block mt-2">
                  beauty saloon &amp; makeup studio
                </span>
              </h1>
            </div>

            {/* Description Paragraph */}
            <p className="text-xs sm:text-base md:text-lg text-[#dcd2c2] max-w-3xl font-light leading-relaxed px-2">
              Welcome to University Town’s premier destination for haute couture bridal transformations, customized party glam, advanced hair therapies, and rejuvenating Korean Glass skin rituals with spotless hygiene.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2 w-full max-w-md">
              <button
                id="hero-book-btn"
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-xs uppercase tracking-wider text-[#0d0c0a] bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-[0_4px_35px_rgba(212,175,55,0.5)] transition-all duration-300 flex items-center justify-center gap-2.5 transform active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>

              <button
                id="hero-deals-btn"
                onClick={() => onNavigate('deals')}
                className="w-full sm:w-auto px-7 py-4 rounded-full font-semibold text-xs uppercase tracking-wider text-[#f5ecd2] bg-[#16130e]/95 hover:bg-[#251e15] border border-[#d4af37]/60 hover:border-[#f3e7c4] transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-md cursor-pointer"
              >
                <span>View All Deals</span>
                <ArrowRight className="w-4 h-4 text-[#dfba73]" />
              </button>
            </div>

            {/* Saloon Feature Highlights Pill Bar */}
            <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-4 border-t border-[#2d281f]/80 w-full max-w-2xl">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#d5cbba]">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d4af37] shrink-0" />
                <span>Bridal Suites</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#d5cbba]">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d4af37] shrink-0" />
                <span>Sanitized Tools</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#d5cbba]">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d4af37] shrink-0" />
                <span>Top Stylists</span>
              </div>
            </div>

            {/* Direct Phone & Address Ribbon */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-[#b0a593]">
              <a
                href={`tel:${SALON_INFO.phone}`}
                className="flex items-center gap-1.5 text-[#f5ecd2] hover:text-[#dfba73] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Call: <strong className="text-[#dfba73]">{SALON_INFO.phoneDisplay}</strong></span>
              </a>
              <span className="text-[#443a29] hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Iqra Chowk, University Town</span>
              </div>
              <span className="hidden md:inline text-[#443a29]">•</span>
              <div className="hidden md:flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>11:00 AM – 8:00 PM</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT TEASER & QUALITY ASSURANCE */}
      <section className="py-20 bg-[#f3ece0] dark:bg-[#0c0c10] relative border-b border-[#dfd1b7] dark:border-[#1f1d19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image Collage */}
            <div className="lg:col-span-6 relative">
              <ScrollReveal direction="left" distance={30} duration={0.7}>
                <div className="relative rounded-3xl overflow-hidden border border-[#d6c5a3] dark:border-[#2b271f] shadow-[0_15px_45px_rgba(36,27,18,0.18)] dark:shadow-[0_15px_45px_rgba(0,0,0,0.7)] group">
                  <SmoothImage
                    src={LUXURY_IMAGES.salonInterior}
                    alt="Jaynaan Beauty Saloon Interior"
                    wrapperClassName="w-full h-[360px] sm:h-[440px]"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#121218]/90 backdrop-blur-md border border-[#d4af37]/40">
                    <p className="font-serif text-lg font-bold text-[#fbf8f2]">
                      University Town Studio
                    </p>
                    <p className="text-xs text-[#b0a595] mt-0.5">
                      Hygienic, comfortable, air-conditioned ambiance designed for complete privacy and relaxation.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Story Content */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <ScrollReveal direction="right" distance={30} duration={0.7}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fdf6e4] dark:bg-[#1a1610] border border-[#c89d3c]/50 dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium">
                  <Crown className="w-3.5 h-3.5" />
                  <span>Peshawar’s Trusted Beauty Studio</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] leading-tight mt-3">
                  Crafting Radiance, Grace, &amp; Confidence
                </h2>

                <p className="text-xs sm:text-sm text-[#4a3b2c] dark:text-[#b5aa9b] leading-relaxed font-light mt-4">
                  At <strong>Jaynaan Beauty Saloon &amp; Makeup Studio</strong>, we believe every woman deserves personalized, high-grade beauty care. Located conveniently near Iqra Chowk on Chinar Road, University Town, Peshawar, our saloon combines quality international cosmetics with trained aesthetics specialists.
                </p>

                <p className="text-xs sm:text-sm text-[#4a3b2c] dark:text-[#b5aa9b] leading-relaxed font-light mt-3">
                  From precision haircuts and Keratin smoothing to bespoke Barat and Valima bridal makeup, our commitment is unwavering: spotless hygiene, single-use disposables, sanitized tools, and radiant results that last.
                </p>

                {/* Feature Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none">
                    <div className="flex items-center gap-2 text-[#8f6314] dark:text-[#d4af37] font-semibold text-xs mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Sanitized &amp; Safe</span>
                    </div>
                    <p className="text-[11px] text-[#5c4c3c] dark:text-[#9c9282] leading-snug">
                      Strict sanitation protocols across all waxing and facial tools.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none">
                    <div className="flex items-center gap-2 text-[#8f6314] dark:text-[#dfba73] font-semibold text-xs mb-1">
                      <Sparkles className="w-4 h-4" />
                      <span>Trusted Formulas</span>
                    </div>
                    <p className="text-[11px] text-[#5c4c3c] dark:text-[#9c9282] leading-snug">
                      Saloon-trusted Keratin, Korean ampoules, and gentle Rica wax.
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => onNavigate('about')}
                    className="px-6 py-3 rounded-full text-xs font-semibold text-black bg-[#d4af37] hover:bg-[#e7c77c] transition-colors cursor-pointer"
                  >
                    Learn More About Us
                  </button>
                  <button
                    onClick={() => onNavigate('services')}
                    className="px-6 py-3 rounded-full text-xs font-medium text-[#2c2217] dark:text-[#f5ecd2] border border-[#c89d3c]/60 dark:border-[#d4af37]/40 bg-white dark:bg-[#16130d] hover:bg-[#fdf6e4] dark:hover:bg-[#241e14] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8f6314] dark:text-[#dfba73]" />
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE CARDS SECTION WITH PROPER LUXURY HOVER EFFECTS & SCROLL ENTRANCES */}
      <section id="signature-cards-section" className="py-20 bg-[#faf6ee] dark:bg-[#09090c] border-b border-[#dfd1b7] dark:border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={24} duration={0.6}>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-2">
                Our Signatures
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
                Exclusive Beauty Disciplines
              </h2>
              <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-3 font-light leading-relaxed">
                Explore our core disciplines to discover bespoke treatments tailored for Peshawar’s weddings and daily wellness.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Hair & Color */}
            <ScrollReveal direction="up" distance={26} delay={0.05} duration={0.6}>
              <div
                onClick={() => onNavigate('hair')}
                className="group relative rounded-3xl overflow-hidden bg-[#111117] border border-[#dfd1b7] dark:border-[#272522] hover:border-[#b58628] dark:hover:border-[#d4af37] cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] flex flex-col h-[400px]"
              >
                <SmoothImage
                  src={LUXURY_IMAGES.hairStyling}
                  alt="Hair Services & Color at Jaynaan Beauty Saloon"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090c] via-[#09090c]/55 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#dfba73] font-bold">
                    HAIR &amp; COLOR
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#fbf8f2] mt-1 group-hover:text-[#dfba73] transition-colors">
                    Keratin &amp; Balayage
                  </h3>
                  <p className="text-xs text-[#cfc5b5] mt-1 line-clamp-2">
                    Keratin smoothing, Nanoplastia, highlights, and Rs. 1,499 protein hair cut deals.
                  </p>
                  <span className="mt-3 text-xs font-semibold text-[#dfba73] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View 9 Hair Deals</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Bridal & Makeup */}
            <ScrollReveal direction="up" distance={26} delay={0.12} duration={0.6}>
              <div
                onClick={() => onNavigate('makeup')}
                className="group relative rounded-3xl overflow-hidden bg-[#111117] border border-[#dfd1b7] dark:border-[#272522] hover:border-[#b58628] dark:hover:border-[#d4af37] cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] flex flex-col h-[400px]"
              >
                <SmoothImage
                  src={LUXURY_IMAGES.bridalGlamour}
                  alt="Bridal & Makeup Artistry at Jaynaan Beauty Saloon"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover object-face-top transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090c] via-[#09090c]/55 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#dfba73] font-bold">
                    BRIDAL ARTISTRY
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#fbf8f2] mt-1 group-hover:text-[#dfba73] transition-colors">
                    Barat &amp; Valima Suites
                  </h3>
                  <p className="text-xs text-[#cfc5b5] mt-1 line-clamp-2">
                    HD Barat, Mehndi, Valima makeups, plus Party Makeup for 6 + 1 Free with Hair Do.
                  </p>
                  <span className="mt-3 text-xs font-semibold text-[#dfba73] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View 8 Makeup Deals</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 3: Facials & Skin Care */}
            <ScrollReveal direction="up" distance={26} delay={0.19} duration={0.6}>
              <div
                onClick={() => onNavigate('facial')}
                className="group relative rounded-3xl overflow-hidden bg-[#111117] border border-[#dfd1b7] dark:border-[#272522] hover:border-[#b58628] dark:hover:border-[#d4af37] cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] flex flex-col h-[400px]"
              >
                <SmoothImage
                  src={LUXURY_IMAGES.facialSpa}
                  alt="Facial & Skin Care at Jaynaan Beauty Saloon"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090c] via-[#09090c]/55 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#dfba73] font-bold">
                    SKIN CARE
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#fbf8f2] mt-1 group-hover:text-[#dfba73] transition-colors">
                    Korean Glass &amp; Hydra
                  </h3>
                  <p className="text-xs text-[#cfc5b5] mt-1 line-clamp-2">
                    Glutathione Brightening, Rice Radiance, and hydro-dermabrasion deep pore therapy.
                  </p>
                  <span className="mt-3 text-xs font-semibold text-[#dfba73] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View Skin Rituals</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 4: Grooming & Waxing */}
            <ScrollReveal direction="up" distance={26} delay={0.26} duration={0.6}>
              <div
                onClick={() => onNavigate('waxing')}
                className="group relative rounded-3xl overflow-hidden bg-[#111117] border border-[#dfd1b7] dark:border-[#272522] hover:border-[#b58628] dark:hover:border-[#d4af37] cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] flex flex-col h-[400px]"
              >
                <SmoothImage
                  src={LUXURY_IMAGES.waxingSkin}
                  alt="Waxing & Grooming at Jaynaan Beauty Saloon"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090c] via-[#09090c]/55 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#dfba73] font-bold">
                    GROOMING SPA
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#fbf8f2] mt-1 group-hover:text-[#dfba73] transition-colors">
                    Rica Wax &amp; Mani-Pedi
                  </h3>
                  <p className="text-xs text-[#cfc5b5] mt-1 line-clamp-2">
                    Full Body Rica &amp; Sugar wax, threading, plus full whitening manicure &amp; pedicure spa.
                  </p>
                  <span className="mt-3 text-xs font-semibold text-[#dfba73] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View Waxing Menu</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. FEATURED SIGNATURE DEALS SECTION WITH HOVER CARDS */}
      <section className="py-20 bg-[#f3ece0] dark:bg-[#0c0c10] relative border-b border-[#dfd1b7] dark:border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={24} duration={0.6}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fdf6e4] dark:bg-[#1f1910] border border-[#c89d3c]/50 dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Special Promotions</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
                  Featured Saloon Deals
                </h2>
                <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light">
                  Hand-picked signature packages offering maximum luxury and unmatched value in Peshawar.
                </p>
              </div>

              <button
                onClick={() => onNavigate('deals')}
                className="px-6 py-3 rounded-full text-xs font-semibold text-[#0d0c0a] bg-gradient-to-r from-[#e7c77c] via-[#d4af37] to-[#b38b2f] hover:brightness-110 transition-all flex items-center gap-2 shadow-[0_2px_15px_rgba(212,175,55,0.25)] self-start md:self-auto cursor-pointer"
              >
                <span>View All Package Deals</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard service={featuredParty} onBook={onOpenBooking} index={0} />
            <DealCard deal={featuredBridal} onBook={onOpenBooking} featured={true} index={1} />
            <ServiceCard service={featuredHair} onBook={onOpenBooking} index={2} />
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE BEFORE & AFTER SLIDER */}
      <BeforeAfterSlider onBookTreatment={(title) => onOpenBooking(title, 'Signature Transformations')} />

      {/* 6. INTERACTIVE BRIDAL & EVENT PACKAGE BUILDER */}
      <PackageBuilder onOpenBooking={onOpenBooking} />

      {/* 7. 30-SECOND BEAUTY & HAIR DIAGNOSTIC QUIZ */}
      <TreatmentFinderQuiz onBookTreatment={(title, cat) => onOpenBooking(title, cat)} />

      {/* 8. CLIENT EXPERIENCES & REVIEWS (Continuous Right-to-Left Animation & Clean Rating Highlight) */}
      <TestimonialsSection />

      {/* 9. SANCTUARY HYGIENE & VIP LOUNGE STANDARDS */}
      <SalonTourHygiene onOpenBooking={() => onOpenBooking()} />

      {/* 10. INSTAGRAM LOOKS & SOCIAL FEED WALL */}
      <InstagramFeedWall />

      {/* 11. COMPREHENSIVE FAQ SECTION */}
      <FaqSection onOpenBooking={onOpenBooking} onNavigate={onNavigate} />
    </div>
  );
};
