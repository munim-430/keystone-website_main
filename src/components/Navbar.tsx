import React, { useState, lazy, Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  ChevronDown, 
  Phone, 
  Menu, 
  X, 
  HardHat, 
  Factory, 
  Truck, 
  Wheat, 
  HeartHandshake,
  Linkedin,
  Facebook,
  Instagram 
} from 'lucide-react';
import { 
  BRAND_NAME, 
  PHONE_DISPLAY, 
  RECRUITING_LICENSE,
  LINKEDIN_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL 
} from '../constants';

const DemandOrderModal = lazy(() => import('./DemandOrderModal'));

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [corridorsOpen, setCorridorsOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !isScrolled;

  const corridors = [
    { name: 'Romania (EU)', path: '/romania', flag: '🇷🇴', desc: 'IGI Aviz de Muncă · 45-Day Construction & Logistics SLA' },
    { name: 'Poland (EU Schengen)', path: '/poland', flag: '🇵🇱', desc: 'Voivodeship Type A · Industrial & Warehouse Automation' },
    { name: 'Italy (EU Schengen)', path: '/italy', flag: '🇮🇹', desc: 'Decreto Flussi Quotas · Agriculture & Transport' },
    { name: 'Saudi Arabia (GCC)', path: '/saudi-arabia', flag: '🇸🇦', desc: 'Vision 2030 Mega Projects · Qiwa & Musaned Integrated' },
    { name: 'Malaysia (ASEAN)', path: '/malaysia', flag: '🇲🇾', desc: 'KESUMA Quotas · JTKSM Act Sec 60K Statutory Compliance' },
  ];

  const sectors = [
    { name: 'Heavy Civil & Structural Construction', icon: HardHat, desc: '3G/6G Welders, Formwork, Rebar, MEP Crews' },
    { name: 'Manufacturing & CNC Metal Fabrication', icon: Factory, desc: 'SMT Cleanroom, Lathe Technicians, Assemblers' },
    { name: 'Logistics, Fulfillment & Cold-Chain', icon: Truck, desc: 'Forklift Operators, RF Pickers, Category C/CE Drivers' },
    { name: 'Commercial Agriculture & Plantation', icon: Wheat, desc: 'Mechanized Harvesters, Greenhouse Supervisors' },
    { name: 'Institutional Healthcare & Caregiving', icon: HeartHandshake, desc: 'BTEB Certified Caregivers & Assisted Living' },
  ];

  return (
    <>
      {/* Apple Liquid Glass Floating Header — Fully Transparent on Hero, Frosted on Scroll */}
      <nav 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent border-b border-transparent shadow-none'
            : 'liquid-glass border-b border-black/[0.06] shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Executive Brandmark with Official PNG Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/logo.svg" 
              alt="Keystone Overseas Official Logo" 
              width="1374"
              height="588"
              className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-102"
            />
            <div className={`hidden xl:block pl-2.5 border-l transition-colors ${
              isTransparent ? 'border-white/40' : 'border-black/[0.08]'
            }`}>
              <span className={`block text-[11px] font-bold tracking-tight font-sans leading-tight transition-colors whitespace-nowrap ${
                isTransparent ? 'text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.95)]' : 'text-[#03203D]'
              }`}>
                KEYSTONE OVERSEAS
              </span>
              <span className={`block text-[9px] font-mono uppercase tracking-wider font-semibold mt-0.5 transition-colors whitespace-nowrap ${
                isTransparent ? 'text-white/95 [text-shadow:0_1px_3px_rgba(0,0,0,0.95)]' : 'text-[#86868B]'
              }`}>
                Consultancy · RL-1840 Sub-Agent
              </span>
            </div>
          </Link>

          {/* Desktop Navigation: Apple System Typographic Hierarchy */}
          <div className={`hidden lg:flex items-center transition-colors ${
            isTransparent ? 'gap-2 xl:gap-3 text-xs font-semibold text-white' : 'gap-6 xl:gap-7 text-[13px] font-medium text-[#1D1D1F]'
          }`}>
            
            {/* 1. Corridors Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setCorridorsOpen(true)}
              onMouseLeave={() => setCorridorsOpen(false)}
            >
              <button 
                className={`flex items-center gap-1 transition-all cursor-pointer ${
                  isTransparent
                    ? 'px-3 py-1.5 rounded-full bg-black/40 border border-black/70 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.45)] [text-shadow:0_1px_2px_rgba(0,0,0,0.95)] hover:bg-black/60 hover:border-white/60 text-white'
                    : 'py-1 hover:text-[#0071E3]'
                }`}
                aria-expanded={corridorsOpen}
              >
                <span>Active Corridors</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-colors ${
                  isTransparent ? 'text-white/90' : 'text-[#86868B]'
                }`} />
              </button>

              {corridorsOpen && (
                <div className="absolute top-full left-0 w-80 bg-white/95 backdrop-blur-xl border border-black/[0.08] rounded-2xl p-3 shadow-xl animate-fade-in space-y-1 text-[#1D1D1F]">
                  {corridors.map((c) => (
                    <Link
                      key={c.path}
                      to={c.path}
                      className="block p-2.5 rounded-xl hover:bg-slate-100/70 transition-colors group"
                      onClick={() => setCorridorsOpen(false)}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{c.flag}</span>
                        <span className="font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] text-xs">{c.name}</span>
                      </div>
                      <p className="text-[11px] text-[#86868B] mt-0.5 ml-6">{c.desc}</p>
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
                className={`flex items-center gap-1 transition-all cursor-pointer ${
                  isTransparent
                    ? 'px-3 py-1.5 rounded-full bg-black/40 border border-black/70 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.45)] [text-shadow:0_1px_2px_rgba(0,0,0,0.95)] hover:bg-black/60 hover:border-white/60 text-white'
                    : 'py-1 hover:text-[#0071E3]'
                }`}
                aria-expanded={sectorsOpen}
              >
                <span>Industry Sectors</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-colors ${
                  isTransparent ? 'text-white/90' : 'text-[#86868B]'
                }`} />
              </button>

              {sectorsOpen && (
                <div className="absolute top-full left-0 w-84 bg-white/95 backdrop-blur-xl border border-black/[0.08] rounded-2xl p-3 shadow-xl animate-fade-in space-y-1 text-[#1D1D1F]">
                  {sectors.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.name}
                        href="/#trades"
                        className="block p-2.5 rounded-xl hover:bg-slate-100/70 transition-colors group"
                        onClick={() => setSectorsOpen(false)}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#0071E3]" />
                          <span className="font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] text-xs">{s.name}</span>
                        </div>
                        <p className="text-[11px] text-[#86868B] mt-0.5 ml-6">{s.desc}</p>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. Trade Testing Facility */}
            <a 
              href="/#trade-testing" 
              className={`transition-all ${
                isTransparent
                  ? 'px-3 py-1.5 rounded-full bg-black/40 border border-black/70 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.45)] [text-shadow:0_1px_2px_rgba(0,0,0,0.95)] hover:bg-black/60 hover:border-white/60 text-white'
                  : 'hover:text-[#0071E3]'
              }`}
            >
              Trade Testing Bays
            </a>

            {/* 4. Worker Portal */}
            <Link 
              to="/worker-portal" 
              className={`transition-all ${
                isTransparent
                  ? 'px-3 py-1.5 rounded-full bg-black/40 border border-black/70 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.45)] [text-shadow:0_1px_2px_rgba(0,0,0,0.95)] hover:bg-black/60 hover:border-white/60 text-white'
                  : 'hover:text-[#0071E3]'
              }`}
            >
              Worker Portfolios
            </Link>

            {/* 5. Articles & Intelligence */}
            <Link 
              to="/blog" 
              className={`transition-all ${
                isTransparent
                  ? 'px-3 py-1.5 rounded-full bg-black/40 border border-black/70 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.45)] [text-shadow:0_1px_2px_rgba(0,0,0,0.95)] hover:bg-black/60 hover:border-white/60 text-white'
                  : 'hover:text-[#0071E3]'
              }`}
            >
              Intelligence Briefs
            </Link>
          </div>

          {/* Rightmost Primary CTA — Apple Filled Pill Standard */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className={`bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-semibold px-4.5 py-2.5 rounded-full shadow-xs hover:shadow-red-500/20 transition-all flex items-center gap-1.5 cursor-pointer apple-spring ${
                isTransparent ? 'ring-1 ring-black/60 shadow-[0_2px_12px_rgba(0,0,0,0.45)]' : ''
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Submit Demand Order</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 cursor-pointer transition-all rounded-xl ${
                isTransparent
                  ? 'bg-black/45 border border-black/65 backdrop-blur-md text-white shadow-md hover:bg-black/60'
                  : 'text-[#1D1D1F] hover:text-[#0071E3]'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Liquid Glass Drawer) */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-black/[0.08] px-4 pt-2 pb-6 space-y-4 shadow-xl">
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-[#86868B] uppercase tracking-wider px-2 py-1 font-mono">Bilateral Corridors</p>
              {corridors.map((c) => (
                <Link
                  key={c.path}
                  to={c.path}
                  className="flex items-center gap-2.5 p-2 rounded-xl text-xs font-semibold text-[#1D1D1F] hover:bg-slate-100/70"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-black/[0.06] flex flex-col gap-1 text-xs font-semibold">
              <a 
                href="/#trade-testing" 
                className="px-2 py-1.5 text-[#1D1D1F]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Trade Testing Bays
              </a>
              <Link 
                to="/worker-portal" 
                className="px-2 py-1.5 text-[#EB2F33] flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Worker Portfolios & Video Dossiers</span>
              </Link>
              <Link 
                to="/blog" 
                className="px-2 py-1.5 text-[#1D1D1F]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Intelligence Briefs
              </Link>
              <button
                onClick={() => { setMobileMenuOpen(false); setIsModalOpen(true); }}
                className="w-full mt-2 bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-semibold py-3 rounded-full shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit Demand Order</span>
              </button>
            </div>

            {/* Social Media Links */}
            <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between px-2">
              <span className="text-[11px] font-mono text-slate-500 font-semibold">
                Official Channels
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#0A66C2] text-slate-600 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Keystone Overseas LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#1877F2] text-slate-600 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Keystone Overseas Facebook"
                  title="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#E4405F] text-slate-600 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Keystone Overseas Instagram"
                  title="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Demand Order Modal */}
      {isModalOpen && (
        <Suspense fallback={null}>
          <DemandOrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
