import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  ChevronDown, 
  Phone, 
  Menu, 
  X, 
  Building2, 
  HardHat, 
  Truck, 
  Factory, 
  Wheat, 
  HeartHandshake 
} from 'lucide-react';
import { 
  BRAND_NAME, 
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
      <div className="bg-[#03203D] text-slate-200 text-[11px] font-mono py-1.5 px-4 border-b border-[#03203D]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {RECRUITING_LICENSE}
            </span>
            <span className="hidden lg:inline text-slate-500">|</span>
            <span className="hidden lg:inline text-slate-300">{BMET_CLEARANCE}</span>
            <span className="hidden xl:inline text-slate-500">|</span>
            <span className="hidden xl:inline text-blue-200">{ETHICAL_STANDARD}</span>
          </div>

          <div className="flex items-center gap-4">
            <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} className="flex items-center gap-1 text-white hover:text-[#EB2F33] transition-colors">
              <Phone className="w-3 h-3 text-[#EB2F33]" />
              <span>B2B Desk: {PHONE_DISPLAY}</span>
            </a>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">Dhanmondi HQ, Dhaka</span>
          </div>
        </div>
      </div>

      {/* Main Corporate Header — 60% White Background with 30% Egyptian Blue Typography & 10% Scarlet Red CTA */}
      <nav className="bg-white/95 border-b border-slate-200 sticky top-0 z-40 backdrop-blur-xl shadow-xs">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          {/* Executive Brandmark */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#03203D] border border-[#03203D] flex items-center justify-center text-white shadow-md group-hover:bg-[#062F59] transition-all">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-[#03203D] tracking-tight flex items-center gap-1.5 font-display">
                <span>KEYSTONE</span>
                <span className="text-[#1E40AF]">OVERSEAS</span>
              </div>
              <span className="block text-[9px] text-[#03203D]/70 font-mono uppercase tracking-widest font-semibold">
                Licensed Cross-Border Staffing
              </span>
            </div>
          </Link>

          {/* Desktop Executive 4-Pillar Navigation */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[#03203D]">
            {/* 1. Corridors Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setCorridorsOpen(true)}
              onMouseLeave={() => setCorridorsOpen(false)}
            >
              <button 
                className="flex items-center gap-1 hover:text-[#1E40AF] transition-colors cursor-pointer py-1"
                aria-expanded={corridorsOpen}
              >
                <span>Active Corridors</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#1E40AF]" />
              </button>

              {corridorsOpen && (
                <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 rounded-xl p-3 shadow-xl animate-fade-in space-y-1">
                  {corridors.map((c) => (
                    <Link
                      key={c.path}
                      to={c.path}
                      className="block p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                      onClick={() => setCorridorsOpen(false)}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{c.flag}</span>
                        <span className="font-bold text-[#03203D] group-hover:text-[#1E40AF] text-sm">{c.name}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 ml-6">{c.desc}</p>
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
                className="flex items-center gap-1 hover:text-[#1E40AF] transition-colors cursor-pointer py-1"
                aria-expanded={sectorsOpen}
              >
                <span>Industry Sectors</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#1E40AF]" />
              </button>

              {sectorsOpen && (
                <div className="absolute top-full left-0 w-88 bg-white border border-slate-200 rounded-xl p-3 shadow-xl animate-fade-in space-y-1">
                  {sectors.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.name}
                        href="/#trades"
                        className="block p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                        onClick={() => setSectorsOpen(false)}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#1E40AF] group-hover:text-[#03203D]" />
                          <span className="font-bold text-[#03203D] group-hover:text-[#1E40AF] text-xs">{s.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 ml-6">{s.desc}</p>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. Compliance & SLA */}
            <a href="/#compliance" className="hover:text-[#1E40AF] transition-colors">
              Compliance & SLA
            </a>

            {/* 4. Trade Testing Facility */}
            <a href="/#trade-testing" className="hover:text-[#1E40AF] transition-colors">
              Trade Testing Bays
            </a>

            {/* 5. Worker Portal (Video Archive) */}
            <Link to="/worker-portal" className="flex items-center gap-1.5 hover:text-[#1E40AF] transition-colors font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EB2F33] animate-pulse"></span>
              <span>Worker Portal</span>
              <span className="text-[9px] bg-red-100 text-[#EB2F33] font-bold px-1.5 py-0.2 rounded font-mono">VIDEOS</span>
            </Link>
          </div>

          {/* Rightmost Primary CTA — 10% Scarlet Red */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-md hover:shadow-red-500/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Submit Demand Order</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#03203D] hover:text-[#1E40AF] cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-4 shadow-xl">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1 font-mono">Corridors</p>
              {corridors.map((c) => (
                <Link
                  key={c.path}
                  to={c.path}
                  className="flex items-center gap-2.5 p-2 rounded-lg text-sm font-semibold text-[#03203D] hover:bg-slate-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a 
                href="/#compliance" 
                className="px-2 py-1.5 text-sm font-semibold text-[#03203D]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Compliance & SLA
              </a>
              <a 
                href="/#trade-testing" 
                className="px-2 py-1.5 text-sm font-semibold text-[#03203D]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Trade Testing Bays
              </a>
              <Link 
                to="/worker-portal" 
                className="px-2 py-1.5 text-sm font-semibold text-[#EB2F33] flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="w-2 h-2 rounded-full bg-[#EB2F33] animate-pulse"></span>
                <span>Worker Portal & Video Dossiers</span>
              </Link>
              <button
                onClick={() => { setMobileMenuOpen(false); setIsModalOpen(true); }}
                className="w-full mt-2 bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg shadow-md flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit Demand Order</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Demand Order Modal */}
      <DemandOrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
