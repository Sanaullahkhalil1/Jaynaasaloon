import React, { useState, useMemo, useEffect } from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SalonTourHygiene } from '../components/SalonTourHygiene';
import { TreatmentFinderQuiz } from '../components/TreatmentFinderQuiz';
import {
  SALON_INFO,
  LUXURY_IMAGES,
  getBookingOptionsByCategory,
  isBridalOrLongService,
} from '../data/salonData';
import {
  Phone,
  CheckCircle2,
  MessageCircle,
  Send,
  Crown,
  AlertCircle,
} from 'lucide-react';

interface BookAppointmentPageProps {
  onNavigate: (page: PageId) => void;
}

const ALL_TIME_SLOTS = [
  { value: '11:00 AM', label: '11:00 AM (Opening Slot)', isLate: false },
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

function normalizeQuizCategory(raw?: string): string {
  if (!raw) return 'Makeup & Bridal';
  const lower = raw.toLowerCase();
  if (lower.includes('hair')) return 'Hair Services';
  if (lower.includes('facial') || lower.includes('skin')) return 'Facial & Skin Care';
  if (lower.includes('wax')) return 'Waxing & Grooming';
  if (lower.includes('makeup') || lower.includes('bridal') || lower.includes('party')) {
    return 'Makeup & Bridal';
  }
  return 'Deals & Packages';
}

export const BookAppointmentPage: React.FC<BookAppointmentPageProps> = ({
  onNavigate,
}) => {
  const todayISO = useMemo(() => getTodayISO(), []);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayISO);
  const [time, setTime] = useState('11:00 AM');
  const [category, setCategory] = useState('Makeup & Bridal');
  const [service, setService] = useState('Bridal OR Valima Signature Makeup');
  const [hairLength, setHairLength] = useState<'Shoulder' | 'Mid-Back' | 'Waist'>('Shoulder');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    id: string;
    whatsappUrl: string;
    message: string;
  } | null>(null);

  const currentServiceOptions = useMemo(() => {
    const opts = getBookingOptionsByCategory(category);
    if (service && !opts.some((o) => o.value === service)) {
      return [
        {
          value: service,
          label: service,
          category,
          isLongBridal: isBridalOrLongService(service),
        },
        ...opts,
      ];
    }
    return opts;
  }, [category, service]);

  const requiresEarlySlot = useMemo(() => isBridalOrLongService(service), [service]);
  const allowedSlots = useMemo(
    () => (requiresEarlySlot ? ALL_TIME_SLOTS.filter((slot) => !slot.isLate) : ALL_TIME_SLOTS),
    [requiresEarlySlot]
  );

  useEffect(() => {
    if (requiresEarlySlot && ['05:00 PM', '06:00 PM', '07:00 PM'].includes(time)) {
      setTime('11:00 AM');
    }
  }, [requiresEarlySlot, time]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !phone.trim() || !date || !time || !service) {
      setFormError('Please fill out your name, phone number, specific service, date, and time slot.');
      return;
    }

    if (date < todayISO) {
      setFormError('Please select today or a future appointment date.');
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
          notes: `${category === 'Hair Services' ? `[Hair Length: ${hairLength}] ` : ''}${notes}`,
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
        throw new Error('API fallback needed');
      }
    } catch {
      const waText = encodeURIComponent(
        `*New Appointment Booking - Jaynaan Beauty Saloon*\n` +
          `Name: ${fullName}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nCategory: ${category}\nService: ${service}\n${
            category === 'Hair Services' ? `Hair Length: ${hairLength}\n` : ''
          }Notes: ${notes}`
      );
      setSubmittedData({
        id: 'JYN-' + Math.floor(1000 + Math.random() * 9000),
        whatsappUrl: `https://wa.me/${SALON_INFO.whatsappNumber}?text=${waText}`,
        message: 'Your request has been recorded. Please verify with our reception desk.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="book-appointment-page" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Book Your Saloon Experience"
        scriptAccent="Reserve Your Time"
        subtitle="Schedule your signature bridal look, restorative keratin hair therapy, or rejuvenating facial at our University Town studio."
        currentPageTitle="Book Appointment"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.bridalGlamour}
      />

      <section className="py-16 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#2d2922] rounded-3xl p-6 sm:p-10 shadow-[0_15px_45px_rgba(36,27,18,0.08)] dark:shadow-[0_15px_50px_rgba(0,0,0,0.8)]">
            {submittedData ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-16 h-16 rounded-full bg-[#d4af37]/20 border border-[#c89d3c] dark:border-[#d4af37] flex items-center justify-center mx-auto text-[#8f6314] dark:text-[#dfba73]">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <span className="text-[11px] font-bold tracking-[0.25em] text-[#8f6314] dark:text-[#d4af37] uppercase">
                    Booking Request ID: {submittedData.id}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2] mt-1">
                    Thank You, {fullName}!
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4a3b2c] dark:text-[#b8ad9e] mt-2 max-w-lg mx-auto leading-relaxed">
                    Your appointment request for <strong>{service}</strong> on <strong>{date} at {time}</strong> has been logged. Our receptionist will call <strong>{phone}</strong> to confirm your slot availability.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#faf6ee] dark:bg-[#181824] border border-[#dfd1b7] dark:border-[#2c2b3c] max-w-md mx-auto text-left space-y-2 text-xs text-[#3b2e21] dark:text-[#ded8ce]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6d5c4b] dark:text-[#8e8474] shrink-0">Service Requested:</span>
                    <span className="font-medium text-[#1f1811] dark:text-[#f5ecd2] text-right">{service}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6d5c4b] dark:text-[#8e8474] shrink-0">Studio Location:</span>
                    <span className="font-medium text-[#1f1811] dark:text-[#f5ecd2] text-right">{SALON_INFO.area}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6d5c4b] dark:text-[#8e8474] shrink-0">Operating Hours:</span>
                    <span className="font-medium text-[#8f6314] dark:text-[#dfba73]">11:00 AM – 8:00 PM</span>
                  </div>
                </div>

                <div className="pt-2 max-w-md mx-auto space-y-3">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-black" />
                    <span>Send Immediate Confirmation on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setFullName('');
                      setPhone('');
                      setNotes('');
                      setFormError('');
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-[#f4ecdd] dark:bg-[#1c1c27] text-xs text-[#4a3b2c] dark:text-[#b8ad9e] hover:text-[#1f1811] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Book Another Service
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fdf6e4] dark:bg-[#1c1710] border border-[#c89d3c]/50 dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium mb-2">
                    <Crown className="w-3.5 h-3.5" />
                    <span>Direct Saloon Reservation</span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                    Online Appointment Request
                  </h2>
                  <p className="text-xs text-[#5c4c3c] dark:text-[#9e9383] mt-1">
                    Fill out your preferences below. Our saloon desk will promptly contact you to confirm availability.
                  </p>
                </div>

                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-500/40 text-xs text-red-700 dark:text-red-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mahnoor Tariq"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Phone Number (03XX-XXXXXXX) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="0309-1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Service Category *</label>
                    <select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        setService('');
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="Makeup & Bridal" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Makeup &amp; Bridal Artistry</option>
                      <option value="Hair Services" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Hair Services &amp; Color</option>
                      <option value="Facial & Skin Care" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Facial &amp; Skin Care</option>
                      <option value="Waxing & Grooming" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">Waxing &amp; Grooming</option>
                      <option value="Deals & Packages" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">All Deals &amp; Packages</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Specific Service *</label>
                    <select
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="" className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">-- Choose Service or Deal --</option>
                      {currentServiceOptions.map((srv, idx) => (
                        <option key={idx} value={srv.value} className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">
                          {srv.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {category === 'Hair Services' && (
                  <div className="p-4 rounded-2xl bg-[#faf6ee] dark:bg-[#18171f] border border-[#dfd1b7] dark:border-[#2e2b38] space-y-2">
                    <label className="text-xs font-medium text-[#8f6314] dark:text-[#dfba73]">Select Your Hair Length:</label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['Shoulder', 'Mid-Back', 'Waist'] as const).map((len) => (
                        <button
                          key={len}
                          type="button"
                          onClick={() => setHairLength(len)}
                          className={`py-2 text-xs rounded-xl font-medium transition-all cursor-pointer ${
                            hairLength === len
                              ? 'bg-[#d4af37] text-black font-bold shadow-md'
                              : 'bg-white dark:bg-[#20202c] border border-[#dfd1b7] dark:border-transparent text-[#4a3b2c] dark:text-[#a89e90] hover:text-[#1f1811] dark:hover:text-white'
                          }`}
                        >
                          {len} Length
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      min={todayISO}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Preferred Time Slot *</label>
                    <select
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      {allowedSlots.map((slot) => (
                        <option key={slot.value} value={slot.value} className="bg-white dark:bg-[#191924] text-[#1f1811] dark:text-white">
                          {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {requiresEarlySlot && (
                  <p className="text-[11px] text-[#7a530d] dark:text-[#dfba73] bg-[#fdf6e4] dark:bg-[#211b11] border border-[#c89d3c]/50 dark:border-[#d4af37]/30 px-3.5 py-2.5 rounded-xl">
                    Bridal &amp; full group makeover packages require 3+ hours. Since the saloon closes at 8:00 PM, time slots up to 4:00 PM are displayed.
                  </p>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#3b2e21] dark:text-[#d4cdbf]">Special Requests / Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Mention any skin sensitivity, previous color/henna, wedding date, number of party guests, etc."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#fcfaf5] dark:bg-[#191924] border border-[#d8c7a6] dark:border-[#2e2d3d] text-xs text-[#1f1811] dark:text-white placeholder-[#8a7966] dark:placeholder-[#686257] focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <p className="text-[11px] text-[#6d5c4b] dark:text-[#8e8474]">
                  * Please note: Submitting this form sends an appointment request. Our saloon reception will contact you to confirm availability.
                </p>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_25px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Sending Request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request Appointment Now</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#5c4c3c] dark:text-[#9e9383] pt-2 px-1">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#966917] dark:text-[#d4af37]" />
                      <span>For instant phone booking:</span>
                      <a href={`tel:${SALON_INFO.phone}`} className="text-[#8f6314] dark:text-[#dfba73] font-bold hover:underline">
                        {SALON_INFO.phoneDisplay}
                      </a>
                    </div>
                    <a
                      href={SALON_INFO.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#127a39] dark:text-[#25D366] hover:underline font-semibold mt-1 sm:mt-0 flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Quick Inquiry</span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <TreatmentFinderQuiz
        onBookTreatment={(title, cat) => {
          setCategory(normalizeQuizCategory(cat));
          setService(title);
          window.scrollTo({ top: 320, behavior: 'smooth' });
        }}
      />

      <SalonTourHygiene />
    </div>
  );
};
