import React from 'react';
import {
  ShieldCheck,
  Crown,
  Lock,
  Zap,
  Coffee,
  CheckCircle2,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const SalonTourHygiene: React.FC<{
  onOpenBooking?: () => void;
  className?: string;
}> = ({ onOpenBooking, className = '' }) => {
  return (
    <section id="salon-experience-hygiene" className={`py-20 bg-[#f3ece0] dark:bg-[#0c0c10] border-b border-[#e3d5ba] dark:border-[#1e1c18] ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={20}>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fbf3e0] dark:bg-[#1c1710] border border-[#c89d3c] dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Studio Standards &amp; Client Privacy</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              The Jaynaan Saloon Experience
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light">
              Designed to provide women in Peshawar with clean, comfortable hygiene, private bridal suites, and attentive luxury care.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Key Pillars of Studio Excellence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {/* Pillar 1: Sanitization */}
          <ScrollReveal direction="up" distance={20} delay={0.05}>
            <div className="p-6 rounded-3xl bg-white dark:bg-[#12121a] border border-[#dfd1b7] dark:border-[#24222f] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 shadow-[0_8px_24px_rgba(36,27,18,0.05)] dark:shadow-none transition-all duration-300 space-y-4 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#fbf3e0] dark:bg-[#231e15] text-[#8f6314] dark:text-[#dfba73] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Strict Tool Sanitization &amp; Hygiene
                </h3>
                <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384] mt-2 leading-relaxed">
                  All stainless steel cuticle nippers, facial extraction tools, and scissors are thoroughly cleaned and disinfected between clients.
                </p>
              </div>

              <div className="pt-2 border-t border-[#efe5d2] dark:border-[#23212c] text-[11px] text-[#8f6314] dark:text-[#dfba73] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Fresh Linens &amp; Single-Use Spatulas</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Pillar 2: Private Purdah Rooms */}
          <ScrollReveal direction="up" distance={20} delay={0.1}>
            <div className="p-6 rounded-3xl bg-white dark:bg-[#12121a] border border-[#dfd1b7] dark:border-[#24222f] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 shadow-[0_8px_24px_rgba(36,27,18,0.05)] dark:shadow-none transition-all duration-300 space-y-4 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#fbf3e0] dark:bg-[#231e15] text-[#8f6314] dark:text-[#dfba73] flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Private Purdah &amp; Bridal Dressing Rooms
                </h3>
                <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384] mt-2 leading-relaxed">
                  Secluded private dressing spaces dedicated to the bride and close family members for peaceful, comfortable dress fitting and photo readiness.
                </p>
              </div>

              <div className="pt-2 border-t border-[#efe5d2] dark:border-[#23212c] text-[11px] text-[#8f6314] dark:text-[#dfba73] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Dedicated Family Privacy</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Pillar 3: Trusted International Formulas */}
          <ScrollReveal direction="up" distance={20} delay={0.15}>
            <div className="p-6 rounded-3xl bg-white dark:bg-[#12121a] border border-[#dfd1b7] dark:border-[#24222f] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 shadow-[0_8px_24px_rgba(36,27,18,0.05)] dark:shadow-none transition-all duration-300 space-y-4 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#fbf3e0] dark:bg-[#231e15] text-[#8f6314] dark:text-[#dfba73] flex items-center justify-center mb-4">
                  <Crown className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Trusted International Formulas
                </h3>
                <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384] mt-2 leading-relaxed">
                  We use well-known beauty and skincare lines including Kryolan, Italian Rica Wax, L’Oreal Professionnel, Olaplex, and Korean Glass skin serums.
                </p>
              </div>

              <div className="pt-2 border-t border-[#efe5d2] dark:border-[#23212c] text-[11px] text-[#8f6314] dark:text-[#dfba73] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Skin-Friendly Formulations</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Pillar 4: Power Backup & AC */}
          <ScrollReveal direction="up" distance={20} delay={0.2}>
            <div className="p-6 rounded-3xl bg-white dark:bg-[#12121a] border border-[#dfd1b7] dark:border-[#24222f] hover:border-[#b58628] dark:hover:border-[#d4af37]/50 shadow-[0_8px_24px_rgba(36,27,18,0.05)] dark:shadow-none transition-all duration-300 space-y-4 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#fbf3e0] dark:bg-[#231e15] text-[#8f6314] dark:text-[#dfba73] flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Heavy Generator &amp; Climate Comfort
                </h3>
                <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384] mt-2 leading-relaxed">
                  Reliable power backup keeps lighting and cooling steady during Peshawar summers so your hair and makeup session stays comfortable.
                </p>
              </div>

              <div className="pt-2 border-t border-[#efe5d2] dark:border-[#23212c] text-[11px] text-[#8f6314] dark:text-[#dfba73] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Generator Power Backup</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Studio Highlights Bar */}
        <ScrollReveal direction="up" distance={15} delay={0.25}>
          <div className="p-6 rounded-3xl bg-gradient-to-r from-[#fff9ec] via-white to-[#fff9ec] dark:from-[#17140e] dark:via-[#121218] dark:to-[#17140e] border border-[#c89d3c]/60 dark:border-[#d4af37]/35 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#d4af37] text-black flex items-center justify-center font-bold shrink-0">
                <Coffee className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Complimentary Peshawari Kahwa &amp; Tea
                </h4>
                <p className="text-xs text-[#5c4c3c] dark:text-[#a89d8c]">
                  Enjoy warm cardamom green tea while relaxing in our welcoming client lounge.
                </p>
              </div>
            </div>

            {onOpenBooking && (
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider text-black bg-[#d4af37] hover:bg-[#e7c77c] transition-colors shrink-0 shadow-md cursor-pointer"
              >
                Experience Jaynaan
              </button>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
