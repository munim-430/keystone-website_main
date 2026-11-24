import React, { useState } from 'react';
import { 
  Play, 
  CheckCircle2, 
  ShieldCheck, 
  FileText, 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Clock, 
  Eye, 
  SlidersHorizontal,
  Flame,
  Wrench,
  Truck,
  Cpu,
  Zap,
  HardHat
} from 'lucide-react';
import DemandOrderModal from './DemandOrderModal';

export interface WorkerProfile {
  id: string;
  name: string;
  candidateCode: string;
  trade: string;
  category: 'welding' | 'cnc' | 'heavy_equipment' | 'mep' | 'logistics';
  corridor: string;
  experienceYears: number;
  tradeTestScore: number;
  videoDuration: string;
  views: string;
  testedDate: string;
  thumbnailUrl: string;
  badgeOverlay: string;
  subTradeTitle: string;
  certifications: string[];
  testDetails: {
    weldQuality?: string;
    tolerance?: string;
    safetyCompliance: string;
    englishLevel: string;
    bmetStatus: string;
    passportValidity: string;
    gamcaMedical: string;
  };
  summary: string;
}

export const WORKER_PROFILES: WorkerProfile[] = [
  {
    id: 'worker-1',
    name: 'Md. Kabir Hossain',
    candidateCode: 'BD-RO-8421',
    trade: '6G Pipe Welder (TIG / MIG)',
    category: 'welding',
    corridor: 'Romania (Bucharest Infrastructure Lot 2)',
    experienceYears: 11,
    tradeTestScore: 98.4,
    videoDuration: '04:18',
    views: '18.4K',
    testedDate: '3 days ago',
    thumbnailUrl: '/worker-thumb-welder.jpg',
    badgeOverlay: '6G TIG / MIG · 100% X-RAY PASS',
    subTradeTitle: 'High-Pressure Steam & Cryogenic Pipe Welding',
    certifications: ['ISO 9606-1 Certified', 'AWS D1.1 Structural', 'BTEB National Grade A'],
    testDetails: {
      weldQuality: '100% Radiographic X-Ray Pass (Zero Defect / Zero Slag)',
      safetyCompliance: '100% PPE & European Confined Space Protocol',
      englishLevel: 'A2 Practical Technical Command',
      bmetStatus: 'Pre-Enrolled Smart Card Verified',
      passportValidity: '2032 (Clean Record)',
      gamcaMedical: 'Fit for Heavy Industrial Work'
    },
    summary: 'Master 6G pipe welder with 11 years cross-border experience in high-pressure oil/gas pipelines and European heating infrastructure. Tested under radiographic X-ray testing bay conditions at Dhanmondi HQ.'
  },
  {
    id: 'worker-2',
    name: 'Rafiqul Islam',
    candidateCode: 'BD-PL-9014',
    trade: 'CNC Milling & Lathe Operator',
    category: 'cnc',
    corridor: 'Poland (Katowice Automotive Tier-1 Hub)',
    experienceYears: 8,
    tradeTestScore: 96.8,
    videoDuration: '05:32',
    views: '12.1K',
    testedDate: '5 days ago',
    thumbnailUrl: '/worker-thumb-cnc.jpg',
    badgeOverlay: 'CNC 5-AXIS · 0.01MM TOLERANCE',
    subTradeTitle: 'Siemens & Fanuc G-Code Programmer',
    certifications: ['Fanuc CNC Master Certificate', 'ISO 9001 Quality QA', 'BTEB Diploma in Mechanical'],
    testDetails: {
      tolerance: '±0.01 mm Micron Caliper Verified',
      safetyCompliance: '100% ISO 45001 Machine Guarding Protocol',
      englishLevel: 'B1 Conversational English',
      bmetStatus: 'Verified BMET Clearance #PL-2024-90',
      passportValidity: '2030 (Clean Record)',
      gamcaMedical: 'Fit for Precision Manufacturing'
    },
    summary: 'Precision CNC machinist proficient in 3-axis and 5-axis vertical machining centers. Proven capability in interpreting complex DIN/ISO European technical drawings and editing G-Code at the machine console.'
  },
  {
    id: 'worker-3',
    name: 'Shamsul Alam',
    candidateCode: 'BD-IT-7329',
    trade: 'Heavy Tower Crane & Mobile Rigging Specialist',
    category: 'heavy_equipment',
    corridor: 'Italy (Milan Pre-Cast Metro Expansion)',
    experienceYears: 12,
    tradeTestScore: 99.0,
    videoDuration: '03:45',
    views: '24.9K',
    testedDate: '1 week ago',
    thumbnailUrl: '/hero-bangladeshi-workers-europe.jpg',
    badgeOverlay: 'POTAIN / LIEBHERR · TUV NORD VERIFIED',
    subTradeTitle: 'Blind Lift & Multi-Point Tandem Rigging',
    certifications: ['TUV Heavy Plant Operator', 'EU Code 95 Equivalent Rigging', 'Level 3 Signaling'],
    testDetails: {
      tolerance: 'Zero Swing Load Placement',
      safetyCompliance: '100% EN 13000 European Crane Safety Standard',
      englishLevel: 'A2 English & Basic Italian phrases',
      bmetStatus: 'Active BMET Smart Card Clearance',
      passportValidity: '2033 (Clean Record)',
      gamcaMedical: 'Superior Visual Acuity & Altitude Certified'
    },
    summary: 'Veteran crane operator with 12 years operating Potain and Liebherr top-slewing tower cranes on dense urban civil projects. Flawless blind-lift signaling and anti-collision system execution.'
  },
  {
    id: 'worker-4',
    name: 'Tareq Mahmud',
    candidateCode: 'BD-SA-6612',
    trade: 'Industrial MEP & HVAC Chiller Technician',
    category: 'mep',
    corridor: 'Saudi Arabia (NEOM Infrastructure Grid)',
    experienceYears: 9,
    tradeTestScore: 97.5,
    videoDuration: '06:10',
    views: '15.3K',
    testedDate: '4 days ago',
    thumbnailUrl: '/hero-welder.jpg',
    badgeOverlay: 'INDUSTRIAL HVAC · 400V 3-PHASE TESTED',
    subTradeTitle: 'VRF Systems, BMS Controls & Ductwork',
    certifications: ['Aramco Approved Subcontractor Certified', 'BTEB Electrical License', 'Carrier Chiller Specialist'],
    testDetails: {
      weldQuality: 'Pressure Tested Copper Brazing (450 PSI)',
      safetyCompliance: '100% Lockout/Tagout (LOTO) OSHA Standard',
      englishLevel: 'A2 Technical & Fluent Arabic Working Terms',
      bmetStatus: 'Qiwa / Musaned Attestation Complete',
      passportValidity: '2031 (Clean Record)',
      gamcaMedical: 'Certified Fit (GCC GAMCA Dhaka)'
    },
    summary: 'Commercial HVAC and building management systems technician. Experienced in commissioning centrifugal chillers, 3-phase motor controls, and pressurized chilled-water distribution circuits.'
  },
  {
    id: 'worker-5',
    name: 'Anisur Rahman',
    candidateCode: 'BD-RO-8820',
    trade: 'Heavy Civil Formwork & Rebar Fabricator',
    category: 'heavy_equipment',
    corridor: 'Romania (Cluj-Napoca Highway Viaduct Lot)',
    experienceYears: 7,
    tradeTestScore: 95.9,
    videoDuration: '04:50',
    views: '9.8K',
    testedDate: '2 days ago',
    thumbnailUrl: '/hero-bangladeshi-workers-europe.jpg',
    badgeOverlay: 'PERI / DOKA FORMWORK · EUROCODE 2',
    subTradeTitle: 'Hydraulic Climbing Formwork & Rebar Caging',
    certifications: ['Peri Formwork Master Certificate', 'Eurocode Structural Concrete Alignment', 'BMET Trade Card'],
    testDetails: {
      tolerance: 'Accurate to ±2 mm Beam Geometry',
      safetyCompliance: '100% Working at Heights Fall Arrest Certified',
      englishLevel: 'A2 Working English',
      bmetStatus: 'IGI Work Permit Submission Ready',
      passportValidity: '2032 (Clean Record)',
      gamcaMedical: 'Fit for Heavy Civil Outdoor Work'
    },
    summary: 'Specialized in modular Doka and Peri climbing formwork for bridge piers and shear walls. Proven speed and dimensional accuracy in rebar tying under fast-track European highway contracts.'
  },
  {
    id: 'worker-6',
    name: 'Golam Mostafa',
    candidateCode: 'BD-PL-9481',
    trade: 'High-Bay Automated Warehouse & Forklift Fleet',
    category: 'logistics',
    corridor: 'Poland (Wroclaw Panattoni Logistics Park)',
    experienceYears: 6,
    tradeTestScore: 98.1,
    videoDuration: '03:15',
    views: '11.5K',
    testedDate: '6 days ago',
    thumbnailUrl: '/hero-industrial.jpg',
    badgeOverlay: 'REACH TRUCK · WMS RF SCANNER READY',
    subTradeTitle: 'Jungheinrich 12m Reach Truck Specialist',
    certifications: ['European CE Forklift Standard Class II', 'WMS SAP Barcode Operator', 'Dangerous Goods ADR'],
    testDetails: {
      tolerance: 'Zero Damage Pallet Retrieval at 11.5m',
      safetyCompliance: '100% Pedestrian Separation & Warehouse Safety',
      englishLevel: 'B1 English Communication',
      bmetStatus: 'Voivodeship Type A Permit Pipeline',
      passportValidity: '2034 (Clean Record)',
      gamcaMedical: 'Fit for High-Velocity Cold Chain Logistics'
    },
    summary: 'Expert high-reach truck operator trained for modern European automated fulfillment centers. Capable of handling 85 pallet retrievals per hour with automated RFID scanning accuracy.'
  }
];

