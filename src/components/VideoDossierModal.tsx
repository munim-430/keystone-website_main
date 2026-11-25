import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  X, 
  Award, 
  ShieldCheck, 
  FileCheck2, 
  Camera, 
  Volume2, 
  CheckCircle2,
  ScanLine,
  Activity
} from 'lucide-react';
import type { WorkerProfile } from './WorkerCarousel';

interface VideoDossierModalProps {
  worker: WorkerProfile | null;
  onClose: () => void;
  onReserve: (worker: WorkerProfile) => void;
}

type DossierTab = 'video' | 'ndt' | 'credentials';

const CAMERA_ANGLES = [
  { id: 'macro', label: 'Cam 1: Root Pass Macro', timestamp: '01:18' },
  { id: 'arc', label: 'Cam 2: Overhead Arc Angle', timestamp: '02:44' },
  { id: 'bend', label: 'Cam 3: Face Bend & Gauge', timestamp: '03:52' }
];

export default function VideoDossierModal({ worker, onClose, onReserve }: VideoDossierModalProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeAngle, setActiveAngle] = useState('arc');
  const [progress, setProgress] = useState(64);

  useEffect(() => {
    if (!worker) return;
    setActiveTab('video');
    setIsPlaying(true);
    setProgress(64);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [worker, onClose]);

  useEffect(() => {
    if (!worker || !isPlaying || activeTab !== 'video') return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 12 : prev + 1));
    }, 600);
    return () => clearInterval(interval);
  }, [worker, isPlaying, activeTab]);

  if (!worker) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-black/[0.08] text-slate-800 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#03203D] text-white px-6 py-4 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#EB2F33] flex items-center justify-center shrink-0 shadow-md">
              <Play className="w-4 h-4 fill-white text-white ml-0.5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm tracking-wide truncate">
                TECHNICAL DOSSIER & HD TEST STREAM · {worker.name.toUpperCase()}
              </h3>
              <p className="text-[11px] text-slate-300 font-mono truncate">
                Dhanmondi Technical Hub · Code #{worker.candidateCode} · Score {worker.tradeTestScore}% (Grade A)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close Video Dossier"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="bg-[#F5F5F7] border-b border-black/[0.06] px-6 flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'video'
                ? 'border-[#EB2F33] text-[#03203D]'
                : 'border-transparent text-slate-500 hover:text-[#03203D]'
            }`}
          >
            <Camera className="w-3.5 h-3.5 text-[#EB2F33]" />
            <span>HD Trade Test Video</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ndt')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'ndt'
                ? 'border-[#EB2F33] text-[#03203D]'
                : 'border-transparent text-slate-500 hover:text-[#03203D]'
            }`}
          >
            <ScanLine className="w-3.5 h-3.5 text-[#1E40AF]" />
            <span>NDT & Radiographic Scorecard</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('credentials')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'credentials'
                ? 'border-[#EB2F33] text-[#03203D]'
                : 'border-transparent text-slate-500 hover:text-[#03203D]'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>BMET & Consular Credentials</span>
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1">
          
          {activeTab === 'video' && (
            <>
              {/* Interactive HD Video Stream Frame */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-inner border border-slate-800 group">
                <img
                  src={worker.thumbnailUrl}
                  alt={worker.trade}
                  width="900"
                  height="502"
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    isPlaying ? 'scale-103 opacity-85' : 'scale-100 opacity-70'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />

                {/* Top Overlay Bar: Camera Angle & Telemetry */}
                <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="liquid-glass-dark text-white px-3 py-1 rounded-full border border-white/20 font-mono text-[11px] flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-[#EB2F33] animate-pulse' : 'bg-slate-400'}`} />
                    <span>{CAMERA_ANGLES.find((a) => a.id === activeAngle)?.label} · 1080p60</span>
                  </div>
                  <div className="liquid-glass-dark text-emerald-400 px-3 py-1 rounded-full border border-white/20 font-mono text-[11px] font-bold">
                    {worker.badgeOverlay}
                  </div>
                </div>

                {/* Interactive Play/Pause Center Overlay */}
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  aria-label={isPlaying ? 'Pause stream' : 'Play stream'}
                >
                  <div className="w-16 h-16 rounded-full bg-[#EB2F33]/90 hover:bg-[#EB2F33] text-white flex items-center justify-center shadow-2xl ring-4 ring-white/25 transition-transform hover:scale-105">
                    {isPlaying ? (
                      <Pause className="w-7 h-7 fill-white text-white" />
                    ) : (
                      <Play className="w-7 h-7 fill-white text-white ml-1" />
                    )}
                  </div>
                </button>

                {/* Bottom Scrubber & Angle Switcher */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/85 to-transparent space-y-2.5">
                  <div 
                    className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden cursor-pointer"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      setProgress(Math.max(5, Math.min(100, Math.round((clickX / rect.width) * 100))));
                    }}
                  >
                    <div 
                      style={{ width: `${progress}%` }}
                      className="h-full bg-[#EB2F33] rounded-full transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-white">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="text-white hover:text-[#EB2F33] cursor-pointer font-bold"
                      >
                        {isPlaying ? 'PAUSE' : 'PLAY'}
                      </button>
                      <span className="text-slate-300">
                        {CAMERA_ANGLES.find((a) => a.id === activeAngle)?.timestamp} / {worker.videoDuration}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-300">
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Shop Audio</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {CAMERA_ANGLES.map((ang) => (
                        <button
                          key={ang.id}
                          type="button"
                          onClick={() => {
                            setActiveAngle(ang.id);
                            setIsPlaying(true);
                          }}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                            activeAngle === ang.id
                              ? 'bg-[#EB2F33] text-white'
                              : 'bg-white/15 text-slate-300 hover:bg-white/25'
                          }`}
                        >
                          {ang.label.split(':')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Summary Strip */}
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 text-xs text-slate-700 leading-relaxed font-sans">
                <span className="font-bold text-[#03203D]">Lead Bay Evaluator Note: </span>
                {worker.summary}
              </div>
            </>
          )}

          {activeTab === 'ndt' && (
            <div className="space-y-6">
              <div className="bg-[#03203D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-blue-200 block">
                    CERTIFIED INSPECTION RECORD · EN ISO 9606-1 / AWS D1.1
                  </span>
                  <h4 className="text-xl font-bold mt-1">
                    Non-Destructive & Radiographic Assessment Sheet
                  </h4>
                </div>
                <div className="bg-emerald-500/20 border border-emerald-400/40 rounded-xl px-4 py-2 text-center">
                  <span className="text-2xl font-extrabold text-emerald-400 block font-mono">
                    {worker.tradeTestScore}%
                  </span>
                  <span className="text-[10px] font-mono text-emerald-200 uppercase">Class 1 Verified</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04] space-y-3">
                  <h5 className="text-xs font-bold text-[#03203D] uppercase font-mono flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#EB2F33]" />
                    <span>Diagnostic Inspection Metrics</span>
                  </h5>
                  <ul className="space-y-2.5 text-xs font-mono">
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                      <span className="text-slate-500">Primary Evaluation:</span>
                      <span className="font-bold text-[#03203D]">
                        {worker.testDetails.weldQuality || worker.testDetails.tolerance || 'Grade A Precision Pass'}
                      </span>
                    </li>
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                      <span className="text-slate-500">Porosity / Slag Inclusion:</span>
                      <span className="font-bold text-emerald-700">0.0% Detected (X-Ray Clean)</span>
                    </li>
                    <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                      <span className="text-slate-500">Face & Root Bend (180°):</span>
                      <span className="font-bold text-emerald-700">Zero Fissures · Passed</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-slate-500">Safety & PPE Adherence:</span>
                      <span className="font-bold text-slate-800">{worker.testDetails.safetyCompliance}</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04] space-y-3">
                  <h5 className="text-xs font-bold text-[#03203D] uppercase font-mono flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#1E40AF]" />
                    <span>Certified Standards & Endorsements</span>
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {worker.certifications.map((c, i) => (
                      <span key={i} className="bg-white border border-slate-200 text-[#03203D] text-xs font-mono font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{c}</span>
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 pt-2 leading-relaxed">
                    Evaluated inside Dhanmondi HQ testing bays using calibrated Lincoln Electric & Mitutoyo inspection rigs. Original radiographic films archived for client audit.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04] space-y-3">
                <h5 className="text-xs font-bold text-[#03203D] uppercase font-mono flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
                  <span>Sovereign Clearance & Immigration</span>
                </h5>
                <ul className="space-y-2.5 text-xs font-mono">
                  <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                    <span className="text-slate-500">BMET Enrollment:</span>
                    <span className="font-bold text-emerald-700">{worker.testDetails.bmetStatus}</span>
                  </li>
                  <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                    <span className="text-slate-500">Medical Status:</span>
                    <span className="font-bold text-[#03203D]">{worker.testDetails.gamcaMedical}</span>
                  </li>
                  <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                    <span className="text-slate-500">Passport Validity:</span>
                    <span className="font-bold text-slate-800">{worker.testDetails.passportValidity}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-slate-500">Police Clearance:</span>
                    <span className="font-bold text-emerald-700">Verified Zero Criminal Record</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04] space-y-3">
                <h5 className="text-xs font-bold text-[#03203D] uppercase font-mono flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#1E40AF]" />
                  <span>Deployment Allocation Profile</span>
                </h5>
                <ul className="space-y-2.5 text-xs font-mono">
                  <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                    <span className="text-slate-500">Target Corridor:</span>
                    <span className="font-bold text-[#03203D]">{worker.corridor}</span>
                  </li>
                  <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                    <span className="text-slate-500">Language Command:</span>
                    <span className="font-bold text-[#1E40AF]">{worker.testDetails.englishLevel}</span>
                  </li>
                  <li className="flex justify-between pb-1.5 border-b border-black/[0.05]">
                    <span className="text-slate-500">Field Experience:</span>
                    <span className="font-bold text-[#03203D]">{worker.experienceYears} Years</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-slate-500">Compliance Standard:</span>
                    <span className="font-bold text-emerald-700">RBA 8.0 / EU CSDDD Cleared</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 sm:px-8 py-4 bg-[#F5F5F7] border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs font-mono text-slate-500">
            <span>Dossier #{worker.candidateCode} · Pre-vetted for direct employer allocation</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Close Dossier
            </button>
            <button
              type="button"
              onClick={() => {
                onReserve(worker);
                onClose();
              }}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-full shadow-md transition-all flex items-center gap-2 cursor-pointer apple-spring"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Reserve Candidate Quota</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
