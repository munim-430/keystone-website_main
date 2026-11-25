import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  FileCheck2, 
  Globe2, 
  HardHat, 
  PlaneTakeoff, 
  ShieldCheck, 
  Users 
} from 'lucide-react';

interface CorridorSpec {
  id: string;
  country: string;
  flag: string;
  permitAuthority: string;
  bayDays: number;
  permitDays: number;
  vfsDays: number;
  transitDays: number;
  maxBatch: number;
}

const CORRIDORS: CorridorSpec[] = [
  {
    id: 'Romania',
    country: 'Romania',
    flag: '🇷🇴',
    permitAuthority: 'IGI Aviz de Muncă',
    bayDays: 5,
    permitDays: 22,
    vfsDays: 14,
    transitDays: 4,
    maxBatch: 250
  },
  {
    id: 'Poland',
    country: 'Poland',
    flag: '🇵🇱',
    permitAuthority: 'Voivodeship Type A',
    bayDays: 5,
    permitDays: 25,
    vfsDays: 14,
    transitDays: 4,
    maxBatch: 200
  },
  {
    id: 'Italy',
    country: 'Italy',
    flag: '🇮🇹',
    permitAuthority: 'Decreto Flussi Nulla Osta',
    bayDays: 6,
    permitDays: 28,
    vfsDays: 15,
    transitDays: 4,
    maxBatch: 180
  },
  {
    id: 'Saudi Arabia',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    permitAuthority: 'Qiwa & Musaned',
    bayDays: 4,
    permitDays: 12,
    vfsDays: 10,
    transitDays: 3,
    maxBatch: 300
  },
  {
    id: 'Malaysia',
    country: 'Malaysia',
    flag: '🇲🇾',
    permitAuthority: 'KESUMA / JTKSM 60K',
    bayDays: 4,
    permitDays: 15,
    vfsDays: 10,
    transitDays: 3,
    maxBatch: 300
  }
];

const TRADE_SPECS = [
  { id: '6G Pipe Welder', label: '6G Pipe Welders (TIG / MIG)', bay: 'Bay 01–02', extraDays: 2 },
  { id: '3G Structural Welder', label: '3G/4G Structural Steel Welders', bay: 'Bay 01–02', extraDays: 0 },
  { id: 'CNC Machinist', label: 'CNC Lathe & Milling Techs', bay: 'Bay 03', extraDays: 2 },
  { id: 'Heavy Crane Operator', label: 'Tower Crane & Heavy Rigging', bay: 'Bay 05', extraDays: 1 },
  { id: 'Industrial MEP', label: 'Commercial MEP & Electricians', bay: 'Bay 04', extraDays: 0 },
  { id: 'Logistics Reach Truck', label: 'High-Bay Reach Truck & VNA', bay: 'Bay 05', extraDays: 0 }
];

interface QuotaCalculatorProps {
  onLockQuota: (country: string, trades: string, headcountRange: string) => void;
}

