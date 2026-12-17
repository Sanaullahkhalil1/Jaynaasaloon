import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SalonTourHygiene } from '../components/SalonTourHygiene';
import { SALON_INFO, LUXURY_IMAGES } from '../data/salonData';
import { useTheme } from '../context/ThemeContext';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Mail,
  Send,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Facebook,
  Instagram,
  Navigation,
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setFormError('Please provide your name, phone number, and your inquiry message.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div id="contact-page-container" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Contact & Location"
        scriptAccent="We Would Love to Welcome You"
        subtitle="Visit our luxury saloon in University Town, Peshawar or connect with our reception desk for inquiries and personalized booking."
        currentPageTitle="Contact Us"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.salonInterior}
      />

      <section className="py-16 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info & Opening Hours (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-2">
                  Find Us in Peshawar
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                  Jaynaan Beauty Saloon
                </h2>
                <p className="text-xs text-[#5c4c3c] dark:text-[#a69c8e] mt-2 font-light leading-relaxed">
                  Located near Iqra Chowk and Men’s Duplex on Chinar Road, University Town.
                </p>
              </div>

              {/* Information Cards */}
              <div className="space-y-3.5 text-xs">
                {/* Address */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none space-y-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#966917] dark:text-[#d4af37] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-[#7c6a57] dark:text-[#8e8474] uppercase font-semibold block">
                        Complete Studio Address
                      </span>
                      <p className="font-medium text-[#2c2217] dark:text-[#eae4d9] mt-0.5 leading-relaxed">
                        {SALON_INFO.address}
                      </p>
                      <a
                        href={SALON_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#8f6314] dark:text-[#dfba73] hover:text-[#6f4b0c] dark:hover:text-[#f5ecd2] hover:underline font-semibold mt-2 transition-colors cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Open in Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Direct Phone Lines */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#966917] dark:text-[#d4af37] shrink-0" />
                    <div>
                      <span className="text-[10px] text-[#7c6a57] dark:text-[#8e8474] uppercase font-semibold block">
                        Direct Saloon Contact
                      </span>
                      <a
                        href={`tel:${SALON_INFO.phone}`}
                        className="font-serif text-lg font-bold text-[#1f1811] dark:text-[#f5ecd2] hover:text-[#8f6314] dark:hover:text-[#dfba73] transition-colors block"
                      >
                        {SALON_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#ece2cf] dark:border-[#1e1d24] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6d5c4b] dark:text-[#a89e90]">
                    <span>Alternate saloon lines:</span>
                    <div className="flex items-center gap-2 font-medium text-[#2c2217] dark:text-[#ded8ce]">
                      <a
                        href={`tel:${SALON_INFO.altPhone1Tel}`}
                        className="hover:text-[#8f6314] dark:hover:text-[#dfba73] hover:underline transition-colors"
                      >
                        {SALON_INFO.altPhone1}
                      </a>
                      <span className="text-[#c8b99d] dark:text-[#4a453c]">/</span>
                      <a
                        href={`tel:${SALON_INFO.altPhone2Tel}`}
                        className="hover:text-[#8f6314] dark:hover:text-[#dfba73] hover:underline transition-colors"
                      >
                        {SALON_INFO.altPhone2}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Studio Email */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-5 h-5 text-[#966917] dark:text-[#d4af37] shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#7c6a57] dark:text-[#8e8474] uppercase font-semibold block">
                        Saloon Email Desk
                      </span>
                      <a
                        href={`mailto:${SALON_INFO.email}`}
                        className="font-medium text-[#1f1811] dark:text-[#f5ecd2] hover:text-[#8f6314] dark:hover:text-[#dfba73] hover:underline transition-colors block truncate"
                      >
                        {SALON_INFO.email}
                      </a>
                    </div>
                  </div>
                  <a
                    href={`mailto:${SALON_INFO.email}`}
                    className="px-3.5 py-1.5 rounded-xl bg-[#fdf6e4] dark:bg-[#1f1c14] border border-[#c89d3c]/50 dark:border-[#d4af37]/40 text-[#8f6314] dark:text-[#dfba73] font-semibold text-xs hover:bg-[#d4af37] hover:text-black transition-all shrink-0"
                  >
                    Email Us
                  </a>
                </div>

                {/* WhatsApp */}
                <div className="p-4 rounded-2xl bg-[#e9f8ee] dark:bg-[#102216] border border-[#1c9c4d]/35 dark:border-[#1d4526] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-[#127a39] dark:text-[#25D366] shrink-0" />
                    <div>
                      <span className="text-[10px] text-[#1c6b39] dark:text-[#78a885] uppercase font-semibold block">
                        Instant WhatsApp Inquiries
                      </span>
                      <span className="font-semibold text-[#113d21] dark:text-[#e8f5ec]">
                        +92 309 2187036
                      </span>
                    </div>
                  </div>

                  <a
                    href={SALON_INFO.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-[#25D366] text-black font-bold text-xs hover:brightness-110 transition-all"
                  >
                    Chat Now
                  </a>
                </div>

                {/* Social Channels */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none space-y-3">
                  <span className="text-[10px] text-[#7c6a57] dark:text-[#8e8474] uppercase font-semibold block">
                    Official Social Channels
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={SALON_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[#f7f2e8] dark:bg-[#181824] border border-[#dfd1b7] dark:border-[#2d2c3d] hover:border-[#1877F2] text-[#2c2217] dark:text-[#d6d0c4] hover:text-[#1877F2] flex items-center gap-2 text-xs font-semibold transition-all"
                    >
                      <Facebook className="w-4 h-4 text-[#1877F2]" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href={SALON_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[#f7f2e8] dark:bg-[#181824] border border-[#dfd1b7] dark:border-[#2d2c3d] hover:border-[#E1306C] text-[#2c2217] dark:text-[#d6d0c4] hover:text-[#E1306C] flex items-center gap-2 text-xs font-semibold transition-all"
                    >
                      <Instagram className="w-4 h-4 text-[#E1306C]" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>

                {/* Opening Hours Schedule */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#262423] shadow-[0_6px_18px_rgba(36,27,18,0.05)] dark:shadow-none space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1f1811] dark:text-[#f5ecd2]">
                    <Clock className="w-4 h-4 text-[#966917] dark:text-[#d4af37]" />
                    <span>Weekly Opening Hours</span>
                  </div>
                  <div className="space-y-1 text-xs text-[#4a3b2c] dark:text-[#a69c8e]">
                    {SALON_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between py-0.5 border-b border-[#ece2cf] dark:border-[#1b1a20] last:border-0">
                        <span>{h.day}</span>
                        <span className="text-[#8f6314] dark:text-[#dfba73] font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Inquiry Form & Map (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Form Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#2d2922] shadow-[0_12px_36px_rgba(36,27,18,0.08)] dark:shadow-xl">
                {submitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#d4af37]/20 text-[#8f6314] dark:text-[#dfba73] border border-[#c89d3c] dark:border-[#d4af37] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                      Message Received!
                    </h3>
                    <p className="text-xs text-[#4a3b2c] dark:text-[#b0a595] max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Jaynaan Beauty Saloon. Our desk will contact you shortly regarding your inquiry.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', phone: '', subject: 'General Inquiry', message: '' });
                      }}
                      className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#f4ecdd] dark:bg-[#211f1c] text-[#2c2217] dark:text-[#ded8ce] hover:text-[#1f1811] dark:hover:text-white cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#8f6314] dark:text-[#d4af37] font-semibold block mb-1">
                        Get in Touch
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                        Send Us a Message
                      </h3>
                      <p className="text-xs text-[#5c4c3c] dark:text-[#9c9384] mt-1">
                        Have a question about bridal appointments, party deals, or hair color? Write to us below.
                      </p>
                    </div>

                    {formError && (
                      <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-500/40 text-xs text-red-700 dark:text-red-200">
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="space-y-1">
                        <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Fatima Ali"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="0300-1234567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#d4af37]"
                      >
                        <option value="General Inquiry" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">General Inquiry</option>
                        <option value="Bridal Booking Consultation" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Bridal Booking Consultation</option>
                        <option value="Party Makeup Package for 6 + 1 Free with Hair Do" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">
                          Party Makeup Package for 6 + 1 Free with Hair Do
                        </option>
                        <option value="Keratin / Rebonding / Botox" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Keratin / Rebonding / Botox</option>
                        <option value="Korean Glass Facial" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Korean Glass Facial</option>
                        <option value="Full Body Waxing" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Full Body Waxing</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Your Message / Inquiry *</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us how we can help you..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 rounded-xl font-semibold text-xs text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry Message</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Embedded Map Section */}
              <div className="rounded-3xl overflow-hidden border border-[#dfd1b7] dark:border-[#2b2820] relative shadow-[0_12px_32px_rgba(36,27,18,0.08)] dark:shadow-2xl bg-white dark:bg-[#121218]">
                <div className="p-4 bg-[#faf6ee] dark:bg-[#151520] border-b border-[#dfd1b7] dark:border-[#252432] flex items-center justify-between">
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Click to open Jaynaan Beauty Saloon in Google Maps"
                    className="flex items-center gap-2.5 group cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#fdf6e4] dark:bg-[#252014] border border-[#c89d3c]/50 dark:border-[#d4af37]/40 group-hover:border-[#d4af37] group-hover:bg-[#d4af37]/20 flex items-center justify-center text-[#8f6314] dark:text-[#dfba73] transition-all">
                      <MapPin className="w-4 h-4 text-[#8f6314] dark:text-[#dfba73] group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-[#1f1811] dark:text-[#f5ecd2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] transition-colors">
                        Jaynaan Beauty Saloon Location
                      </h4>
                      <p className="text-[10px] text-[#6d5c4b] dark:text-[#8e8577] line-clamp-1">{SALON_INFO.address}</p>
                    </div>
                  </a>

                  {/* Icon button linking directly to Google Maps */}
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open in Google Maps"
                    aria-label="Open in Google Maps"
                    className="w-8 h-8 rounded-lg bg-white dark:bg-[#1a1a24] hover:bg-[#d4af37] border border-[#d8c7a6] dark:border-[#363445] hover:border-[#d4af37] flex items-center justify-center text-[#8f6314] dark:text-[#dfba73] hover:text-black transition-all cursor-pointer shadow-sm dark:shadow-md shrink-0"
                  >
                    <Navigation className="w-4 h-4" />
                  </a>
                </div>

                <div className="h-64 sm:h-72 relative">
                  <iframe
                    title="Jaynaan Beauty Saloon Google Map"
                    src={SALON_INFO.embedMapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: isDark ? 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' : 'none' }}
                    loading="lazy"
                  />

                  {/* Interactive Map Pin Icon on Map */}
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open exact saloon location in Google Maps"
                    aria-label="Open in Google Maps"
                    className="absolute bottom-3.5 right-3.5 z-10 w-10 h-10 rounded-xl bg-white/95 dark:bg-black/85 hover:bg-[#d4af37] text-[#8f6314] dark:text-[#dfba73] hover:text-black backdrop-blur-md border border-[#c89d3c] dark:border-[#d4af37]/60 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer group"
                  >
                    <MapPin className="w-5 h-5 group-hover:animate-bounce" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Experience & Hygiene Highlights */}
      <SalonTourHygiene />
    </div>
  );
};
