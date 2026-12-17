import React from 'react';
import { SALON_INFO } from '../data/salonData';
import { Phone, MessageCircle, Calendar } from 'lucide-react';

interface MobileFloatingActionsProps {
  onOpenBooking: () => void;
}

export const MobileFloatingActions: React.FC<MobileFloatingActionsProps> = ({
  onOpenBooking,
}) => {
  return (
    <div
      id="mobile-floating-dock"
      className="md:hidden fixed bottom-3 inset-x-3 z-40 bg-[#0d0e14]/95 backdrop-blur-xl border border-[#d4af37]/35 rounded-2xl p-2 shadow-[0_10px_35px_rgba(0,0,0,0.85)] flex items-center justify-between gap-2.5"
    >
      {/* Call Button */}
      <a
        href={`tel:${SALON_INFO.phone}`}
        className="flex-1 py-3 px-2 rounded-xl bg-[#171720] border border-[#2c2c38] flex items-center justify-center gap-1.5 text-center text-[#f0ebe3] active:scale-95 transition-all"
        aria-label="Call Jaynaan Beauty Saloon"
      >
        <Phone className="w-4 h-4 text-[#d4af37]" />
        <span className="text-xs font-semibold tracking-wide">Call</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello Jaynaan Beauty Saloon, I would like to inquire about appointments and beauty packages.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-3 px-2 rounded-xl bg-[#102416] border border-[#1b4324] flex items-center justify-center gap-1.5 text-center text-[#e3f5e8] active:scale-95 transition-all"
        aria-label="WhatsApp Jaynaan Beauty Saloon"
      >
        <MessageCircle className="w-4 h-4 text-[#25D366]" />
        <span className="text-xs font-semibold tracking-wide">WhatsApp</span>
      </a>

      {/* Primary Book Appointment Button */}
      <button
        onClick={onOpenBooking}
        className="flex-[1.4] py-3 px-3 rounded-xl bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] text-[#0d0c0a] font-bold text-xs flex items-center justify-center gap-1.5 shadow-[0_2px_15px_rgba(212,175,55,0.4)] active:scale-95 transition-all cursor-pointer"
        aria-label="Book Appointment"
      >
        <Calendar className="w-4 h-4" />
        <span>Book Appointment</span>
      </button>
    </div>
  );
};
