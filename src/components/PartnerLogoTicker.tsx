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
    name: 'TÜV SÜD',
    category: 'Welding & NDT Inspection Standards',
    logo: '/partners/tuv-sud.svg',
    alt: 'TÜV SÜD Certified Inspection Standards'
  },
  {
    name: 'Lincoln Electric',
    category: 'Dhanmondi Welding Testing Bays',
    logo: '/partners/lincoln-electric.svg',
    alt: 'Lincoln Electric Industrial Welding Systems'
  },
  {
    name: 'STRABAG SE',
    category: 'European Infrastructure General Contractor',
    logo: '/partners/strabag.svg',
    alt: 'STRABAG European Infrastructure'
  },
  {
    name: 'Liebherr',
    category: 'Heavy Crane & Plant Equipment',
    logo: '/partners/liebherr.svg',
    alt: 'Liebherr Heavy Equipment'
  },
  {
    name: 'TÜV Rheinland',
    category: 'EN ISO 9606-1 Welder Qualification',
    logo: '/partners/tuv-rheinland.svg',
    alt: 'TÜV Rheinland Welder Certification'
  },
  {
    name: 'VINCI Construction',
    category: 'Trans-European Concessionaire',
    logo: '/partners/vinci.svg',
    alt: 'VINCI Construction Partner Projects'
  },
  {
    name: 'ISO Certification',
    category: 'ISO 9001 / EN ISO Technical Standards',
    logo: '/partners/iso.svg',
    alt: 'ISO Quality & Technical Benchmarks'
  },
  {
    name: 'Siemens Energy',
    category: 'Industrial Automation & MEP Rigs',
    logo: '/partners/siemens.svg',
    alt: 'Siemens Industrial Engineering'
  },
  {
    name: 'Caterpillar',
    category: 'Heavy Machinery Simulators',
    logo: '/partners/caterpillar.svg',
    alt: 'Caterpillar Heavy Earthmoving Systems'
  },
  {
    name: 'Volvo Construction',
    category: 'Heavy Civil & Fleet Machinery',
    logo: '/partners/volvo.svg',
    alt: 'Volvo Construction Equipment'
  },
  {
    name: 'Schneider Electric',
    category: 'High-Voltage Switchgear & Power',
    logo: '/partners/schneiderelectric.svg',
    alt: 'Schneider Electric Power Systems'
  },
  {
    name: 'Bosch Power Tools',
    category: 'Industrial Fabrication & Fitting',
    logo: '/partners/bosch.svg',
    alt: 'Bosch Industrial Tooling'
  },
  {
    name: 'Scania Commercial',
    category: 'Heavy Transport & Logistics Fleet',
    logo: '/partners/scania.svg',
    alt: 'Scania Commercial Logistics'
  },
  {
    name: 'Hitachi Machinery',
    category: 'Hydraulic Excavator & Civil Works',
    logo: '/partners/hitachi.svg',
    alt: 'Hitachi Construction Machinery'
  },
  {
    name: 'Toyota Material Handling',
    category: 'High-Bay Reach Trucks & Logistics',
    logo: '/partners/toyota.svg',
    alt: 'Toyota Material Handling & Forklifts'
  },
  {
    name: 'Hyundai Heavy Industries',
    category: 'Marine & Structural Steelwork',
    logo: '/partners/hyundai.svg',
    alt: 'Hyundai Heavy Industries'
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
                Accredited Testing Standards & General Contractors
              </span>
              <span className="text-[11px] text-slate-500 font-sans block mt-0.5">
                Technical equipment, third-party inspection standards, and Tier-1 European & GCC enterprise deployment channels.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full shrink-0">
            <Award className="w-3.5 h-3.5 text-[#1E40AF]" />
            <span>EN ISO 9606-1 · RBA 7.0 · BMET RL-2023</span>
          </div>
        </div>
      </div>

      {/* Infinite Pure-CSS Marquee Ticker */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 animate-marquee py-3 hover:[animation-play-state:paused]">
          {[...ACCREDITED_BRANDS, ...ACCREDITED_BRANDS].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center gap-4 bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#03203D] px-6 py-3.5 rounded-2xl transition-all shadow-2xs hover:shadow-md group shrink-0 min-w-[240px]"
            >
              {/* Brand Vector SVG Logo Container */}
              <div className="h-10 w-24 flex items-center justify-center shrink-0 p-1">
                <img
                  src={brand.logo}
                  alt={brand.alt}
                  className="max-h-8 max-w-[90px] w-auto h-auto object-contain transition-transform group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Brand & Accreditation Sector Info */}
              <div className="border-l border-slate-200 pl-3">
                <div className="font-extrabold text-xs text-[#03203D] group-hover:text-[#1E40AF] transition-colors whitespace-nowrap font-display">
                  {brand.name}
                </div>
                <div className="text-[10px] text-slate-500 whitespace-nowrap font-mono mt-0.5">
                  {brand.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
