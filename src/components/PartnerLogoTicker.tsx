import React from 'react';
import { ShieldCheck, Building2 } from 'lucide-react';

interface PartnerAgency {
  name: string;
  country: string;
  flag: string;
  sector: string;
  code: string;
}

const PARTNERS: PartnerAgency[] = [
  { name: 'Bucharest Metro Lot 2 Consortium', country: 'Romania', flag: '🇷🇴', sector: 'Civil Heavy Infrastructure', code: 'RO-IGI-2024' },
  { name: 'Katowice Logistics & Automation', country: 'Poland', flag: '🇵🇱', sector: 'Tier-1 Automotive & Supply Chain', code: 'PL-VOIV-08' },
  { name: 'Milano Costruzioni & Pre-Cast', country: 'Italy', flag: '🇮🇹', sector: 'Structural Concrete & Rail', code: 'IT-FLUSSI-14' },
  { name: 'Riyadh Infrastructure Joint Venture', country: 'Saudi Arabia', flag: '🇸🇦', sector: 'Vision 2030 Mega Projects', code: 'SA-QIWA-99' },
  { name: 'Selangor Industrial Automation Hub', country: 'Malaysia', flag: '🇲🇾', sector: 'SMT Cleanroom & Electronics', code: 'MY-JTK-60K' },
  { name: 'Trans-Carpathian Highway JV', country: 'Romania', flag: '🇷🇴', sector: 'Bridge & Highway Engineering', code: 'RO-CNAIR-41' },
  { name: 'Silesian Heavy Metal Fabrication', country: 'Poland', flag: '🇵🇱', sector: 'High-Pressure Steam & Piping', code: 'PL-TUV-22' },
  { name: 'Veneto Cold-Chain Fulfillment', country: 'Italy', flag: '🇮🇹', sector: 'Automated Logistics & Cold Storage', code: 'IT-LOG-03' }
];

export default function PartnerLogoTicker() {
  return (
    <section className="bg-white border-b border-slate-200 py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#03203D]">
              Accredited International Partner Consortia & Direct Employers
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Active European & GCC Supply Agreements · 100% Employer-Pays Principle
          </span>
        </div>
      </div>

      {/* Infinite Pure-CSS Marquee Ticker */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max gap-6 animate-marquee py-2 hover:[animation-play-state:paused]">
          {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex items-center gap-3 bg-slate-50 hover:bg-white border border-slate-200 hover:border-[#03203D] px-5 py-3 rounded-xl transition-all shadow-2xs group flex-shrink-0"
            >
              <div className="w-10 h-10 rounded-lg bg-[#03203D] text-white flex items-center justify-center font-bold text-base shadow-xs group-hover:scale-105 transition-transform flex-shrink-0">
                {partner.flag}
              </div>
              <div>
                <div className="font-extrabold text-xs text-[#03203D] group-hover:text-[#1E40AF] transition-colors whitespace-nowrap font-display">
                  {partner.name}
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 whitespace-nowrap mt-0.5">
                  <span className="text-[#03203D] font-semibold">{partner.country}</span>
                  <span>•</span>
                  <span>{partner.sector}</span>
                  <span>•</span>
                  <span className="text-slate-400 font-mono">#{partner.code}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
