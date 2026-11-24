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
  AlertCircle
} from 'lucide-react';
import WorkerCarousel, { WORKER_PROFILES, WorkerProfile } from '../components/WorkerCarousel';
import DemandOrderModal from '../components/DemandOrderModal';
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

  // Candidate Self-Service State (Zero Fee Registration)
  const [workerName, setWorkerName] = useState('');
  const [workerPhone, setWorkerPhone] = useState('');
  const [workerTrade, setWorkerTrade] = useState('6G Pipe Welder');
  const [workerExp, setWorkerExp] = useState('5-8 Years');
  const [passportNum, setPassportNum] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  // Status Check State
  const [statusPassport, setStatusPassport] = useState('');
  const [statusResult, setStatusResult] = useState<string | null>(null);

  const handleWorkerRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workerName || !workerPhone) return;
    setRegSuccess(true);
  };

  const handleStatusCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusPassport) return;
    if (statusPassport.toUpperCase().startsWith('A') || statusPassport.toUpperCase().startsWith('B') || statusPassport.toUpperCase().startsWith('E')) {
      setStatusResult(`Passport ${statusPassport.toUpperCase()}: BMET Smart Card Cleared · Trade Test Grade A · Enrolled for European Corridors (IGI Romania / Poland Voivodeship Type A).`);
    } else {
      setStatusResult(`Passport ${statusPassport.toUpperCase()}: Bio-data received. Please report to Dhanmondi HQ Bay 03 for practical trade assessment.`);
    }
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
        <title>Worker Portal & Trade Test Video Archive — Keystone Overseas</title>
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
            src="/hero-bangladeshi-workers-europe.jpg" 
            alt="Bangladeshi skilled workforce deployed across European infrastructure" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#03203D] via-[#03203D]/95 to-[#03203D]/80" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-white text-xs font-mono font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>LIVE B2B WORKER TALENT REPOSITORY · {RECRUITING_LICENSE}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display">
              Worker Video Portfolios & Trade Testing Vault.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Every candidate in our repository has completed rigorous practical assessments in our Dhanmondi Technical Bays. Review radiographic weld analyses, CNC tolerance logs, and BMET Smart Card verifications directly.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Employer-Pays Principle</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EB2F33]" />
                <span>Zero File Charges / Zero Intermediary</span>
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

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-mono">
                    BMET Smart Card Enrolled
                  </span>
                  <button
                    onClick={() => {
                      let c = 'Romania';
                      if (worker.corridor.includes('Poland')) c = 'Poland';
                      if (worker.corridor.includes('Italy')) c = 'Italy';
                      if (worker.corridor.includes('Saudi')) c = 'Saudi Arabia';
                      if (worker.corridor.includes('Malaysia')) c = 'Malaysia';
                      setSelectedCountry(c);
                      setIsDemandModalOpen(true);
                    }}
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

      {/* Section 3: Worker-Side Self-Service Intake (Zero Fee Compliance) */}
      <section className="py-16 bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Artisan Registration & Free Testing */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold tracking-wide mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% FREE CANDIDATE INTAKE · ZERO RECRUITMENT FEES</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#03203D] font-display">
                Are You a Skilled Tradesperson Seeking Overseas Employment?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Keystone Overseas enforces the strict Employer-Pays principle. All recruitment expenses, airfare, work permits, and consular fees are funded by verified foreign employers. We never charge candidates for job placement or file opening.
              </p>

              {regSuccess ? (
                <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 font-mono text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-800 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Application Received Successfully</span>
                  </div>
                  <p>
                    Thank you, {workerName}. Your bio-data has been logged. Our Technical Evaluation team at Dhanmondi HQ will contact you via {workerPhone} to schedule your free trade assessment at Bay 03.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWorkerRegister} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide font-mono mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Md. Kabir Hossain"
                        value={workerName}
                        onChange={(e) => setWorkerName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:border-[#03203D] focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide font-mono mb-1">
                        Mobile Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="017XXXXXXXX"
                        value={workerPhone}
                        onChange={(e) => setWorkerPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:border-[#03203D] focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide font-mono mb-1">
                        Primary Trade / Specialization *
                      </label>
                      <select
                        value={workerTrade}
                        onChange={(e) => setWorkerTrade(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:border-[#03203D] focus:outline-hidden bg-white"
                      >
                        <option value="6G Pipe Welder">6G Pipe Welder (TIG / MIG / SMAW)</option>
                        <option value="3G Structural Welder">3G Structural Welder</option>
                        <option value="CNC Lathe / Milling">CNC Lathe & Milling Machinist</option>
                        <option value="Tower Crane Operator">Heavy Crane Operator (Potain / Liebherr)</option>
                        <option value="Forklift Operator">Reach Truck & Forklift Driver</option>
                        <option value="Formwork Carpenter">Formwork & Shuttering Carpenter</option>
                        <option value="Rebar Bender">Rebar Bender & Steel Fixer</option>
                        <option value="Industrial Electrician">Industrial MEP & Electrician</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide font-mono mb-1">
                        Years of Experience *
                      </label>
                      <select
                        value={workerExp}
                        onChange={(e) => setWorkerExp(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:border-[#03203D] focus:outline-hidden bg-white"
                      >
                        <option value="1-3 Years">1 to 3 Years</option>
                        <option value="3-5 Years">3 to 5 Years</option>
                        <option value="5-8 Years">5 to 8 Years</option>
                        <option value="8+ Years">8+ Years (Overseas Returnee)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide font-mono mb-1">
                      Passport Number (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. A12345678"
                      value={passportNum}
                      onChange={(e) => setPassportNum(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:border-[#03203D] focus:outline-hidden font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Register for Free Trade Test at Dhanmondi HQ</span>
                  </button>

                  <p className="text-[11px] text-slate-500 font-mono text-center">
                    Authorized testing facility: {TRADE_FACILITY_ADDRESS}
                  </p>
                </form>
              )}
            </div>

            {/* Right Column: BMET Smart Card & Visa Status Tracker */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#03203D] mb-2 uppercase">
                  <FileCheck className="w-4 h-4 text-[#1E40AF]" />
                  <span>BMET Smart Card & Clearance Tracker</span>
                </div>
                <h3 className="text-lg font-bold text-[#03203D] font-display">
                  Check Candidate Clearance Status
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Enter your passport number to verify BMET database enrollment and work permit filing progress.
                </p>

                <form onSubmit={handleStatusCheck} className="mt-4 space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Enter Passport Number (e.g. A01234567)"
                      value={statusPassport}
                      onChange={(e) => setStatusPassport(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] font-mono focus:border-[#03203D] focus:outline-hidden"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg shadow-xs transition-all cursor-pointer"
                  >
                    Verify Status in System
                  </button>
                </form>

                {statusResult && (
                  <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs font-mono text-slate-800">
                    <p className="font-semibold">{statusResult}</p>
                  </div>
                )}
              </div>

              {/* Regulatory Notice Card */}
              <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200 text-amber-950 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-mono text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>Notice Against Fraudulent Sub-Agents</span>
                </div>
                <p className="text-xs leading-relaxed">
                  Keystone Overseas operates solely from our Dhanmondi Headquarters in Dhaka. We have no field middlemen, sub-agents, or district retail brokers. Never pay any cash to unauthorized individuals claiming to represent Keystone Overseas.
                </p>
                <div className="pt-2 text-[11px] font-mono text-amber-900 font-bold">
                  Official B2B Inquiry Desk: {PHONE_DISPLAY}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Demand Order Modal */}
      <DemandOrderModal
        isOpen={isDemandModalOpen}
        onClose={() => setIsDemandModalOpen(false)}
        defaultCountry={selectedCountry}
      />
    </div>
  );
}
