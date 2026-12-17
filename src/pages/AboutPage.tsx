import React from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SalonTourHygiene } from '../components/SalonTourHygiene';
import { SmoothImage } from '../components/SmoothImage';
import { SALON_INFO, LUXURY_IMAGES, TEAM_MEMBERS } from '../data/salonData';
import aboutHeroMakeupImg from '../assets/images/about_hero_makeup_artist_1788258847410.jpg';
import {
  Sparkles,
  ShieldCheck,
  Heart,
  Crown,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Award,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div id="about-page-container" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="About Jaynaan"
        scriptAccent="Beauty is Our Passion"
        subtitle="Discover our story, hygiene philosophy, and dedication to Peshawar’s luxury beauty & bridal landscape."
        currentPageTitle="About Us"
        onNavigateHome={() => onNavigate('home')}
        bgImage={aboutHeroMakeupImg}
      />

      {/* Main Philosophy Story */}
      <section className="py-20 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fdf6e4] dark:bg-[#1e1810] border border-[#c89d3c]/50 dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium">
                <Crown className="w-3.5 h-3.5" />
                <span>Our Heritage & Purpose</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] leading-tight">
                A Dedicated Sanctuary for Refined Aesthetics
              </h2>

              <p className="text-xs sm:text-sm text-[#4a3b2c] dark:text-[#b8ad9e] leading-relaxed font-light">
                <strong>Jaynaan Beauty Saloon & Makeup Studio</strong> was established with a singular vision: to bring world-class beauty, hair therapy, and luxury bridal artistry to University Town, Peshawar in an ambiance of absolute privacy, serenity, and meticulous hygiene.
              </p>

              <p className="text-xs sm:text-sm text-[#4a3b2c] dark:text-[#b8ad9e] leading-relaxed font-light">
                Located near Iqra Chowk on Chinar Road, University Road, our saloon is a retreat from the bustling city. Here, every client is treated with thoughtful attention, customized consultations, and genuine care. We do not believe in one-size-fits-all treatments; each skin type, hair texture, and bridal look is evaluated carefully.
              </p>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_8px_24px_rgba(36,27,18,0.06)] dark:shadow-none space-y-3">
                <h4 className="font-serif text-lg font-bold text-[#8f6314] dark:text-[#dfba73]">
                  The Jaynaan Promise:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#3b2e21] dark:text-[#ded8ce]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                    <span>Strict tool sanitization &amp; hygiene</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                    <span>Trusted international beauty formulas</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                    <span>Transparent package pricing</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                    <span>Warm, hospitable service culture</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Portrait */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border border-[#d6c5a3] dark:border-[#2e2a22] shadow-[0_20px_50px_rgba(36,27,18,0.18)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <SmoothImage
                  src={LUXURY_IMAGES.bridalPortrait}
                  alt="Jaynaan Bridal Radiance"
                  wrapperClassName="w-full h-[450px]"
                  className="w-full h-full object-cover object-face-top filter brightness-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Excellence */}
      <section className="py-20 bg-[#faf6ee] dark:bg-[#09090c] border-t border-[#dfd1b7] dark:border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-2">
              Our Core Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
              Why Women Choose Jaynaan
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-3 font-light">
              Setting a thoughtful standard for saloon hygiene, quality products, and bridal artistry in Peshawar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SALON_INFO.features.map((f, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#111117] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_8px_24px_rgba(36,27,18,0.06)] dark:shadow-none gold-card-hover group flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#fdf6e4] dark:bg-[#1e1a12] border border-[#c89d3c]/50 dark:border-[#d4af37]/40 flex items-center justify-center text-[#8f6314] dark:text-[#dfba73] mb-4 group-hover:scale-110 transition-transform">
                    {idx === 0 && <Sparkles className="w-6 h-6" />}
                    {idx === 1 && <Crown className="w-6 h-6" />}
                    {idx === 2 && <ShieldCheck className="w-6 h-6" />}
                    {idx === 3 && <Heart className="w-6 h-6" />}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-xs text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Specialists Team Section */}
      <section className="py-16 bg-[#f3ece0] dark:bg-[#0b0b10] border-t border-[#dfd1b7] dark:border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
              Our Artists &amp; Therapists
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
              Meet Our Saloon Team
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light">
              Trained women specialists dedicated to your comfort, privacy, and personalized beauty care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_8px_24px_rgba(36,27,18,0.06)] dark:shadow-none gold-card-hover flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#9b7a24] text-black font-serif font-bold text-sm flex items-center justify-center shrink-0">
                      {member.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#fdf6e4] dark:bg-[#1a1610] border border-[#c89d3c]/45 dark:border-[#d4af37]/30 text-[10px] font-medium text-[#8f6314] dark:text-[#dfba73]">
                      {member.experience}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                      {member.name}
                    </h3>
                    <p className="text-xs text-[#966917] dark:text-[#d4af37] font-medium">
                      {member.role}
                    </p>
                  </div>

                  <p className="text-xs text-[#5c4c3c] dark:text-[#a69c8e] font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ece2cf] dark:border-[#1e1d24] flex items-center gap-1.5 text-[11px] text-[#3b2e21] dark:text-[#cfc5b5]">
                  <Award className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37] shrink-0" />
                  <span className="truncate">{member.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Studio Showcase Strip */}
      <section className="py-16 bg-[#faf6ee] dark:bg-[#0c0c10] border-t border-[#dfd1b7] dark:border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
              Atmosphere &amp; Spaces
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
              Inside the Jaynaan Experience
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative rounded-2xl overflow-hidden h-60 border border-[#d6c5a3] dark:border-[#272522] group">
              <SmoothImage
                src={LUXURY_IMAGES.stylingStations}
                alt="Saloon Styling Stations"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-xs font-semibold text-[#f5ecd2]">Styling Stations</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-60 border border-[#d6c5a3] dark:border-[#272522] group">
              <SmoothImage
                src={LUXURY_IMAGES.bridalSuiteRoom}
                alt="Private Bridal Dressing Suite"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-xs font-semibold text-[#f5ecd2]">Private Bridal Suite</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-60 border border-[#d6c5a3] dark:border-[#272522] group">
              <SmoothImage
                src={LUXURY_IMAGES.facialSpa}
                alt="Skin Therapy Room"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-xs font-semibold text-[#f5ecd2]">Skin &amp; Facial Spa</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-60 border border-[#d6c5a3] dark:border-[#272522] group">
              <SmoothImage
                src={LUXURY_IMAGES.maniPedi}
                alt="Mani & Pedi Lounge"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-xs font-semibold text-[#f5ecd2]">Nail &amp; Pedicure Lounge</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sanctuary Lounge & Hygiene Standards Section */}
      <SalonTourHygiene onOpenBooking={onOpenBooking} />

      {/* Hygiene & Sanitization Focus Banner */}
      <section className="py-16 bg-[#f3ece0] dark:bg-[#0e0f14] border-t border-[#dfd1b7] dark:border-[#211e19]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e8f6ec] dark:bg-[#18261b] border border-[#1c9c4d]/40 dark:border-[#2e5436] text-xs text-[#136e35] dark:text-[#63e68e] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#136e35] dark:text-[#63e68e]" />
            <span>Strict Hygiene Protocol</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
            Cleanliness is Fundamental to Beauty
          </h3>

          <p className="text-xs sm:text-sm text-[#4a3b2c] dark:text-[#b5aa9b] leading-relaxed max-w-3xl mx-auto font-light">
            Every facial sponge, waxing spatula, manicure tool, and saloon cape undergoes thorough disinfection and sanitization between clients. We use single-use disposable bed sheets for waxing and carefully sanitized stainless steel implements for pedicures and skin care.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-3.5 rounded-full font-semibold text-xs text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 transition-all flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </button>
            <a
              href={SALON_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full font-semibold text-xs text-[#127a39] dark:text-[#25D366] bg-[#e9f8ee] dark:bg-[#121c16] border border-[#1c9c4d]/40 dark:border-[#25D366]/40 hover:bg-[#daf3e3] dark:hover:bg-[#16291e] transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#127a39] dark:text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
