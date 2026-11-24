import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  Clock, 
  Globe2, 
  HardHat, 
  Factory, 
  Truck, 
  Wheat, 
  HeartHandshake, 
  Wrench, 
  FileCheck2, 
  Video, 
  Scale, 
  Award, 
  Users, 
  Cpu, 
  ChevronRight,
  Send,
  Download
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

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCorridor, setSelectedCorridor] = useState<string>('Romania');
  const [activeTab, setActiveTab] = useState<number>(0);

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
      description: 'Eastern Europe’s most dynamic infrastructure corridor with expedited bilateral IGI labor quotas and direct Type D/AM visa issuance.',
      badgeColor: 'border-[#639CC5]/40 text-[#639CC5]'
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
      description: 'Central Europe’s manufacturing titan offering regional Voivode work authorizations, PIP wage compliance, and full Schengen mobility.',
      badgeColor: 'border-[#639CC5]/40 text-[#639CC5]'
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
      description: 'Institutional bilateral government labor corridor executed via the Italian Ministry of Interior, Prefettura Sportello Unico, and Embassy in Dhaka.',
      badgeColor: 'border-[#639CC5]/40 text-[#639CC5]'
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
      description: 'Unprecedented workforce scale for NEOM, Red Sea, and Riyadh infrastructure with verified video trade testing and GAMCA medical fitness.',
      badgeColor: 'border-[#639CC5]/40 text-[#639CC5]'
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
      description: 'Strict JTKSM Section 60K employer-pays recruitment model guaranteeing zero candidate debt bondage and direct KLIA mobilization.',
      badgeColor: 'border-[#639CC5]/40 text-[#639CC5]'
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
    <div className="min-h-screen bg-[#03203D] text-slate-100 font-sans selection:bg-[#639CC5]/30 selection:text-white">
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
            "areaServed": ["RO", "PL", "IT", "SA", "MY"],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "B2B Manpower Supply Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "European Industrial & Construction Manpower" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "GCC Vision 2030 Infrastructure Workforce" } }
              ]
            }
          })}
        </script>
      </Helmet>

      {/* =========================================================================
          SECTION 02: HERO SECTION (The $1M B2B Proposition)
          Dominant Canvas: Egyptian Blue #03203D | Stone Blue #639CC5 | Scarlet Red #EB2F33
      ========================================================================== */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden border-b border-[#639CC5]/20">
        {/* Subtle Architectural Grid Texture */}
        <div 
          className="absolute inset-0 opacity-[0.04] pointer-events-none" 
          style={{ 
            backgroundImage: 'radial-gradient(#639CC5 1px, transparent 1px)', 
            backgroundSize: '32px 32px' 
          }} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left 7 Columns: Authoritative Executive Pitch */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#011427] border border-[#639CC5]/30 text-[#639CC5] text-xs font-mono font-semibold tracking-wide">
                <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
                <span>B2B CROSS-BORDER WORKFORCE INFRASTRUCTURE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-display">
                Institutional Workforce Supply from Bangladesh. <br className="hidden sm:inline" />
                <span className="text-[#639CC5]">Engineered for European Industry & GCC Infrastructure.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-2xl">
                Keystone Overseas is Bangladesh's sovereign recruitment partner for European staffing aggregators and direct contractors. We deliver fully audited, trade-tested skilled personnel with guaranteed 45-day deployment velocity and 100% regulatory indemnity.
              </p>

              {/* Strict 60-30-10 CTAs */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => openDemandModal('Romania')}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-xl hover:shadow-red-900/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Manpower Sourcing</span>
                </button>

                <a
                  href="#corridors"
                  className="bg-[#011427] hover:bg-[#639CC5]/10 border border-[#639CC5]/40 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all flex items-center gap-2"
                >
                  <span>Explore Active Corridors</span>
                  <ArrowRight className="w-4 h-4 text-[#639CC5]" />
                </a>
              </div>

              {/* Trust Subtext */}
              <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{RECRUITING_LICENSE.split('(')[0].trim()}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
                  <span>BMET & BOESL Integrated</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EB2F33]" />
                  <span>Strict Employer Pays Principle</span>
                </span>
              </div>
            </div>

            {/* Right 5 Columns: Sovereign Institutional Dossier Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#011427] border border-[#639CC5]/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#639CC5]/20">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#639CC5]" />
                    <span className="text-xs font-mono font-bold uppercase text-white tracking-wider">Operational Clearance SLA</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded">
                    ACTIVE PIPELINE
                  </span>
                </div>

                <div className="space-y-4 text-xs font-mono">
                  <div className="flex justify-between items-center py-2 border-b border-[#639CC5]/10">
                    <span className="text-slate-400">Sovereign Jurisdiction:</span>
                    <span className="text-white font-bold">Government of Bangladesh</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#639CC5]/10">
                    <span className="text-slate-400">Accredited License:</span>
                    <span className="text-[#639CC5] font-bold">RL-XXXX (Ministry of Expatriates)</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#639CC5]/10">
                    <span className="text-slate-400">Ethical Framework:</span>
                    <span className="text-white font-bold">RBA 7.0 / JTKSM 1955</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#639CC5]/10">
                    <span className="text-slate-400">Screening Center:</span>
                    <span className="text-white font-bold">Dhanmondi Testing Bays, Dhaka</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-400">Worker Recruitment Fee:</span>
                    <span className="text-emerald-400 font-bold">$0.00 (Zero Worker Fee)</span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#639CC5]/20">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <p className="text-xs text-slate-300">
                      European consular slots & biometrics active for <span className="text-white font-bold">Q1/Q2 2026</span> quotas.
                    </p>
                  </div>
                  <button
                    onClick={() => openDemandModal('Romania')}
                    className="w-full mt-4 bg-[#639CC5]/15 hover:bg-[#639CC5]/25 border border-[#639CC5]/50 text-white font-semibold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Download SLA Protocol & Demand Specs</span>
                    <Download className="w-3.5 h-3.5 text-[#639CC5]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03: AUDITED TELEMETRY TICKER
          High-density JetBrains Mono data bar
      ========================================================================== */}
      <section className="bg-[#011427] border-b border-[#639CC5]/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 font-mono">
            <div className="border-l-2 border-[#639CC5] pl-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">5,200+</div>
              <p className="text-xs text-[#639CC5] uppercase tracking-wider mt-1">Certified Tradespeople Deployed</p>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">Across Romania, Poland, Italy & GCC</p>
            </div>

            <div className="border-l-2 border-[#EB2F33] pl-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">45 Days</div>
              <p className="text-xs text-[#EB2F33] uppercase tracking-wider mt-1">Average Mobilization SLA</p>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">Demand letter ingestion to consular stamping</p>
            </div>

            <div className="border-l-2 border-[#639CC5] pl-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">100%</div>
              <p className="text-xs text-[#639CC5] uppercase tracking-wider mt-1">Employer-Pay Compliance</p>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">RBA 7.0 & zero worker debt bondage</p>
            </div>

            <div className="border-l-2 border-[#639CC5] pl-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">90-Day</div>
              <p className="text-xs text-[#639CC5] uppercase tracking-wider mt-1">Replacement Guarantee</p>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">Zero financial risk for foreign employers</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 04: WHO WE SERVE (Client Segmentation)
      ========================================================================== */}
      <section className="py-20 border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              CLIENT SEGMENTATION & INSTITUTIONAL PARTNERSHIPS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Built for Foreign Enterprises Demanding High-Capacity Workforce Velocity.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-[#011427] border border-[#639CC5]/25 hover:border-[#639CC5]/60 rounded-xl p-7 transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#639CC5]/10 border border-[#639CC5]/30 flex items-center justify-center text-[#639CC5]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-display">
                  European Staffing Aggregators & Subcontractors
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  Turnkey candidate pooling for Romanian, Polish, and Italian staffing firms facing acute domestic shortages. Pre-cleared technical talent ready for direct client placement.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-[#639CC5]/15 space-y-2 text-xs font-mono text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
                  <span>Batch interviews via Dhaka video bays</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
                  <span>Full consular documentation assistance</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#011427] border border-[#639CC5]/25 hover:border-[#639CC5]/60 rounded-xl p-7 transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#639CC5]/10 border border-[#639CC5]/30 flex items-center justify-center text-[#639CC5]">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-display">
                  Direct Civil & Industrial General Contractors
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  Turnkey mobilization of certified 3G/6G welders, formwork carpenters, steel fixers, and MEP crews for multi-year civil infrastructure and highway tenders.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-[#639CC5]/15 space-y-2 text-xs font-mono text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
                  <span>AWS / ISO certified welding testing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
                  <span>EU workplace safety pre-orientation</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#011427] border border-[#639CC5]/25 hover:border-[#639CC5]/60 rounded-xl p-7 transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#639CC5]/10 border border-[#639CC5]/30 flex items-center justify-center text-[#639CC5]">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-display">
                  Logistics & Automated Fulfillment Networks
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  Pre-screened reach truck and forklift operators, inventory scanners, and Category C/CE heavy commercial drivers trained for automated supply chains.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-[#639CC5]/15 space-y-2 text-xs font-mono text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
                  <span>EU road regulations & simulator training</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
                  <span>High-bay cold-chain & pallet experience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: CERTIFIED TRADE COMPETENCY MATRIX
      ========================================================================== */}
      <section id="trades" className="py-20 bg-[#011427] border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
                OPERATIONAL TRADE COMPETENCIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
                Certified Technical Skillsets & Trade Testing Standards.
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md font-sans">
              All personnel undergo practical skill benchmarking at our Dhanmondi testing bays before candidate files are transmitted to foreign employers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tradeCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-[#03203D] border border-[#639CC5]/25 rounded-xl p-6 hover:border-[#639CC5]/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#639CC5]/10 border border-[#639CC5]/30 flex items-center justify-center text-[#639CC5]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-white text-base font-display">{cat.title}</h3>
                    </div>

                    <ul className="space-y-2.5 my-4">
                      {cat.trades.map((trade, tIdx) => (
                        <li key={tIdx} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-[#639CC5] font-mono mt-0.5">›</span>
                          <span>{trade}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#639CC5]/15 flex items-center justify-between text-[11px] font-mono text-[#639CC5]">
                    <span>VIDEO DOSSIER AVAILABLE</span>
                    <button 
                      onClick={() => openDemandModal('Romania')}
                      className="text-white hover:text-[#639CC5] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <span>Inquire Trade</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06: ACTIVE CORRIDORS GRID
      ========================================================================== */}
      <section id="corridors" className="py-20 border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              DEDICATED BILATERAL WORKFORCE CORRIDORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Bilateral Labor Channels with Verified Quotas & Consular Clearances.
            </h2>
            <p className="text-sm text-slate-300 mt-3 font-sans">
              Select an active corridor to inspect regulatory permits, wage benchmarks, deployment timelines, and legal frameworks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corridors.map((c) => (
              <div 
                key={c.slug}
                className="bg-[#011427] border border-[#639CC5]/25 hover:border-[#639CC5]/60 rounded-2xl p-7 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{c.flag}</span>
                      <div>
                        <h3 className="font-extrabold text-white text-lg font-display group-hover:text-[#639CC5] transition-colors">
                          {c.country}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400">{c.region}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#639CC5]/30 text-[#639CC5]">
                      {c.sla}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {c.description}
                  </p>

                  <div className="space-y-2 text-xs font-mono bg-[#03203D] p-3 rounded-lg border border-[#639CC5]/15 mb-6">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Permit Architecture:</span>
                      <span className="text-white font-semibold">{c.permit}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Target Trades:</span>
                      <span className="text-[#639CC5]">{c.sectors}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#639CC5]/15">
                  <Link 
                    to={`/${c.slug}`}
                    className="text-xs font-bold text-white group-hover:text-[#639CC5] flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Corridor Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#639CC5]" />
                  </Link>
                  <button
                    onClick={() => openDemandModal(c.country)}
                    className="text-xs font-bold text-[#EB2F33] hover:text-[#ff474b] transition-colors cursor-pointer"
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
      <section id="protocol" className="py-20 bg-[#011427] border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              AUDITED 45-DAY RECRUITMENT TIMELINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              The 5-Step B2B Procurement Protocol.
            </h2>
            <p className="text-sm text-slate-300 mt-2 font-sans">
              Rigorous SLA tracking from demand letter validation to final consular stamping and direct flight departure.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Bar */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-[#639CC5]/20 -translate-y-1/2 z-0" />

            <div className="grid lg:grid-cols-5 gap-6 relative z-10">
              {deploymentSteps.map((s, idx) => (
                <div 
                  key={idx}
                  className="bg-[#03203D] border border-[#639CC5]/30 rounded-xl p-5 hover:border-[#639CC5]/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-black font-display text-[#639CC5]">{s.step}</span>
                      <span className="text-[11px] font-mono text-[#EB2F33] bg-[#EB2F33]/10 border border-[#EB2F33]/30 px-2 py-0.5 rounded">
                        {s.days}
                      </span>
                    </div>
                    <h3 className="font-bold text-white text-sm font-display mb-2">{s.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{s.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#639CC5]/15 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>AUDITED MILESTONE</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 08: STATUTORY COMPLIANCE & LEGAL INDEMNITY VAULT
      ========================================================================== */}
      <section id="compliance" className="py-20 border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block">
                LEGAL INDEMNITY & GOVERNANCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
                Zero Debt Bondage. Total Legal Protection.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                Foreign enterprises are shielded from international compliance liabilities. Keystone Overseas operates with zero candidate fees and full integration with the Ministry of Expatriates' Welfare & Overseas Employment.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => openDemandModal('Romania')}
                  className="bg-[#639CC5]/15 hover:bg-[#639CC5]/25 border border-[#639CC5]/50 text-white font-semibold text-xs px-5 py-3 rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Scale className="w-4 h-4 text-[#639CC5]" />
                  <span>Request Corporate Compliance Dossier</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <div className="bg-[#011427] border border-[#639CC5]/25 p-6 rounded-xl">
                <ShieldCheck className="w-8 h-8 text-[#639CC5] mb-3" />
                <h3 className="font-bold text-white text-base mb-2">BMET Recruiting License RL-XXXX</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Full government authorization under the Bangladesh Emigration Ordinance. Direct biometric clearance and BMET Smart Card verification.
                </p>
              </div>

              <div className="bg-[#011427] border border-[#639CC5]/25 p-6 rounded-xl">
                <Scale className="w-8 h-8 text-emerald-400 mb-3" />
                <h3 className="font-bold text-white text-base mb-2">Employer Pays Principle</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Zero worker recruitment charges. Compliance with RBA 7.0 and international labor laws, preventing debt bondage and US-CBP scrutiny.
                </p>
              </div>

              <div className="bg-[#011427] border border-[#639CC5]/25 p-6 rounded-xl">
                <Award className="w-8 h-8 text-[#EB2F33] mb-3" />
                <h3 className="font-bold text-white text-base mb-2">90-Day Free Replacement</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Contractual replacement guarantee if any mobilized candidate fails trade competency or medical requirements during probation.
                </p>
              </div>

              <div className="bg-[#011427] border border-[#639CC5]/25 p-6 rounded-xl">
                <FileCheck2 className="w-8 h-8 text-[#639CC5] mb-3" />
                <h3 className="font-bold text-white text-base mb-2">Consular Attestation Track</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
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
      <section id="trade-testing" className="py-20 bg-[#011427] border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block">
                DHANMONDI HEADQUARTERS & TECHNICAL BAYS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
                Live Video Trade Testing & Remote Employer Audits.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                Foreign project managers and technical directors can inspect candidates in real-time without leaving their European headquarters. Our technical center features high-definition testing bays for live practical examinations.
              </p>

              <div className="space-y-3 pt-2 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <Video className="w-4 h-4 text-[#EB2F33]" />
                  <span className="text-white">Live Zoom / Teams remote trade test evaluations</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#639CC5]" />
                  <span className="text-white">Bilingual European workplace safety & terminology courses</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#639CC5]" />
                  <span className="text-white">Biometric identity verification linked to Bangladesh MOFA database</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#03203D] border border-[#639CC5]/30 rounded-2xl p-6 text-xs font-mono space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#639CC5]/20">
                <span className="text-[#639CC5] font-bold">FACILITY TELEMETRY</span>
                <span className="text-emerald-400">OPERATIONAL</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Testing Bay Address:</span>
                <span className="text-white font-medium">{TRADE_FACILITY_ADDRESS}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Executive Headquarters:</span>
                <span className="text-white font-medium">{OFFICE_ADDRESS}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Hours of Evaluation:</span>
                <span className="text-white font-medium">Sunday – Thursday: 09:00 - 18:00 (GMT+6)</span>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => openDemandModal('Romania')}
                  className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Video className="w-4 h-4" />
                  <span>Book Remote Trade Test Session</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: EXECUTIVE ACTION GATEWAY
      ========================================================================== */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-[#011427] to-[#03203D] border-2 border-[#639CC5]/40 rounded-3xl p-8 sm:p-14 text-center shadow-2xl relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#639CC5]/10 border border-[#639CC5]/30 text-[#639CC5] text-xs font-mono font-semibold mb-4">
              <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
              <span>DIRECT EXECUTIVE ENGAGEMENT</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display mb-4">
              Ready to Mobilize Your Next Workforce Quota?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-sans">
              Submit your manpower demand specifications or request a custom deployment SLA report within 4 business hours. Our senior corridor directors manage full legal attestation.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openDemandModal('Romania')}
                className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-2xl hover:shadow-red-900/40 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Official Demand Letter</span>
              </button>

              <a
                href={WHATSAPP_B2B}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#011427] hover:bg-[#639CC5]/10 border border-[#639CC5]/50 text-white font-semibold text-sm px-6 py-4 rounded-xl transition-all flex items-center gap-2"
              >
                <span>WhatsApp B2B Priority Desk</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#639CC5]/20 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400 font-mono">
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
