import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  HardHat, 
  Factory, 
  Truck, 
  HeartHandshake, 
  Scale, 
  Award, 
  Users, 
  Cpu, 
  ChevronRight,
  Send,
  Download,
  Video,
  Play,
  FileCheck,
  BadgeCheck,
  Calendar,
  Clock,
  BookOpen
} from 'lucide-react';
import { 
  BRAND_NAME, 
  RECRUITING_LICENSE, 
  BMET_CLEARANCE, 
  ETHICAL_STANDARD, 
  PHONE_DISPLAY, 
  B2B_EMAIL, 
  OFFICE_ADDRESS, 
  TRADE_FACILITY_ADDRESS, 
  WHATSAPP_B2B,
  LINKEDIN_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL 
} from '../constants';
import WorkerCarousel from '../components/WorkerCarousel';
import PartnerLogoTicker from '../components/PartnerLogoTicker';
import PartnerTestimonials from '../components/PartnerTestimonials';
import QuotaCalculator from '../components/QuotaCalculator';
import FacilityBlueprint from '../components/FacilityBlueprint';
import { ARTICLE_SUMMARIES } from '../data/articleSummaries';

const DemandOrderModal = lazy(() => import('../components/DemandOrderModal'));
const DueDiligenceModal = lazy(() => import('../components/DueDiligenceModal'));

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [dueDiligenceOpen, setDueDiligenceOpen] = useState(false);
  const [selectedCorridor, setSelectedCorridor] = useState<string>('Romania');
  const [demandTrades, setDemandTrades] = useState<string>('');
  const [demandHeadcount, setDemandHeadcount] = useState<string>('25-50 workers');
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const homeRootRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(0);

  useEffect(() => {
    document.documentElement.classList.add('home-fullpage-snap');
    return () => document.documentElement.classList.remove('home-fullpage-snap');
  }, []);

  useEffect(() => {
    const root = homeRootRef.current;
    if (!root) return;
    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-snap-section]'));
    setSlideCount(slides.length);

    const updateActiveSlide = () => {
      const midY = window.scrollY + window.innerHeight * 0.4;
      let current = 0;
      slides.forEach((el, idx) => {
        if (el.offsetTop <= midY) current = idx;
      });
      setActiveSlide(current);
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      if (document.querySelector('[role="dialog"], .fixed.inset-0.z-50')) return;
      if (Math.abs(e.deltaY) < 16) return;

      const now = Date.now();
      if (now - wheelLockRef.current < 620) {
        e.preventDefault();
        return;
      }

      const direction = e.deltaY > 0 ? 1 : -1;
      const midY = window.scrollY + window.innerHeight * 0.45;
      let idx = 0;
      slides.forEach((el, i) => {
        if (el.offsetTop <= midY) idx = i;
      });

      const currentEl = slides[idx];
      if (!currentEl) return;
      const rect = currentEl.getBoundingClientRect();
      const headerOffset = idx === 0 ? 0 : 72;

      // Allow scrolling inside slides taller than the viewport before advancing
      if (direction > 0 && rect.bottom > window.innerHeight + 24) return;
      if (direction < 0 && rect.top < headerOffset - 24) return;

      const targetIdx = idx + direction;
      if (targetIdx < 0 || targetIdx >= slides.length) return;

      e.preventDefault();
      wheelLockRef.current = now;
      const targetTop = targetIdx === 0 ? 0 : Math.max(0, slides[targetIdx].offsetTop - 72);
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
      setActiveSlide(targetIdx);
    };

    window.addEventListener('scroll', updateActiveSlide, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    updateActiveSlide();
    return () => {
      window.removeEventListener('scroll', updateActiveSlide);
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  const scrollToSlide = (idx: number) => {
    const root = homeRootRef.current;
    if (!root) return;
    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-snap-section]'));
    const target = slides[idx];
    if (!target) return;
    const top = idx === 0 ? 0 : Math.max(0, target.offsetTop - 72);
    window.scrollTo({ top, behavior: 'smooth' });
    setActiveSlide(idx);
  };

  const openDemandModal = (country = 'Romania', trades = '', headcount = '25-50 workers') => {
    setSelectedCorridor(country);
    setDemandTrades(trades);
    setDemandHeadcount(headcount);
    setModalOpen(true);
  };

  const tradeCategories = [
    {
      title: 'Precision Metal & Industrial Fabrication',
      icon: Factory,
      trades: ['3G / 4G / 6G Pipe Welders (SMAW, MIG, TIG)', 'CNC Milling & Lathe Machinists', 'Structural Steel Fabricators & Fitters', 'Industrial Sandblasters & Industrial Painters']
    },
    {
      title: 'Civil & Structural Infrastructure',
      icon: HardHat,
      trades: ['Formwork & Shuttering Carpenters', 'Rebar Benders & Steel Fixers', 'Commercial Block Masons & Plasterers', 'Scaffolding Inspectors & Erectors']
    },
    {
      title: 'Logistics, Automated Warehousing & Cold-Chain',
      icon: Truck,
      trades: ['High-Reach Reach Truck & Forklift Operators', 'RF Scanner Order Pickers & Sorters', 'Cold-Storage Meat/Produce Handlers', 'Inventory Control & Palletizing Technicians']
    },
    {
      title: 'Commercial Transport & Heavy Plant Machinery',
      icon: Cpu,
      trades: ['Category C / CE Heavy Trailer Drivers', 'Hydraulic Excavator & Backhoe Operators', 'Tower & Mobile Crane Operators', 'Diesel Fleet Mechanics & Hydraulic Techs']
    },
    {
      title: 'Institutional Hospitality & Facility Management',
      icon: Building2,
      trades: ['Commercial Kitchen Stewards & Line Cooks', 'Facility Housekeeping & Janitorial Leads', 'HVAC Maintenance Technicians', 'Industrial Laundry & Linen Supervisors']
    },
    {
      title: 'Certified Healthcare & Elderly Assisted Living',
      icon: HeartHandshake,
      trades: ['BTEB Certified Caregivers & Care Aides', 'Geriatric Care Support Personnel', 'Medical English Proficient Nursing Aides', 'Patient Mobility & Rehabilitation Assistants']
    }
  ];

  const corridors = [
    {
      slug: 'romania',
      country: 'Romania',
      flag: '🇷🇴',
      region: 'European Union',
      permit: 'IGI Aviz de Muncă (Work Notice)',
      sla: '45–60 Days',
      demand: 'High Quota Volume',
      sectors: 'Construction, 6G Welders, Logistics, Factory',
      description: 'Eastern Europe’s most dynamic infrastructure corridor with expedited bilateral IGI labor quotas and direct Type D/AM visa issuance.'
    },
    {
      slug: 'poland',
      country: 'Poland',
      flag: '🇵🇱',
      region: 'EU Schengen Zone',
      permit: 'Voivodeship Type A (Zezwolenie Typ A)',
      sla: '60–75 Days',
      demand: 'Steady Industrial Intake',
      sectors: 'Automotive, Warehouse Automation, CNC Metal, Food',
      description: 'Central Europe’s manufacturing titan offering regional Voivode work authorizations, PIP wage compliance, and full Schengen mobility.'
    },
    {
      slug: 'italy',
      country: 'Italy',
      flag: '🇮🇹',
      region: 'EU Schengen Zone',
      permit: 'Decreto Flussi Quota / Nulla Osta',
      sla: '30 Days Post-Nulla Osta',
      demand: 'Annual Government Decree',
      sectors: 'Agri-Business, Heavy Transport, Civil, Hospitality',
      description: 'Institutional bilateral government labor corridor executed via the Italian Ministry of Interior, Prefettura Sportello Unico, and Embassy in Dhaka.'
    },
    {
      slug: 'saudi-arabia',
      country: 'Saudi Arabia',
      flag: '🇸🇦',
      region: 'GCC Vision 2030',
      permit: 'Qiwa Electronic Contract / Musaned',
      sla: '30–40 Days (Batch Deployment)',
      demand: 'Mega-Project High Volume',
      sectors: 'Heavy Civil, MEP Infrastructure, Plant Machinery, Camps',
      description: 'Unprecedented workforce scale for NEOM, Red Sea, and Riyadh infrastructure with verified video trade testing and GAMCA medical fitness.'
    },
    {
      slug: 'malaysia',
      country: 'Malaysia',
      flag: '🇲🇾',
      region: 'ASEAN',
      permit: 'KESUMA Quota / JTKSM Sec 60K',
      sla: '35–45 Days',
      demand: 'Approved Quota Corridors',
      sectors: 'Electronics (E&E), Palm Plantation, Precision Rubber',
      description: 'Strict JTKSM Section 60K Statutory Compliance recruitment model guaranteeing complete legal clearance and direct KLIA mobilization.'
    }
  ];

  const deploymentSteps = [
    {
      step: 'Step 1',
      days: 'Day 01–05',
      title: 'Demand Order & Quota Verification',
      desc: 'Official demand letter ingestion, job specification alignment, and quota verification through destination country consular channels.'
    },
    {
      step: 'Step 2',
      days: 'Day 06–15',
      title: 'Trade Testing & Video Dossiers',
      desc: 'Rigorous 3G/6G welding, CNC, carpentry, and equipment operation testing recorded in high-definition video portfolios for remote employer sign-off.'
    },
    {
      step: 'Step 3',
      days: 'Day 16–30',
      title: 'Work Permit Processing',
      desc: 'Employer submits biometric candidate dossiers to national immigration authorities (IGI, Voivodeship, Qiwa, or KESUMA).'
    },
    {
      step: 'Step 4',
      days: 'Day 31–40',
      title: 'Visa Stamping & BMET Clearance',
      desc: 'Embassy biometric passport stamping in Dhaka, GAMCA medical clearance, and issuance of the Government of Bangladesh BMET Smart Card.'
    },
    {
      step: 'Step 5',
      days: 'Day 41–45',
      title: 'Pre-Departure Briefing & Mobilization',
      desc: 'Workplace safety and cultural orientation at Dhanmondi HQ, corporate group flight booking, and coordinated airport dispatch.'
    }
  ];

  return (
    <div ref={homeRootRef} className="min-h-screen bg-white text-[#03203D] font-sans selection:bg-red-100 selection:text-[#EB2F33] relative">
      {/* Desktop Full-Page Section Turn Progress Rail */}
      {slideCount > 1 && (
        <aside
          aria-label="Page section navigation"
          className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col gap-2 bg-white/90 backdrop-blur-md border border-black/15 px-1.5 py-2.5 rounded-full shadow-lg"
        >
          {Array.from({ length: slideCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Jump to page section ${idx + 1}`}
              className={`w-2 transition-all rounded-full cursor-pointer ${
                activeSlide === idx
                  ? 'h-5 bg-[#EB2F33]'
                  : 'h-2 bg-slate-400/75 hover:bg-[#03203D]'
              }`}
            />
          ))}
        </aside>
      )}
      <Helmet>
        <title>Keystone Overseas — Workforce Consultancy Dhaka</title>
        <meta name="description" content="Dhaka-registered workforce consultancy (DSCC TRAD/DSCC/020645/2026) and authorized BMET RL-1840 sub-agent. Trade-tested welders, construction crews, and logistics personnel for European and GCC employers." />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": BRAND_NAME,
            "url": "https://www.keystoneoverseasbd.com",
            "logo": "https://www.keystoneoverseasbd.com/logo.svg",
            "description": "Dhaka-registered cross-border workforce consultancy (DSCC TRAD/DSCC/020645/2026) and authorized BMET RL-1840 sub-agent supplying trade-tested skilled talent to Europe and GCC.",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": OFFICE_ADDRESS,
              "addressLocality": "Shahbag",
              "addressRegion": "Dhaka",
              "postalCode": "1000",
              "addressCountry": "BD"
            },
            "telephone": PHONE_DISPLAY,
            "email": B2B_EMAIL,
            "areaServed": ["RO", "PL", "IT", "SA", "MY"],
            "sameAs": [
              LINKEDIN_URL,
              FACEBOOK_URL,
              INSTAGRAM_URL
            ]
          })}
        </script>
      </Helmet>

      {/* =========================================================================
          SECTION 02: CLEAN FULL-BLEED HERO (NO AI CAPSULES, UNCLUTTERED CRAFT)
          Full-bleed authentic photography of Bangladeshi tradespeople in Europe.
          Apple Keynote typography, zero artificial telemetry capsules.
      ========================================================================== */}
      <section data-snap-section className="relative -mt-18 min-h-[100svh] flex items-center overflow-hidden border-b border-black/[0.08] lg:snap-start">
        {/* Layer 0: Full Hero Big Photographic Backdrop — Highly Luminous & Visible */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bangladeshi-workers-europe.webp" 
            alt="Authentic Bangladeshi industrial tradespeople assembling structural steel on a European project" 
            width="1376"
            height="768"
            className="w-full h-full object-cover object-[72%_35%] lg:object-[68%_35%]"
            loading="eager"
            fetchPriority="high"
          />
          {/* Mobile high-contrast ambient scrim: ensures text is 100% crisp and readable over construction background */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-[#03203D] lg:hidden" />
          {/* Subtle contrast gradient on desktop: worker faces, cranes, and European buildings remain bright and natural */}
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 via-45% to-transparent" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </div>

        {/* Layer 1A: Giant Typographic Watermark (Flows directly behind the workers) */}
        <div className="hidden sm:flex absolute inset-0 items-center overflow-hidden pointer-events-none select-none z-5">
          <span className="text-[15vw] font-black uppercase tracking-tighter text-white/[0.07] font-display whitespace-nowrap -ml-4 leading-none">
            KEYSTONE
          </span>
        </div>

        {/* Layer 1B: Hero Content Container (Typography & Interactive Controls) */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:pl-8 relative z-10 w-full pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-24 lg:pb-28">
          
          <div className="max-w-xl lg:max-w-[440px] space-y-4 sm:space-y-6">
            {/* Display Headline — Scaled cleanly so it flows naturally and remains fully legible */}
            <h1 className="text-3xl sm:text-5xl lg:text-[60px] font-bold tracking-tight leading-[1.08] sm:leading-[1.04] font-sans">
              <span className="text-white block drop-shadow-md">Skilled</span>
              <span className="text-white block drop-shadow-md">Bangladeshi</span>
              <span className="text-white/95 block drop-shadow-md">Tradespeople.</span>
              <span className="text-white/90 block mt-2 sm:mt-3 drop-shadow-md text-base sm:text-xl lg:text-2xl font-semibold leading-snug max-w-sm lg:max-w-[360px]">
                Deployed Across European Industry.
              </span>
            </h1>

            {/* Clear, Professional Copy (Zero AI Filler) — Cleanly unobstructed */}
            <p className="text-xs sm:text-sm lg:text-sm text-slate-200 lg:text-white/90 leading-relaxed font-normal max-w-sm sm:max-w-[350px] drop-shadow-sm">
              Keystone Overseas supplies certified, trade-tested personnel from Bangladesh to European and GCC contractors. Full legal compliance, testing at our Dhaka facility, and a 45-day deployment timeline.
            </p>

            {/* Apple HIG Glassmorphic CTAs — Full-width on mobile for thumb reach, vertical stack on desktop to avoid worker cutout */}
            <div className="flex flex-col items-stretch sm:items-start gap-3 pt-2 relative z-30 w-full sm:w-auto">
              <button
                onClick={() => openDemandModal('Romania')}
                className="liquid-glass-red text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full apple-spring flex items-center justify-center gap-2 cursor-pointer shadow-md text-center"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Request Manpower Sourcing</span>
              </button>

              <Link
                to="/worker-portal"
                className="liquid-glass-frost text-white font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-full apple-spring flex items-center justify-center gap-2 text-center"
              >
                <Play className="w-4 h-4 text-[#EB2F33] fill-[#EB2F33] shrink-0" />
                <span>Explore Worker Portfolios</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Layer 2: Foreground Workers Cutout — Hidden on mobile to prevent occlusion, active on desktop for 3D depth */}
        <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
          <img 
            src="/hero-workers-cutout.webp" 
            alt="" 
            width="1376"
            height="768"
            className="w-full h-full object-cover object-[68%_35%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      {/* =========================================================================
          SECTION 02.5: BANGLADESHI OVERSEAS STATUTORY BODIES & ECOSYSTEM LOGO MARQUEE
      ========================================================================== */}
      <div data-snap-section className="lg:snap-start bg-white">
        <PartnerLogoTicker />

      {/* =========================================================================
          SECTION 03: KEY PERFORMANCE METRICS
      ========================================================================== */}
      <section className="bg-[#03203D] text-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-l-2 border-blue-400 pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-white tracking-tight">5,200+</div>
              <p className="text-xs text-blue-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Tradespeople Deployed</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">Across Romania, Poland, Italy & GCC</p>
            </div>

            <div className="border-l-2 border-[#EB2F33] pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-[#EB2F33] tracking-tight">45 Days</div>
              <p className="text-xs text-red-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Average Mobilization Time</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">From quota approval to consular stamping</p>
            </div>

            <div className="border-l-2 border-blue-400 pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-white tracking-tight">100%</div>
              <p className="text-xs text-blue-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Ethical Recruitment</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">statutory compliance standards to workers</p>
            </div>

            <div className="border-l-2 border-blue-400 pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-white tracking-tight">90 Days</div>
              <p className="text-xs text-blue-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Replacement Warranty</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">Guaranteed candidate competency probation</p>
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* =========================================================================
          SECTION 03.2: ENTERPRISE QUOTA & MOBILIZATION VELOCITY CALCULATOR
      ========================================================================== */}
      <div data-snap-section className="lg:snap-start lg:min-h-[calc(100vh-4.5rem)] lg:flex lg:flex-col lg:justify-center bg-[#FBFBFD]">
        <QuotaCalculator onLockQuota={(country, trades, headcountRange) => openDemandModal(country, trades, headcountRange)} />
      </div>

      {/* =========================================================================
          SECTION 03.5: WORKER VIDEO PORTFOLIOS CAROUSEL (Apple TV Style Cards)
      ========================================================================== */}
      <div data-snap-section className="lg:snap-start">
        <WorkerCarousel showHeader={true} />
      </div>

      {/* =========================================================================
          SECTION 04: WHO WE SERVE (Apple Bento Grid)
      ========================================================================== */}
      <section data-snap-section className="py-20 bg-[#FBFBFD] border-b border-black/[0.06] lg:snap-start lg:min-h-[calc(100vh-4.5rem)] lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">Who We Serve</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Workforce solutions built for European contractors and staffing partners.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="apple-card bg-white border border-black/[0.06] rounded-3xl p-8 hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#03203D]">
                  <Users className="w-6 h-6 text-[#03203D]" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  European Staffing Agencies & Aggregators
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Turnkey candidate pooling for Romanian, Polish, and Italian staffing firms facing domestic labor shortages. Pre-screened technical talent ready for direct employer placement.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 font-sans">
                Remote video interviews and full consular documentation support.
              </p>
            </div>

            {/* Card 2 */}
            <div className="apple-card bg-white border border-black/[0.06] rounded-3xl p-8 hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#03203D]">
                  <Building2 className="w-6 h-6 text-[#03203D]" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  Civil & Industrial General Contractors
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Batch mobilization of certified 3G/6G welders, formwork carpenters, steel fixers, and MEP crews for multi-year infrastructure tenders.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 font-sans">
                AWS/ISO certified welding testing and European safety orientation.
              </p>
            </div>

            {/* Card 3 */}
            <div className="apple-card bg-white border border-black/[0.06] rounded-3xl p-8 hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#03203D]">
                  <Truck className="w-6 h-6 text-[#03203D]" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  Logistics & Fulfillment Hubs
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Pre-screened reach truck operators, inventory scanners, and Category C/CE drivers trained for automated supply chain environments.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 font-sans">
                Simulator training on European road regulations and high-bay operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: CERTIFIED TRADE COMPETENCY MATRIX (Apple Bento Grid)
      ========================================================================== */}
      <section id="trades" data-snap-section className="py-20 bg-white border-b border-black/[0.06] lg:snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">Trade Specializations</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Certified Technical Skillsets & Testing Standards.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md font-sans">
              All candidates undergo practical skill assessments at our Dhaka facility before profiles are submitted for employer review.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tradeCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div 
                  key={idx} 
                  className="apple-card bg-[#FBFBFD] border border-black/[0.06] rounded-3xl p-7 hover:bg-white hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-white shadow-xs border border-black/[0.06] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#03203D]" />
                      </div>
                      <h3 className="font-bold text-[#1D1D1F] text-base">{cat.title}</h3>
                    </div>

                    <ul className="space-y-2.5 my-4">
                      {cat.trades.map((trade, tIdx) => (
                        <li key={tIdx} className="text-xs text-slate-600 flex items-start gap-2">
                          <span className="text-[#EB2F33] font-bold">›</span>
                          <span>{trade}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-[#03203D]">
                    <span className="text-slate-500 font-medium">Tested at Dhaka Bay</span>
                    <button 
                      onClick={() => openDemandModal('Romania')}
                      className="text-[#03203D] hover:text-[#EB2F33] font-semibold flex items-center gap-1 cursor-pointer apple-spring"
                    >
                      <span>Inquire Trade</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05.1: PARTNER BUSINESS TESTIMONIALS (European & GCC Case Studies)
      ========================================================================== */}
      <div data-snap-section className="lg:snap-start">
        <PartnerTestimonials />
      </div>

      {/* =========================================================================
          SECTION 05.2: LATEST ARTICLES & CORRIDOR INTELLIGENCE (Apple Editorial Grid)
      ========================================================================== */}
      <section data-snap-section className="py-20 bg-white border-b border-black/[0.06] lg:snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">Industry Insights</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Regulatory Briefings & Operational Guidelines.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2 font-sans">
                Operational insights on European IGI quotas, Voivodeship Type A procedures, and trade testing protocols.
              </p>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full shadow-xs apple-spring"
            >
              <span>Explore All Articles</span>
              <ChevronRight className="w-4 h-4 text-[#EB2F33]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTICLE_SUMMARIES.map((art) => (
              <article
                key={art.id}
                className="apple-card bg-[#FBFBFD] rounded-3xl border border-black/[0.06] overflow-hidden hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <Link to={`/blog/${art.slug}`} className="block relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={art.coverImage}
                      alt={art.title}
                      width="900"
                      height="506"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="liquid-glass-dark text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/20">
                        {art.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 right-3.5 liquid-glass-dark text-white text-[11px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20">
                      <Clock className="w-3 h-3 text-slate-300" />
                      <span>{art.readTime}</span>
                    </div>
                  </Link>

                  <div className="p-7">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{art.date}</span>
                    </div>

                    <h3 className="font-bold text-[#1D1D1F] group-hover:text-[#03203D] transition-colors text-lg leading-snug line-clamp-2">
                      <Link to={`/blog/${art.slug}`}>
                        {art.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed mt-3 line-clamp-3">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-6 pt-3 border-t border-black/[0.04] flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">{art.author.name}</span>
                  <Link
                    to={`/blog/${art.slug}`}
                    className="text-xs font-bold text-[#EB2F33] hover:text-[#D62226] flex items-center gap-1 transition-colors"
                  >
                    <span>Read Brief</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06: ACTIVE CORRIDORS GRID (Apple Bento Cards)
      ========================================================================== */}
      <section id="corridors" data-snap-section className="py-20 bg-[#FBFBFD] border-b border-black/[0.06] lg:snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">Active Corridors</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Verified Bilateral Labor Corridors.
            </h2>
            <p className="text-sm text-slate-600 mt-2 font-sans">
              Review destination permit structures, wage standards, and mobilization timelines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corridors.map((c) => (
              <div 
                key={c.slug}
                className="apple-card bg-white border border-black/[0.06] rounded-3xl p-7 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{c.flag}</span>
                      <div>
                        <h3 className="font-bold text-[#1D1D1F] text-lg group-hover:text-[#03203D] transition-colors">
                          {c.country}
                        </h3>
                        <span className="text-xs text-slate-500">{c.region}</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200 bg-blue-50 text-[#03203D]">
                      {c.sla}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-5 font-sans">
                    {c.description}
                  </p>

                  <div className="space-y-2 text-xs bg-[#F5F5F7] p-3.5 rounded-2xl border border-black/[0.04] mb-6">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Permit Type:</span>
                      <span className="text-[#03203D] font-semibold">{c.permit}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Primary Trades:</span>
                      <span className="text-[#03203D]">{c.sectors}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-black/[0.04]">
                  <Link 
                    to={`/${c.slug}`}
                    className="text-xs font-bold text-[#03203D] hover:text-[#EB2F33] flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Corridor Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => openDemandModal(c.country)}
                    className="text-xs font-bold text-[#EB2F33] hover:text-[#D62226] transition-colors cursor-pointer"
                  >
                    Order Quota
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 07: 5-STEP B2B PROCUREMENT PROTOCOL (CLEAN SEQUENCE)
      ========================================================================== */}
      <section id="protocol" data-snap-section className="py-20 bg-white border-b border-black/[0.06] lg:snap-start lg:min-h-[calc(100vh-4.5rem)] lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">Recruitment Protocol</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Our 5-Step Deployment Process.
            </h2>
            <p className="text-sm text-slate-600 mt-2 font-sans">
              Transparent milestone tracking from initial demand verification through flight departure.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {deploymentSteps.map((s, idx) => (
              <div 
                key={idx}
                className="apple-card bg-[#FBFBFD] border border-black/[0.06] rounded-2xl p-6 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-xs font-bold text-[#03203D] uppercase tracking-wider">{s.step}</span>
                    <span className="text-[11px] font-semibold text-[#EB2F33] bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full">{s.days}</span>
                  </div>
                  <h3 className="font-bold text-[#1D1D1F] text-sm mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{s.desc}</p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-black/[0.04] text-[11px] text-emerald-700 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Milestone</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 08: STATUTORY COMPLIANCE & LEGAL GOVERNANCE
      ========================================================================== */}
      <section id="compliance" data-snap-section className="py-20 bg-[#FBFBFD] border-b border-black/[0.06] lg:snap-start lg:min-h-[calc(100vh-4.5rem)] lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider">Compliance & Ethics</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Statutory labor compliance. Total Legal Compliance.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                Foreign enterprises are shielded from international compliance liabilities. Keystone Overseas operates under the Statutory Ethical Standards and full integration with the Ministry of Expatriates' Welfare & Overseas Employment.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setDueDiligenceOpen(true)}
                  className="bg-white hover:bg-slate-50 border border-black/[0.08] text-[#03203D] font-semibold text-xs px-6 py-3.5 rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-xs apple-spring"
                >
                  <Scale className="w-4 h-4 text-[#03203D]" />
                  <span>Open Board Compliance Dossier (PDF)</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <ShieldCheck className="w-7 h-7 text-[#03203D] mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">DSCC Consultancy & {RECRUITING_LICENSE}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Registered under DSCC TRAD/DSCC/020645/2026 (Consultant) and operating as an authorized sub-agent facilitating BMET biometric clearance through accredited RL-1840 channels.
                </p>
              </div>

              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <Scale className="w-7 h-7 text-emerald-600 mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">Statutory Ethical Standards</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Full compliance with statutory labor standards. Strict adherence to international fair labor standards preventing regulatory liability.
                </p>
              </div>

              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <Award className="w-7 h-7 text-[#EB2F33] mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">90-Day Replacement Warranty</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Contractual replacement guarantee if any mobilized candidate fails trade competency or medical standards during probation.
                </p>
              </div>

              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <CheckCircle2 className="w-7 h-7 text-[#03203D] mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">Consular Attestation Track</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct liaison with destination embassies and official visa processing centers for expedited document attestations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 09: DHANMONDI TRADE TESTING FACILITY
      ========================================================================== */}
      <section id="trade-testing" data-snap-section className="py-20 bg-white border-b border-black/[0.06] lg:snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider">Testing Facility</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Live Video Trade Testing & Technical Audits.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                Foreign project managers can evaluate candidates in real time without traveling to Dhaka. Our training center features dedicated testing bays for live practical skill examinations.
              </p>

              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-center gap-3">
                  <Video className="w-4 h-4 text-[#EB2F33]" />
                  <span className="text-[#03203D] font-medium">Live video trade evaluations via Teams or Zoom</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#03203D]" />
                  <span className="text-[#03203D] font-medium">Workplace safety and terminology orientation</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#03203D]" />
                  <span className="text-[#03203D] font-medium">Biometric identity verification against government records</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 apple-card bg-[#FBFBFD] border border-black/[0.06] rounded-3xl p-7 text-xs space-y-4 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                <span className="text-[#03203D] font-bold">Dhanmondi Testing Center</span>
                <span className="text-emerald-600 font-semibold text-xs">Active Facility</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Testing Facility Address:</span>
                <span className="text-[#03203D] font-medium">{TRADE_FACILITY_ADDRESS}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Corporate Office:</span>
                <span className="text-[#03203D] font-medium">{OFFICE_ADDRESS}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Operating Hours:</span>
                <span className="text-[#03203D] font-medium">Sunday – Thursday: 09:00 - 18:00 (GMT+6)</span>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => openDemandModal('Romania')}
                  className="w-full bg-[#03203D] hover:bg-[#062F59] text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer apple-spring"
                >
                  <Video className="w-4 h-4 text-white" />
                  <span>Book Remote Trade Test Session</span>
                </button>
              </div>
            </div>
          </div>

          <FacilityBlueprint
            onBookRemoteSession={() =>
              openDemandModal('Romania', 'Live Remote Bay Invigilation Session', '25-50 workers')
            }
          />
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: EXECUTIVE ACTION GATEWAY (CLEAN KEYNOTE FINISH)
      ========================================================================== */}
      <section data-snap-section className="py-20 bg-[#FBFBFD] relative overflow-hidden lg:snap-start lg:min-h-[calc(100vh-4.5rem)] lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-[#03203D] text-white rounded-3xl p-8 sm:p-14 text-center shadow-2xl relative overflow-hidden border border-white/10">
            {/* Ambient specular highlight */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-sans mb-4">
              Ready to Source Your Next Workforce Quota?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-sans leading-relaxed">
              Submit your manpower demand specifications or request a custom deployment SLA report within 4 business hours. Our corridor directors manage complete documentation and legal attestation.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openDemandModal('Romania')}
                className="bg-[#EB2F33] hover:bg-[#d62226] text-white font-semibold text-sm px-8 py-4 rounded-full shadow-lg shadow-black/30 transition-all flex items-center gap-2.5 cursor-pointer apple-spring"
              >
                <Send className="w-4 h-4" />
                <span>Submit Official Demand Letter</span>
              </button>

              <a
                href={WHATSAPP_B2B}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-dark hover:bg-white/20 text-white font-semibold text-sm px-7 py-4 rounded-full border border-white/25 transition-all flex items-center gap-2.5 backdrop-blur-xl apple-spring"
              >
                <span>WhatsApp B2B Priority Desk</span>
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400 font-mono">
              <span>Direct Phone: {PHONE_DISPLAY}</span>
              <span>•</span>
              <span>Email: {B2B_EMAIL}</span>
              <span>•</span>
              <span>DSCC TRAD/DSCC/020645/2026 · RL-1840 Sub-Agent</span>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        {modalOpen && (
          <DemandOrderModal 
            isOpen={modalOpen} 
            onClose={() => setModalOpen(false)} 
            defaultCountry={selectedCorridor} 
            defaultTrades={demandTrades}
            defaultHeadcount={demandHeadcount}
          />
        )}

        {dueDiligenceOpen && (
          <DueDiligenceModal
            isOpen={dueDiligenceOpen}
            onClose={() => setDueDiligenceOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}