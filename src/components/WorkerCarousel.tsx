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
    summary: 'Precision CNC lathe and 5-axis vertical machining center operator. Evaluated at Dhanmondi technical testing floor on complex automotive part fabrication under European precision tolerance thresholds.'
  },
  {
    id: 'worker-3',
    name: 'Tariqul Anam',
    candidateCode: 'BD-IT-7732',
    trade: 'Structural Steel Assembler & Fitter',
    category: 'welding',
    corridor: 'Italy (Milan Pre-Cast Concrete Facility)',
    experienceYears: 9,
    tradeTestScore: 97.2,
    videoDuration: '03:45',
    views: '9.8K',
    testedDate: '1 week ago',
    thumbnailUrl: '/hero-welder.jpg',
    badgeOverlay: 'STRUCTURAL STEEL · EN 1090-2 COMPLIANT',
    subTradeTitle: 'Bridge Girder & Industrial Roof Framing',
    certifications: ['EN 1090-2 Execution Class 3', 'SMAW Overhead 4G', 'OSHA 30 Construction'],
    testDetails: {
      weldQuality: 'Magnetic Particle Tested (Zero Discontinuity)',
      safetyCompliance: 'Working at Heights Level 2 Certified',
      englishLevel: 'A2 Technical Construction English',
      bmetStatus: 'Italian Nulla Osta Queue Ready',
      passportValidity: '2031 (Clean Record)',
      gamcaMedical: 'Fit for High-Elevation Structural Work'
    },
    summary: 'Senior structural steel erector and fitter with extensive Gulf and European project background. Tested on beam alignment, torque wrench calibration, and EN 1090 structural assembly specs.'
  },
  {
    id: 'worker-4',
    name: 'Kamrul Hasan',
    candidateCode: 'BD-SA-6619',
    trade: 'Heavy Crane & Excavator Operator',
    category: 'heavy_equipment',
    corridor: 'Saudi Arabia (NEOM Spina Infrastructure)',
    experienceYears: 12,
    tradeTestScore: 99.1,
    videoDuration: '06:10',
    views: '24.5K',
    testedDate: '2 weeks ago',
    thumbnailUrl: '/worker-thumb-welder.jpg',
    badgeOverlay: '50T CRAWLER CRANE · LOAD CHART MASTER',
    subTradeTitle: 'Hydraulic Excavator & Tower Crane Pilot',
    certifications: ['Saudi Heavy Equipment License', 'Liebherr Certified Operator', 'BTEB Heavy Machinery'],
    testDetails: {
      safetyCompliance: '100% Anti-Two-Block & Load Moment Limiter Protocol',
      englishLevel: 'B1 English & Arabic Operational Command',
      bmetStatus: 'BMET Pre-Departure Clearance Complete',
      passportValidity: '2033 (Clean Record)',
      gamcaMedical: 'GAMCA Medical Certified (Grade A)'
    },
    summary: 'Veteran heavy plant operator with 12 years piloting Liebherr, Caterpillar, and Komatsu heavy machinery across complex trenching, piling, and pre-cast concrete placements.'
  },
  {
    id: 'worker-5',
    name: 'Abul Kashem',
    candidateCode: 'BD-RO-8820',
    trade: 'Commercial MEP & Industrial Electrician',
    category: 'mep',
    corridor: 'Romania (Cluj-Napoca Industrial Park)',
    experienceYears: 7,
    tradeTestScore: 95.5,
    videoDuration: '04:50',
    views: '8.3K',
    testedDate: '3 days ago',
    thumbnailUrl: '/worker-thumb-cnc.jpg',
    badgeOverlay: '400V INDUSTRIAL THREE-PHASE · PLC CABLING',
    subTradeTitle: 'Switchgear, Busbar & Conduit Specialist',
    certifications: ['IEC 60364 Wiring Standards', 'BTEB Electrical Supervisor License', 'Schneider Electric Certified'],
    testDetails: {
      safetyCompliance: 'Lockout / Tagout (LOTO) 100% Compliance',
      englishLevel: 'A2 Practical Command',
      bmetStatus: 'IGI Aviz de Muncă Approved Pipeline',
      passportValidity: '2029 (Clean Record)',
      gamcaMedical: 'Fit for Commercial MEP Infrastructure'
    },
    summary: 'Industrial electrician specializing in high-voltage three-phase distribution panels, cable tray routing, motor control centers (MCC), and industrial building automation wiring.'
  },
  {
    id: 'worker-6',
    name: 'Nazmul Huda',
    candidateCode: 'BD-PL-9150',
    trade: 'High-Reach Reach Truck & VNA Operator',
    category: 'logistics',
    corridor: 'Poland (Wrocław Logistics Hub)',
    experienceYears: 6,
    tradeTestScore: 97.9,
    videoDuration: '03:55',
    views: '14.2K',
    testedDate: '4 days ago',
    thumbnailUrl: '/hero-welder.jpg',
    badgeOverlay: '12M HIGH-BAY VNA · 85 PALLETS/HR',
    subTradeTitle: 'Linde / Jungheinrich Reach Truck Certified',
    certifications: ['European Forklift License Class 2', 'WMS RF Barcode Scanning', 'Cold-Storage Protocol'],
    testDetails: {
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
    <section className="py-16 md:py-24 bg-[#FBFBFD] border-y border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.06] text-[#03203D] text-xs font-mono font-semibold tracking-wide mb-3 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#EB2F33] animate-pulse"></span>
                <span>VERIFIED VIDEO DOSSIER ARCHIVE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Trade-Tested Worker Video Portfolios.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2 font-sans">
                Evaluate high-definition practical trade test recordings, radiographic weld inspections, and BMET-cleared candidate credentials before booking your demand quota.
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={handlePrev}
                aria-label="Previous Worker Profile"
                className="w-10 h-10 rounded-full bg-white border border-black/[0.08] hover:border-[#03203D] text-[#03203D] hover:bg-slate-50 flex items-center justify-center transition-all shadow-xs cursor-pointer apple-spring"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Worker Profile"
                className="w-10 h-10 rounded-full bg-[#03203D] hover:bg-[#062F59] text-white flex items-center justify-center transition-all shadow-xs cursor-pointer apple-spring"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Category Filter Pills (Apple HIG Pinned Segmented Control) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setCarouselIndex(0); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer apple-spring ${
                  isActive
                    ? 'bg-[#03203D] text-white shadow-md'
                    : 'bg-white text-slate-700 border border-black/[0.06] hover:bg-slate-100 hover:text-[#03203D]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#EB2F33]' : 'text-slate-500'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            APPLE TV PREVIEW CARDS (Continuous Squircles, Hairline Borders)
        ========================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkers.map((worker) => (
            <div
              key={worker.id}
              onClick={() => setSelectedWorker(worker)}
              className="apple-card group bg-white rounded-3xl overflow-hidden border border-black/[0.06] hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* 16:9 Preview Frame */}
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                <img
                  src={worker.thumbnailUrl}
                  alt={worker.trade}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />

                {/* Subtle Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

                {/* Top Telemetry Header Banner */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono">
                  <span className="liquid-glass-dark text-white px-2.5 py-1 rounded-full border border-white/20 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EB2F33] animate-pulse"></span>
                    BAY TEST VIDEO
                  </span>
                  <span className="liquid-glass-dark text-emerald-400 font-bold px-2.5 py-1 rounded-full border border-white/20">
                    SCORE {worker.tradeTestScore}%
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#EB2F33] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-red-600 transition-all duration-300 apple-spring">
                    <Play className="w-5 h-5 ml-0.5 fill-white text-white" />
                  </div>
                </div>

                {/* Bottom Overlay Duration Badge */}
                <div className="absolute bottom-3 right-3 liquid-glass-dark text-white text-[11px] font-mono px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 border border-white/20">
                  <Clock className="w-3 h-3 text-slate-300" />
                  <span>{worker.videoDuration}</span>
                </div>

                {/* Bottom Left Badge */}
                <div className="absolute bottom-3 left-3">
                  <span className="liquid-glass-dark text-white text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-white/20">
                    {worker.badgeOverlay.split('·')[0]}
                  </span>
                </div>
              </div>

              {/* Video Info Block */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Title & Code */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-[#1D1D1F] text-base group-hover:text-[#03203D] transition-colors leading-snug">
                        {worker.name} · {worker.trade}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono mt-1">
                        {worker.subTradeTitle}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md whitespace-nowrap font-semibold border border-slate-200">
                      #{worker.candidateCode}
                    </span>
                  </div>

                  {/* Metric Subline */}
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-mono mt-3 pt-3 border-t border-black/[0.04]">
                    <span className="flex items-center gap-1 text-slate-700 font-semibold">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      {worker.views} views
                    </span>
                    <span>•</span>
                    <span>Tested {worker.testedDate}</span>
                    <span>•</span>
                    <span className="text-[#03203D] font-bold">{worker.experienceYears} Yrs Exp</span>
                  </div>

                  {/* Destination */}
                  <div className="mt-2.5 text-xs text-slate-600 font-sans">
                    <span className="font-semibold text-slate-500">Destination Quota: </span>
                    <span className="font-bold text-[#03203D]">{worker.corridor}</span>
                  </div>

                  {/* Certifications */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {worker.certifications.slice(0, 2).map((cert, i) => (
                      <span key={i} className="text-[10px] font-mono bg-blue-50 text-[#03203D] border border-blue-200 px-2.5 py-0.5 rounded-full font-semibold">
                        {cert}
                      </span>
                    ))}
                    <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">
                      BMET Cleared
                    </span>
                  </div>
                </div>

                {/* Card CTA Row */}
                <div className="mt-5 pt-3.5 border-t border-black/[0.04] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedWorker(worker);
                    }}
                    className="text-xs font-semibold text-[#03203D] hover:text-[#EB2F33] flex items-center gap-1 transition-colors apple-spring"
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
                    className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-xs hover:shadow-red-500/20 transition-all cursor-pointer apple-spring"
                  >
                    Reserve Quota
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All In Worker Portal CTA */}
        <div className="mt-12 text-center">
          <a
            href="/worker-portal"
            className="inline-flex items-center gap-2 bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full shadow-md transition-all apple-spring"
          >
            <span>Explore Full 850+ Candidate Video Archive in Worker Portal</span>
            <ChevronRight className="w-4 h-4 text-[#EB2F33]" />
          </a>
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE APPLE MODAL SHEET VIDEO DOSSIER
      ========================================================================== */}
      {selectedWorker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
          <div 
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-black/[0.08] text-slate-800 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#03203D] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EB2F33] flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide">
                    TECHNICAL TRADE TEST RECORDING · {selectedWorker.name.toUpperCase()}
                  </h3>
                  <p className="text-[11px] text-slate-300 font-mono">
                    Dhanmondi HQ Bay 03 · Verified Radiographic Portfolio #{selectedWorker.candidateCode}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedWorker(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              
              {/* Simulated 16:9 Video Player Screen */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-inner border border-slate-800 flex items-center justify-center group">
                <img
                  src={selectedWorker.thumbnailUrl}
                  alt={selectedWorker.trade}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Live Recording Telemetry Overlays */}
                <div className="absolute top-4 left-4 z-10 font-mono text-[11px] space-y-1">
                  <div className="liquid-glass-dark text-white px-3 py-1 rounded-full inline-flex items-center gap-1.5 font-bold shadow-md border border-white/20">
                    <span className="w-2 h-2 rounded-full bg-[#EB2F33] animate-pulse"></span>
                    <span>1080P 60FPS · TECHNICAL AUDIT LIVE PLAYBACK</span>
                  </div>
                  <div className="bg-black/75 text-emerald-400 px-2.5 py-0.5 rounded-full text-[10px]">
                    TEST STAND: BAY 03 (ISO 9606-1 / AWS D1.1)
                  </div>
                </div>

                {/* Big Center Play Ring */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#EB2F33]/90 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/20 apple-spring">
                    <Play className="w-8 h-8 fill-white text-white ml-1" />
                  </div>
                </div>

                {/* Scrubber Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden mb-2">
                    <div className="w-2/3 h-full bg-[#EB2F33] rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-white">
                    <div className="flex items-center gap-3">
                      <span className="text-[#EB2F33] font-bold">02:44</span>
                      <span className="text-slate-400">/</span>
                      <span className="text-slate-300">{selectedWorker.videoDuration}</span>
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px]">HD 1080p</span>
                    </div>
                    <div className="text-emerald-400 font-semibold">
                      INSPECTOR SIGN-OFF: VERIFIED GRADE A
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Technical Dossier Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04]">
                  <h4 className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#03203D]" />
                    <span>Technical Evaluation Scores</span>
                  </h4>
                  <ul className="space-y-2 text-xs font-mono">
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.04]">
                      <span className="text-slate-500">Overall Trade Score:</span>
                      <span className="font-bold text-emerald-600">{selectedWorker.tradeTestScore}% (Class 1)</span>
                    </li>
                    {selectedWorker.testDetails.weldQuality && (
                      <li className="flex justify-between pb-1.5 border-b border-black/[0.04]">
                        <span className="text-slate-500">Weld Inspection:</span>
                        <span className="font-bold text-[#03203D]">{selectedWorker.testDetails.weldQuality}</span>
                      </li>
                    )}
                    {selectedWorker.testDetails.tolerance && (
                      <li className="flex justify-between pb-1.5 border-b border-black/[0.04]">
                        <span className="text-slate-500">Machining Tolerance:</span>
                        <span className="font-bold text-[#03203D]">{selectedWorker.testDetails.tolerance}</span>
                      </li>
                    )}
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.04]">
                      <span className="text-slate-500">Safety Compliance:</span>
                      <span className="font-bold text-slate-800">{selectedWorker.testDetails.safetyCompliance}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-slate-500">Language Command:</span>
                      <span className="font-bold text-blue-700">{selectedWorker.testDetails.englishLevel}</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04]">
                  <h4 className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
                    <span>Regulatory & Immigration Readiness</span>
                  </h4>
                  <ul className="space-y-2 text-xs font-mono">
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.04]">
                      <span className="text-slate-500">BMET Clearance:</span>
                      <span className="font-bold text-emerald-700">{selectedWorker.testDetails.bmetStatus}</span>
                    </li>
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.04]">
                      <span className="text-slate-500">Medical Fitness:</span>
                      <span className="font-bold text-[#03203D]">{selectedWorker.testDetails.gamcaMedical}</span>
                    </li>
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.04]">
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
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 text-xs text-slate-700 leading-relaxed font-sans">
                <span className="font-bold text-[#03203D]">Chief Technical Officer Assessment: </span>
                {selectedWorker.summary}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 sm:px-8 py-4 bg-[#F5F5F7] border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono text-slate-500">
                <span>Dossier #{selectedWorker.candidateCode} · Available for immediate consular filing</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedWorker(null)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleReserveWorker(selectedWorker);
                    setSelectedWorker(null);
                  }}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-full shadow-md transition-all flex items-center gap-2 cursor-pointer apple-spring"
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