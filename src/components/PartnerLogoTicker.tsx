import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

interface AccreditedBrand {
  name: string;
  category: string;
  logo: string;
  alt: string;
}

const ACCREDITED_BRANDS: AccreditedBrand[] = [
  {
    name: 'BMET Bangladesh',
    category: 'Bureau of Manpower, Employment & Training',
    logo: '/partners/bmet.svg',
    alt: 'BMET Bureau of Manpower Employment and Training Bangladesh'
  },
  {
    name: 'BAIRA',
    category: 'Bangladesh Association of Int\'l Recruiting Agencies',
    logo: '/partners/baira.svg',
    alt: 'BAIRA Bangladesh Association of International Recruiting Agencies'
  },
  {
    name: 'Ministry of Expatriates\' Welfare',
    category: 'Regulatory Ministry · Govt. of Bangladesh',
    logo: '/partners/expatriates-welfare-ministry.svg',
    alt: 'Ministry of Expatriates Welfare and Overseas Employment'
  },
  {
    name: 'Probashi Kallyan Bank',
    category: 'Specialized Bank for Overseas Wage Earners',
    logo: '/partners/probashi-kallyan-bank.svg',
    alt: 'Probashi Kallyan Bank Bangladesh'
  },
  {
    name: 'Biman Bangladesh Airlines',
    category: 'National Flag Carrier · Worker Air Transit',
    logo: '/partners/biman-bangladesh.svg',
    alt: 'Biman Bangladesh Airlines National Carrier'
  },
  {
    name: 'BTEB',
    category: 'Technical Education & Trade Certification',
    logo: '/partners/bteb.svg',
    alt: 'Bangladesh Technical Education Board'
  },
  {
    name: 'BOESL',
    category: 'State-Owned Overseas Employment Enterprise',
    logo: '/partners/boesl.svg',
    alt: 'Bangladesh Overseas Employment and Services Ltd'
  },
  {
    name: 'NSDA Bangladesh',
    category: 'National Skills Development Authority · PMO',
    logo: '/partners/nsda.svg',
    alt: 'National Skills Development Authority Prime Ministers Office'
  },
  {
    name: 'TTC Bangladesh',
    category: 'Technical Training Centre · BMET Bay Testing',
    logo: '/partners/ttc.svg',
    alt: 'Technical Training Centre Bangladesh BMET'
  },
  {
    name: 'Sonali Bank PLC',
    category: 'National Treasury & Probashi Remittance',
    logo: '/partners/sonali-bank.svg',
    alt: 'Sonali Bank PLC Probashi Wage Remittance'
  },
  {
    name: 'Islami Bank Bangladesh',
    category: 'Expatriate Wage Remittance Leader',
    logo: '/partners/islami-bank.svg',
    alt: 'Islami Bank Bangladesh PLC Expatriate Remittance'
  },
  {
    name: 'bKash Probashi Remittance',
    category: 'Instant Digital Expatriate Remittance',
    logo: '/partners/bkash-remittance.svg',
    alt: 'bKash Probashi Wage Remittance Corridor'
  },
  {
    name: 'Agrani Bank PLC',
    category: 'Agrani Remittance House (EU & GCC)',
    logo: '/partners/agrani-bank.svg',
    alt: 'Agrani Bank PLC International Remittance Network'
  }
];

export default function PartnerLogoTicker() {
  return (
    <section className="bg-white border-b border-slate-200 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-red-50 text-[#EB2F33] border border-red-100">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-extrabold text-[#03203D] uppercase tracking-wider font-mono block">
                National Statutory Bodies &amp; Overseas Employment Ecosystem
              </span>
              <span className="text-[11px] text-slate-500 font-sans block mt-0.5">
                Sovereign manpower accreditation, national trade skills certification, expatriate welfare banking, and flag carrier air transit.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full shrink-0">
            <Award className="w-3.5 h-3.5 text-[#1E40AF]" />
            <span>BMET Clearance · BAIRA Member · BTEB Testing · RL-1840 Sub-Agent</span>
          </div>
        </div>
      </div>

      {/* Infinite Pure-CSS Marquee Ticker — Logos Only (Bigger & Clean) */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 animate-marquee py-3 hover:[animation-play-state:paused]">
          {[...ACCREDITED_BRANDS, ...ACCREDITED_BRANDS].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="h-20 sm:h-24 px-6 sm:px-8 py-3 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-[#03203D] rounded-2xl transition-all shadow-2xs hover:shadow-md group shrink-0 min-w-[240px] sm:min-w-[270px] flex items-center justify-center cursor-pointer"
              title={`${brand.name} · ${brand.category}`}
            >
              {/* Only the Logo — Bigger & Prominent */}
              <img
                src={brand.logo}
                alt={brand.alt}
                width="240"
                height="65"
                className="max-h-12 sm:max-h-14 max-w-[200px] sm:max-w-[230px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