export default function QuotaCalculator({ onLockQuota }: QuotaCalculatorProps) {
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>('Romania');
  const [selectedTrade, setSelectedTrade] = useState<string>('6G Pipe Welder');
  const [headcount, setHeadcount] = useState<number>(50);
  const [remoteAudit, setRemoteAudit] = useState<boolean>(true);

  const corridor = CORRIDORS.find((c) => c.id === selectedCorridorId) || CORRIDORS[0];
  const tradeSpec = TRADE_SPECS.find((t) => t.id === selectedTrade) || TRADE_SPECS[0];

  const calculation = useMemo(() => {
    const scalePenalty = headcount > 120 ? 5 : headcount > 60 ? 2 : 0;
    const bayTesting = corridor.bayDays + tradeSpec.extraDays + (remoteAudit ? 0 : 3);
    const permitFiling = corridor.permitDays + scalePenalty;
    const consularStamping = corridor.vfsDays;
    const transit = corridor.transitDays;
    const totalDays = bayTesting + permitFiling + consularStamping + transit;

    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + totalDays);
    const formattedDate = targetDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    const headcountBucket =
      headcount <= 15 ? '10-25 workers' :
      headcount <= 50 ? '25-50 workers' :
      headcount <= 100 ? '50-100 workers' : '100+ workers';

    return {
      bayTesting,
      permitFiling,
      consularStamping,
      transit,
      totalDays,
      formattedDate,
      headcountBucket
    };
  }, [corridor, tradeSpec, headcount, remoteAudit]);

  const milestones = [
    {
      label: 'Dhaka Bay Trade Evaluation',
      sub: `${tradeSpec.bay} · ${remoteAudit ? 'Live Video Audit' : 'On-Site Delegation'}`,
      days: calculation.bayTesting,
      pct: Math.round((calculation.bayTesting / calculation.totalDays) * 100),
      color: 'bg-[#03203D]',
      icon: HardHat
    },
    {
      label: 'Host Ministry Quota Filing',
      sub: corridor.permitAuthority,
      days: calculation.permitFiling,
      pct: Math.round((calculation.permitFiling / calculation.totalDays) * 100),
      color: 'bg-[#1E40AF]',
      icon: FileCheck2
    },
    {
      label: 'Consular Stamping & BMET',
      sub: 'Embassy VFS & Smart Card',
      days: calculation.consularStamping,
      pct: Math.round((calculation.consularStamping / calculation.totalDays) * 100),
      color: 'bg-sky-600',
      icon: ShieldCheck
    },
    {
      label: 'Chartered Flight Transit',
      sub: `DAC → ${corridor.country} Site`,
      days: calculation.transit,
      pct: Math.max(8, Math.round((calculation.transit / calculation.totalDays) * 100)),
      color: 'bg-[#EB2F33]',
      icon: PlaneTakeoff
    }
  ];

  return (
    <section id="quota-calculator" className="py-20 bg-white border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[#03203D] text-xs font-mono font-semibold mb-3">
              <Calculator className="w-3.5 h-3.5 text-[#EB2F33]" />
              <span>SELF-SERVICE MOBILIZATION SIMULATOR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Interactive Quota & Deployment Velocity Modeler.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 font-sans leading-relaxed">
              Configure your destination corridor, specialized trade, and batch headcount to calculate verifiable statutory clearance milestones and site arrival dates.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-500 bg-[#FBFBFD] border border-black/[0.06] px-4 py-2.5 rounded-2xl">
            Statutory SLA Benchmark · BMET & Host Ministry Integrated
          </div>
        </div>

        {/* Interactive Console Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left 5 Columns: Configuration Controls */}
          <div className="lg:col-span-5 bg-[#FBFBFD] border border-black/[0.06] rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-xs">
            <div className="space-y-6">
              
              {/* 1. Destination Corridor */}
              <div>
                <label className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono mb-2.5 flex items-center gap-2">
                  <Globe2 className="w-3.5 h-3.5 text-[#EB2F33]" />
                  <span>1. Destination Quota Corridor</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {CORRIDORS.map((c) => {
                    const active = c.id === selectedCorridorId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCorridorId(c.id)}
                        className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold ${
                          active
                            ? 'bg-[#03203D] text-white border-[#03203D] shadow-sm'
                            : 'bg-white text-[#1D1D1F] border-black/[0.08] hover:border-[#03203D]/40'
                        }`}
                      >
                        <span className="text-base">{c.flag}</span>
                        <span className="truncate">{c.country}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Primary Trade */}
              <div>
                <label className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono mb-2 block">
                  2. Technical Trade Specialization
                </label>
                <select
                  value={selectedTrade}
                  onChange={(e) => setSelectedTrade(e.target.value)}
                  className="w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm font-medium text-[#03203D] focus:outline-none focus:border-[#03203D]"
                >
                  {TRADE_SPECS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label} ({t.bay})
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Headcount Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#03203D]" />
                    <span>3. Target Headcount</span>
                  </label>
                  <span className="text-sm font-mono font-extrabold text-[#EB2F33] bg-red-50 border border-red-200 px-3 py-0.5 rounded-full">
                    {headcount} Personnel
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={300}
                  step={5}
                  value={headcount}
                  onChange={(e) => setHeadcount(Number(e.target.value))}
                  className="w-full accent-[#EB2F33] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5">
                  <span>5 (Pilot Crew)</span>
                  <span>150 (EPC Lot)</span>
                  <span>300 (Mega Batch)</span>
                </div>
              </div>

              {/* 4. Trade Invigilation Mode */}
              <div>
                <label className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono mb-2 block">
                  4. Employer Trade Invigilation Mode
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRemoteAudit(true)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                      remoteAudit
                        ? 'bg-white border-[#03203D] ring-1 ring-[#03203D] text-[#03203D]'
                        : 'bg-white border-black/[0.06] text-slate-600'
                    }`}
                  >
                    <span className="font-bold block">Live Video Audit</span>
                    <span className="text-[11px] text-slate-500">Dhaka HD stream · Fastest</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRemoteAudit(false)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                      !remoteAudit
                        ? 'bg-white border-[#03203D] ring-1 ring-[#03203D] text-[#03203D]'
                        : 'bg-white border-black/[0.06] text-slate-600'
                    }`}
                  >
                    <span className="font-bold block">On-Site Delegation</span>
                    <span className="text-[11px] text-slate-500">Dhanmondi Bay visit (+3d)</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Right 7 Columns: Live Calculated SLA Timeline Output */}
          <div className="lg:col-span-7 bg-[#03203D] text-white rounded-3xl p-6 sm:p-9 shadow-xl border border-white/10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            
            <div>
              {/* Summary Top Banner */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-200 block">
                    Projected Mobilization SLA · {corridor.flag} {corridor.country}
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                      {calculation.totalDays} Days
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-semibold">
                      {headcount} × {selectedTrade}
                    </span>
                  </div>
                </div>

                <div className="bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-right">
                  <span className="text-[10px] font-mono text-slate-300 uppercase block">
                    Est. Site Arrival
                  </span>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-white mt-0.5 font-mono">
                    <Calendar className="w-4 h-4 text-[#EB2F33]" />
                    <span>{calculation.formattedDate}</span>
                  </div>
                </div>
              </div>

              {/* Visual Gantt Phase Breakdown */}
              <div className="py-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>Statutory Execution Pipeline</span>
                  <span>{corridor.permitAuthority} Track</span>
                </div>

                {/* Composite Stacked Bar */}
                <div className="h-3.5 w-full rounded-full bg-white/10 overflow-hidden flex p-0.5 gap-0.5">
                  {milestones.map((m, i) => (
                    <div
                      key={i}
                      style={{ width: `${m.pct}%` }}
                      className={`${m.color} h-full rounded-full transition-all duration-500`}
                      title={`${m.label}: ${m.days} Days`}
                    />
                  ))}
                </div>

                {/* Detailed Step Breakdown */}
                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {milestones.map((m, idx) => {
                    const Icon = m.icon;
                    return (
                      <div key={idx} className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 flex items-start gap-3">
                        <div className={`p-2 rounded-xl ${m.color} text-white shrink-0 border border-white/15`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white truncate">{m.label}</span>
                            <span className="text-xs font-mono font-extrabold text-emerald-400 shrink-0">
                              {m.days}d
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-300 mt-0.5 font-mono truncate">{m.sub}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 text-xs text-slate-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>90-Day Candidate Competency Warranty Included</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                  <span>Pre-screened pool ready at {tradeSpec.bay}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onLockQuota(
                    corridor.country,
                    `${headcount}x ${selectedTrade}`,
                    calculation.headcountBucket
                  )
                }
                className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full shadow-lg shadow-red-950/40 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap apple-spring"
              >
                <span>Lock In Mobilization Schedule</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
