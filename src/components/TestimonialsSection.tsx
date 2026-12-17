import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS as INITIAL_TESTIMONIALS, LUXURY_IMAGES } from '../data/salonData';
import { Testimonial } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { SmoothImage } from './SmoothImage';
import {
  Star,
  Sparkles,
  MessageSquareQuote,
  PlusCircle,
  X,
  CheckCircle2,
  ShieldCheck,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const AVATAR_PRESETS = [
  { label: 'Bridal Look', url: LUXURY_IMAGES.bridalPortrait },
  { label: 'Valima Look', url: LUXURY_IMAGES.valimaPortrait },
  { label: 'Nikkah Look', url: LUXURY_IMAGES.nikkahPortrait },
  { label: 'Hair Care', url: LUXURY_IMAGES.hairStyling },
  { label: 'Skin Glow', url: LUXURY_IMAGES.facialSpa },
];

const SERVICE_OPTIONS = [
  'Two-Day Royal Bridal & Mehndi Duo',
  'Bridal OR Valima Signature Makeup',
  'Engagement / Mehndi / Nikkah Makeup',
  'Party Makeup Package for 6 + 1 Free with Hair Do',
  'Korean Glass Skin Facial',
  'Glutathione Brightening Facial',
  'Keratin / Rebonding / Extenso',
  'Hair Botox / Nano Plastia Treatment',
  'Highlights / Lowlights / Balayage / Fashion Dye',
  'Full Body Wax (Rica vs Sugar)',
  'Whitening Mani & Pedi Spa',
  'Custom Saloon Experience',
];

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem('jaynaan_reviews_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_TESTIMONIALS;
  });

  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [location, setLocation] = useState('Peshawar, Pakistan');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [quote, setQuote] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_PRESETS[0].url);

  // Adjust responsive cards per view smoothly
  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('jaynaan_reviews_v2', JSON.stringify(reviews));
    } catch {
      // ignore storage errors
    }
  }, [reviews]);

  const totalPages = Math.max(1, Math.ceil(reviews.length / cardsPerView));
  const safePageIndex = Math.min(currentPageIndex, totalPages - 1);
  const visibleReviews = reviews.slice(
    safePageIndex * cardsPerView,
    safePageIndex * cardsPerView + cardsPerView
  );

  // Dynamic accurate average rating calculation
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '4.9';

  const handlePrev = () => {
    setCurrentPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setCurrentPageIndex((prev) => (prev + 1) % totalPages);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newReview: Testimonial = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      avatarImage: selectedAvatar,
      service,
      location: location.trim() || 'Peshawar, Pakistan',
      rating,
      date: 'Just now',
      verified: true,
      quote: quote.trim(),
    };

    setReviews([newReview, ...reviews]);
    setCurrentPageIndex(0);
    setFormSubmitted(true);

    setTimeout(() => {
      setFormSubmitted(false);
      setIsModalOpen(false);
      setName('');
      setQuote('');
      setRating(5);
    }, 1500);
  };

  return (
    <section
      id="testimonials-section"
      className="py-20 bg-[#faf6ee] dark:bg-[#08080c] border-t border-[#e3d5ba] dark:border-[#1e1c18] relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#d4af37]/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up" distance={24} duration={0.6}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fbf3e0] dark:bg-[#18140e] border border-[#c89d3c] dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Client Experiences &amp; Stories</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase tracking-tight">
                Client Reviews &amp; Stories
              </h2>
              <p className="text-xs sm:text-sm text-[#5c4c3c] dark:text-[#b0a696] font-light max-w-2xl leading-relaxed">
                Discover why brides and beauty guests across University Town, Hayatabad, and Peshawar choose Jaynaan Beauty Saloon for their memorable occasions.
              </p>
            </div>

            {/* Write a Review Button */}
            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <button
                id="write-review-btn"
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold text-[#0d0c0a] bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-[0_4px_25px_rgba(212,175,55,0.4)] transition-all duration-300 flex items-center gap-2 transform active:scale-95 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Write a Review</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Live Accurate Rating Highlight Banner */}
        <ScrollReveal direction="up" distance={20} delay={0.1} duration={0.6}>
          <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-[#fff9ec] via-white to-[#fff9ec] dark:from-[#14120e] dark:via-[#101016] dark:to-[#14120e] border border-[#c89d3c]/55 dark:border-[#d4af37]/30 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-none">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 text-[#d4af37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>
              <span className="font-serif text-sm font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                {averageRating} / 5.0 Average Rating
              </span>
              <span className="text-xs text-[#6d5c4b] dark:text-[#8f8574]">
                ({reviews.length} Client Reviews in Peshawar)
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#8f6314] dark:text-[#dfba73]">
              <ShieldCheck className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
              <span className="font-medium">Shared Peshawar Client Feedback</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Clean Responsive Showcase Grid (Zero DOM triplication) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${safePageIndex}-${cardsPerView}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleReviews.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#111118] border border-[#dfd1b7] dark:border-[#262423] hover:border-[#b58628] dark:hover:border-[#d4af37]/60 flex flex-col justify-between transition-all duration-300 shadow-[0_8px_28px_rgba(36,27,18,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)] group relative overflow-hidden hover:-translate-y-1"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#d4af37]/70 shadow-md group-hover:border-[#b58628] dark:group-hover:border-[#f3e7c4] transition-colors shrink-0">
                        <SmoothImage
                          src={t.avatarImage || AVATAR_PRESETS[0].url}
                          alt={t.name}
                          wrapperClassName="w-full h-full"
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h4 className="font-serif text-sm font-bold text-[#1f1811] dark:text-[#f5ecd2] leading-tight">
                          {t.name}
                        </h4>
                        <p className="text-[11px] text-[#6d5c4b] dark:text-[#8e8474]">
                          {t.location}
                        </p>
                      </div>
                    </div>

                    <MessageSquareQuote className="w-5 h-5 text-[#d4c3a3] dark:text-[#4a4030] group-hover:text-[#966917] dark:group-hover:text-[#d4af37] transition-colors shrink-0" />
                  </div>

                  {/* Rating Stars & Date */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1 text-[#d4af37]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < t.rating ? 'fill-[#d4af37] text-[#d4af37]' : 'text-[#d8cbb4] dark:text-[#443c2c]'
                          }`}
                        />
                      ))}
                    </div>
                    {t.date && (
                      <span className="text-[10px] text-[#6d5c4b] dark:text-[#706757] font-medium">
                        {t.date}
                      </span>
                    )}
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-[13px] text-[#3b2e21] dark:text-[#dfd8cc] leading-relaxed font-light italic">
                    "{t.quote}"
                  </p>
                </div>

                {/* Bottom Service Tag */}
                <div className="pt-4 mt-4 border-t border-[#efe5d2] dark:border-[#1f1e24] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#8f6314] dark:text-[#dfba73] line-clamp-1">
                    {t.service}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#6d5c4b] dark:text-[#635c4f] shrink-0">
                    {t.rating}.0 ★
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white dark:bg-[#15151e] border border-[#d8c7a6] dark:border-[#2b2933] hover:border-[#b58628] dark:hover:border-[#d4af37] text-[#8f6314] dark:text-[#dfba73] transition-all cursor-pointer shadow-sm dark:shadow-none"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentPageIndex(idx)}
                  aria-label={`Review page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    safePageIndex === idx
                      ? 'w-7 bg-[#966917] dark:bg-[#d4af37]'
                      : 'w-2 bg-[#d8cbb4] dark:bg-[#34313d] hover:bg-[#b58628] dark:hover:bg-[#6e6451]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white dark:bg-[#15151e] border border-[#d8c7a6] dark:border-[#2b2933] hover:border-[#b58628] dark:hover:border-[#d4af37] text-[#8f6314] dark:text-[#dfba73] transition-all cursor-pointer shadow-sm dark:shadow-none"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive "Write a Review" Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            id="review-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 dark:bg-black/80 backdrop-blur-md"
            onClick={() => !formSubmitted && setIsModalOpen(false)}
          >
            <motion.div
              id="review-modal-content"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#121218] border border-[#d4af37]/50 dark:border-[#d4af37]/40 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative overflow-hidden max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-[#5c4c3c] dark:text-[#9c9281] hover:text-[#1f1811] dark:hover:text-white hover:bg-[#f2eadc] dark:hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close review modal"
              >
                <X className="w-5 h-5" />
              </button>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#edf8f1] dark:bg-[#1b2b1a] border border-[#1c9c4d] dark:border-[#25D366] text-[#136e35] dark:text-[#25D366] flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(37,211,102,0.25)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    Review Published!
                  </h3>
                  <p className="text-xs text-[#4a3b2c] dark:text-[#cfc5b5] max-w-xs mx-auto">
                    Thank you for your feedback! Your review is now displayed in our client stories showcase.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#8f6314] dark:text-[#dfba73] font-semibold">
                      <HeartHandshake className="w-3.5 h-3.5" />
                      <span>Share Your Experience</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                      Review Jaynaan Beauty Saloon
                    </h3>
                    <p className="text-xs text-[#5c4c3c] dark:text-[#9e9483]">
                      Your honest thoughts help other ladies in Peshawar discover our services.
                    </p>
                  </div>

                  {/* Star rating selection */}
                  <div className="p-3.5 rounded-2xl bg-[#faf6ee] dark:bg-[#0c0c10] border border-[#e3d5ba] dark:border-[#23211f]">
                    <label className="block text-xs text-[#3b2e21] dark:text-[#d1c7b7] font-medium mb-1.5">
                      Your Overall Rating:
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => {
                        const isFilled = (hoverRating || rating) >= star;
                        return (
                          <button
                            key={star}
                            type="button"
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(star)}
                            className="p-1 text-2xl transition-transform hover:scale-110 focus:outline-none cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 transition-colors ${
                                isFilled
                                  ? 'fill-[#d4af37] text-[#d4af37]'
                                  : 'text-[#d8cbb4] dark:text-[#473e2e]'
                              }`}
                            />
                          </button>
                        );
                      })}
                      <span className="text-xs font-semibold text-[#8f6314] dark:text-[#dfba73] ml-2">
                        {rating === 5
                          ? '5.0 - Exceptional'
                          : rating === 4
                          ? '4.0 - Very Good'
                          : rating === 3
                          ? '3.0 - Satisfactory'
                          : `${rating}.0 Stars`}
                      </span>
                    </div>
                  </div>

                  {/* Name & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#3b2e21] dark:text-[#cfc5b5] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Fatima Shah"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#0a0a0e] border border-[#d8c7a6] dark:border-[#2b2723] focus:border-[#966917] dark:focus:border-[#d4af37] text-xs text-[#1f1811] dark:text-[#f5ecd2] placeholder-[#8a7966] dark:placeholder-[#635a4b] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#3b2e21] dark:text-[#cfc5b5] mb-1">
                        Area / City
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. University Town, Peshawar"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#0a0a0e] border border-[#d8c7a6] dark:border-[#2b2723] focus:border-[#966917] dark:focus:border-[#d4af37] text-xs text-[#1f1811] dark:text-[#f5ecd2] placeholder-[#8a7966] dark:placeholder-[#635a4b] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service Received */}
                  <div>
                    <label className="block text-xs font-medium text-[#3b2e21] dark:text-[#cfc5b5] mb-1">
                      Service Received
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#0a0a0e] border border-[#d8c7a6] dark:border-[#2b2723] focus:border-[#966917] dark:focus:border-[#d4af37] text-xs text-[#1f1811] dark:text-[#f5ecd2] outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-white dark:bg-[#121218] text-[#1f1811] dark:text-[#f5ecd2]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Avatar Style Selector */}
                  <div>
                    <label className="block text-xs font-medium text-[#3b2e21] dark:text-[#cfc5b5] mb-1.5">
                      Select Profile Look
                    </label>
                    <div className="flex items-center gap-3 overflow-x-auto pb-1">
                      {AVATAR_PRESETS.map((av, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedAvatar(av.url)}
                          className={`relative rounded-full p-0.5 transition-all cursor-pointer ${
                            selectedAvatar === av.url
                              ? 'ring-2 ring-[#d4af37] scale-105'
                              : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={av.url}
                            alt={av.label}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-xs font-medium text-[#3b2e21] dark:text-[#cfc5b5] mb-1">
                      Your Review &amp; Comments *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us about your bridal makeup look, facial glow, hair treatment, or staff service..."
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#0a0a0e] border border-[#d8c7a6] dark:border-[#2b2723] focus:border-[#966917] dark:focus:border-[#d4af37] text-xs text-[#1f1811] dark:text-[#f5ecd2] placeholder-[#8a7966] dark:placeholder-[#635a4b] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0d0c0a] bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-[0_4px_20px_rgba(212,175,55,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Post Review Now</span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
