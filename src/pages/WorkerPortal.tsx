import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Search, 
  Filter, 
  HardHat, 
  Factory, 
  Truck, 
  Award, 
  FileCheck, 
  UserCheck, 
  ArrowRight,
  Phone,
  Mail,
  HelpCircle,
  AlertCircle,
  Play
} from 'lucide-react';
import WorkerCarousel, { WORKER_PROFILES, WorkerProfile } from '../components/WorkerCarousel';
import DemandOrderModal from '../components/DemandOrderModal';
import VideoDossierModal from '../components/VideoDossierModal';
import { 
  BRAND_NAME, 
  RECRUITING_LICENSE, 
  BMET_CLEARANCE, 
  ETHICAL_STANDARD, 
  PHONE_DISPLAY, 
  B2B_EMAIL, 
  OFFICE_ADDRESS, 
  TRADE_FACILITY_ADDRESS 
} from '../constants';

export default function WorkerPortal() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrade, setSelectedTrade] = useState('all');
  const [isDemandModalOpen, setIsDemandModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Romania');
  const [selectedTrades, setSelectedTrades] = useState('');
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);

  const reserveWorker = (worker: WorkerProfile) => {
    let c = 'Romania';
    if (worker.corridor.includes('Poland')) c = 'Poland';
    if (worker.corridor.includes('Italy')) c = 'Italy';
    if (worker.corridor.includes('Saudi')) c = 'Saudi Arabia';
    if (worker.corridor.includes('Malaysia')) c = 'Malaysia';
    setSelectedCountry(c);
    setSelectedTrades(`${worker.trade} (#${worker.candidateCode})`);
    setIsDemandModalOpen(true);
  };

  const filteredGridProfiles = WORKER_PROFILES.filter((worker) => {
    const matchesSearch = worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          worker.trade.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          worker.candidateCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          worker.corridor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTrade = selectedTrade === 'all' || worker.category === selectedTrade;
    return matchesSearch && matchesTrade;
  });

  return (
    <div className="min-h-screen bg-white text-[#03203D] font-sans selection:bg-red-100 selection:text-[#EB2F33]">
      <Helmet>
        <title>Trade Test Video Portfolios | Keystone (RL-1840)</title>
        <meta 
          name="description" 
          content="Explore verified YouTube-style trade testing video portfolios of certified Bangladeshi welders, CNC machinists, heavy equipment operators, and logistics crews for European and GCC employers." 
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/worker-portal" />
      </Helmet>

      {/* Hero Banner with Authentic Industrial Background */}
      <section className="relative bg-[#03203D] text-white py-16 md:py-24 overflow-hidden border-b border-[#03203D]">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <img 
            src="/hero-bangladeshi-workers-europe.webp" 
            alt="Bangladeshi skilled workforce deployed across European infrastructure" 
            width="1376"
            height="768"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#03203D] via-[#03203D]/95 to-[#03203D]/80" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display">
              Worker Video Portfolios & Trade Testing Vault.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Every candidate in our repository has completed rigorous practical assessments in our Dhanmondi Technical Bays. Review radiographic weld analyses, CNC tolerance logs, and BMET Smart Card verifications directly.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Statutory Compliance Standards</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EB2F33]" />
                <span>Direct Institutional Pipeline · Zero Intermediaries</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>GAMCA Medical & Police Cleared</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: YouTube-Style Thumbnail Carousel */}
      <WorkerCarousel showHeader={true} />

      {/* Section 2: Searchable Candidate Database Grid */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-extrabold text-[#03203D] font-display">
                Search Candidate Dossiers by Trade or Quota
              </h2>
              <p className="text-xs text-slate-500 font-mono mt-1">
                Displaying pre-qualified skilled trades ready for immediate consular attestation.
              </p>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search trade, welder, code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:outline-hidden focus:border-[#03203D] w-64 shadow-2xs font-mono"
                />
              </div>

              <select
                value={selectedTrade}
                onChange={(e) => setSelectedTrade(e.target.value)}
                className="py-2 px-3 rounded-lg border border-slate-300 text-xs text-[#03203D] font-mono focus:outline-hidden focus:border-[#03203D] bg-white shadow-2xs"
              >
                <option value="all">All Trade Sectors</option>
                <option value="welding">Welding & Metal</option>
                <option value="cnc">CNC & Precision</option>
                <option value="heavy_equipment">Heavy Machinery</option>
                <option value="mep">MEP & HVAC</option>
                <option value="logistics">Warehouse & Logistics</option>
              </select>
            </div>
          </div>

          {/* Grid of Mini Dossiers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGridProfiles.map((worker) => (
              <div 
                key={worker.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                    <span className="font-mono text-[11px] font-bold text-[#03203D]">
                      #{worker.candidateCode}
                    </span>
                    <span className="text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded">
                      GRADE A · {worker.tradeTestScore}%
                    </span>
                  </div>

                  <h3 className="font-bold text-[#03203D] text-sm font-display">
                    {worker.name}
                  </h3>
                  <p className="text-xs text-[#1E40AF] font-semibold mt-0.5">
                    {worker.trade}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono mt-1">
                    {worker.experienceYears} Years Practical Field Experience
                  </p>

                  <div className="mt-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono space-y-1">
                    <div className="text-slate-600">
                      <span className="text-slate-400">Target Corridor: </span>
                      <span className="font-semibold text-[#03203D]">{worker.corridor.split('(')[0].trim()}</span>
                    </div>
                    <div className="text-slate-600">
                      <span className="text-slate-400">Video Duration: </span>
                      <span className="font-semibold text-slate-800">{worker.videoDuration} mins (Full Test)</span>
                    </div>
                    <div className="text-slate-600">
                      <span className="text-slate-400">Medical Status: </span>
                      <span className="font-semibold text-emerald-700">GAMCA Cleared</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedWorker(worker)}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#03203D] hover:text-[#EB2F33] font-semibold transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Inspect Video</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => reserveWorker(worker)}
                    className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded shadow-2xs transition-all cursor-pointer"
                  >
                    Select Candidate
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Dhanmondi Facility Technical Bays & Employer Invigilation */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-[#03203D] text-xs font-mono font-semibold tracking-wide">
                <Factory className="w-4 h-4 text-[#1E40AF]" />
                <span>DHANMONDI TECHNICAL TESTING BAYS · SUITE- 1, 4TH FLOOR</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#03203D] font-display">
                Employer Trade Invigilation & Live Assessment Audits
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Foreign general contractors and technical delegates are invited to conduct live on-site trade assessments at our Sobhanbag facility or participate via encrypted, multi-angle HD streaming.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <h3 className="text-xs font-bold text-[#03203D] uppercase font-mono mb-1">
                    ISO & EN 9606-1 Welding Bays
                  </h3>
                  <p className="text-xs text-slate-600">
                    Equipped with Lincoln Electric and Miller stations for 3G/4G/6G SMAW, GTAW (TIG), and GMAW (MIG) radiographic testing.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <h3 className="text-xs font-bold text-[#03203D] uppercase font-mono mb-1">
                    CNC & Heavy Machinery Rigs
                  </h3>
                  <p className="text-xs text-slate-600">
                    Standardized test beds for Mazak/Haas CNC lathe, MEP high-voltage setups, and mobile heavy equipment simulators.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <h3 className="text-lg font-bold text-[#03203D] font-display">
                Schedule an Employer Audit or Request Video Dossier Vault Access
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect directly with our Dhanmondi technical directorship to reserve testing bays for your upcoming mobilization quota.
              </p>
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => setIsDemandModalOpen(true)}
                  className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>Submit Workforce Demand Order</span>
                </button>
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
                  className="w-full bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg shadow-xs transition-all flex items-center justify-center gap-2 text-center"
                >
                  <Phone className="w-4 h-4" />
                  <span>Direct B2B Desk: {PHONE_DISPLAY}</span>
                </a>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Location: {OFFICE_ADDRESS.split(',')[0]}</span>
                <span>License: {RECRUITING_LICENSE}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoDossierModal
        worker={selectedWorker}
        onClose={() => setSelectedWorker(null)}
        onReserve={reserveWorker}
      />

      {/* Demand Order Modal */}
      <DemandOrderModal
        isOpen={isDemandModalOpen}
        onClose={() => setIsDemandModalOpen(false)}
        defaultCountry={selectedCountry}
        defaultTrades={selectedTrades}
      />
    </div>
  );
}
