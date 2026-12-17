import React, { useState } from 'react';
import {
  Calculator,
  Check,
  Plus,
  Minus,
  MessageCircle,
  Calendar,
  Crown,
  Gift,
  ShieldCheck,
  Tag,
  Clock,
  ArrowRight,
  ArrowLeft,
  Users,
  LayoutGrid,
  ListOrdered,
} from 'lucide-react';
import { SALON_INFO, UNIFIED_PRICES } from '../data/salonData';
import { ScrollReveal } from './ScrollReveal';

import eventBaratSuiteImg from '../assets/images/event_barat_suite_1788255419360.jpg';
import eventValimaGlamImg from '../assets/images/event_valima_glam_1788255444991.jpg';
import eventNikkahSoftImg from '../assets/images/event_nikkah_soft_1788255466983.jpg';
import eventMehndiVibrantImg from '../assets/images/event_mehndi_vibrant_1788255494941.jpg';
import eventPartyLuxuryImg from '../assets/images/event_party_luxury_1788255520328.jpg';
import eventCelebGlamImg from '../assets/images/model_glamour_purple_velvet_1788349476419.jpg';

interface MainServiceOption {
  id: string;
  name: string;
  category: 'bridal' | 'party';
  price: number;
  originalPrice: number;
  badge?: string;
  tagline: string;
  duration: string;
  features: string[];
  image: string;
}

interface AddOnOption {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: 'skin' | 'hair' | 'waxing' | 'nails';
  tag: string;
  duration: string;
  description: string;
}

const MAIN_SERVICES: MainServiceOption[] = [
  {
    id: 'signature-barat',
    name: 'Royal Barat HD Bridal Suite',
    category: 'bridal',
    price: UNIFIED_PRICES.bridalOrValimaSignature,
    originalPrice: 19500,
    badge: 'Most Booked',
    tagline: 'Long-wear HD bridal makeup, royal jewelry & dupatta draping + 1 FREE Party Makeup',
    duration: '3.5 Hours',
    features: ['HD Bridal Makeup Base', '3D Lashes & Contouring', 'Dupatta & Jewelry Setting', 'Private Purdah Suite'],
    image: eventBaratSuiteImg,
  },
  {
    id: 'valima-glamour',
    name: 'Valima / Reception Luminous Glam',
    category: 'bridal',
    price: UNIFIED_PRICES.bridalOrValimaSignature,
    originalPrice: 19500,
    badge: 'Signature Glow',
    tagline: 'Dewy luminous finish with soft defined eyes, bridal hair & 1 FREE Party Makeup',
    duration: '3.5 Hours',
    features: ['Luminous Dewy Base', 'Custom Lip Color & Lashes', 'Sculpted Cheekbones', 'Dupatta Setting Included'],
    image: eventValimaGlamImg,
  },
  {
    id: 'engagement-nikkah',
    name: 'Nikkah & Engagement Soft Radiance',
    category: 'bridal',
    price: UNIFIED_PRICES.engagementMehndiNikkah,
    originalPrice: 13500,
    tagline: 'Soft pastels, delicate shimmer, romantic textured hair & 1 FREE Party Makeup',
    duration: '3.0 Hours',
    features: ['Natural Radiant Finish', 'Subtle Shimmer Eye Glow', 'Romantic Hair Bun/Curls', 'Jewelry Placement'],
    image: eventNikkahSoftImg,
  },
  {
    id: 'mehndi-mayun',
    name: 'Mehndi & Mayun Vibrant Look',
    category: 'bridal',
    price: UNIFIED_PRICES.engagementMehndiNikkah,
    originalPrice: 13500,
    tagline: 'Fresh glowing base, floral jewelry setting, paranda braid & 1 FREE Party Makeup',
    duration: '3.0 Hours',
    features: ['Fresh Glossy Base', 'Floral Jewelry Fixing', 'Paranda / Traditional Braid', 'Vibrant Lip Styling'],
    image: eventMehndiVibrantImg,
  },
  {
    id: 'party-signature',
    name: 'Signature Single Party Makeover',
    category: 'party',
    price: UNIFIED_PRICES.singlePartySignature,
    originalPrice: 4000,
    badge: 'Single Guest',
    tagline: 'Complete party makeover for 1 guest with hair styling (or Rs. 2,999 for 2 with Deal 08)',
    duration: '1.5 Hours',
    features: ['Full Event Makeup Base', 'Lashes & Lip Contour', 'Professional Hair Styling', 'Setting Spray Lock'],
    image: eventPartyLuxuryImg,
  },
  {
    id: 'party-model',
    name: 'Model / Glamour Makeup (Single)',
    category: 'party',
    price: UNIFIED_PRICES.modelGlamourMakeup,
    originalPrice: 4800,
    tagline: 'High-definition cut-crease eye art, sculpting contour & glamour waves for 1 guest',
    duration: '1.5 Hours',
    features: ['Cut-Crease Eye Artistry', 'HD Cream Contouring', 'Glamour Waves', '3D Silk Lashes'],
    image: eventCelebGlamImg,
  },
];

