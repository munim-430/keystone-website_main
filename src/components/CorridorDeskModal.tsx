import React from 'react';
import { X, MessageCircle, ExternalLink, Globe2 } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

interface CorridorDesk {
  country: string;
  flag: string;
  deskName: string;
  languages: string;
  hours: string;
  prefillMessage: string;
}

const CORRIDOR_DESKS: CorridorDesk[] = [
  {
    country: 'Romania (EU)',
    flag: '🇷🇴',
    deskName: 'Biroul România · IGI Quota Desk',
    languages: 'Romanian & English',
    hours: '09:00 – 18:00 EET',
    prefillMessage: 'Bună ziua Keystone Overseas. Inquiring about Romanian IGI Aviz de Muncă workforce allocation.'
  },
  {
    country: 'Poland (EU Schengen)',
    flag: '🇵🇱',
    deskName: 'Dział Polski · Voivodeship Type A',
    languages: 'Polish & English',
    hours: '09:00 – 18:00 CET',
    prefillMessage: 'Dzień dobry Keystone Overseas. Inquiring about Polish Voivodeship Type A skilled workforce.'
  },
  {
    country: 'Italy (EU Schengen)',
    flag: '🇮🇹',
    deskName: 'Desk Italia · Decreto Flussi',
    languages: 'Italian & English',
    hours: '09:00 – 18:00 CET',
    prefillMessage: 'Buongiorno Keystone Overseas. Inquiring about Italian Decreto Flussi Nulla Osta workforce.'
  },
  {
    country: 'Saudi Arabia & GCC',
    flag: '🇸🇦',
    deskName: 'GCC Enterprise Division · Qiwa',
    languages: 'Arabic & English',
    hours: '24/7 Priority Line',
    prefillMessage: 'Assalamu Alaikum Keystone Overseas. Inquiring about Vision 2030 / Qiwa MEP & civil manpower.'
  }
];

interface CorridorDeskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CorridorDeskModal({ isOpen, onClose }: CorridorDeskModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-black/[0.08] text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#03203D] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Globe2 className="w-5 h-5 text-[#EB2F33]" />
            <div>
              <h3 className="font-bold text-sm">Regional European & GCC Liaisons</h3>
              <p className="text-[11px] text-slate-300 font-mono">Select your corridor for native language desk</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close Corridor Routing"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-2.5">
          {CORRIDOR_DESKS.map((desk) => (
            <a
              key={desk.country}
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(desk.prefillMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FBFBFD] hover:bg-blue-50/60 border border-black/[0.06] hover:border-[#03203D] transition-all group"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{desk.flag}</span>
                <div>
                  <span className="font-bold text-xs text-[#03203D] block group-hover:text-[#1E40AF]">
                    {desk.deskName}
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono block mt-0.5">
                    {desk.languages} · {desk.hours}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
                <MessageCircle className="w-4 h-4" />
                <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
