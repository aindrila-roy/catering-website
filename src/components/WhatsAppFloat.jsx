import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Shree Rajasthan Caterers"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#1f7a4c] px-4 py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-gold/60 transition hover:scale-105 hover:bg-[#19643e]"
    >
      <MessageCircle size={20} className="shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
