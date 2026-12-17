import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Sparkles,
  ArrowLeftRight,
  CheckCircle2,
  Calendar,
  Clock,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { SmoothImage } from './SmoothImage';

import keratinBeforeImg from '../assets/images/keratin_hair_before_1788252312456.jpg';
import keratinAfterImg from '../assets/images/keratin_hair_after_1788252329113.jpg';
import glassSkinBeforeImg from '../assets/images/glass_skin_before_1788252344072.jpg';
import glassSkinAfterImg from '../assets/images/glass_skin_after_1788252369187.jpg';
import bridalBeforePortraitImg from '../assets/images/bridal_before_portrait_1797333614390.jpg';
import bridalAfterPortraitImg from '../assets/images/bridal_after_portrait_1797333614814.jpg';
import balayageBeforeImg from '../assets/images/balayage_before_1788252421928.jpg';
import balayageAfterImg from '../assets/images/balayage_after_1788252438310.jpg';

export interface TransformationItem {
  id: string;
  category: 'hair' | 'skin' | 'bridal';
  title: string;
  subtitle: string;
  beforeImg: string;
  afterImg: string;
  imagePosition?: string;
  beforeLabel: string;
  afterLabel: string;
  treatmentUsed: string;
  duration: string;
  results: string[];
}

const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'transform-keratin',
    category: 'hair',
    title: 'Italian Keratin & Nanoplastia Therapy',
    subtitle: 'From frizzy, porous unmanageable hair to high-gloss, smooth silk texture.',
    beforeImg: keratinBeforeImg,
    afterImg: keratinAfterImg,
    imagePosition: 'object-center',
    beforeLabel: 'BEFORE: Frizzy & Porous',
    afterLabel: 'AFTER: Keratin Mirror Silk',
    treatmentUsed: 'Keratin / Rebonding / Extenso',
    duration: '2.5 – 3.0 Hours Session',
    results: [
      'Long-Lasting Frizz Control & Humidity Protection',
      'High-Gloss Mirror Light Reflection',
      'Months of Smooth, Manageable Styling',
    ],
  },
  {
    id: 'transform-glass-skin',
    category: 'skin',
    title: 'Korean Glass Skin & Hydra Dermabrasion',
    subtitle: 'From dull, congested skin to intensely hydrated, radiant glass clarity.',
    beforeImg: glassSkinBeforeImg,
    afterImg: glassSkinAfterImg,
    imagePosition: 'object-face-top',
    beforeLabel: 'BEFORE: Blemishes & Dullness',
    afterLabel: 'AFTER: Dewy Glass Radiance',
    treatmentUsed: 'Korean Glass Skin Facial',
    duration: '60 Mins Deep Session',
    results: [
      'Gentle Deep Pore Decongestion & Blackhead Extraction',
      'Triple Hyaluronic Moisture Hydration',
      'Zero Downtime — Event Ready Natural Glow',
    ],
  },
  {
    id: 'transform-bridal',
    category: 'bridal',
    title: 'Barat Royal HD Bridal Transformation',
    subtitle: 'Long-wear luminous HD bridal makeup with traditional gold jewelry & crimson dupatta draping.',
    beforeImg: bridalBeforePortraitImg,
    afterImg: bridalAfterPortraitImg,
    imagePosition: 'object-face-top',
    beforeLabel: 'BEFORE: Natural Bare Skin',
    afterLabel: 'AFTER: Royal HD Bridal Glam',
    treatmentUsed: 'Bridal OR Valima Signature Makeup',
    duration: '3.5 Hours Private Suite',
    results: [
      'Long-Lasting Sweat-Resistant HD Bridal Base',
      '3D Soft Silk Lashes & Defined Eye Artistry',
      'Complete Dupatta & Kundan Jewelry Setting',
    ],
  },
  {
    id: 'transform-balayage',
    category: 'hair',
    title: 'Dimensional Caramel Balayage & Gloss Toner',
    subtitle: 'Seamless hand-painted blended tones that enrich hair depth without harsh regrowth lines.',
    beforeImg: balayageBeforeImg,
    afterImg: balayageAfterImg,
    imagePosition: 'object-center',
    beforeLabel: 'BEFORE: Flat Monotone Hair',
    afterLabel: 'AFTER: Dimensional Balayage',
    treatmentUsed: 'Highlights / Lowlights / Balayage / Fashion Dye',
    duration: '3.0 Hours Session',
    results: [
      'Multi-Tonal Caramel & Honey Blending',
      'Soft Natural Transition Without Root Harshness',
      'Nourishing Post-Color Bond Care & Gloss',
    ],
  },
];

