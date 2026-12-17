import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  RotateCcw,
  CheckCircle2,
  Calendar,
  ArrowLeft,
  Clock,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { UNIFIED_PRICES } from '../data/salonData';

interface RecommendedService {
  title: string;
  category: string;
  price: string;
  whyMatch: string;
  highlights: string[];
}

export const TreatmentFinderQuiz: React.FC<{
  onBookTreatment: (title: string, category: string) => void;
  className?: string;
}> = ({ onBookTreatment, className = '' }) => {
  // Steps 1, 2, 3 = 3 real questions; Step 4 = Results view
  const [step, setStep] = useState<number>(1);
  const [concern, setConcern] = useState<string>('hair');
  const [priority, setPriority] = useState<string>('smoothing');
  const [timeline, setTimeline] = useState<string>('this_week');

  const getRecommendation = (): RecommendedService[] => {
    if (concern === 'hair') {
      if (priority === 'smoothing') {
        return [
          {
            title: 'Keratin / Rebonding / Extenso',
            category: 'Hair Services',
            price: `From Rs. ${UNIFIED_PRICES.keratin.shoulder.toLocaleString()}`,
            whyMatch:
              timeline === 'upcoming_event'
                ? 'Ideal ahead of weddings for smooth, glossy, frizz-controlled styling.'
                : 'Matches your desire for silky, manageable, low-frizz everyday hair.',
            highlights: [
              'Long-Lasting Frizz Control',
              `Shoulder Rs. ${UNIFIED_PRICES.keratin.shoulder.toLocaleString()} • Mid Rs. ${UNIFIED_PRICES.keratin.mid.toLocaleString()} • Waist Rs. ${UNIFIED_PRICES.keratin.waist.toLocaleString()}`,
              'Silk Shine Sealing',
            ],
          },
          {
            title: 'Haircut + Protein Treatment + Blow Dry',
            category: 'Hair Services',
            price: `Rs. ${UNIFIED_PRICES.haircutProteinBlowdry.toLocaleString()}`,
            whyMatch: 'Quick restorative protein treatment with precision trim and bouncy blowout.',
            highlights: ['Instant Softness', 'Split End Trim', 'Includes Voluminous Blow Dry'],
          },
        ];
      }
      return [
        {
          title: 'Hair Botox / Nano Plastia Treatment',
          category: 'Hair Services',
          price: `From Rs. ${UNIFIED_PRICES.hairBotoxNanoplastia.shoulder.toLocaleString()}`,
          whyMatch: 'Intense cortex repair and amino acid smoothing tailored for dry or processed strands.',
          highlights: [
            'Formaldehyde-Safe Formula',
            `Shoulder Rs. ${UNIFIED_PRICES.hairBotoxNanoplastia.shoulder.toLocaleString()} • Mid Rs. ${UNIFIED_PRICES.hairBotoxNanoplastia.mid.toLocaleString()} • Waist Rs. ${UNIFIED_PRICES.hairBotoxNanoplastia.waist.toLocaleString()}`,
            'Soft Mirror Shine',
          ],
        },
        {
          title: 'Highlights / Lowlights / Balayage / Fashion Dye',
          category: 'Hair Services',
          price: `From Rs. ${UNIFIED_PRICES.balayage.shoulder.toLocaleString()}`,
          whyMatch: 'Dimensional caramel, honey, or ash tones customized to your complexion.',
          highlights: [
            'Custom Sectioning & Foiling',
            `Shoulder Rs. ${UNIFIED_PRICES.balayage.shoulder.toLocaleString()} • Mid Rs. ${UNIFIED_PRICES.balayage.mid.toLocaleString()} • Waist Rs. ${UNIFIED_PRICES.balayage.waist.toLocaleString()}`,
            'Includes Gloss Toner',
          ],
        },
      ];
    }

    if (concern === 'skin') {
      if (priority === 'glow') {
        return [
          {
            title: 'Korean Glass Skin Facial',
            category: 'Facial & Skin Care',
            price: `Rs. ${UNIFIED_PRICES.koreanGlassFacial.toLocaleString()}`,
            whyMatch:
              timeline === 'upcoming_event'
                ? 'Deep hydration and translucent glow 2–3 days before any special celebration.'
                : 'Our signature Korean Glass ritual for dewy, hydrated, refreshed skin.',
            highlights: ['Deep Moisture Infusion', 'Gentle Pore Refinement', 'Peel-Off Mask Included'],
          },
          {
            title: 'Glutathione Brightening Facial',
            category: 'Facial & Skin Care',
            price: `Rs. ${UNIFIED_PRICES.glutathioneFacial.toLocaleString()}`,
            whyMatch: 'Antioxidant brightening routine crafted for dull tone and sun exposure.',
            highlights: ['Gluta Bleach & Polisher', 'Triple Action Exfoliation', 'Brightening Peel-Off Mask'],
          },
        ];
      }
      return [
        {
          title: 'Hydra Facial Machine Therapy',
          category: 'Facial & Skin Care',
          price: `Rs. ${UNIFIED_PRICES.hydraFacialMachine.toLocaleString()}`,
          whyMatch: 'Hydro-dermabrasion suction to lift blackheads while infusing soothing moisture.',
          highlights: ['Gentle Vacuum Extraction', 'Hydrating Serum Infusion', 'Cold Hammer Pore Soothing'],
        },
        {
          title: 'Tea Tree Purifying Facial',
          category: 'Facial & Skin Care',
          price: `Rs. ${UNIFIED_PRICES.teaTreeFacial.toLocaleString()}`,
          whyMatch: 'Botanical deep cleansing designed to refresh oily, blemish-prone skin.',
          highlights: ['Oil-Control Herbal Care', 'Cleansing, Scrub & Triple Action', 'Calming Mud Mask'],
        },
      ];
    }

    if (concern === 'bridal') {
      if (priority === 'signature') {
        return [
          {
            title: 'Bridal OR Valima Signature Makeup',
            category: 'Makeup & Bridal',
            price: `Rs. ${UNIFIED_PRICES.bridalOrValimaSignature.toLocaleString()}`,
            whyMatch: 'Flawless Barat or Valima bridal glam with hair styling, jewelry setting, and 1 FREE Party Makeup.',
            highlights: ['HD Bridal Base & 3D Lashes', 'Dupatta & Jewelry Pinning', 'FREE 01 Party Makeup Included'],
          },
          {
            title: 'Diamond Royal Pre-Bridal Package',
            category: 'Makeup & Bridal',
            price: `Rs. ${UNIFIED_PRICES.preBridalDiamond.toLocaleString()}`,
            whyMatch: 'Complete head-to-toe pre-wedding skin, wax, and nail prep 3–5 days before the event.',
            highlights: ['Korean Glass Facial', 'Full Body Wax & Body Polish', 'Gold Mani-Pedi & Hair Spa'],
          },
        ];
      }
      return [
        {
          title: 'Engagement / Mehndi / Nikkah Makeup',
          category: 'Makeup & Bridal',
          price: `Rs. ${UNIFIED_PRICES.engagementMehndiNikkah.toLocaleString()}`,
          whyMatch: 'Radiant pre-wedding look with hair styling, floral placement, and 1 FREE Party Makeup.',
          highlights: ['Tailored Festive Look', 'Hair Styling & Mathapatti Setting', 'FREE 01 Party Makeup Included'],
        },
        {
          title: 'Party Makeup Package for 6 + 1 Free with Hair Do',
          category: 'Makeup & Bridal',
          price: `Rs. ${UNIFIED_PRICES.partySixPlusOne.toLocaleString()}`,
          whyMatch: 'Perfect group deal covering 7 full party makeovers with hair styling for sisters & guests.',
          highlights: ['6 Complete Party Makeups + Hair Dos', 'FREE 7th Party Makeup', 'Great Family Savings'],
        },
      ];
    }

    // Waxing & Spa
    if (priority === 'signature') {
      return [
        {
          title: 'Full Body Wax (Rica vs Sugar)',
          category: 'Waxing & Grooming',
          price: `Rica Rs. ${UNIFIED_PRICES.fullBodyRicaWax.toLocaleString()}`,
          whyMatch: 'Gentle Italian Rica liposoluble wax ideal for sensitive skin with soothing after-care.',
          highlights: ['Full Arms, Legs & Underarms', 'Includes Eyebrows & Upper Lip', `Sugar Wax Option Rs. ${UNIFIED_PRICES.fullBodySugarWax.toLocaleString()}`],
        },
        {
          title: 'Special Hydra Glow & Wax Combo',
          category: 'Waxing & Grooming',
          price: `Rs. ${UNIFIED_PRICES.specialHydraGlowWaxCombo.toLocaleString()}`,
          whyMatch: 'Combines Hydra Facial, body waxing, mani-pedi, haircut, and threading in one session.',
          highlights: ['Hydra Facial Included', 'Manicure, Pedicure & Haircut', 'Full Arms + Half Legs + Underarms Wax'],
        },
      ];
    }

    return [
      {
        title: 'Full Body Wax (Sugar Option)',
        category: 'Waxing & Grooming',
        price: `Rs. ${UNIFIED_PRICES.fullBodySugarWax.toLocaleString()}`,
        whyMatch: 'Traditional gentle full body sugar wax with eyebrows & upper lip threading.',
        highlights: ['Full Arms + Full Legs', 'Underarms + Under Legs', `Italian Rica Option Rs. ${UNIFIED_PRICES.fullBodyRicaWax.toLocaleString()}`],
      },
      {
        title: 'Full Arms + Full Legs Wax',
        category: 'Waxing & Grooming',
        price: `Rs. ${UNIFIED_PRICES.fullArmsFullLegsWax.toLocaleString()}`,
        whyMatch: 'Essential arm and leg smoothing leaving skin soft and comfortable.',
        highlights: ['Full Arms Waxing', 'Full Legs Waxing', 'Post-Wax Soothing Oil'],
      },
    ];
  };

  const resetQuiz = () => {
    setStep(1);
    setConcern('hair');
    setPriority('smoothing');
    setTimeline('this_week');
  };

  const stepLabel =
    step === 1
      ? 'Select Your Primary Focus'
      : step === 2
      ? 'Choose Your Specific Goal'
      : step === 3
      ? 'When Are You Visiting?'
      : 'Your Recommended Treatments';

  return (
    <section id="treatment-finder-quiz" className={`py-16 bg-[#faf6ee] dark:bg-[#09090c] border-b border-[#e3d5ba] dark:border-[#1e1c18] ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={20}>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fbf3e0] dark:bg-[#1e1710] border border-[#c89d3c] dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Beauty Finder</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              Find Your Ideal Saloon Treatment
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light">
              Answer 3 quick questions to receive tailored saloon recommendations matching your hair, skin, or bridal goals.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={20} delay={0.08}>
          <div className="bg-white dark:bg-[#12121a] border border-[#dfd1b7] dark:border-[#272522] rounded-3xl p-5 sm:p-8 shadow-[0_14px_40px_rgba(36,27,18,0.08)] dark:shadow-[0_15px_45px_rgba(0,0,0,0.5)]">
            {/* Progress Stepper */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-4 border-b border-[#efe5d2] dark:border-[#25232d]">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-[#8f6314] dark:text-[#dfba73]">
                  {step <= 3 ? `Step ${step} of 3:` : 'Personalized Match:'}
                </span>
                <span className="text-[#5c4c3c] dark:text-[#a69c8e]">{stepLabel}</span>
              </div>

              {step > 1 && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(Math.max(1, step - 1))}
                    className="flex items-center gap-1 text-[11px] text-[#5c4c3c] dark:text-[#a69c8e] hover:text-[#1f1811] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="flex items-center gap-1 text-[11px] text-[#6d5c4b] dark:text-[#8e8577] hover:text-[#8f6314] dark:hover:text-[#d4af37] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Restart</span>
                  </button>
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              {/* Step 1: Primary Concern */}
              {step === 1 && (
                <motion.div
                  key="quiz-step-1"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="font-serif text-xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    1. What area would you like to treat or elevate?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {[
                      { id: 'hair', title: 'Hair Repair & Transformation', desc: 'Keratin, Nanoplastia, balayage color, or protein haircut' },
                      { id: 'skin', title: 'Facials & Skin Glow', desc: 'Korean Glass Skin, Glutathione, Hydra facial, or Tea Tree' },
                      { id: 'bridal', title: 'Bridal & Party Glamour', desc: 'Barat, Valima, Nikkah, Pre-Bridal, or Group party deal' },
                      { id: 'waxing', title: 'Body Waxing & Spa Care', desc: 'Italian Rica waxing, Sugar wax, and combo packages' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setConcern(opt.id);
                          if (opt.id === 'hair') setPriority('smoothing');
                          else if (opt.id === 'skin') setPriority('glow');
                          else setPriority('signature');
                          setStep(2);
                        }}
                        className="p-5 rounded-2xl bg-[#faf6ee] hover:bg-[#fbf3e0] dark:bg-[#171722] dark:hover:bg-[#20202e] border border-[#dfd1b7] dark:border-[#2c2b3c] hover:border-[#b58628] dark:hover:border-[#d4af37] text-left transition-all duration-300 group cursor-pointer"
                      >
                        <h5 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] transition-colors">
                          {opt.title}
                        </h5>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#8e8577] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Goal / Preference */}
              {step === 2 && (
                <motion.div
                  key="quiz-step-2"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="font-serif text-xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    2. What is your primary beauty goal?
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {concern === 'hair' && [
                      { id: 'smoothing', title: 'Smoothness & Frizz Control', desc: 'Sleek, easy-to-manage hair or silky protein blowout' },
                      { id: 'repair', title: 'Deep Repair & Color Refresh', desc: 'Hair Botox / Nanoplastia nourishment or custom balayage' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPriority(opt.id);
                          setStep(3);
                        }}
                        className="p-5 rounded-2xl bg-[#faf6ee] hover:bg-[#fbf3e0] dark:bg-[#171722] dark:hover:bg-[#20202e] border border-[#dfd1b7] dark:border-[#2c2b3c] hover:border-[#b58628] dark:hover:border-[#d4af37] text-left transition-all duration-300 group cursor-pointer"
                      >
                        <h5 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73]">
                          {opt.title}
                        </h5>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#8e8577] mt-1">{opt.desc}</p>
                      </button>
                    ))}

                    {concern === 'skin' && [
                      { id: 'glow', title: 'Instant Brightening & Glass Skin', desc: 'Korean Glass Skin or Glutathione glow' },
                      { id: 'deep_clean', title: 'Deep Pore Cleaning & Clarity', desc: 'Hydra machine extraction or Tea Tree purifying facial' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPriority(opt.id);
                          setStep(3);
                        }}
                        className="p-5 rounded-2xl bg-[#faf6ee] hover:bg-[#fbf3e0] dark:bg-[#171722] dark:hover:bg-[#20202e] border border-[#dfd1b7] dark:border-[#2c2b3c] hover:border-[#b58628] dark:hover:border-[#d4af37] text-left transition-all duration-300 group cursor-pointer"
                      >
                        <h5 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73]">
                          {opt.title}
                        </h5>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#8e8577] mt-1">{opt.desc}</p>
                      </button>
                    ))}

                    {(concern === 'bridal' || concern === 'waxing') && [
                      { id: 'signature', title: 'Full Signature Luxury Package', desc: 'Complete multi-treatment luxury experience' },
                      { id: 'essential', title: 'Best-Value Event or Routine Deal', desc: 'High-value celebration or grooming bundle' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPriority(opt.id);
                          setStep(3);
                        }}
                        className="p-5 rounded-2xl bg-[#faf6ee] hover:bg-[#fbf3e0] dark:bg-[#171722] dark:hover:bg-[#20202e] border border-[#dfd1b7] dark:border-[#2c2b3c] hover:border-[#b58628] dark:hover:border-[#d4af37] text-left transition-all duration-300 group cursor-pointer"
                      >
                        <h5 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73]">
                          {opt.title}
                        </h5>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#8e8577] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Event Timeline (Real Question 3!) */}
              {step === 3 && (
                <motion.div
                  key="quiz-step-3"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="font-serif text-xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    3. How soon is your event or visit?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    {[
                      { id: 'this_week', title: 'This Week', desc: 'Looking for an immediate glow or express booking' },
                      { id: 'upcoming_event', title: '2–4 Weeks Ahead', desc: 'Preparing for a wedding, engagement, or family function' },
                      { id: 'routine', title: 'Routine Self-Care', desc: 'Regular monthly beauty & grooming maintenance' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setTimeline(opt.id);
                          setStep(4);
                        }}
                        className="p-5 rounded-2xl bg-[#faf6ee] hover:bg-[#fbf3e0] dark:bg-[#171722] dark:hover:bg-[#20202e] border border-[#dfd1b7] dark:border-[#2c2b3c] hover:border-[#b58628] dark:hover:border-[#d4af37] text-left transition-all duration-300 group cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 text-[10px] text-[#8f6314] dark:text-[#dfba73] uppercase tracking-wider font-semibold mb-1.5">
                          <Clock className="w-3 h-3" />
                          <span>Timeline</span>
                        </div>
                        <h5 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#f5ecd2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73]">
                          {opt.title}
                        </h5>
                        <p className="text-xs text-[#5c4c3c] dark:text-[#8e8577] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Results & Direct Bookings */}
              {step === 4 && (
                <motion.div
                  key="quiz-step-results"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#966917] dark:text-[#dfba73]" />
                      <h4 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                        Recommended Treatments For You:
                      </h4>
                    </div>
                    <span className="text-[11px] text-[#5c4c3c] dark:text-[#9e9483]">
                      {timeline === 'upcoming_event'
                        ? 'Suggested 2–4 days prior for best results'
                        : timeline === 'this_week'
                        ? 'Ideal for same-week appointments'
                        : 'Great for ongoing maintenance'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {getRecommendation().map((rec, i) => (
                      <div
                        key={i}
                        className="p-6 rounded-2xl bg-[#faf6ee] dark:bg-[#171722] border border-[#c89d3c]/70 dark:border-[#d4af37]/40 flex flex-col justify-between space-y-4 shadow-sm dark:shadow-md"
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-start gap-2">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-[#8f6314] dark:text-[#dfba73]">
                              {rec.category}
                            </span>
                            <span className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#f5ecd2] whitespace-nowrap">
                              {rec.price}
                            </span>
                          </div>

                          <h5 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                            {rec.title}
                          </h5>

                          <p className="text-xs text-[#4a3b2c] dark:text-[#b8ad9e] leading-relaxed">
                            {rec.whyMatch}
                          </p>

                          <div className="pt-2 space-y-1.5 border-t border-[#e3d5ba] dark:border-[#2a2938]">
                            {rec.highlights.map((h, hi) => (
                              <div key={hi} className="flex items-center gap-2 text-[11px] text-[#3b2e21] dark:text-[#cfc5b5]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37] shrink-0" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onBookTreatment(rec.title, rec.category)}
                          className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                        >
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">Book {rec.title}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
