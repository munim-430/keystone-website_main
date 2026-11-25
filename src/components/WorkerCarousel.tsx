import React, { useState, lazy, Suspense } from 'react';
import { 
  Play, 
  ShieldCheck, 
  FileText, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Eye, 
  SlidersHorizontal,
  Flame,
  Wrench,
  Truck,
  Cpu,
  Zap
} from 'lucide-react';

const DemandOrderModal = lazy(() => import('./DemandOrderModal'));
const VideoDossierModal = lazy(() => import('./VideoDossierModal'));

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
    thumbnailUrl: '/worker-thumb-welder.webp',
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
    thumbnailUrl: '/worker-thumb-cnc.webp',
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
    thumbnailUrl: '/hero-welder.webp',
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
    thumbnailUrl: '/worker-thumb-welder.webp',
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
    thumbnailUrl: '/worker-thumb-cnc.webp',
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
    thumbnailUrl: '/hero-welder.webp',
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
  const [demandTrades, setDemandTrades] = useState('');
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
    setDemandTrades(`${worker.trade} (#${worker.candidateCode})`);
    setIsDemandModalOpen(true);
  };

  return (
    <section className="py-16 md:py-24 bg-[#FBFBFD] border-y border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
            <div>
              <p className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">Worker Portfolios</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Trade-Tested Candidate Video Portfolios.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2 font-sans">
                Review practical trade evaluations, weld assessments, and verified candidate qualifications before reserving your allocation.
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
                  width="900"
                  height="502"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />

                {/* Subtle Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

                {/* Top Right Score Badge */}
                <div className="absolute top-3 right-3">
                  <span className="liquid-glass-dark text-emerald-400 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/20">
                    Score {worker.tradeTestScore}%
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

      {/* Interactive Multi-Tab Video & NDT Inspection Modal */}
      <Suspense fallback={null}>
        {selectedWorker && (
          <VideoDossierModal
            worker={selectedWorker}
            onClose={() => setSelectedWorker(null)}
            onReserve={handleReserveWorker}
          />
        )}

        {/* Demand Order Modal */}
        {isDemandModalOpen && (
          <DemandOrderModal
            isOpen={isDemandModalOpen}
            onClose={() => setIsDemandModalOpen(false)}
            defaultCountry={demandCountry}
            defaultTrades={demandTrades}
            defaultHeadcount="10-25 workers"
          />
        )}
      </Suspense>
    </section>
  );
}