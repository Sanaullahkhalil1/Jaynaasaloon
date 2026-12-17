import React from 'react';
import { Logo } from './Logo';
import { PageId } from '../types';
import { SALON_INFO } from '../data/salonData';
import {
  MapPin,
  Phone,
  Clock,
  Calendar,
  ExternalLink,
  Heart,
  MessageCircle,
  Instagram,
  Facebook,
  Mail,
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const quickLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'All Services' },
    { id: 'hair', label: 'Hair Services' },
    { id: 'makeup', label: 'Makeup & Bridal' },
    { id: 'facial', label: 'Facial & Skin Care' },
    { id: 'waxing', label: 'Waxing & Grooming' },
    { id: 'deals', label: 'Deals & Packages' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNav = (page: PageId) => {
    onNavigate(page);
  };

  return (
    <footer id="main-footer" className="relative bg-[#f2eadc] dark:bg-[#050507] text-[#4a3b2c] dark:text-[#c9bfb0] border-t border-[#dfd1b7] dark:border-[#2a2417] pt-16 pb-12 overflow-hidden">
      {/* Background ambient gold aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-[#d4af37]/15 dark:from-[#d4af37]/10 to-transparent pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#dfd1b7] dark:border-[#1f1d1a]">
          {/* Column 1: Brand & Identity & Socials (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <Logo size="lg" variant="circle" onClick={() => handleNav('home')} />
              <div>
                <h3 className="font-serif text-2xl tracking-wider text-[#1f1811] dark:text-[#f5f3ef] font-bold">
                  JAYNAAN
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8a5e11] dark:text-[#d4af37] font-semibold">
                  {SALON_INFO.subTitle}
                </p>
                <p className="font-script text-xl text-[#966917] dark:text-[#dfba73] mt-0.5">
                  "{SALON_INFO.slogan}"
                </p>
              </div>
            </div>

            <p className="text-xs text-[#574738] dark:text-[#a39887] leading-relaxed max-w-sm font-light">
              Peshawar’s premier sanctuary for luxury bridal artistry, advanced hair therapies, rejuvenating Korean facials, and hygienic beauty care in University Town.
            </p>

            {/* Social Media Connections */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8a5e11] dark:text-[#d4af37] font-semibold block">
                Connect On Social Media
              </span>
              <div className="flex items-center gap-3">
                {/* Facebook */}
                <a
                  href={SALON_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Page"
                  className="p-2.5 rounded-full bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#2d2922] hover:border-[#1877F2] text-[#4a3b2c] dark:text-[#c9bfb0] hover:text-[#1877F2] hover:bg-[#1877F2]/10 transition-all duration-300 flex items-center justify-center group shadow-sm dark:shadow-md"
                >
                  <Facebook className="w-4 h-4" />
                </a>

                {/* Instagram */}
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Profile"
                  className="p-2.5 rounded-full bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#2d2922] hover:border-[#E1306C] text-[#4a3b2c] dark:text-[#c9bfb0] hover:text-[#E1306C] hover:bg-[#E1306C]/10 transition-all duration-300 flex items-center justify-center group shadow-sm dark:shadow-md"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                {/* WhatsApp */}
                <a
                  href={SALON_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Contact"
                  className="p-2.5 rounded-full bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#2d2922] hover:border-[#25D366] text-[#4a3b2c] dark:text-[#c9bfb0] hover:text-[#136e35] dark:hover:text-[#25D366] hover:bg-[#25D366]/10 transition-all duration-300 flex items-center justify-center group shadow-sm dark:shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>

                {/* Phone Call */}
                <a
                  href={`tel:${SALON_INFO.phone}`}
                  aria-label="Direct Phone Line"
                  className="p-2.5 rounded-full bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#2d2922] hover:border-[#b58628] dark:hover:border-[#d4af37] text-[#4a3b2c] dark:text-[#c9bfb0] hover:text-[#8f6314] dark:hover:text-[#dfba73] hover:bg-[#d4af37]/10 transition-all duration-300 flex items-center justify-center group shadow-sm dark:shadow-md"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#0d0c0a] bg-gradient-to-r from-[#e7c77c] to-[#d4af37] hover:brightness-110 transition-all duration-300 flex items-center gap-1.5 shadow-[0_2px_15px_rgba(212,175,55,0.25)] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm tracking-[0.18em] uppercase text-[#1f1811] dark:text-[#f5f3ef] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#b58628] dark:bg-[#d4af37]" />
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="text-left text-[#4a3b2c] hover:text-[#8f6314] dark:text-[#b5aa99] dark:hover:text-[#f3e7c4] transition-colors flex items-center gap-1 group cursor-pointer"
                >
                  <span className="text-[#966917] dark:text-[#645638] group-hover:text-[#b58628] dark:group-hover:text-[#dfba73] transition-colors">›</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Hours & Contact Information (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-serif text-sm tracking-[0.18em] uppercase text-[#1f1811] dark:text-[#f5f3ef] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#b58628] dark:bg-[#d4af37]" />
              Studio Location &amp; Hours
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/90 dark:bg-[#101014] border border-[#e3d5ba] dark:border-[#211f1c]">
                <MapPin className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#241b12] dark:text-[#eae4d9]">
                    {SALON_INFO.address}
                  </p>
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#8f6314] hover:text-[#6d480a] dark:text-[#dfba73] dark:hover:text-[#f5ecd2] hover:underline mt-1 font-medium transition-colors"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-white/90 dark:bg-[#101014] border border-[#e3d5ba] dark:border-[#211f1c] flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#6d5c4b] dark:text-[#8a8070] uppercase block">Direct Line</span>
                    <a href={`tel:${SALON_INFO.phone}`} className="font-semibold text-[#1f1811] hover:text-[#8f6314] dark:text-[#f5f3ef] dark:hover:text-[#dfba73] transition-colors">
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/90 dark:bg-[#101014] border border-[#e3d5ba] dark:border-[#211f1c] flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#147a3b] dark:text-[#25D366] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#6d5c4b] dark:text-[#8a8070] uppercase block">WhatsApp Chat</span>
                    <a
                      href={SALON_INFO.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1f1811] hover:text-[#147a3b] dark:text-[#f5f3ef] dark:hover:text-[#25D366] transition-colors"
                    >
                      +92 309 2187036
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/90 dark:bg-[#101014] border border-[#e3d5ba] dark:border-[#211f1c] flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#966917] dark:text-[#d4af37] shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] text-[#6d5c4b] dark:text-[#8a8070] uppercase block">Saloon Email</span>
                  <a
                    href={`mailto:${SALON_INFO.email}`}
                    className="font-semibold text-[#1f1811] hover:text-[#8f6314] dark:text-[#f5f3ef] dark:hover:text-[#dfba73] transition-colors break-all"
                  >
                    {SALON_INFO.email}
                  </a>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/90 dark:bg-[#101014] border border-[#e3d5ba] dark:border-[#211f1c] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                  <span className="text-[#2c2217] dark:text-[#e2dbd0] font-medium">Monday – Sunday (7 Days Open):</span>
                </div>
                <span className="text-[#8a5e11] dark:text-[#dfba73] font-semibold">11:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright and attributes */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#635241] dark:text-[#786f61]">
          <p className="text-center sm:text-left">
            © 2026 Jaynaan Beauty Saloon &amp; Makeup Studio. All rights reserved. Website by Sani Web Solution.
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <a
              href={SALON_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5c4c3c] hover:text-[#1877F2] dark:text-[#968b7a] dark:hover:text-[#1877F2] transition-colors"
            >
              Facebook
            </a>
            <span className="text-[#cbb998] dark:text-[#36322b]">•</span>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5c4c3c] hover:text-[#E1306C] dark:text-[#968b7a] dark:hover:text-[#E1306C] transition-colors"
            >
              Instagram
            </a>
            <span className="text-[#cbb998] dark:text-[#36322b]">•</span>
            <span className="flex items-center gap-1">
              <span>Crafted for Elegance</span>
              <Heart className="w-3 h-3 text-[#b58628] dark:text-[#d4af37] fill-[#b58628] dark:fill-[#d4af37]" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
