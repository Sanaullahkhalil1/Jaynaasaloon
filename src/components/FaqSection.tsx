import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import { SALON_INFO, UNIFIED_PRICES } from '../data/salonData';
import { ScrollReveal } from './ScrollReveal';
import {
  HelpCircle,
  ChevronDown,
  Calendar,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';

interface FaqSectionProps {
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
  onNavigate?: (page: PageId) => void;
}

interface FaqItem {
  id: string;
  question: string;
  category: 'Bridal' | 'Hair' | 'Skin & Hygiene' | 'Booking & Timings';
  answer: string;
  highlights?: string[];
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Booking & Timings',
    question: 'Where is Jaynaan Beauty Saloon located and what are your opening hours?',
    answer: `We are centrally located at ${SALON_INFO.address}. We are open 7 days a week (Monday to Sunday) from 11:00 AM to 8:00 PM.`,
    highlights: ['Iqra Chowk, University Town', 'Open 7 Days (11 AM – 8 PM)', 'Private Purdah Ambience'],
  },
  {
    id: 'faq-2',
    category: 'Bridal',
    question: 'How far in advance should I book my Barat or Valima bridal package?',
    answer:
      'We recommend booking your bridal appointments at least 2 to 4 weeks in advance during peak wedding seasons in Peshawar to reserve your preferred artist and dedicated bridal room. However, we also accommodate urgent and custom dates based on slot availability.',
    highlights: ['Includes jewelry setting & dupatta draping', 'Pre-bridal skin glow consultation included', 'Private bridal dressing rooms'],
  },
  {
    id: 'faq-3',
    category: 'Hair',
    question: 'What is the difference between Keratin Smoothing and Hair Botox / Nanoplastia?',
    answer: `Keratin Smoothing (from Rs. ${UNIFIED_PRICES.keratin.shoulder.toLocaleString()}) tames curls, reduces frizz, and boosts shine for months. Hair Botox / Nanoplastia (from Rs. ${UNIFIED_PRICES.hairBotoxNanoplastia.shoulder.toLocaleString()}) uses nourishing amino acids to repair dry or color-treated strands while leaving hair soft and silky.`,
    highlights: ['Formaldehyde-safe formulas', 'Length-based transparent pricing', `Revamp Haircut + Protein deal at Rs. ${UNIFIED_PRICES.haircutProteinBlowdry.toLocaleString()}`],
  },
  {
    id: 'faq-4',
    category: 'Skin & Hygiene',
    question: 'What hygiene standards do you follow for facials, waxing, and tools?',
    answer:
      'Hygiene comes first at Jaynaan Beauty Saloon. Metallic cuticle and facial tools are thoroughly cleaned and disinfected between clients, we use single-use disposable waxing strips and wooden applicators, sealed skincare serums, and fresh saloon linens for every visitor.',
    highlights: ['Single-use waxing strips & spatulas', 'Trusted Rica & Korean skincare lines', 'Clean AC private treatment rooms'],
  },
  {
    id: 'faq-5',
    category: 'Bridal',
    question: 'Do you offer group party makeup deals for family and bridesmaids?',
    answer: `Yes! Our popular group package is the "Party Makeup Package for 6 + 1 Free with Hair Do" at Rs. ${UNIFIED_PRICES.partySixPlusOne.toLocaleString()}, giving 7 complete party makeovers with hair styling. For smaller groups, we also offer a 2-guest Special Party Promo (1 + 1 Free) at Rs. ${UNIFIED_PRICES.specialPartyPromoOnePlusOne.toLocaleString()}.`,
    highlights: ['7 Party Makeups Total (6 + 1 Free)', 'Custom hair styling & lashes included', 'Coordinated group timing for weddings'],
  },
  {
    id: 'faq-6',
    category: 'Skin & Hygiene',
    question: 'What is included in the Korean Glass Skin & Hydra Facial treatments?',
    answer:
      `Our Korean Glass Skin Facial (Rs. ${UNIFIED_PRICES.koreanGlassFacial.toLocaleString()}) combines deep gentle cleansing, scrubbing, triple action exfoliation, relaxing facial massage, and a hydrating peel-off mask. Our Hydra Facial Machine Therapy (Rs. ${UNIFIED_PRICES.hydraFacialMachine.toLocaleString()}) adds gentle vacuum blackhead extraction and serum infusion.`,
    highlights: ['Instant hydration & refreshed glow', 'Hydro-dermabrasion suction', 'Soothing pore tightening finish'],
  },
  {
    id: 'faq-7',
    category: 'Booking & Timings',
    question: 'How can I confirm my appointment or check last-minute slot timings?',
    answer:
      'You can request a booking through our online Appointment form, message us directly on WhatsApp at +92 309 2187036, or call 0309 2187036. For 3+ hour bridal packages, the latest afternoon start slot is 4:00 PM so we can complete your look comfortably before closing at 8:00 PM.',
    highlights: ['Prompt WhatsApp confirmation', 'Last bridal slot: 4:00 PM (closes 8 PM)', 'Custom family package quotes available'],
  },
];

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenBooking }) => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Bridal', 'Hair', 'Skin & Hygiene', 'Booking & Timings'];

  const filteredFaqs =
    selectedCategory === 'All'
      ? FAQ_DATA
      : FAQ_DATA.filter((item) => item.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq-section" className="py-20 bg-[#f3ece0] dark:bg-[#09090d] border-t border-[#e3d5ba] dark:border-[#1e1c18] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d4af37]/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="up" distance={24} duration={0.6}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fbf3e0] dark:bg-[#18140e] border border-[#c89d3c] dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-semibold mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Got Questions? We Have Answers</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#b0a696] font-light mt-3 leading-relaxed">
              Everything you need to know about our services, bridal bookings, hair treatments, and hygiene practices at Jaynaan Beauty Saloon Peshawar.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-[#e7c77c] via-[#d4af37] to-[#b38b2f] text-[#0d0c0a] font-bold shadow-md'
                      : 'bg-white dark:bg-[#15151e] border border-[#dfd1b7] dark:border-[#2b2820] text-[#4a3b2c] dark:text-[#c9bfb0] hover:text-[#1f1811] dark:hover:text-[#f3e7c4] hover:border-[#b58628] dark:hover:border-[#d4af37]/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Smooth Animated FAQ Accordion List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openId === faq.id;

            return (
              <ScrollReveal
                key={faq.id}
                direction="up"
                distance={18}
                delay={Math.min(idx * 0.04, 0.25)}
                duration={0.45}
              >
                <div
                  className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white dark:bg-[#121218] border-[#c89d3c] dark:border-[#d4af37]/60 shadow-[0_8px_30px_rgba(181,134,40,0.12)] dark:shadow-[0_8px_30px_rgba(212,175,55,0.15)]'
                      : 'bg-white/85 dark:bg-[#0e0e13] border-[#dfd1b7] dark:border-[#22201d] hover:border-[#c89d3c]/70 dark:hover:border-[#383329]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-[#fbf3e0] dark:bg-[#1c1912] border border-[#c89d3c] dark:border-[#d4af37]/40 text-[11px] font-bold text-[#8f6314] dark:text-[#dfba73] flex items-center justify-center">
                        Q
                      </span>
                      <span className="font-serif text-base sm:text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2] leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <div
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                        isOpen
                          ? 'bg-[#d4af37] text-black rotate-180'
                          : 'bg-[#f3ece0] dark:bg-[#181822] text-[#4a3b2c] dark:text-[#c9bfb0]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 sm:px-6 pt-3 text-xs sm:text-sm text-[#4a3b2c] dark:text-[#cac0b0] leading-relaxed border-t border-[#efe5d2] dark:border-[#1f1d19]">
                          <p className="font-light">{faq.answer}</p>

                          {faq.highlights && faq.highlights.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-[#efe5d2] dark:border-[#1b1915] grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {faq.highlights.map((item, hIdx) => (
                                <div key={hIdx} className="flex items-center gap-1.5 text-[11px] text-[#3b2e21] dark:text-[#e0d6c5]">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37] shrink-0" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Quick Consultation Ribbon */}
        <ScrollReveal direction="up" distance={20} delay={0.12} duration={0.55}>
          <div className="mt-12 p-6 rounded-3xl bg-gradient-to-r from-[#fff9ec] via-white to-[#fff9ec] dark:from-[#17140e] dark:via-[#14141c] dark:to-[#17140e] border border-[#c89d3c]/60 dark:border-[#d4af37]/40 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-lg dark:shadow-xl">
            <div className="text-center sm:text-left space-y-1">
              <h4 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                Have a customized question about your event?
              </h4>
              <p className="text-xs text-[#5c4c3c] dark:text-[#a89d8c] font-light">
                Speak directly with our senior saloon coordinator or book your private bridal consultation.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={SALON_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#136e35] dark:text-[#f5f3ef] bg-[#edf8f1] hover:bg-[#dcf2e4] dark:bg-[#1a1712] border border-[#1c9c4d]/40 dark:border-[#25D366]/50 hover:border-[#1c9c4d] dark:hover:border-[#25D366] transition-all flex items-center gap-2 shadow-sm dark:shadow-md"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#136e35] dark:text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold text-[#0d0c0a] bg-gradient-to-r from-[#e7c77c] to-[#d4af37] hover:brightness-110 transition-all flex items-center gap-2 shadow-[0_2px_15px_rgba(212,175,55,0.3)] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Online</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
