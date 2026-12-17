import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Logo } from './Logo';
import { PageId } from '../types';
import { SALON_INFO } from '../data/salonData';
import { useTheme } from '../context/ThemeContext';
import {
  Menu,
  X,
  Phone,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  ChevronRight,
  Sun,
  Moon,
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking,
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1150 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Top micro-bar for quick contact (visible on large desktop) */}
      <div
        id="top-announcement-bar"
        className="hidden xl:flex items-center justify-between px-6 lg:px-10 py-1.5 bg-[#f2eadc] dark:bg-[#070709] border-b border-[#e2d4b8] dark:border-[#2a2419] text-xs text-[#4f4030] dark:text-[#d1c7b7]"
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37]" />
            <span>Iqra Chowk, University Town, Peshawar</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37]" />
            <span>Mon – Sun: 11:00 AM – 8:00 PM</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={SALON_INFO.whatsappDefaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#147a3b] hover:text-[#0f5e2d] dark:text-[#25D366] dark:hover:text-[#52e88a] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="font-medium">WhatsApp Booking</span>
          </a>
          <span className="text-[#cbb998] dark:text-[#3d3425]">|</span>
          <a
            href={`tel:${SALON_INFO.phone}`}
            className="flex items-center gap-1.5 text-[#1f1811] hover:text-[#966917] dark:text-[#f5f3ef] dark:hover:text-[#dfba73] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37]" />
            <span className="font-semibold">{SALON_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        id="main-sticky-header"
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          isScrolled
            ? 'bg-[#faf6ee]/95 dark:bg-[#0a0a0d]/95 backdrop-blur-md border-b border-[#c5a059]/40 dark:border-[#c5a059]/25 py-2.5 shadow-[0_8px_28px_rgba(36,27,18,0.08)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.7)]'
            : 'bg-[#faf6ee]/90 dark:bg-[#0a0a0d]/90 backdrop-blur-sm border-b border-[#e5d8c0] dark:border-white/5 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Logo Section */}
          <div className="flex items-center shrink-0">
            <Logo
              size={isScrolled ? 'sm' : 'md'}
              variant="compact"
              onClick={() => handleNavClick('home')}
            />
          </div>

          {/* Desktop Navigation Links (Visible on Large Screens >= 1150px) */}
          <nav id="desktop-nav" className="hidden min-[1150px]:flex items-center gap-1 lg:gap-3">
            {navLinks.map((link) => {
              const isActive =
                currentPage === link.id ||
                (link.id === 'services' &&
                  ['services', 'hair', 'makeup', 'facial', 'waxing', 'deals'].includes(currentPage));

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-2 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#8f6314] dark:text-[#dfba73] font-semibold'
                      : 'text-[#473829] hover:text-[#8f6314] dark:text-[#ded6c9] dark:hover:text-[#dfba73]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#b58628] via-[#d4af37] to-[#b58628] dark:from-[#d4af37] dark:via-[#f3e7c4] dark:to-[#d4af37]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTA Action Buttons + Sun/Moon Toggle (>= 1150px) */}
          <div className="hidden min-[1150px]:flex items-center gap-2.5 shrink-0">
            <a
              href={SALON_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full text-xs font-medium text-[#136e35] dark:text-[#f3e7c4] border border-[#1c9c4d]/35 dark:border-[#25D366]/40 hover:border-[#1c9c4d] dark:hover:border-[#25D366] bg-[#edf8f1] dark:bg-[#121c16]/70 hover:bg-[#dcf2e4] dark:hover:bg-[#16291e] transition-all duration-300 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#199e4b] dark:text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            <button
              id="nav-book-btn"
              type="button"
              onClick={onOpenBooking}
              className="px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold text-[#0d0c0a] bg-gradient-to-r from-[#e7c77c] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center gap-2 transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>

            <button
              id="theme-toggle-desktop"
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              title={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              className="w-10 h-10 rounded-full bg-white dark:bg-[#161620] border border-[#d4af37]/60 dark:border-[#d4af37]/50 text-[#8f6314] dark:text-[#dfba73] hover:bg-[#fbf3e0] dark:hover:bg-[#211d15] hover:border-[#b58628] dark:hover:border-[#f3e7c4] shadow-sm dark:shadow-[0_2px_12px_rgba(212,175,55,0.2)] flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-[#f3d485]" />
              ) : (
                <Moon className="w-4 h-4 text-[#7c5611]" />
              )}
            </button>
          </div>

          {/* Tablet & Mobile Right Action Bar (< 1150px) */}
          <div className="flex min-[1150px]:hidden items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Quick WhatsApp button on tablet */}
            <a
              href={SALON_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Appointment"
              className="hidden sm:flex px-2.5 py-1.5 rounded-full text-xs font-medium text-[#136e35] dark:text-[#25D366] border border-[#1c9c4d]/35 dark:border-[#25D366]/40 bg-[#edf8f1] dark:bg-[#121c16]/80 hover:bg-[#dcf2e4] dark:hover:bg-[#16291e] items-center gap-1.5 transition-all duration-300"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#199e4b] dark:text-[#25D366]" />
              <span className="text-[10px] text-[#136e35] dark:text-[#e0f0e4]">Chat</span>
            </a>

            {/* Quick Book Appointment on tablet */}
            <button
              id="nav-mobile-book-btn"
              type="button"
              onClick={onOpenBooking}
              className="hidden md:flex px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold text-[#0d0c0a] bg-gradient-to-r from-[#e7c77c] to-[#d4af37] hover:brightness-110 shadow-md items-center gap-1.5 transition-all duration-300 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>

            {/* Always-Visible Day/Night Toggle on Mobile & Tablet */}
            <button
              id="theme-toggle-mobile"
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              title={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              className="w-10 h-10 rounded-xl bg-white dark:bg-[#161622] border border-[#c89d3c] dark:border-[#d4af37]/60 text-[#8f6314] dark:text-[#dfba73] hover:bg-[#fbf3e0] dark:hover:bg-[#222230] transition-all duration-300 flex items-center justify-center shadow-sm dark:shadow-[0_0_12px_rgba(212,175,55,0.18)] active:scale-95 cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-[#f3d485]" />
              ) : (
                <Moon className="w-4 h-4 text-[#7c5611]" />
              )}
            </button>

            {/* Always-Visible Navigation Bar Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="px-3 py-2 rounded-xl text-[#8f6314] dark:text-[#dfba73] bg-white dark:bg-[#161622] border border-[#c89d3c] dark:border-[#d4af37]/60 hover:border-[#9e711d] dark:hover:border-[#dfba73] hover:bg-[#fbf3e0] dark:hover:bg-[#222230] transition-all duration-300 focus:outline-none cursor-pointer flex items-center gap-2 shadow-sm dark:shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-95 shrink-0"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <>
                  <X className="w-5 h-5 text-[#1f1811] dark:text-[#fbf8f2]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1f1811] dark:text-[#fbf8f2]">Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-5 h-5 text-[#8f6314] dark:text-[#dfba73]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2c2217] dark:text-[#f5ecd2]">Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Sliding Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/70 dark:bg-black/80 backdrop-blur-md"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              id="mobile-nav-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#faf6ee] dark:bg-[#0c0d13] border-l border-[#d8c7a6] dark:border-[#d4af37]/30 p-6 flex flex-col justify-between overflow-y-auto shadow-2xl z-50"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                {/* Drawer Top Header */}
                <div className="flex items-center justify-between pb-5 border-b border-[#e3d5ba] dark:border-[#24211a]">
                  <Logo
                    size="sm"
                    variant="compact"
                    onClick={() => handleNavClick('home')}
                  />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full text-[#4a3b2c] dark:text-[#c2b6a3] hover:text-[#1f1811] dark:hover:text-white bg-white dark:bg-[#1a1822] border border-[#d8c7a6] dark:border-[#38332a] hover:border-[#b58628] dark:hover:border-[#d4af37] transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <div className="mt-6 space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold px-2 mb-3">
                    Explore Saloon
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {navLinks.map((link) => {
                      const isActive =
                        currentPage === link.id ||
                        (link.id === 'services' &&
                          ['services', 'hair', 'makeup', 'facial', 'waxing', 'deals'].includes(currentPage));

                      return (
                        <button
                          key={link.id}
                          type="button"
                          onClick={() => handleNavClick(link.id)}
                          className={`text-left px-5 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 flex items-center justify-between cursor-pointer ${
                            isActive
                              ? 'bg-gradient-to-r from-[#d4af37]/25 to-[#fbf3e0] dark:from-[#d4af37]/25 dark:to-transparent border border-[#c89b32] dark:border-[#d4af37]/60 text-[#1f1811] dark:text-[#fbf8f2] shadow-sm'
                              : 'bg-white dark:bg-[#14141d] text-[#3d3023] dark:text-[#ded7cb] hover:bg-[#f2eadc] dark:hover:bg-[#1f1f2c] border border-[#e6dac3] dark:border-white/5'
                          }`}
                        >
                          <span className="tracking-wider uppercase text-xs">
                            {link.label}
                          </span>
                          <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#8f6314] dark:text-[#dfba73]' : 'text-[#8f7f6b] dark:text-[#7e7465]'}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Bottom Actions & Contacts */}
              <div className="pt-6 border-t border-[#e3d5ba] dark:border-[#24211a] space-y-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-wider text-[#0d0c0a] bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(212,175,55,0.4)] hover:brightness-110 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment Online</span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={`tel:${SALON_INFO.phone}`}
                    className="py-2.5 px-3 rounded-xl bg-white dark:bg-[#14141c] border border-[#dfd1b7] dark:border-[#2d2922] text-xs text-[#8f6314] dark:text-[#dfba73] flex items-center justify-center gap-1.5 hover:bg-[#f4ecdc] dark:hover:bg-[#1d1d28] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span className="font-semibold">{SALON_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={SALON_INFO.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-[#edf8f1] dark:bg-[#121c16] border border-[#1c9c4d]/35 dark:border-[#25D366]/40 text-xs text-[#136e35] dark:text-[#25D366] flex items-center justify-center gap-1.5 hover:bg-[#dcf2e4] dark:hover:bg-[#16291e] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span className="font-semibold">WhatsApp</span>
                  </a>
                </div>

                <p className="text-center text-[10px] text-[#6d5c4b] dark:text-[#7a7061] pt-1">
                  Iqra Chowk, University Town, Peshawar | 11AM – 8PM
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

