import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { HOSTEL_INFO, buildWhatsAppUrl } from '../data/hostelData';

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-zinc-200 px-3 py-2.5 flex gap-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <a
        href={`tel:${HOSTEL_INFO.primaryPhone}`}
        className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-zinc-300 bg-white text-zinc-900 font-bold text-sm active:scale-95 transition-transform"
      >
        <Phone className="w-4 h-4 text-[#12372A]" />
        Call Now
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#12372A] text-white font-bold text-sm active:scale-95 transition-transform"
      >
        <MessageCircle className="w-4 h-4 text-amber-400" />
        WhatsApp
      </a>
    </div>
  );
}