const ADDONS: AddOnOption[] = [
  {
    id: 'addon-korean-facial',
    name: 'Korean Glass Skin Facial',
    price: UNIFIED_PRICES.koreanGlassFacial,
    originalPrice: 3200,
    category: 'skin',
    tag: 'Skin Glow',
    duration: '60 Mins',
    description: 'Dewy glass radiance prep 2-3 days before the event',
  },
  {
    id: 'addon-hydra-facial',
    name: 'Hydra Facial Machine Therapy',
    price: UNIFIED_PRICES.hydraFacialMachine,
    originalPrice: 2800,
    category: 'skin',
    tag: 'Deep Clean',
    duration: '60 Mins',
    description: 'Hydro-dermabrasion blackhead extraction & hydrating serum',
  },
  {
    id: 'addon-protein-hair',
    name: 'Haircut + Protein Treatment + Blow Dry',
    price: UNIFIED_PRICES.haircutProteinBlowdry,
    originalPrice: 2200,
    category: 'hair',
    tag: 'Hair Spa',
    duration: '60 Mins',
    description: 'Deep hair shine therapy, split-end trim & silky blowout',
  },
  {
    id: 'addon-keratin',
    name: 'Keratin / Rebonding (Shoulder Length)',
    price: UNIFIED_PRICES.keratin.shoulder,
    originalPrice: 6500,
    category: 'hair',
    tag: 'Frizz-Free Silk',
    duration: '3.0 Hours',
    description: 'Mirror sleek texture (Mid-Back Rs. 6,499 • Waist Rs. 7,999)',
  },
  {
    id: 'addon-mani-pedi',
    name: 'Whitening Mani & Pedi Spa',
    price: UNIFIED_PRICES.whiteningManiPedi,
    originalPrice: 2200,
    category: 'nails',
    tag: 'Nail Lounge',
    duration: '60 Mins',
    description: 'Dead skin removal, whitening scrub, mask & cuticle care',
  },
  {
    id: 'addon-rica-wax',
    name: 'Full Body Italian Rica Waxing',
    price: UNIFIED_PRICES.fullBodyRicaWax,
    originalPrice: 5200,
    category: 'waxing',
    tag: 'Sensitive Care',
    duration: '90 Mins',
    description: 'Gentle Italian Rica wax (Sugar option Rs. 2,500)',
  },
];

interface PackageBuilderProps {
  onOpenBooking?: (serviceTitle: string, category?: string) => void;
  className?: string;
}

