import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  ChevronDown, 
  Phone, 
  Menu, 
  X, 
  Building2, 
  Globe2, 
  Wrench, 
  HardHat, 
  Truck, 
  Factory, 
  Wheat, 
  HeartHandshake 
} from 'lucide-react';
import { 
  BRAND_NAME, 
  BRAND_TAGLINE, 
  PHONE_DISPLAY, 
  RECRUITING_LICENSE, 
  BMET_CLEARANCE, 
  ETHICAL_STANDARD 
} from '../constants';
import DemandOrderModal from './DemandOrderModal';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [corridorsOpen, setCorridorsOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const corridors = [
    { name: 'Romania (EU)', path: '/romania', flag: '🇷🇴', desc: 'IGI Aviz de Muncă · 45-Day Construction & Logistics SLA' },
    { name: 'Poland (EU Schengen)', path: '/poland', flag: '🇵🇱', desc: 'Voivodeship Type A · Industrial & Warehouse Automation' },
    { name: 'Italy (EU Schengen)', path: '/italy', flag: '🇮🇹', desc: 'Decreto Flussi Quotas · Agriculture & Transport' },
    { name: 'Saudi Arabia (GCC)', path: '/saudi-arabia', flag: '🇸🇦', desc: 'Vision 2030 Mega Projects · Qiwa & Musaned Integrated' },
    { name: 'Malaysia (ASEAN)', path: '/malaysia', flag: '🇲🇾', desc: 'KESUMA Quotas · JTKSM Act Sec 60K & Employer-Pay Model' },
  ];

  const sectors = [
    { name: 'Heavy Civil & Structural Construction', icon: HardHat, desc: '3G/6G Welders, Formwork, Rebar, MEP Crews' },
    { name: 'Manufacturing & CNC Metal Fabrication', icon: Factory, desc: 'SMT Cleanroom, Lathe Technicians, Assemblers' },
    { name: 'Logistics, Fulfillment & Cold-Chain', icon: Truck, desc: 'Forklift Operators, RF Pickers, Category C/CE Drivers' },
    { name: 'Commercial Agriculture & Plantation', icon: Wheat, desc: 'Mechanized Harvesters, Greenhouse Supervisors' },
    { name: 'Institutional Healthcare & Caregiving', icon: HeartHandshake, desc: 'BTEB Certified Caregivers & English Assisted Living' },
  ];

  return (
    <>
      {/* 01. Top Regulatory Compliance Strip */}
      <div className="bg-[#011427] text-slate-300 text-[11px] font-mono py-1.5 px-4 border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {RECRUITING_LICENSE}
            </span>
            <span className="hidden lg:inline text-slate-600">|</span>
            <span className="hidden lg:inline text-slate-400">{BMET_CLEARANCE}</span>
            <span className="hidden xl:inline text-slate-600">|</span>
            <span className="hidden xl:inline text-[#639CC5]">{ETHICAL_STANDARD}</span>
          </div>

          <div className="flex items-center gap-4">
            <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} className="flex items-center gap-1 hover:text-white transition-colors">
              <Phone className="w-3 h-3 text-[#EB2F33]" />
              <span>B2B Desk: {PHONE_DISPLAY}</span>
            </a>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Dhanmondi HQ, Dhaka</span>
          </div>
        </div>
      </div>

      {/* Main Corporate Header */}
      <nav className="bg-[#03203D] border-b border-[#639CC5]/20 sticky top-0 z-40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          {/* Executive Brandmark */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#011427] to-[#062F59] border border-[#639CC5]/40 flex items-center justify-center text-white shadow-lg group-hover:border-[#639CC5] transition-all">
              <Building2 className="w-5 h-5 text-[#639CC5]" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-white tracking-tight flex items-center gap-1.5 font-display">
                <span>KEYSTONE</span>
                <span className="text-[#639CC5]">OVERSEAS</span>
              </div>
              <span className="block text-[9px] text-[#639CC5] font-mono uppercase tracking-widest">
                Licensed Cross-Border Staffing
              </span>
            </div>
          </Link>

          {/* Desktop Executive 4-Pillar Navigation */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-200">
            {/* 1. Corridors Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setCorridorsOpen(true)}
              onMouseLeave={() => setCorridorsOpen(false)}
            >
              <button 
                className="flex items-center gap-1 hover:text-[#639CC5] transition-colors cursor-pointer py-1"
                aria-expanded={corridorsOpen}
              >
                <span>Active Corridors</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#639CC5]" />
              </button>

              {corridorsOpen && (
                <div className="absolute top-full left-0 w-80 bg-[#011427] border border-[#639CC5]/30 rounded-xl p-3 shadow-2xl animate-fade-in space-y-1">
                  {corridors.map((c) => (
                    <Link
                      key={c.path}
                      to={c.path}
                      className="block p-2.5 rounded-lg hover:bg-[#639CC5]/10 transition-colors group"
                      onClick={() => setCorridorsOpen(false)}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{c.flag}</span>
                        <span className="font-semibold text-white group-hover:text-[#639CC5] text-sm">{c.name}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 ml-6">{c.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Industry Sectors Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setSectorsOpen(true)}
              onMouseLeave={() => setSectorsOpen(false)}
            >
              <button 
                className="flex items-center gap-1 hover:text-[#639CC5] transition-colors cursor-pointer py-1"
                aria-expanded={sectorsOpen}
              >
                <span>Industry Sectors</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#639CC5]" />
              </button>

              {sectorsOpen && (
                <div className="absolute top-full left-0 w-88 bg-[#011427] border border-[#639CC5]/30 rounded-xl p-3 shadow-2xl animate-fade-in space-y-1">
                  {sectors.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.name}
                        href="/#trades"
                        className="block p-2.5 rounded-lg hover:bg-[#639CC5]/10 transition-colors group"
                        onClick={() => setSectorsOpen(false)}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#639CC5] group-hover:text-white" />
                          <span className="font-semibold text-white group-hover:text-[#639CC5] text-xs">{s.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 ml-6">{s.desc}</p>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. Compliance & SLA */}
            <a href="/#compliance" className="hover:text-[#639CC5] transition-colors">
              Compliance & SLA
            </a>

            {/* 4. Trade Testing Facility */}
            <a href="/#trade-testing" className="hover:text-[#639CC5] transition-colors">
              Trade Testing Bays
            </a>
          </div>

          {/* Rightmost Primary CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-lg hover:shadow-red-900/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Submit Demand Order</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Flyout Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#011427] border-b border-[#639CC5]/20 px-4 py-6 space-y-4 animate-fade-in text-sm">
            <div className="font-mono text-xs uppercase tracking-wider text-[#639CC5] mb-2 font-bold">Active Corridors</div>
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
              {corridors.map((c) => (
                <Link
                  key={c.path}
                  to={c.path}
                  className="p-2 rounded bg-[#03203D] border border-[#639CC5]/20 flex items-center gap-2 text-white font-medium text-xs"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{c.flag}</span>
                  <span>{c.name.split(' ')[0]}</span>
                </Link>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <a href="/#trades" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white font-semibold">
                Industry Sectors & Trades
              </a>
              <a href="/#compliance" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white font-semibold">
                BMET & Statutory Compliance
              </a>
              <a href="/#trade-testing" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white font-semibold">
                Dhanmondi Trade Screening Facility
              </a>
            </div>

            <div className="pt-4">
              <button
                onClick={() => { setMobileMenuOpen(false); setIsModalOpen(true); }}
                className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg text-center cursor-pointer"
              >
                Submit Demand Order
              </button>
            </div>
          </div>
        )}
      </nav>

      <DemandOrderModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