export default function WorkerCarousel({ showHeader = true }: { showHeader?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);
  const [isDemandModalOpen, setIsDemandModalOpen] = useState(false);
  const [demandCountry, setDemandCountry] = useState('Romania');
  const [carouselIndex, setCarouselIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'All Trades', icon: SlidersHorizontal },
    { id: 'welding', label: '6G / 3G Welders', icon: Flame },
    { id: 'cnc', label: 'CNC & Machinists', icon: Cpu },
    { id: 'heavy_equipment', label: 'Heavy Equipment & Cranes', icon: Wrench },
    { id: 'mep', label: 'MEP & Industrial HVAC', icon: Zap },
    { id: 'logistics', label: 'Logistics & Reach Truck', icon: Truck },
  ];

  const filteredWorkers = activeCategory === 'all'
    ? WORKER_PROFILES
    : WORKER_PROFILES.filter((w) => w.category === activeCategory);

  const handleNext = () => {
    setCarouselIndex((prev) => (prev + 1) % filteredWorkers.length);
  };

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev - 1 + filteredWorkers.length) % filteredWorkers.length);
  };

  const handleReserveWorker = (worker: WorkerProfile) => {
    let country = 'Romania';
    if (worker.corridor.includes('Poland')) country = 'Poland';
    if (worker.corridor.includes('Italy')) country = 'Italy';
    if (worker.corridor.includes('Saudi')) country = 'Saudi Arabia';
    if (worker.corridor.includes('Malaysia')) country = 'Malaysia';

    setDemandCountry(country);
    setIsDemandModalOpen(true);
  };

  return (
    <section className="py-12 md:py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-[#03203D] text-xs font-mono font-semibold tracking-wide shadow-xs mb-3">
                <span className="w-2 h-2 rounded-full bg-[#EB2F33] animate-pulse"></span>
                <span>VERIFIED B2B CANDIDATE DOSSIERS · DHANMONDI TRADE BAYS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] tracking-tight font-display">
                Trade-Tested Worker Video Portfolios.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2">
                Evaluate high-definition practical trade test recordings, radiographic weld inspections, and BMET-cleared candidate credentials before booking your demand quota.
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous Worker Profile"
                className="w-10 h-10 rounded-lg bg-white border border-slate-300 hover:border-[#03203D] text-[#03203D] hover:bg-slate-100 flex items-center justify-center transition-all shadow-xs cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Worker Profile"
                className="w-10 h-10 rounded-lg bg-[#03203D] hover:bg-[#062F59] text-white flex items-center justify-center transition-all shadow-sm cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setCarouselIndex(0); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#03203D] text-white shadow-md'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-[#03203D]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#EB2F33]' : 'text-slate-500'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            YOUTUBE-STYLE CAROUSEL GRID
        ========================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkers.map((worker, idx) => (
            <div
              key={worker.id}
              onClick={() => setSelectedWorker(worker)}
              className="group bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* 16:9 YouTube Thumbnail Frame */}
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                <img
                  src={worker.thumbnailUrl}
                  alt={worker.trade}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />

                {/* Subtle Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

                {/* Top Telemetry Header Banner */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono">
                  <span className="bg-[#03203D]/90 text-white px-2 py-0.5 rounded backdrop-blur-xs border border-white/10 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EB2F33] animate-pulse"></span>
                    BAY TEST VIDEO
                  </span>
                  <span className="bg-emerald-600/90 text-white font-bold px-2 py-0.5 rounded backdrop-blur-xs">
                    SCORE {worker.tradeTestScore}%
                  </span>
                </div>

                {/* Center YouTube Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-13 h-13 rounded-full bg-[#EB2F33] text-white flex items-center justify-center shadow-2xl group-hover:scale-115 group-hover:bg-red-600 transition-all duration-300">
                    <Play className="w-6 h-6 ml-0.5 fill-white text-white" />
                  </div>
                </div>

                {/* Prominent Overlay Thumbnail Banner (YouTube Bold Headline Aesthetic) */}
                <div className="absolute bottom-8 left-2.5 right-2.5">
                  <div className="bg-black/85 backdrop-blur-xs text-white text-[11px] font-black uppercase tracking-wide px-2.5 py-1 rounded inline-block border-l-2 border-[#EB2F33] font-display">
                    {worker.badgeOverlay}
                  </div>
                </div>

                {/* Bottom Right Duration Badge (Standard YouTube) */}
                <div className="absolute bottom-2.5 right-2.5 bg-black/80 text-white text-[11px] font-mono px-2 py-0.5 rounded font-bold flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{worker.videoDuration}</span>
                </div>
              </div>

              {/* YouTube Video Info Block */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  {/* Title & Code */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-[#03203D] text-sm group-hover:text-[#1E40AF] transition-colors leading-snug font-display">
                        {worker.name} · {worker.trade}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {worker.subTradeTitle}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded whitespace-nowrap font-semibold border border-slate-200">
                      #{worker.candidateCode}
                    </span>
                  </div>

                  {/* YouTube Metric Subline */}
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono mt-2.5 pt-2.5 border-t border-slate-100">
                    <span className="flex items-center gap-1 text-slate-700 font-semibold">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      {worker.views} views
                    </span>
                    <span>•</span>
                    <span>Tested {worker.testedDate}</span>
                    <span>•</span>
                    <span className="text-[#1E40AF] font-bold">{worker.experienceYears} Yrs Exp</span>
                  </div>

                  {/* Allocated Destination */}
                  <div className="mt-2 text-[11px] text-slate-600">
                    <span className="font-semibold text-slate-500">Destination Quota: </span>
                    <span className="font-bold text-[#03203D]">{worker.corridor}</span>
                  </div>

                  {/* Certifications Pills */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {worker.certifications.slice(0, 2).map((cert, i) => (
                      <span key={i} className="text-[10px] font-mono bg-blue-50 text-[#1E40AF] border border-blue-200 px-2 py-0.5 rounded font-semibold">
                        {cert}
                      </span>
                    ))}
                    <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                      BMET Cleared
                    </span>
                  </div>
                </div>

                {/* Card CTA Row */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedWorker(worker);
                    }}
                    className="text-xs font-bold text-[#03203D] hover:text-[#1E40AF] flex items-center gap-1 transition-colors"
                  >
                    <span>Inspect Portfolio</span>
                    <FileText className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReserveWorker(worker);
                    }}
                    className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded shadow-xs hover:shadow-red-500/20 transition-all cursor-pointer"
                  >
                    Reserve Quota
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All In Worker Portal CTA */}
        <div className="mt-10 text-center">
          <a
            href="/worker-portal"
            className="inline-flex items-center gap-2 bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg shadow-md transition-all"
          >
            <span>Explore Full 850+ Candidate Video Archive in Worker Portal</span>
            <ChevronRight className="w-4 h-4 text-[#EB2F33]" />
          </a>
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE YOUTUBE-STYLE VIDEO DOSSIER MODAL
      ========================================================================== */}
      {selectedWorker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 text-slate-800 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#03203D] text-white p-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EB2F33] flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide font-display">
                    TECHNICAL TRADE TEST RECORDING · {selectedWorker.name.toUpperCase()}
                  </h3>
                  <p className="text-[11px] text-slate-300 font-mono">
                    Dhanmondi HQ Bay 03 · Verified Radiographic Portfolio #{selectedWorker.candidateCode}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedWorker(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 space-y-6">
              
              {/* Simulated 16:9 YouTube Video Player Screen */}
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black shadow-inner border border-slate-800 flex items-center justify-center group">
                <img
                  src={selectedWorker.thumbnailUrl}
                  alt={selectedWorker.trade}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Live Recording Telemetry Overlays */}
                <div className="absolute top-4 left-4 z-10 font-mono text-[11px] space-y-1">
                  <div className="bg-[#EB2F33] text-white px-2.5 py-1 rounded inline-flex items-center gap-1.5 font-bold shadow-md">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                    <span>1080P 60FPS · TECHNICAL AUDIT LIVE PLAYBACK</span>
                  </div>
                  <div className="bg-black/75 text-emerald-400 px-2 py-0.5 rounded">
                    TEST STAND: BAY 03 (ISO 9606-1 / AWS D1.1)
                  </div>
                </div>

                {/* Big Center Play Ring */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#EB2F33]/90 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/20 animate-pulse">
                    <Play className="w-8 h-8 fill-white text-white ml-1" />
                  </div>
                </div>

                {/* Simulated YouTube Scrubber Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden mb-2">
                    <div className="w-2/3 h-full bg-[#EB2F33] rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-white">
                    <div className="flex items-center gap-3">
                      <span className="text-[#EB2F33] font-bold">02:44</span>
                      <span className="text-slate-400">/</span>
                      <span className="text-slate-300">{selectedWorker.videoDuration}</span>
                      <span className="bg-white/20 px-1.5 py-0.5 rounded text-[10px]">HD 1080p</span>
                    </div>
                    <div className="text-emerald-400 font-semibold">
                      INSPECTOR SIGN-OFF: VERIFIED GRADE A
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Technical Dossier Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <h4 className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#1E40AF]" />
                    <span>Technical Evaluation Scores</span>
                  </h4>
                  <ul className="space-y-2 text-xs font-mono">
                    <li className="flex justify-between pb-1.5 border-b border-slate-200">
                      <span className="text-slate-500">Overall Trade Score:</span>
                      <span className="font-bold text-emerald-600">{selectedWorker.tradeTestScore}% (Class 1)</span>
                    </li>
                    {selectedWorker.testDetails.weldQuality && (
                      <li className="flex justify-between pb-1.5 border-b border-slate-200">
                        <span className="text-slate-500">Weld Inspection:</span>
                        <span className="font-bold text-[#03203D]">{selectedWorker.testDetails.weldQuality}</span>
                      </li>
                    )}
                    {selectedWorker.testDetails.tolerance && (
                      <li className="flex justify-between pb-1.5 border-b border-slate-200">
                        <span className="text-slate-500">Machining Tolerance:</span>
                        <span className="font-bold text-[#03203D]">{selectedWorker.testDetails.tolerance}</span>
                      </li>
                    )}
                    <li className="flex justify-between pb-1.5 border-b border-slate-200">
                      <span className="text-slate-500">Safety Compliance:</span>
                      <span className="font-bold text-slate-800">{selectedWorker.testDetails.safetyCompliance}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-slate-500">Language Command:</span>
                      <span className="font-bold text-blue-700">{selectedWorker.testDetails.englishLevel}</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <h4 className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
                    <span>Regulatory & Immigration Readiness</span>
                  </h4>
                  <ul className="space-y-2 text-xs font-mono">
                    <li className="flex justify-between pb-1.5 border-b border-slate-200">
                      <span className="text-slate-500">BMET Clearance:</span>
                      <span className="font-bold text-emerald-700">{selectedWorker.testDetails.bmetStatus}</span>
                    </li>
                    <li className="flex justify-between pb-1.5 border-b border-slate-200">
                      <span className="text-slate-500">Medical Fitness:</span>
                      <span className="font-bold text-[#03203D]">{selectedWorker.testDetails.gamcaMedical}</span>
                    </li>
                    <li className="flex justify-between pb-1.5 border-b border-slate-200">
                      <span className="text-slate-500">Passport Status:</span>
                      <span className="font-bold text-slate-800">Valid to {selectedWorker.testDetails.passportValidity}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-slate-500">Employer Principle:</span>
                      <span className="font-bold text-emerald-700">100% Zero Worker Fee Model</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Summary Description */}
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs text-slate-700 leading-relaxed">
                <span className="font-bold text-[#03203D]">Chief Technical Officer Assessment: </span>
                {selectedWorker.summary}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-100 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono text-slate-500">
                <span>Dossier #{selectedWorker.candidateCode} · Available for immediate consular filing</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedWorker(null)}
                  className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleReserveWorker(selectedWorker);
                    setSelectedWorker(null);
                  }}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Reserve Candidate for Demand Quota</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Demand Order Modal */}
      <DemandOrderModal
        isOpen={isDemandModalOpen}
        onClose={() => setIsDemandModalOpen(false)}
        defaultCountry={demandCountry}
      />
    </section>
  );
}