interface BeforeAfterSliderProps {
  initialCategory?: 'all' | 'hair' | 'skin' | 'bridal';
  onBookTreatment?: (title: string) => void;
  className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  initialCategory = 'all',
  onBookTreatment,
  className = '',
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hair' | 'skin' | 'bridal'>(initialCategory);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
    setActiveIndex(0);
    setSliderPosition(50);
  }, [initialCategory]);

  const filtered = activeCategory === 'all'
    ? TRANSFORMATIONS
    : TRANSFORMATIONS.filter((t) => t.category === activeCategory);

  const current = filtered[activeIndex] || filtered[0] || TRANSFORMATIONS[0];

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleGlobalPointerMove = (e: PointerEvent | MouseEvent | TouchEvent) => {
      let clientX = 0;
      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
      } else if ('clientX' in e) {
        clientX = (e as MouseEvent).clientX;
      }
      updatePosition(clientX);
    };

    const handleGlobalPointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handleGlobalPointerMove);
    window.addEventListener('pointerup', handleGlobalPointerUp);
    window.addEventListener('touchmove', handleGlobalPointerMove);
    window.addEventListener('touchend', handleGlobalPointerUp);
    window.addEventListener('mouseup', handleGlobalPointerUp);

    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
      window.removeEventListener('touchmove', handleGlobalPointerMove);
      window.removeEventListener('touchend', handleGlobalPointerUp);
      window.removeEventListener('mouseup', handleGlobalPointerUp);
    };
  }, [isDragging, updatePosition]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  const isAfterOnlyActive = sliderPosition <= 5;
  const isBeforeOnlyActive = sliderPosition >= 95;
  const isSplitActive = !isAfterOnlyActive && !isBeforeOnlyActive;

  return (
    <section id="before-after-transformations" className={`py-20 bg-[#f3ece0] dark:bg-[#08080c] border-b border-[#e3d5ba] dark:border-[#1c1b18] ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={20}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbf3e0] dark:bg-[#1e170d] border border-[#c89d3c] dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium mb-3 shadow-[0_0_15px_rgba(212,175,55,0.12)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wider text-[11px] font-bold">Real Transformations &amp; Artistry</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              Interactive Before &amp; After
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2.5 max-w-2xl mx-auto leading-relaxed">
              Drag the interactive slider horizontally to compare real transformations crafted by our artists and stylists at Jaynaan Beauty Saloon, Peshawar.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Tabs — Wraps cleanly across desktop, tablet, and mobile with zero horizontal cutoff */}
        <ScrollReveal direction="up" distance={15} delay={0.05} className="flex justify-center mb-8">
          <div className="p-1.5 rounded-2xl bg-white dark:bg-[#12121a] border border-[#dfd1b7] dark:border-[#262432] inline-flex flex-wrap justify-center gap-1.5 shadow-sm dark:shadow-inner max-w-full">
            {[
              { id: 'all', label: 'All Transformations' },
              { id: 'hair', label: 'Hair & Keratin' },
              { id: 'skin', label: 'Korean Glass Skin' },
              { id: 'bridal', label: 'Bridal Makeovers' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.id as 'all' | 'hair' | 'skin' | 'bridal');
                  setActiveIndex(0);
                  setSliderPosition(50);
                }}
                className={`px-3.5 sm:px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] text-black shadow-[0_2px_12px_rgba(212,175,55,0.3)]'
                    : 'text-[#5c4c3c] dark:text-[#a89e90] hover:text-[#1f1811] dark:hover:text-white hover:bg-[#f7f1e5] dark:hover:bg-[#1c1c28]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Main Interactive Showcase Card */}
        <ScrollReveal direction="up" distance={20} delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white dark:bg-[#111118] border border-[#dfd1b7] dark:border-[#262432] rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_18px_45px_rgba(36,27,18,0.08)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
            {/* Left Interactive Image Slider Frame */}
            <div className="lg:col-span-7 space-y-4">
              <div
                ref={containerRef}
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                className="relative h-[340px] sm:h-[440px] md:h-[490px] rounded-2xl overflow-hidden cursor-ew-resize select-none border-2 border-[#d4af37]/55 dark:border-[#332e24] shadow-xl dark:shadow-2xl bg-[#efe7d8] dark:bg-[#15151e] touch-none focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              >
                {/* AFTER Image (Full Layer at back) */}
                <SmoothImage
                  src={current.afterImg}
                  alt={`After: ${current.title}`}
                  wrapperClassName="absolute inset-0 w-full h-full pointer-events-none select-none"
                  className={`w-full h-full object-cover ${current.imagePosition || 'object-center'} pointer-events-none select-none`}
                  loading="lazy"
                />
                <div
                  className={`absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-black/85 border border-[#d4af37] text-[10px] sm:text-[11px] font-extrabold text-[#dfba73] backdrop-blur-md shadow-lg flex items-center gap-1.5 pointer-events-none transition-opacity duration-200 ${
                    sliderPosition >= 88 ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-[#d4af37]" />
                  <span>{current.afterLabel}</span>
                </div>

                {/* BEFORE Image (Top Layer cleanly wiped via clipPath) */}
                <div
                  className="absolute inset-0 w-full h-full pointer-events-none select-none"
                  style={{
                    clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                    WebkitClipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                  }}
                >
                  <SmoothImage
                    src={current.beforeImg}
                    alt={`Before: ${current.title}`}
                    wrapperClassName="w-full h-full pointer-events-none select-none"
                    className={`w-full h-full object-cover ${current.imagePosition || 'object-center'} pointer-events-none select-none`}
                    loading="lazy"
                  />
                  <div
                    className={`absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-black/85 border border-white/30 text-[10px] sm:text-[11px] font-extrabold text-[#e5ded3] backdrop-blur-md shadow-lg pointer-events-none transition-opacity duration-200 ${
                      sliderPosition <= 12 ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    {current.beforeLabel}
                  </div>
                </div>

                {/* Vertical Gold Divider Line (hidden cleanly at extreme 0% / 100% edges except handle) */}
                <div
                  className="absolute inset-y-0 z-20 w-0.5 bg-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,1)] pointer-events-none transition-all duration-75"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#f8f1dc] via-[#d4af37] to-[#99731d] text-black flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.9)] border-2 border-black">
                    <ArrowLeftRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>

                {/* Bottom Instruction Bar */}
                <div className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-black/85 border border-white/20 text-[11px] text-[#ded6c9] backdrop-blur-md items-center gap-2 shadow-lg pointer-events-none whitespace-nowrap">
                  <Sliders className="w-3.5 h-3.5 text-[#dfba73]" />
                  <span className="font-medium">Drag handle or slide left / right to compare</span>
                </div>
              </div>

              {/* Quick Preset Buttons & Selectors */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                {/* Thumbnails list */}
                <div className="flex flex-wrap items-center gap-2">
                  {filtered.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setSliderPosition(50);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        activeIndex === idx
                          ? 'bg-[#fbf3e0] dark:bg-[#221b10] border border-[#b58628] dark:border-[#d4af37] text-[#1f1811] dark:text-[#f5ecd2] shadow-sm'
                          : 'bg-[#f7f1e5] dark:bg-[#151522] border border-[#dfd1b7] dark:border-[#252332] text-[#5c4c3c] dark:text-[#8e8577] hover:text-[#1f1811] dark:hover:text-white'
                      }`}
                    >
                      {item.title.split('&')[0].trim()}
                    </button>
                  ))}
                </div>

                {/* 0% / 50% / 100% Quick Split buttons with exact active highlight */}
                <div className="inline-flex items-center gap-1 bg-[#f7f1e5] dark:bg-[#151522] border border-[#dfd1b7] dark:border-[#252332] p-1 rounded-xl text-[11px] self-start sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => setSliderPosition(0)}
                    className={`px-2.5 py-1 rounded-lg transition-all duration-200 cursor-pointer ${
                      isAfterOnlyActive
                        ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                        : 'text-[#5c4c3c] dark:text-[#a69c8e] hover:text-[#1f1811] dark:hover:text-white hover:bg-white/70 dark:hover:bg-[#262436]'
                    }`}
                  >
                    After Only
                  </button>
                  <button
                    type="button"
                    onClick={() => setSliderPosition(50)}
                    className={`px-2.5 py-1 rounded-lg transition-all duration-200 cursor-pointer ${
                      isSplitActive
                        ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                        : 'text-[#5c4c3c] dark:text-[#a69c8e] hover:text-[#1f1811] dark:hover:text-white hover:bg-white/70 dark:hover:bg-[#262436]'
                    }`}
                  >
                    50/50
                  </button>
                  <button
                    type="button"
                    onClick={() => setSliderPosition(100)}
                    className={`px-2.5 py-1 rounded-lg transition-all duration-200 cursor-pointer ${
                      isBeforeOnlyActive
                        ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                        : 'text-[#5c4c3c] dark:text-[#a69c8e] hover:text-[#1f1811] dark:hover:text-white hover:bg-white/70 dark:hover:bg-[#262436]'
                    }`}
                  >
                    Before Only
                  </button>
                </div>
              </div>
            </div>

            {/* Right Information & Booking Card */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#8f6314] dark:text-[#dfba73] mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Saloon Transformation Spotlight</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2] leading-tight">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4a3b2c] dark:text-[#b0a595] mt-2 leading-relaxed font-light">
                  {current.subtitle}
                </p>
              </div>

              {/* Treatment Protocol Spec */}
              <div className="p-4 rounded-2xl bg-[#f7f1e5] dark:bg-[#161623] border border-[#e3d5ba] dark:border-[#292738] space-y-3 shadow-inner">
                <div className="flex justify-between items-start text-xs">
                  <span className="text-[#6d5c4b] dark:text-[#8e8577]">Service Featured:</span>
                  <span className="font-bold text-[#1f1811] dark:text-[#f5ecd2] text-right pl-4">{current.treatmentUsed}</span>
                </div>
                <div className="flex justify-between items-center text-xs pt-2 border-t border-[#e3d5ba] dark:border-[#232130]">
                  <div className="flex items-center gap-1 text-[#6d5c4b] dark:text-[#8e8577]">
                    <Clock className="w-3.5 h-3.5 text-[#966917] dark:text-[#dfba73]" />
                    <span>Average Session:</span>
                  </div>
                  <span className="font-bold text-[#8f6314] dark:text-[#dfba73]">{current.duration}</span>
                </div>
              </div>

              {/* Transformation Highlights */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1f1811] dark:text-[#e8e2d5] block">
                  Key Transformation Highlights:
                </span>
                <div className="space-y-2">
                  {current.results.map((res, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#3b2e21] dark:text-[#cfc5b5]">
                      <CheckCircle2 className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                      <span className="leading-snug">{res}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking CTA Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onBookTreatment && onBookTreatment(current.treatmentUsed)}
                  className="w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-[0_4px_20px_rgba(212,175,55,0.35)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Exact Transformation</span>
                </button>
                <p className="text-[10px] text-center text-[#6d5c4b] dark:text-[#7d7568] mt-2">
                  *Complimentary hair and skin consultation included with all appointments.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