export const PackageBuilder: React.FC<PackageBuilderProps> = ({
  onOpenBooking,
  className = '',
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'step' | 'all'>('step');

  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'bridal' | 'party'>('all');
  const [selectedMain, setSelectedMain] = useState<string>('signature-barat');
  const [guestMakeups, setGuestMakeups] = useState<number>(2);
  const [addonCategoryFilter, setAddonCategoryFilter] = useState<'all' | 'skin' | 'hair' | 'nails' | 'waxing'>('all');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['addon-korean-facial', 'addon-mani-pedi']);

  const currentMain = MAIN_SERVICES.find((m) => m.id === selectedMain) || MAIN_SERVICES[0];
  const guestPriceEach = UNIFIED_PRICES.guestPartyBundleRate; // Rs. 2,500 per guest in bundle
  const regularGuestPrice = UNIFIED_PRICES.singlePartySignature; // Rs. 2,999 standalone single makeover

  const mainPrice = currentMain.price;
  const originalMainPrice = currentMain.originalPrice;
  const guestTotal = guestMakeups * guestPriceEach;
  const originalGuestTotal = guestMakeups * regularGuestPrice;

  const addonsTotal = selectedAddons.reduce((sum, addonId) => {
    const item = ADDONS.find((a) => a.id === addonId);
    return sum + (item ? item.price : 0);
  }, 0);

  const addonsOriginalTotal = selectedAddons.reduce((sum, addonId) => {
    const item = ADDONS.find((a) => a.id === addonId);
    return sum + (item ? item.originalPrice : 0);
  }, 0);

  const finalTotal = mainPrice + guestTotal + addonsTotal;
  const totalOriginal = originalMainPrice + originalGuestTotal + addonsOriginalTotal;
  const totalSavings = Math.max(0, totalOriginal - finalTotal);

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  const getCustomSummaryText = () => {
    const addonNames = selectedAddons
      .map((id) => ADDONS.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join('\n  • ');

    return `*Jaynaan Beauty Saloon — Custom Event Package Quote*
📍 University Town, Peshawar

👑 *1. Primary Look:* ${currentMain.name} (Rs. ${currentMain.price.toLocaleString()})
👥 *2. Family/Guest Makeups:* ${guestMakeups} Guests @ Rs. ${guestPriceEach.toLocaleString()} each (Rs. ${guestTotal.toLocaleString()})
${selectedAddons.length > 0 ? `✨ *3. Pre-Event Spa & Glow:* \n  • ${addonNames}\n  (Add-ons Total: Rs. ${addonsTotal.toLocaleString()})` : ''}

🏷️ *Standard Value:* Rs. ${totalOriginal.toLocaleString()}
💎 *Custom Bundle Price:* *Rs. ${finalTotal.toLocaleString()}*
🎉 *Your Total Savings:* *Rs. ${totalSavings.toLocaleString()}*

Assalamualaikum, please check availability and reserve my appointment.`;
  };

  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(getCustomSummaryText())}`;

  const filteredMainServices = activeCategoryFilter === 'all'
    ? MAIN_SERVICES
    : MAIN_SERVICES.filter((s) => s.category === activeCategoryFilter);

  const filteredAddons = addonCategoryFilter === 'all'
    ? ADDONS
    : ADDONS.filter((a) => a.category === addonCategoryFilter);

  return (
    <section id="custom-package-builder" className={`py-20 sm:py-24 bg-[#faf6ee] dark:bg-[#07070a] border-b border-[#e3d5ba] dark:border-[#1c1b18] relative overflow-hidden ${className}`}>
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-[#d4af37]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-[#d4af37]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up" distance={20}>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbf3e0] dark:bg-[#1b150c] border border-[#c89d3c] dark:border-[#d4af37]/50 text-xs text-[#8f6314] dark:text-[#e5be73] font-semibold mb-3 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              <Calculator className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37]" />
              <span className="uppercase tracking-[0.15em] text-[11px] font-bold">Interactive Event Concierge</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight leading-tight">
              Build Your Custom Event Package
            </h2>

            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2.5 max-w-2xl mx-auto leading-relaxed font-light">
              Select your centerpiece bridal or party look, add family makeovers, and combine pre-event glow treatments with one clear saloon price list.
            </p>
          </div>
        </ScrollReveal>

        {/* Step Progress & View Mode Controls Bar */}
        <ScrollReveal direction="up" distance={15} delay={0.05}>
          <div className="bg-white dark:bg-[#101018] border border-[#dfd1b7] dark:border-[#262436] rounded-2xl p-2.5 sm:p-3 mb-8 shadow-md dark:shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
            {/* 3 Step Interactive Buttons */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 w-full md:w-auto">
              {[
                { step: 1, title: '1. Primary Look', badge: currentMain.name.split(' ')[0] },
                { step: 2, title: '2. Family & Guests', badge: `${guestMakeups} Guests` },
                { step: 3, title: '3. Pre-Event Spa', badge: `${selectedAddons.length} Rituals` },
              ].map((s) => {
                const isActive = viewMode === 'step' && activeStep === s.step;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => {
                      setViewMode('step');
                      setActiveStep(s.step);
                    }}
                    className={`px-2.5 sm:px-4 py-2.5 rounded-xl text-left transition-all duration-300 cursor-pointer flex flex-col justify-center ${
                      isActive
                        ? 'bg-gradient-to-r from-[#fff8e7] to-[#fbf0d4] dark:from-[#2a2012] dark:to-[#1c160c] border border-[#c89d3c] dark:border-[#d4af37] text-[#1f1811] dark:text-white shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                        : 'bg-[#f7f1e5] dark:bg-[#151522] border border-[#dfd1b7] dark:border-[#242232] text-[#5c4c3c] dark:text-[#9c9384] hover:text-[#1f1811] dark:hover:text-white hover:bg-[#efe5d2] dark:hover:bg-[#1a1a2a]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-[#d4af37] text-black' : 'bg-[#e3d5ba] dark:bg-[#29273c] text-[#4a3b2c] dark:text-[#a69c8e]'
                      }`}>
                        {s.step}
                      </span>
                      <span className={`text-[11px] sm:text-xs font-bold truncate ${isActive ? 'text-[#1f1811] dark:text-[#f5ecd2]' : ''}`}>
                        {s.title}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#8f6314] dark:text-[#dfba73] font-medium pl-5 truncate hidden sm:block">
                      {s.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#f7f1e5] dark:bg-[#161624] border border-[#dfd1b7] dark:border-[#272538] shrink-0 self-end md:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('step')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'step'
                    ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                    : 'text-[#5c4c3c] dark:text-[#9c9384] hover:text-[#1f1811] dark:hover:text-white'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>Step-by-Step</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'all'
                    ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                    : 'text-[#5c4c3c] dark:text-[#9c9384] hover:text-[#1f1811] dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Full Blueprint</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Main 2-Column Balanced Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Steps Engine */}
          <div className="lg:col-span-7 space-y-8">
            {/* STEP 1 */}
            {(viewMode === 'all' || activeStep === 1) && (
              <ScrollReveal direction="up" distance={15}>
                <div className="bg-white dark:bg-[#11111a] border border-[#dfd1b7] dark:border-[#262436] rounded-3xl p-5 sm:p-7 shadow-[0_12px_36px_rgba(36,27,18,0.06)] dark:shadow-2xl space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#efe5d2] dark:border-[#211f30]">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f3e7c4] to-[#d4af37] text-black font-extrabold text-xs flex items-center justify-center shadow-md">
                        1
                      </span>
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                          Choose Primary Event Look
                        </h3>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384]">
                          Same verified menu prices across the entire saloon
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 p-1 rounded-xl bg-[#f7f1e5] dark:bg-[#171726] border border-[#dfd1b7] dark:border-[#29273a] self-start sm:self-auto">
                      {[
                        { id: 'all', label: 'All' },
                        { id: 'bridal', label: 'Bridal' },
                        { id: 'party', label: 'Party' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveCategoryFilter(tab.id as 'all' | 'bridal' | 'party')}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            activeCategoryFilter === tab.id
                              ? 'bg-[#d4af37] text-black font-bold'
                              : 'text-[#5c4c3c] dark:text-[#9c9384] hover:text-[#1f1811] dark:hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {filteredMainServices.map((serv) => {
                      const isSelected = selectedMain === serv.id;
                      return (
                        <div
                          key={serv.id}
                          onClick={() => setSelectedMain(serv.id)}
                          className={`relative rounded-2xl p-4 border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                            isSelected
                              ? 'bg-[#fff9ec] dark:bg-[#1c1810] border-[#c89d3c] dark:border-[#d4af37] shadow-[0_0_25px_rgba(212,175,55,0.2)] ring-1 ring-[#d4af37]'
                              : 'bg-[#faf6ee] dark:bg-[#151522] border-[#dfd1b7] dark:border-[#262436] hover:border-[#b58628] dark:hover:border-[#4d4538] hover:bg-[#fbf3e0] dark:hover:bg-[#191928]'
                          }`}
                        >
                          {serv.badge && (
                            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#f3e7c4] to-[#d4af37] text-black font-extrabold text-[8px] uppercase tracking-wider shadow-sm">
                              {serv.badge}
                            </span>
                          )}

                          <div>
                            <div className="flex items-center gap-3 mb-2.5">
                              <img
                                src={serv.image}
                                alt={serv.name}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className={`w-12 h-12 rounded-xl object-cover object-top border shrink-0 transition-transform duration-300 group-hover:scale-105 bg-[#efe7d8] dark:bg-[#1b1b26] ${
                                  isSelected ? 'border-[#d4af37] ring-2 ring-[#d4af37]/40' : 'border-[#d8c7a6] dark:border-[#3b3848]'
                                }`}
                              />
                              <div className="pr-12">
                                <h4 className={`font-serif text-xs sm:text-sm font-bold leading-tight transition-colors ${
                                  isSelected ? 'text-[#1f1811] dark:text-[#f5ecd2]' : 'text-[#2c2217] dark:text-[#eae4d8] group-hover:text-[#1f1811] dark:group-hover:text-white'
                                }`}>
                                  {serv.name}
                                </h4>
                                <span className="text-[10px] text-[#8f6314] dark:text-[#dfba73] font-medium block mt-0.5">
                                  {serv.duration}
                                </span>
                              </div>
                            </div>

                            <p className="text-[10px] text-[#5c4c3c] dark:text-[#9b9283] leading-relaxed line-clamp-2 mb-2">
                              {serv.tagline}
                            </p>
                          </div>

                          <div className="mt-2 pt-2.5 border-t border-[#e3d5ba] dark:border-[#262438] flex items-center justify-between">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-[10px] text-[#8a7966] dark:text-[#6d665b] line-through whitespace-nowrap">
                                Rs. {serv.originalPrice.toLocaleString()}
                              </span>
                              <span className="font-serif text-sm font-bold text-[#8f6314] dark:text-[#dfba73] whitespace-nowrap">
                                Rs. {serv.price.toLocaleString()}
                              </span>
                            </div>

                            <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                              isSelected
                                ? 'bg-[#d4af37] border-[#d4af37] text-black'
                                : 'border-[#b5a387] dark:border-[#4b495c] bg-transparent'
                            }`}>
                              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {viewMode === 'step' && (
                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setActiveStep(2)}
                        className="px-5 py-2.5 rounded-xl bg-[#fbf3e0] hover:bg-[#f5e7c6] dark:bg-[#221c12] dark:hover:bg-[#2d2416] border border-[#c89d3c] dark:border-[#d4af37]/60 text-xs font-bold text-[#5c3d08] dark:text-[#f5ecd2] flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Continue to Family Makeups</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8f6314] dark:text-[#dfba73]" />
                      </button>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            )}

            {/* STEP 2 */}
            {(viewMode === 'all' || activeStep === 2) && (
              <ScrollReveal direction="up" distance={15}>
                <div className="bg-white dark:bg-[#11111a] border border-[#dfd1b7] dark:border-[#262436] rounded-3xl p-5 sm:p-7 shadow-[0_12px_36px_rgba(36,27,18,0.06)] dark:shadow-2xl space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#efe5d2] dark:border-[#211f30]">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f3e7c4] to-[#d4af37] text-black font-extrabold text-xs flex items-center justify-center shadow-md">
                        2
                      </span>
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                          Bridesmaids &amp; Family Makeups
                        </h3>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384]">
                          Add-on guest rate: <strong className="text-[#8f6314] dark:text-[#dfba73]">Rs. {guestPriceEach.toLocaleString()}/guest</strong> (Standalone Rs. {regularGuestPrice.toLocaleString()})
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-[#7a520c] dark:text-[#dfba73] bg-[#fbf3e0] dark:bg-[#221c13] px-3 py-1 rounded-full border border-[#c89d3c]/60 dark:border-[#d4af37]/30 self-start sm:self-auto whitespace-nowrap">
                      Save Rs. {(regularGuestPrice - guestPriceEach).toLocaleString()} / Person
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-[#faf6ee] dark:bg-[#161624] border border-[#dfd1b7] dark:border-[#2b293d] space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1f1811] dark:text-[#f5ecd2]">
                          <Users className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                          <span>Number of family / guest makeups:</span>
                        </div>
                        <p className="text-[11px] text-[#5c4c3c] dark:text-[#958c7d]">
                          Full face party glam + hair styling (curls/blowout) + lashes.
                        </p>
                      </div>

                      <div className="flex items-center gap-3 bg-white dark:bg-[#1d1d2e] border border-[#d8c7a6] dark:border-[#34324a] rounded-2xl p-1.5 self-start sm:self-auto shadow-inner">
                        <button
                          type="button"
                          onClick={() => setGuestMakeups(Math.max(0, guestMakeups - 1))}
                          disabled={guestMakeups === 0}
                          className="w-8 h-8 rounded-xl bg-[#f3ece0] hover:bg-[#e5d6ba] dark:bg-[#28273d] dark:hover:bg-[#383654] disabled:opacity-35 disabled:cursor-not-allowed text-[#1f1811] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Decrease guests"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>

                        <span className="font-serif text-base font-bold text-[#8f6314] dark:text-[#dfba73] min-w-[28px] text-center">
                          {guestMakeups}
                        </span>

                        <button
                          type="button"
                          onClick={() => setGuestMakeups(Math.min(15, guestMakeups + 1))}
                          className="w-8 h-8 rounded-xl bg-[#f3ece0] hover:bg-[#e5d6ba] dark:bg-[#28273d] dark:hover:bg-[#383654] text-[#1f1811] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Increase guests"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#e3d5ba] dark:border-[#262438]">
                      <span className="text-[10px] font-semibold text-[#6d5c4b] dark:text-[#8e8577] mr-1">Quick Select:</span>
                      {[0, 1, 2, 3, 4, 6].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setGuestMakeups(num)}
                          className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            guestMakeups === num
                              ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                              : 'bg-white dark:bg-[#1e1e2f] text-[#4a3b2c] dark:text-[#a89e90] hover:text-[#1f1811] dark:hover:text-white border border-[#d8c7a6] dark:border-[#2e2c40]'
                          }`}
                        >
                          {num === 0 ? 'Primary Only' : `${num} Guests`}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 rounded-xl bg-white dark:bg-[#12121e] border border-[#dfd1b7] dark:border-[#272538] flex items-center justify-between text-xs">
                      <span className="text-[#5c4c3c] dark:text-[#a69c8e]">
                        {guestMakeups > 0
                          ? `${guestMakeups}x Family Makeovers Subtotal:`
                          : 'No guest makeups selected.'}
                      </span>
                      <div className="flex items-baseline gap-2">
                        {guestMakeups > 0 && (
                          <span className="text-[10px] text-[#8a7966] dark:text-[#6d665b] line-through whitespace-nowrap">
                            Rs. {originalGuestTotal.toLocaleString()}
                          </span>
                        )}
                        <span className="font-bold font-serif text-sm text-[#1f1811] dark:text-[#f5ecd2] whitespace-nowrap">
                          Rs. {guestTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {viewMode === 'step' && (
                    <div className="pt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveStep(1)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5c4c3c] dark:text-[#a69c8e] hover:text-[#1f1811] dark:hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveStep(3)}
                        className="px-5 py-2.5 rounded-xl bg-[#fbf3e0] hover:bg-[#f5e7c6] dark:bg-[#221c12] dark:hover:bg-[#2d2416] border border-[#c89d3c] dark:border-[#d4af37]/60 text-xs font-bold text-[#5c3d08] dark:text-[#f5ecd2] flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Continue to Pre-Event Spa</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8f6314] dark:text-[#dfba73]" />
                      </button>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            )}

            {/* STEP 3 */}
            {(viewMode === 'all' || activeStep === 3) && (
              <ScrollReveal direction="up" distance={15}>
                <div className="bg-white dark:bg-[#11111a] border border-[#dfd1b7] dark:border-[#262436] rounded-3xl p-5 sm:p-7 shadow-[0_12px_36px_rgba(36,27,18,0.06)] dark:shadow-2xl space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#efe5d2] dark:border-[#211f30]">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f3e7c4] to-[#d4af37] text-black font-extrabold text-xs flex items-center justify-center shadow-md">
                        3
                      </span>
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                          Pre-Wedding Glow &amp; Spa Rituals
                        </h3>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384]">
                          Recommended 2–4 days prior for maximum glow
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#f7f1e5] dark:bg-[#171726] border border-[#dfd1b7] dark:border-[#29273a] self-start sm:self-auto">
                      {[
                        { id: 'all', label: 'All' },
                        { id: 'skin', label: 'Skin' },
                        { id: 'hair', label: 'Hair' },
                        { id: 'nails', label: 'Nails' },
                        { id: 'waxing', label: 'Waxing' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setAddonCategoryFilter(tab.id as 'all' | 'skin' | 'hair' | 'nails' | 'waxing')}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                            addonCategoryFilter === tab.id
                              ? 'bg-[#d4af37] text-black font-bold'
                              : 'text-[#5c4c3c] dark:text-[#9c9384] hover:text-[#1f1811] dark:hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredAddons.map((addon) => {
                      const isChecked = selectedAddons.includes(addon.id);
                      return (
                        <div
                          key={addon.id}
                          onClick={() => toggleAddon(addon.id)}
                          className={`p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                            isChecked
                              ? 'bg-[#fff9ec] dark:bg-[#1c1810] border-[#c89d3c] dark:border-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.16)] ring-1 ring-[#d4af37]/60'
                              : 'bg-[#faf6ee] dark:bg-[#141420] border-[#dfd1b7] dark:border-[#252335] hover:border-[#b58628] dark:hover:border-[#3d3848] hover:bg-[#fbf3e0] dark:hover:bg-[#181827]'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-[8px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-md bg-[#fbf3e0] dark:bg-[#221c13] text-[#8f6314] dark:text-[#dfba73] border border-[#c89d3c]/40 dark:border-[#d4af37]/20">
                                {addon.tag}
                              </span>

                              <div className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                                isChecked
                                  ? 'bg-[#d4af37] border-[#d4af37] text-black'
                                  : 'border-[#b5a387] dark:border-[#4e4c5e] bg-transparent'
                              }`}>
                                {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                              </div>
                            </div>

                            <h4 className={`font-serif text-xs font-bold mt-2 transition-colors ${
                              isChecked ? 'text-[#1f1811] dark:text-[#f5ecd2]' : 'text-[#2c2217] dark:text-[#ded6c9] group-hover:text-[#1f1811] dark:group-hover:text-white'
                            }`}>
                              {addon.name}
                            </h4>

                            <p className="text-[10px] text-[#5c4c3c] dark:text-[#8e8577] mt-0.5 leading-relaxed line-clamp-1">
                              {addon.description}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-[#e3d5ba] dark:border-[#232133] flex items-center justify-between">
                            <div className="flex items-center gap-1 text-[9px] text-[#6d5c4b] dark:text-[#7d7568]">
                              <Clock className="w-2.5 h-2.5 text-[#8f6314] dark:text-[#dfba73]" />
                              <span>{addon.duration}</span>
                            </div>

                            <div className="flex items-baseline gap-1">
                              <span className="text-[9px] text-[#8a7966] dark:text-[#6d665b] line-through whitespace-nowrap">
                                Rs. {addon.originalPrice.toLocaleString()}
                              </span>
                              <span className="font-serif text-xs font-bold text-[#8f6314] dark:text-[#dfba73] whitespace-nowrap">
                                + Rs. {addon.price.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {viewMode === 'step' && (
                    <div className="pt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveStep(2)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5c4c3c] dark:text-[#a69c8e] hover:text-[#1f1811] dark:hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Guests</span>
                      </button>

                      <span className="text-[11px] text-[#8f6314] dark:text-[#dfba73] font-medium">
                        ✓ Ready for booking
                      </span>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Right Column: Sticky Quote Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <ScrollReveal direction="left" distance={20} delay={0.1}>
              <div className="relative bg-gradient-to-b from-[#fffdf8] via-white to-[#fbf5e6] dark:from-[#1b150d] dark:via-[#12121b] dark:to-[#12121b] border-2 border-[#c89d3c] dark:border-[#d4af37] rounded-3xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(36,27,18,0.12)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.85)] space-y-5 overflow-hidden">
                <div className="absolute -top-28 -right-28 w-56 h-56 bg-[#d4af37]/20 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-[#e5d7be] dark:border-[#352c1e] pb-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#8f6314] dark:text-[#dfba73] block">
                      VIP Quote Estimate
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2] mt-0.5">
                      Your Event Package
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-[#fbf3e0] dark:bg-gradient-to-br dark:from-[#2c2214] dark:to-[#1b150c] border border-[#c89d3c] dark:border-[#d4af37]/60 flex items-center justify-center text-[#8f6314] dark:text-[#dfba73] shadow-sm dark:shadow-md">
                    <Crown className="w-5 h-5" />
                  </div>
                </div>

                {/* Itemized Breakdown List */}
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center text-[#3b2e21] dark:text-[#dcd2c2] gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={currentMain.image}
                        alt={currentMain.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-lg object-cover object-top border border-[#d4af37]/50 shrink-0"
                      />
                      <div className="truncate">
                        <span className="font-bold text-[#1f1811] dark:text-[#f5ecd2] block text-xs truncate">{currentMain.name}</span>
                        <span className="text-[10px] text-[#6d5c4b] dark:text-[#8e8577]">Primary Makeover ({currentMain.duration})</span>
                      </div>
                    </div>
                    <span className="font-bold text-[#1f1811] dark:text-white font-serif text-sm shrink-0 whitespace-nowrap">
                      Rs. {currentMain.price.toLocaleString()}
                    </span>
                  </div>

                  {guestMakeups > 0 && (
                    <div className="flex justify-between items-start text-[#3b2e21] dark:text-[#dcd2c2] pt-2 border-t border-[#efe5d2] dark:border-[#262118]">
                      <div className="pr-3">
                        <span className="font-medium text-[#1f1811] dark:text-[#f5ecd2] block">{guestMakeups}x Family Party Makeovers</span>
                        <span className="text-[10px] text-[#6d5c4b] dark:text-[#8e8577]">Hair styling &amp; lashes included</span>
                      </div>
                      <span className="font-bold text-[#1f1811] dark:text-white font-serif text-sm shrink-0 whitespace-nowrap">
                        Rs. {guestTotal.toLocaleString()}
                      </span>
                    </div>
                  )}

                  {selectedAddons.length > 0 && (
                    <div className="pt-2 border-t border-[#efe5d2] dark:border-[#262118] space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-bold text-[#8f6314] dark:text-[#dfba73]">
                        <span>Pre-Event Rituals ({selectedAddons.length})</span>
                        <span>Menu Rate</span>
                      </div>
                      {selectedAddons.map((id) => {
                        const addon = ADDONS.find((a) => a.id === id);
                        if (!addon) return null;
                        return (
                          <div key={id} className="flex justify-between items-center text-[#4a3b2c] dark:text-[#b8ada0] text-[11px]">
                            <span className="truncate pr-2">• {addon.name}</span>
                            <span className="shrink-0 text-[#1f1811] dark:text-[#f5ecd2] font-medium font-serif whitespace-nowrap">
                              Rs. {addon.price.toLocaleString()}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {totalSavings > 0 && (
                  <div className="p-3 rounded-2xl bg-[#fbf3e0] dark:bg-gradient-to-r dark:from-[#2e1f10] dark:to-[#1c150c] border border-[#d4af37]/60 flex items-center justify-between text-xs shadow-inner">
                    <div className="flex items-center gap-2 text-[#8f6314] dark:text-[#dfba73]">
                      <Tag className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-bold text-[#5c3d08] dark:text-[#f5ecd2]">Package Savings</span>
                    </div>
                    <span className="font-extrabold text-[#5c3d08] dark:text-[#f5ecd2] font-serif text-sm whitespace-nowrap">
                      Save Rs. {totalSavings.toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="p-3 rounded-xl bg-[#f7f1e5] dark:bg-[#161624] border border-[#dfd1b7] dark:border-[#2a283c] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#8f6314] dark:text-[#dfba73]">
                    <Gift className="w-3.5 h-3.5" />
                    <span>Included Complimentary Saloon Care:</span>
                  </div>
                  <p className="text-[10px] text-[#5c4c3c] dark:text-[#9c9384] leading-relaxed">
                    ✓ Private Purdah Bridal Suite ✓ Peshawari Cardamom Kahwa ✓ Jewelry &amp; dupatta pinning.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e3d5ba] dark:border-[#362d1f] flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#6d5c4b] dark:text-[#8e8577] block font-bold">
                      Estimated Total
                    </span>
                    <span className="text-[11px] text-[#8a7966] dark:text-[#6d665b] line-through block mt-0.5 font-medium whitespace-nowrap">
                      Rs. {totalOriginal.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-3xl font-extrabold text-[#1f1811] dark:text-[#fbf8f2] tracking-tight whitespace-nowrap">
                      Rs. {finalTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-[0_4px_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Package to WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking &&
                      onOpenBooking(
                        `Custom Package: ${currentMain.name} + ${guestMakeups} Guests (${selectedAddons.length} Rituals) - Rs. ${finalTotal.toLocaleString()}`,
                        'Makeup & Bridal'
                      )
                    }
                    className="w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-wider text-[#5c3d08] dark:text-[#f5ecd2] bg-[#fbf3e0] hover:bg-[#f5e7c6] dark:bg-[#1a1724] dark:hover:bg-[#252233] border border-[#c89d3c] dark:border-[#d4af37]/40 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#8f6314] dark:text-[#dfba73]" />
                    <span>Reserve in Saloon Calendar</span>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-1 text-[9px] text-[#6d5c4b] dark:text-[#7d7568] pt-0.5">
                  <ShieldCheck className="w-3 h-3 text-[#8f6314] dark:text-[#dfba73]" />
                  <span>Transparent Pricing • Peshawar University Town</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
