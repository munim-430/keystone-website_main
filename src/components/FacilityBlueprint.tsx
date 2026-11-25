import React, { useState } from 'react';
import { 
  Cpu, 
  Flame, 
  Zap, 
  Truck, 
  Video, 
  CheckCircle2, 
  ShieldCheck, 
  MapPin, 
  Activity,
  Maximize2
} from 'lucide-react';
import { TRADE_FACILITY_ADDRESS } from '../constants';

interface BaySpec {
  id: string;
  code: string;
  name: string;
  machines: string[];
  capacity: string;
  standards: string;
  cameras: string;
  icon: React.ComponentType<{ className?: string }>;
  zoneCoords: string;
}

const DHANMONDI_BAYS: BaySpec[] = [
  {
    id: 'bay-01',
    code: 'BAY 01–02',
    name: 'Heavy Welding & Radiographic NDT Wing',
    machines: [
      '8× Lincoln Electric Power Wave S350 Stations',
      'Miller Dynasty 280 DX TIG / MIG Inverters',
      '180° Hydraulic Root/Face Bend Press & Darkroom'
    ],
    capacity: '8 Candidates / Day',
    standards: 'EN ISO 9606-1 · AWS D1.1 · ASME Section IX',
    cameras: '3-Angle 1080p Macro & Arc Live Stream',
    icon: Flame,
    zoneCoords: 'North Wing · Ground & Suite- 1, 4th Floor'
  },
  {
    id: 'bay-03',
    code: 'BAY 03',
    name: 'CNC Precision Turning & Milling Lab',
    machines: [
      'Yamazaki Mazak Quick Turn CNC Lathe',
      'Haas VF-2SS Vertical Machining Center',
      'Mitutoyo Digital CMM (±0.01mm Caliper Bench)'
    ],
    capacity: '4 Candidates / Day',
    standards: 'ISO 9001 Tolerance · Fanuc / Siemens G-Code',
    cameras: 'Spindle Feed & Digital Micrometer Cam',
    icon: Cpu,
    zoneCoords: 'East Quadrant · Climate Controlled'
  },
  {
    id: 'bay-04',
    code: 'BAY 04',
    name: 'Industrial MEP & High-Voltage Rig',
    machines: [
      'Schneider Electric 400V 3-Phase Switchgear Panel',
      'Siemens S7-1500 PLC & Motor Control Wall',
      'Hydrostatic Pipeline Pressure & HVAC Rig'
    ],
    capacity: '6 Candidates / Day',
    standards: 'IEC 60364 Wiring · LOTO Safety Protocol',
    cameras: 'Overhead Thermal & Terminal Board Cam',
    icon: Zap,
    zoneCoords: 'South-West Quadrant'
  },
  {
    id: 'bay-05',
    code: 'BAY 05',
    name: 'Heavy Crane & Warehouse Rigging Simulator',
    machines: [
      'Potain / Liebherr Load-Moment Tower Crane Console',
      'Jungheinrich High-Bay Reach Truck & VNA Track',
      'Structural Steel Torque & Rigging Truss Frame'
    ],
    capacity: '6 Candidates / Day',
    standards: 'EN 1090-2 Structural · EU Forklift Class 2',
    cameras: 'Wide-Field Cockpit & Rigging Overhead',
    icon: Truck,
    zoneCoords: 'Central Yard & Simulation Deck'
  }
];

interface FacilityBlueprintProps {
  onBookRemoteSession: () => void;
}

