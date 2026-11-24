import React, { useState } from 'react';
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
  WHATSAPP_B2B 
} from '../constants';
import DemandOrderModal from '../components/DemandOrderModal';
import WorkerCarousel from '../components/WorkerCarousel';
import PartnerLogoTicker from '../components/PartnerLogoTicker';
import PartnerTestimonials from '../components/PartnerTestimonials';
import { ARTICLES } from '../data/articles';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCorridor, setSelectedCorridor] = useState<string>('Romania');

  const openDemandModal = (country = 'Romania') => {
    setSelectedCorridor(country);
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
      description: 'Strict JTKSM Section 60K employer-pays recruitment model guaranteeing zero candidate debt bondage and direct KLIA mobilization.'
    }
  ];

  const deploymentSteps = [
    {
      step: '01',
      days: 'Day 01–05',
      title: 'Demand Order & Consular Attestation',
      desc: 'Official demand letter ingestion, job specification alignment, and quota verification through destination country consular channels.'
    },
    {
      step: '02',
      days: 'Day 06–15',
      title: 'Dhanmondi Trade Screening & Video Dossiers',
      desc: 'Rigorous 3G/6G welding, CNC, carpentry, and equipment operation testing recorded in high-definition video portfolios for remote employer sign-off.'
    },
    {
      step: '03',
      days: 'Day 16–30',
      title: 'Work Permit Application & Statutory Issuance',
      desc: 'Employer submits biometric candidate dossiers to national immigration authorities (IGI, Voivodeship, Qiwa, or KESUMA).'
    },
    {
      step: '04',
      days: 'Day 31–40',
      title: 'Consular Visa Stamping & BMET Clearance',
      desc: 'Embassy biometric passport stamping in Dhaka, GAMCA medical clearance, and issuance of the Government of Bangladesh BMET Smart Card.'
    },
    {
      step: '05',
      days: 'Day 41–45',
      title: 'Pre-Departure Briefing & Flight Mobilization',
      desc: 'European workplace safety and cultural orientation at Dhanmondi HQ, corporate group flight booking, and coordinated airport dispatch.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#03203D] font-sans selection:bg-red-100 selection:text-[#EB2F33]">
      <Helmet>
        <title>Keystone Overseas — Institutional Cross-Border Workforce Supply from Bangladesh</title>
        <meta name="description" content="Premier licensed B2B manpower agency in Bangladesh. Sourcing trade-tested welders, construction crews, and logistics personnel for European and GCC employers with guaranteed 45-day SLA and 100% regulatory indemnity." />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EmploymentAgency",
            "name": BRAND_NAME,
            "url": "https://www.keystoneoverseasbd.com",
            "logo": "https://www.keystoneoverseasbd.com/logo.png",
            "description": "Institutional B2B cross-border manpower recruitment agency supplying certified skilled labor from Bangladesh to Europe and GCC.",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": OFFICE_ADDRESS,
              "addressLocality": "Dhanmondi",
              "addressRegion": "Dhaka",
              "postalCode": "1207",
              "addressCountry": "BD"
            },
            "telephone": PHONE_DISPLAY,
            "email": B2B_EMAIL,
            "areaServed": ["RO", "PL", "IT", "SA", "MY"]
          })}
        </script>
      </Helmet>

      {/* =========================================================================
          SECTION 02: FULL-WIDTH HERO WITH BANGLADESHI WORKFORCE IN EUROPE
          Full-bleed big photo covering the complete hero viewport.
          Authentic Bangladeshi skilled tradespeople actively building European infrastructure.
          Apple Design HIG: Keynote Display Typography, Clear Liquid Glass Dock, and 60-30-10 palette.
      ========================================================================== */}
      <section className="relative min-h-[82vh] lg:min-h-[88vh] flex flex-col justify-between overflow-hidden border-b border-black/[0.08]">
        {/* Full Hero Big Photographic Backdrop — Authentic Bangladeshi Workers in Europe */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bangladeshi-workers-europe.jpg" 
            alt="Authentic Bangladeshi industrial tradespeople assembling structural steel on a European project" 
            className="w-full h-full object-cover object-[center_35%]"
            loading="eager"
          />
          {/* Precision Dual Gradient Scrim: Deep contrast on the upper-left reading zone for 7:1+ typography legibility, leaving the workers and European skyline vibrant */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 via-42% to-black/15 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/50" />
        </div>

        {/* Content Container (Top-to-Bottom Distribution) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-12 sm:pt-16 pb-10 flex flex-col justify-between flex-1">
          
          {/* Top Section: Apple Keynote Display Typography */}
          <div className="max-w-3xl space-y-5">
            {/* Liquid Glass Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-dark text-white/90 text-xs font-mono font-medium backdrop-blur-xl border border-white/20 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#EB2F33] animate-pulse"></span>
              <span>SOVEREIGN B2B MANPOWER PIPELINE · DHAKA TO EUROPE</span>
            </div>

            {/* Majestic Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] font-sans">
              <span className="text-white block drop-shadow-md">Skilled Bangladeshi Tradespeople.</span>
              <span className="text-white/90 block mt-1 drop-shadow-md">Deployed Across European Industry.</span>
            </h1>

            {/* Crisp SF Pro / Inter Body Copy */}
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal max-w-2xl drop-shadow-xs">
              Keystone Overseas is Bangladesh's sovereign recruitment partner for international staffing aggregators and direct industrial contractors. We deliver fully audited, trade-tested skilled crews with guaranteed 45-day deployment velocity and 100% regulatory indemnity.
            </p>

            {/* Apple HIG Filled Pill & Clear Glass CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                onClick={() => openDemandModal('Romania')}
                className="bg-[#EB2F33] hover:bg-[#d62226] text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-lg shadow-black/30 apple-spring flex items-center gap-2.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Request Manpower Sourcing</span>
              </button>

              <Link
                to="/worker-portal"
                className="liquid-glass-dark hover:bg-white/25 text-white font-semibold text-sm px-7 py-3.5 rounded-full border border-white/25 apple-spring flex items-center gap-2.5 backdrop-blur-xl"
              >
                <Play className="w-4 h-4 text-[#EB2F33] fill-[#EB2F33]" />
                <span>Explore Worker Portfolios</span>
              </Link>
            </div>
          </div>

          {/* Bottom Dock: Apple Liquid Glass On-Site Proof & Candidate Telemetry */}
          <div className="pt-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            
            {/* Left Pill: Authentic Site Deployment Caption */}
            <div className="liquid-glass-dark border border-white/20 rounded-2xl p-4 backdrop-blur-xl max-w-lg text-white shadow-xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-white/90 mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>AUTHENTIC EUROPEAN SITE DEPLOYMENT</span>
              </div>
              <p className="text-xs text-white/80 leading-normal font-sans">
                Bangladeshi structural steel assemblers and 6G certified welders mobilized by Keystone Overseas, actively operating on European infrastructure tenders under bilateral quota agreements.
              </p>
            </div>

            {/* Right Card: Compact Glass Candidate Dossier */}
            <div className="liquid-glass-dark border border-white/20 rounded-2xl p-4 backdrop-blur-xl text-white shadow-xl min-w-[290px]">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/70 pb-2 mb-2 border-b border-white/15">
                <span className="font-bold text-white">DOSSIER #BD-RO-8421</span>
                <span className="text-emerald-400 font-bold">100% X-RAY PASS</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div>
                  <span className="text-white/60 block text-[10px] uppercase">Candidate Skill</span>
                  <span className="font-bold text-white">6G Pipe Welder</span>
                </div>
                <div className="text-right">
                  <span className="text-white/60 block text-[10px] uppercase">Active Deployment</span>
                  <span className="font-bold text-blue-300">Bucharest Lot 2</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 02.5: RENOWNED PARTNER AGENCY LOGO SLIDESHOW (Infinite Marquee)
      ========================================================================== */}
      <PartnerLogoTicker />

      {/* =========================================================================
          SECTION 03: AUDITED TELEMETRY TICKER (30% Space Navy against 60% White Canvas)
      ========================================================================== */}
      <section className="bg-[#03203D] text-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-l-2 border-blue-400 pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-white tracking-tight">5,200+</div>
              <p className="text-xs text-blue-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Certified Tradespeople Deployed</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">Across Romania, Poland, Italy & GCC</p>
            </div>

            <div className="border-l-2 border-[#EB2F33] pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-[#EB2F33] tracking-tight">45 Days</div>
              <p className="text-xs text-red-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Average Mobilization SLA</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">Demand letter ingestion to consular stamping</p>
            </div>

            <div className="border-l-2 border-blue-400 pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-white tracking-tight">100%</div>
              <p className="text-xs text-blue-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Employer-Pay Compliance</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">RBA 7.0 & zero worker debt bondage</p>
            </div>

            <div className="border-l-2 border-blue-400 pl-5">
              <div className="text-3xl sm:text-5xl font-bold text-white tracking-tight">90-Day</div>
              <p className="text-xs text-blue-200 uppercase tracking-wider mt-1.5 font-bold font-mono">Replacement Guarantee</p>
              <p className="text-xs text-slate-300 mt-1 font-sans">Zero financial risk for foreign employers</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03.5: WORKER VIDEO PORTFOLIOS CAROUSEL (Apple TV Style Cards)
      ========================================================================== */}
      <WorkerCarousel showHeader={true} />

      {/* =========================================================================
          SECTION 04: WHO WE SERVE (Apple Bento Grid)
      ========================================================================== */}
      <section className="py-20 bg-[#FBFBFD] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#03203D] uppercase tracking-widest block mb-2">
              CLIENT SEGMENTATION & INSTITUTIONAL PARTNERSHIPS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Built for Foreign Enterprises Demanding High-Capacity Workforce Velocity.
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
                  European Staffing Aggregators & Subcontractors
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Turnkey candidate pooling for Romanian, Polish, and Italian staffing firms facing acute domestic shortages. Pre-cleared technical talent ready for direct client placement.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-slate-100 space-y-2.5 text-xs font-mono text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Batch interviews via Dhaka video bays</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Full consular documentation assistance</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="apple-card bg-white border border-black/[0.06] rounded-3xl p-8 hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#03203D]">
                  <Building2 className="w-6 h-6 text-[#03203D]" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  Direct Civil & Industrial General Contractors
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Turnkey mobilization of certified 3G/6G welders, formwork carpenters, steel fixers, and MEP crews for multi-year civil infrastructure and highway tenders.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-slate-100 space-y-2.5 text-xs font-mono text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>AWS / ISO certified welding testing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>EU workplace safety pre-orientation</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="apple-card bg-white border border-black/[0.06] rounded-3xl p-8 hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#03203D]">
                  <Truck className="w-6 h-6 text-[#03203D]" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  Logistics & Automated Fulfillment Networks
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Pre-screened reach truck and forklift operators, inventory scanners, and Category C/CE heavy commercial drivers trained for automated supply chains.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-slate-100 space-y-2.5 text-xs font-mono text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>EU road regulations & simulator training</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>High-bay cold-chain & pallet experience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: CERTIFIED TRADE COMPETENCY MATRIX (Apple Bento Grid)
      ========================================================================== */}
      <section id="trades" className="py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#03203D] uppercase tracking-widest block mb-2">
                OPERATIONAL TRADE COMPETENCIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Certified Technical Skillsets & Trade Testing Standards.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md font-sans">
              All personnel undergo practical skill benchmarking at our Dhanmondi testing bays before candidate files are transmitted to foreign employers.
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
                          <span className="text-[#EB2F33] font-mono mt-0.5 font-bold">›</span>
                          <span>{trade}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono text-[#03203D]">
                    <span className="font-semibold text-slate-500">VIDEO DOSSIER VERIFIED</span>
                    <button 
                      onClick={() => openDemandModal('Romania')}
                      className="text-[#03203D] hover:text-[#EB2F33] font-bold flex items-center gap-1 cursor-pointer apple-spring"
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
      <PartnerTestimonials />

      {/* =========================================================================
          SECTION 05.2: LATEST ARTICLES & CORRIDOR INTELLIGENCE (Apple Editorial Grid)
      ========================================================================== */}
      <section className="py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[#03203D] text-xs font-mono font-semibold tracking-wide mb-3">
                <BookOpen className="w-3.5 h-3.5 text-[#EB2F33]" />
                <span>CORRIDOR INTELLIGENCE & COMPLIANCE ARCHIVE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Latest Regulatory Briefings & Quality Protocols.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2 font-sans">
                Operational insights on European IGI quotas, Voivodeship Type A pipelines, and non-destructive welding quality tests written by our technical leadership.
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
            {ARTICLES.slice(0, 3).map((art) => (
              <article
                key={art.id}
                className="apple-card bg-[#FBFBFD] rounded-3xl border border-black/[0.06] overflow-hidden hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <Link to={`/blog/${art.slug}`} className="block relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={art.coverImage}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="liquid-glass-dark text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20 uppercase">
                        {art.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 right-3.5 liquid-glass-dark text-white font-mono text-[10px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1 border border-white/20">
                      <Clock className="w-3 h-3 text-slate-300" />
                      <span>{art.readTime}</span>
                    </div>
                  </Link>

                  <div className="p-7">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono mb-2.5">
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
      <section id="corridors" className="py-20 bg-[#FBFBFD] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#03203D] uppercase tracking-widest block mb-2">
              DEDICATED BILATERAL WORKFORCE CORRIDORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Bilateral Labor Channels with Verified Quotas & Consular Clearances.
            </h2>
            <p className="text-sm text-slate-600 mt-2 font-sans">
              Select an active corridor to inspect regulatory permits, wage benchmarks, deployment timelines, and legal frameworks.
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
                        <span className="text-xs font-mono text-slate-500">{c.region}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border border-blue-200 bg-blue-50 text-[#03203D]">
                      {c.sla}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-5 font-sans">
                    {c.description}
                  </p>

                  <div className="space-y-2 text-xs font-mono bg-[#F5F5F7] p-3.5 rounded-2xl border border-black/[0.04] mb-6">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Permit Architecture:</span>
                      <span className="text-[#03203D] font-bold">{c.permit}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Trades:</span>
                      <span className="text-[#03203D] font-medium">{c.sectors}</span>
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
          SECTION 07: 5-STEP B2B PROCUREMENT PROTOCOL
      ========================================================================== */}
      <section id="protocol" className="py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-mono font-bold text-[#03203D] uppercase tracking-widest block mb-2">
              AUDITED 45-DAY RECRUITMENT TIMELINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              The 5-Step B2B Procurement Protocol.
            </h2>
            <p className="text-sm text-slate-600 mt-2 font-sans">
              Rigorous SLA tracking from demand letter validation to final consular stamping and direct flight departure.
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
                    <span className="text-2xl font-black font-sans text-[#03203D]">{s.step}</span>
                    <span className="text-[11px] font-mono font-bold text-[#EB2F33] bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">{s.days}</span>
                  </div>
                  <h3 className="font-bold text-[#1D1D1F] text-sm mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{s.desc}</p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-black/[0.04] text-[10px] font-mono text-emerald-700 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>AUDITED MILESTONE</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 08: STATUTORY COMPLIANCE & LEGAL INDEMNITY VAULT
      ========================================================================== */}
      <section id="compliance" className="py-20 bg-[#FBFBFD] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono font-bold text-[#03203D] uppercase tracking-widest block">
                LEGAL INDEMNITY & GOVERNANCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Zero Debt Bondage. Total Legal Protection.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                Foreign enterprises are shielded from international compliance liabilities. Keystone Overseas operates with zero candidate fees and full integration with the Ministry of Expatriates' Welfare & Overseas Employment.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => openDemandModal('Romania')}
                  className="bg-white hover:bg-slate-50 border border-black/[0.08] text-[#03203D] font-semibold text-xs px-6 py-3.5 rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-xs apple-spring"
                >
                  <Scale className="w-4 h-4 text-[#03203D]" />
                  <span>Request Corporate Compliance Dossier</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <ShieldCheck className="w-8 h-8 text-[#03203D] mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">BMET Recruiting License RL-XXXX</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Full government authorization under the Bangladesh Emigration Ordinance. Direct biometric clearance and BMET Smart Card verification.
                </p>
              </div>

              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <Scale className="w-8 h-8 text-emerald-600 mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">Employer Pays Principle</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Zero worker recruitment charges. Compliance with RBA 7.0 and international labor laws, preventing debt bondage and US-CBP scrutiny.
                </p>
              </div>

              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <Award className="w-8 h-8 text-[#EB2F33] mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">90-Day Free Replacement</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Contractual replacement guarantee if any mobilized candidate fails trade competency or medical requirements during probation.
                </p>
              </div>

              <div className="apple-card bg-white border border-black/[0.06] p-7 rounded-3xl shadow-xs">
                <CheckCircle2 className="w-8 h-8 text-[#03203D] mb-3" />
                <h3 className="font-bold text-[#1D1D1F] text-base mb-2">Consular Attestation Track</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct liaison with destination embassies (Dhaka & New Delhi) and VFS Global for expedited apostilles and work permit clearances.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 09: DHANMONDI TRADE SCREENING FACILITY
      ========================================================================== */}
      <section id="trade-testing" className="py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold text-[#03203D] uppercase tracking-widest block">
                DHANMONDI HEADQUARTERS & TECHNICAL BAYS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Live Video Trade Testing & Remote Employer Audits.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                Foreign project managers and technical directors can inspect candidates in real-time without leaving their European headquarters. Our technical center features high-definition testing bays for live practical examinations.
              </p>

              <div className="space-y-3 pt-2 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <Video className="w-4 h-4 text-[#EB2F33]" />
                  <span className="text-[#03203D] font-bold">Live Zoom / Teams remote trade test evaluations</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#03203D]" />
                  <span className="text-[#03203D] font-bold">Bilingual European workplace safety & terminology courses</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#03203D]" />
                  <span className="text-[#03203D] font-bold">Biometric identity verification linked to Bangladesh MOFA database</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 apple-card bg-[#FBFBFD] border border-black/[0.06] rounded-3xl p-7 text-xs font-mono space-y-4 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                <span className="text-[#03203D] font-bold">FACILITY TELEMETRY</span>
                <span className="text-emerald-600 font-bold">OPERATIONAL</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Testing Bay Address:</span>
                <span className="text-[#03203D] font-semibold">{TRADE_FACILITY_ADDRESS}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Executive Headquarters:</span>
                <span className="text-[#03203D] font-semibold">{OFFICE_ADDRESS}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Hours of Evaluation:</span>
                <span className="text-[#03203D] font-semibold">Sunday – Thursday: 09:00 - 18:00 (GMT+6)</span>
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
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: EXECUTIVE ACTION GATEWAY (Apple Keynote Container)
      ========================================================================== */}
      <section className="py-20 bg-[#FBFBFD] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-[#03203D] text-white rounded-3xl p-8 sm:p-14 text-center shadow-2xl relative overflow-hidden border border-white/10">
            {/* Ambient specular highlight */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-dark text-white text-xs font-mono font-medium mb-4 border border-white/20">
              <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
              <span>DIRECT EXECUTIVE ENGAGEMENT</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-sans mb-4">
              Ready to Mobilize Your Next Workforce Quota?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-sans leading-relaxed">
              Submit your manpower demand specifications or request a custom deployment SLA report within 4 business hours. Our senior corridor directors manage full legal attestation.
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
              <span>RL-XXXX (Approved by BMET)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Demand Order Modal */}
      <DemandOrderModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultCountry={selectedCorridor} 
      />
    </div>
  );
}