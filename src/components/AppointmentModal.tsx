import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SALON_INFO,
  getBookingOptionsByCategory,
  isBridalOrLongService,
} from '../data/salonData';
import { X, Phone, Sparkles, CheckCircle2, MessageCircle, Send, AlertCircle } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialCategory?: string;
}

const ALL_TIME_SLOTS = [
  { value: '11:00 AM', label: '11:00 AM (Opening)', isLate: false },
  { value: '12:00 PM', label: '12:00 PM', isLate: false },
  { value: '01:00 PM', label: '01:00 PM', isLate: false },
  { value: '02:00 PM', label: '02:00 PM', isLate: false },
  { value: '03:00 PM', label: '03:00 PM', isLate: false },
  { value: '04:00 PM', label: '04:00 PM (Last Bridal Slot)', isLate: false },
  { value: '05:00 PM', label: '05:00 PM', isLate: true },
  { value: '06:00 PM', label: '06:00 PM', isLate: true },
  { value: '07:00 PM', label: '07:00 PM (Express Services Only)', isLate: true },
];

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizeCategory(raw?: string): string {
  if (!raw) return 'Makeup & Bridal';
  const lower = raw.toLowerCase();
  if (lower.includes('hair')) return 'Hair Services';
  if (lower.includes('facial') || lower.includes('skin')) return 'Facial & Skin Care';
  if (lower.includes('wax')) return 'Waxing & Grooming';
  if (lower.includes('makeup') || lower.includes('bridal') || lower.includes('party') || lower.includes('custom')) {
    return 'Makeup & Bridal';
  }
  return 'Deals & Packages';
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialService = '',
  initialCategory = 'Makeup & Bridal',
}) => {
  const todayISO = useMemo(() => getTodayISO(), []);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayISO);
  const [time, setTime] = useState('11:00 AM');
  const [category, setCategory] = useState(normalizeCategory(initialCategory));
  const [service, setService] = useState(initialService);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    id: string;
    whatsappUrl: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCategory(normalizeCategory(initialCategory));
      setService(initialService || '');
      setDate((prev) => (!prev || prev < todayISO ? todayISO : prev));
      setFormError('');
    }
  }, [initialService, initialCategory, isOpen, todayISO]);

  const availableOptions = useMemo(() => {
    const opts = getBookingOptionsByCategory(category);
    // Keep custom summary strings selectable if passed from PackageBuilder/Lightbox
    if (service && !opts.some((o) => o.value === service)) {
      return [{ value: service, label: service, category, isLongBridal: isBridalOrLongService(service) }, ...opts];
    }
    return opts;
  }, [category, service]);

  const requiresEarlySlot = useMemo(() => isBridalOrLongService(service), [service]);
  const allowedSlots = useMemo(
    () => (requiresEarlySlot ? ALL_TIME_SLOTS.filter((slot) => !slot.isLate) : ALL_TIME_SLOTS),
    [requiresEarlySlot]
  );

  // Automatically snap late time slot back to 11:00 AM if switching to a 3+ hr bridal/long package
  useEffect(() => {
    if (requiresEarlySlot && ['05:00 PM', '06:00 PM', '07:00 PM'].includes(time)) {
      setTime('11:00 AM');
    }
  }, [requiresEarlySlot, time]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !phone.trim() || !date || !time || !service) {
      setFormError('Please enter your name, phone number, select a specific service, and pick a valid date & time.');
      return;
    }

    if (date < todayISO) {
      setFormError('Please choose today or a future appointment date.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          date,
          time,
          category,
          service,
          notes,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSubmittedData({
          id: data.appointment?.id || 'JYN-' + Math.floor(1000 + Math.random() * 9000),
          whatsappUrl: data.whatsappUrl,
          message: data.message,
        });
      } else {
        const waText = encodeURIComponent(
          `*New Appointment Request - Jaynaan Beauty Saloon*\n` +
            `Name: ${fullName}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nCategory: ${category}\nService: ${service}\nNotes: ${notes}`
        );
        setSubmittedData({
          id: 'JYN-' + Math.floor(1000 + Math.random() * 9000),
          whatsappUrl: `https://wa.me/${SALON_INFO.whatsappNumber}?text=${waText}`,
          message: 'Appointment request received! We will call you at ' + phone + ' to confirm.',
        });
      }
    } catch {
      const waText = encodeURIComponent(
        `*New Appointment Request - Jaynaan Beauty Saloon*\n` +
          `Name: ${fullName}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nCategory: ${category}\nService: ${service}\nNotes: ${notes}`
      );
      setSubmittedData({
        id: 'JYN-' + Math.floor(1000 + Math.random() * 9000),
        whatsappUrl: `https://wa.me/${SALON_INFO.whatsappNumber}?text=${waText}`,
        message: 'Appointment request logged! Please click below to send instant confirmation on WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFullName('');
    setPhone('');
    setNotes('');
    setFormError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="appointment-modal-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/70 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-xl w-full bg-white dark:bg-[#111116] border border-[#d4af37]/50 dark:border-[#d4af37]/40 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)] dark:shadow-[0_0_50px_rgba(0,0,0,0.9)] my-auto max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#f7f1e5] hover:bg-[#efe5d2] dark:bg-[#1a1a24] border border-[#dfd1b7] dark:border-white/10 text-[#3b2e21] dark:text-[#d1c7b7] hover:text-[#1f1811] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Booking Modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedData ? (
              <div className="text-center py-6 space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#fbf3e0] dark:bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center mx-auto text-[#8f6314] dark:text-[#dfba73]">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] text-[#8f6314] dark:text-[#d4af37] uppercase">
                    Reference ID: {submittedData.id}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2] mt-1">
                    Appointment Requested!
                  </h3>
                  <p className="text-xs text-[#4a3b2c] dark:text-[#b8ad9e] mt-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{fullName}</strong>. Our staff at Jaynaan Beauty Saloon (University Town, Peshawar) will contact you shortly on <strong>{phone}</strong> to confirm your exact slot.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#faf6ee] dark:bg-[#181822] border border-[#dfd1b7] dark:border-[#2c2b38] text-xs text-[#3b2e21] dark:text-[#ded8ce] text-left space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6d5c4b] dark:text-[#8e8576] shrink-0">Service:</span>
                    <span className="font-medium text-[#1f1811] dark:text-[#f5ecd2] text-right">{service}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6d5c4b] dark:text-[#8e8576] shrink-0">Preferred Date &amp; Time:</span>
                    <span className="font-medium text-[#1f1811] dark:text-[#f5ecd2]">{date} at {time}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6d5c4b] dark:text-[#8e8576] shrink-0">Studio:</span>
                    <span className="font-medium text-[#1f1811] dark:text-[#f5ecd2]">Iqra Chowk, University Town</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-black" />
                    <span>Confirm Instantly via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full py-3 px-4 rounded-xl bg-[#f3ece0] hover:bg-[#e5d6ba] dark:bg-[#1c1c24] dark:hover:bg-[#252530] text-xs text-[#3b2e21] dark:text-[#b0a595] hover:text-[#1f1811] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Done / Book Another Service
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#8f6314] dark:text-[#d4af37] uppercase mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Jaynaan Beauty Saloon</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    Book Your Appointment
                  </h3>
                  <p className="text-xs text-[#5c4c3c] dark:text-[#a39887] mt-1 font-light">
                    Please provide your preferred details. Our saloon coordinator will call to confirm slot availability.
                  </p>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-500/40 text-xs text-red-800 dark:text-red-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d6cfc2]">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ayesha Khan"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#181822] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#966917] dark:focus:border-[#d4af37]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d6cfc2]">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="0300-1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#181822] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#966917] dark:focus:border-[#d4af37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d6cfc2]">Service Category *</label>
                    <select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        setService('');
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#181822] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#966917] dark:focus:border-[#d4af37]"
                    >
                      <option value="Makeup & Bridal">Makeup &amp; Bridal Artistry</option>
                      <option value="Hair Services">Hair Services &amp; Color</option>
                      <option value="Facial & Skin Care">Facial &amp; Skin Care</option>
                      <option value="Waxing & Grooming">Waxing &amp; Grooming</option>
                      <option value="Deals & Packages">All Deals &amp; Packages</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d6cfc2]">Specific Service *</label>
                    <select
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#181822] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#966917] dark:focus:border-[#d4af37]"
                    >
                      <option value="">-- Choose Treatment / Deal --</option>
                      {availableOptions.map((srv, idx) => (
                        <option key={idx} value={srv.value}>
                          {srv.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d6cfc2]">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      min={todayISO}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#181822] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#966917] dark:focus:border-[#d4af37]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d6cfc2]">Preferred Time *</label>
                    <select
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#181822] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#966917] dark:focus:border-[#d4af37]"
                    >
                      {allowedSlots.map((slot) => (
                        <option key={slot.value} value={slot.value}>
                          {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {requiresEarlySlot && (
                  <p className="text-[11px] text-[#7a520c] dark:text-[#dfba73] bg-[#fbf3e0] dark:bg-[#211b11] border border-[#c89d3c]/50 dark:border-[#d4af37]/30 px-3 py-2 rounded-xl">
                    Bridal &amp; full makeover sessions require 3+ hours. Since the saloon closes at 8:00 PM, slots up to 4:00 PM are shown.
                  </p>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d6cfc2]">Special Request / Hair Length / Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Mention hair length (Shoulder/Mid/Waist), bridal function time, or number of guests..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#fcfaf5] dark:bg-[#181822] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#966917] dark:focus:border-[#d4af37]"
                  />
                </div>

                <p className="text-[11px] text-[#6d5c4b] dark:text-[#8e8474] leading-tight">
                  * Submitting this form sends an appointment request. Our saloon desk will call to confirm final timing.
                </p>

                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl font-semibold text-xs text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 active:scale-95 transition-all shadow-[0_2px_20px_rgba(212,175,55,0.35)] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Submitting Request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request Appointment</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-4 text-xs text-[#5c4c3c] dark:text-[#a39989] pt-1">
                    <span>Or speak directly:</span>
                    <a href={`tel:${SALON_INFO.phone}`} className="text-[#8f6314] dark:text-[#dfba73] font-semibold hover:underline flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      <span>{SALON_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