export default function FacilityBlueprint({ onBookRemoteSession }: FacilityBlueprintProps) {
  const [activeBayId, setActiveBayId] = useState<string>('bay-01');
  const activeBay = DHANMONDI_BAYS.find((b) => b.id === activeBayId) || DHANMONDI_BAYS[0];
  const ActiveIcon = activeBay.icon;

  return (
    <div className="mt-14 pt-12 border-t border-black/[0.06]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[#03203D] text-xs font-mono font-semibold mb-2">
            <Maximize2 className="w-3.5 h-3.5 text-[#EB2F33]" />
            <span>INTERACTIVE FACILITY FLOORPLAN · DHANMONDI HQ</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
            Inspect Our Physical Testing Bays & Machinery Specs.
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#EB2F33]" />
          <span>{TRADE_FACILITY_ADDRESS}</span>
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left 7 Columns: Interactive Architectural Schematic */}
        <div className="lg:col-span-7 bg-[#03203D] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/10 shadow-xl">
          {/* Subtle CAD Blueprint Grid */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(to right, #639CC5 1px, transparent 1px), linear-gradient(to bottom, #639CC5 1px, transparent 1px)',
              backgroundSize: '28px 28px'
            }}
          />

          <div className="relative z-10 flex items-center justify-between mb-6 pb-3 border-b border-white/15">
            <span className="text-xs font-mono font-bold tracking-wider text-blue-200 uppercase">
              CAD SCHEMATIC · SOBHANBAG TESTING FLOOR (4TH LEVEL)
            </span>
            <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>Select a bay to inspect machinery</span>
            </span>
          </div>

          {/* Interactive 2x2 Bay Schematic Map */}
          <div className="relative z-10 grid sm:grid-cols-2 gap-4">
            {DHANMONDI_BAYS.map((bay) => {
              const Icon = bay.icon;
              const isSelected = bay.id === activeBayId;

              return (
                <button
                  key={bay.id}
                  type="button"
                  onClick={() => setActiveBayId(bay.id)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[150px] ${
                    isSelected
                      ? 'bg-white/15 border-[#EB2F33] shadow-lg shadow-red-950/30'
                      : 'bg-white/[0.04] border-white/15 hover:bg-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`font-mono text-xs font-extrabold px-2.5 py-0.5 rounded ${
                      isSelected ? 'bg-[#EB2F33] text-white' : 'bg-white/10 text-blue-200'
                    }`}>
                      {bay.code}
                    </span>
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-[#EB2F33]' : 'text-slate-300'}`} />
                  </div>

                  <div className="mt-4">
                    <h4 className="font-bold text-sm text-white leading-snug">{bay.name}</h4>
                    <span className="text-[11px] font-mono text-slate-300 block mt-1">
                      {bay.capacity} · {bay.zoneCoords}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Floor Schematic Legend */}
          <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-300">
            <span>✓ Multi-Angle 1080p Streaming Cameras Installed</span>
            <span>✓ Fume Extraction & OSHA Guarding Active</span>
          </div>
        </div>

        {/* Right 5 Columns: Selected Bay Technical Spec Panel */}
        <div className="lg:col-span-5 bg-[#FBFBFD] border border-black/[0.06] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#03203D] text-white flex items-center justify-center shadow-xs">
                  <ActiveIcon className="w-5 h-5 text-[#EB2F33]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#EB2F33] uppercase block">
                    {activeBay.code} SPECIFICATION
                  </span>
                  <h4 className="font-bold text-[#1D1D1F] text-base leading-tight">
                    {activeBay.name}
                  </h4>
                </div>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono font-bold text-slate-400 uppercase block mb-2.5">
                Installed Capital Machinery
              </span>
              <ul className="space-y-2">
                {activeBay.machines.map((m, i) => (
                  <li key={i} className="bg-white border border-black/[0.06] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#03203D] flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-white border border-black/[0.06] rounded-xl p-3">
                <span className="text-[10px] text-slate-400 uppercase block">Testing Quota</span>
                <span className="font-bold text-[#03203D] mt-0.5 block">{activeBay.capacity}</span>
              </div>
              <div className="bg-white border border-black/[0.06] rounded-xl p-3">
                <span className="text-[10px] text-slate-400 uppercase block">Invigilation</span>
                <span className="font-bold text-[#1E40AF] mt-0.5 block">{activeBay.cameras.split('&')[0]}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs font-mono text-[#03203D]">
              <span className="font-bold block text-[10px] uppercase text-[#1E40AF] mb-0.5">
                Benchmark Standards Enforced
              </span>
              <span>{activeBay.standards}</span>
            </div>
          </div>

          <div className="pt-6">
            <button
              type="button"
              onClick={onBookRemoteSession}
              className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-full shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer apple-spring"
            >
              <Video className="w-4 h-4" />
              <span>Book Live Remote Video Invigilation</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
