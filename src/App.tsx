import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Home, Sparkles, Compass } from 'lucide-react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { BackToTop } from './components/BackToTop';
import { ThemeProvider } from './context/ThemeContext';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { HairPage } from './pages/HairPage';
import { MakeupPage } from './pages/MakeupPage';
import { FacialPage } from './pages/FacialPage';
import { WaxingPage } from './pages/WaxingPage';
import { DealsPage } from './pages/DealsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'hair',
  'makeup',
  'facial',
  'waxing',
  'deals',
  'gallery',
  'contact',
  'book',
];

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Jaynaan Beauty Saloon | Luxury Beauty, Makeup & Hair Studio Peshawar',
  about: 'About Us | Jaynaan Beauty Saloon',
  services: 'Services & Prices | Jaynaan Beauty Saloon',
  hair: 'Hair Services & Deals | Jaynaan Beauty Saloon',
  makeup: 'Makeup & Bridal Studio | Jaynaan Beauty Saloon',
  facial: 'Facial & Skin Care | Jaynaan Beauty Saloon',
  waxing: 'Waxing & Grooming | Jaynaan Beauty Saloon',
  deals: 'Exclusive Saloon Deals & Packages | Jaynaan Beauty Saloon',
  gallery: 'Gallery | Jaynaan Beauty Saloon',
  contact: 'Contact & Booking | Jaynaan Beauty Saloon',
  book: 'Book Appointment | Jaynaan Beauty Saloon',
};

function resolveRouteFromLocation(): { page: PageId; isNotFound: boolean } {
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').trim().toLowerCase();

  // Check hash first if present
  if (rawHash) {
    if ((VALID_PAGES as string[]).includes(rawHash)) {
      return { page: rawHash as PageId, isNotFound: false };
    }
    return { page: 'home', isNotFound: true };
  }

  // Fallback to pathname if someone navigated via direct path URL
  if (!rawPath || rawPath === 'index.html') {
    return { page: 'home', isNotFound: false };
  }
  if ((VALID_PAGES as string[]).includes(rawPath)) {
    return { page: rawPath as PageId, isNotFound: false };
  }
  return { page: 'home', isNotFound: true };
}

export function App() {
  const initialRoute = resolveRouteFromLocation();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [isNotFound, setIsNotFound] = useState<boolean>(initialRoute.isNotFound);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<{
    serviceTitle?: string;
    category?: string;
  }>({});

  // Handle URL Hash & Popstate routing support
  useEffect(() => {
    const syncRoute = () => {
      const next = resolveRouteFromLocation();
      setCurrentPage(next.page);
      setIsNotFound(next.isNotFound);
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Update per-page browser tab title and reset scroll to top on every route change
  useEffect(() => {
    document.title = isNotFound
      ? 'Page Not Found | Jaynaan Beauty Saloon'
      : PAGE_TITLES[currentPage];
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [currentPage, isNotFound]);

  const handleNavigate = useCallback((page: PageId) => {
    setIsNotFound(false);
    setCurrentPage(page);
    if (window.location.pathname !== '/') {
      window.history.replaceState(null, '', `/#/${page}`);
    } else {
      window.location.hash = `#/${page}`;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handleOpenBooking = useCallback((serviceTitle?: string, category?: string) => {
    setBookingContext({ serviceTitle, category });
    setIsBookingModalOpen(true);
  }, []);

  const renderNotFoundPage = () => (
    <section className="min-h-[75vh] flex items-center justify-center px-4 py-20 bg-[#faf6ee] dark:bg-[#09090c] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),transparent_65%)] dark:bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_65%)] pointer-events-none" />
      <div className="max-w-lg w-full text-center p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#111116] border border-[#e2d4ba] dark:border-[#d4af37]/30 shadow-xl dark:shadow-2xl relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-[#fbf3e0] dark:bg-[#1b1812] border border-[#d4af37]/50 dark:border-[#d4af37]/40 flex items-center justify-center mx-auto mb-6">
          <Compass className="w-8 h-8 text-[#966917] dark:text-[#dfba73]" />
        </div>
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#8f6314] dark:text-[#d4af37] font-bold block mb-2">
          Error 404
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1f1811] dark:text-[#fbf8f2] font-bold mb-3">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-[#544435] dark:text-[#c4b8a6] leading-relaxed mb-8">
          We couldn’t find the page you were looking for. Return to our homepage or browse our services and seasonal saloon deals.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#0d0c0a] bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Go to Home</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('services')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2c2217] dark:text-[#f5ecd2] bg-[#f4ecdc] dark:bg-transparent border border-[#d8c7a6] dark:border-[#d4af37]/50 hover:bg-[#ebe0ca] dark:hover:bg-[#1a1813] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
            <span>Browse Services</span>
          </button>
        </div>
      </div>
    </section>
  );

  const renderCurrentPage = () => {
    if (isNotFound) {
      return renderNotFoundPage();
    }

    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'about':
        return (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        );
      case 'services':
        return (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'hair':
        return (
          <HairPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'makeup':
        return (
          <MakeupPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'facial':
        return (
          <FacialPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'waxing':
        return (
          <WaxingPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'deals':
        return (
          <DealsPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'gallery':
        return (
          <GalleryPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'contact':
        return (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        );
      case 'book':
        return (
          <BookAppointmentPage
            onNavigate={handleNavigate}
          />
        );
      default:
        return renderNotFoundPage();
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-[#faf6ee] dark:bg-[#09090c] text-[#241b12] dark:text-[#f5f3ef] font-sans selection:bg-[#d4af37]/30 selection:text-[#1f1811] dark:selection:text-[#f7eccb]">
        {/* Sticky Header Navigation */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Main Dynamic View Area with Smooth Page Transitions */}
        <main className="flex-1 overflow-x-clip">
          <AnimatePresence mode="wait">
            <motion.div
              key={isNotFound ? 'not-found' : currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderCurrentPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <Footer
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Appointment Booking Request Modal */}
        <AppointmentModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          initialService={bookingContext.serviceTitle}
          initialCategory={bookingContext.category}
        />

        {/* Floating Back to Top Button */}
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
