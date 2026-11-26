import React, { useEffect } from 'react';
import { 
  X, 
  Printer, 
  ShieldCheck, 
  Scale, 
  FileCheck2, 
  Award, 
  CheckCircle2,
  Building2,
  Lock
} from 'lucide-react';
import { 
  BRAND_NAME, 
  RECRUITING_LICENSE, 
  BMET_CLEARANCE, 
  ETHICAL_STANDARD, 
  OFFICE_ADDRESS, 
  COMPLIANCE_EMAIL,
  PHONE_DISPLAY
} from '../constants';

interface DueDiligenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DueDiligenceModal({ isOpen, onClose }: DueDiligenceModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xl animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-black/[0.08] text-slate-800 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#03203D] text-white px-6 py-4 flex items-center justify-between border-b-4 border-[#EB2F33] shrink-0">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt={BRAND_NAME} width="1374" height="588" className="h-8 w-auto object-contain" />
            <div>
              <span className="text-[10px] font-mono tracking-widest text-blue-200 uppercase block">
                INSTITUTIONAL COMPLIANCE PACKET · EU CSDDD / GERMAN LkSG AUDIT
              </span>
              <h3 className="font-bold text-sm tracking-wide">
                Board-Ready Corporate Due Diligence Dossier
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close Due Diligence Pack"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Printable Document Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-6 flex-1 bg-slate-50/40">
          
          {/* Institutional Header Certificate Strip */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>VERIFIED SOVEREIGN MANPOWER ENTITY</span>
              </div>
              <h4 className="text-xl font-extrabold text-[#03203D] font-display pt-1">
                {BRAND_NAME} — Legal & Statutory Verification Summary
              </h4>
              <p className="text-xs text-slate-500 font-mono">
                HQ: {OFFICE_ADDRESS} · Compliance Desk: {COMPLIANCE_EMAIL}
              </p>
            </div>

            <div className="text-left sm:text-right font-mono text-xs shrink-0 border-l sm:border-l-0 border-slate-200 pl-3 sm:pl-0">
              <span className="text-[10px] text-slate-400 uppercase block">Document Ref</span>
              <span className="font-bold text-[#03203D] text-sm">KS-AUDIT-2026-EU</span>
              <span className="block text-[10px] text-emerald-700 font-semibold mt-0.5">Active Good Standing</span>
            </div>
          </div>

          {/* 2-Column Licensing & Governance Matrix */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h5 className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#1E40AF]" />
                <span>1. Consultancy Trade License & RL-1840 Channel</span>
              </h5>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Trade Registration:</strong> DSCC TRAD/DSCC/020645/2026 (Category: Consultant)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>BMET Sub-Agent Channel:</strong> {RECRUITING_LICENSE}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Immigration Processing:</strong> {BMET_CLEARANCE}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Medical & Security:</strong> Mandatory GAMCA fit certification & Special Branch Police Verification</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h5 className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#EB2F33]" />
                <span>2. Supply-Chain Due Diligence Shield</span>
              </h5>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Statutory Governance:</strong> {ETHICAL_STANDARD}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Direct Office Intake:</strong> Practical screening at 5/4 Tollabag (Sobhanbag), Suite- 1 avoiding unauthorized field brokers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>EU CSDDD & German LkSG Ready:</strong> Full biometric identity audit trail & grievance escalation channel</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Anonymized Sample Grade A Candidate Audit Record */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#03203D]" />
                <h5 className="text-xs font-bold text-[#03203D] uppercase tracking-wider font-mono">
                  3. Sample Anonymized Candidate Audit Trail (Exhibit A)
                </h5>
              </div>
              <span className="text-[11px] font-mono bg-blue-50 text-[#03203D] border border-blue-200 px-2.5 py-0.5 rounded-full font-bold">
                WATERMARKED SAMPLE · REF #BD-RO-8421
              </span>
            </div>

            <div className="grid sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase block">Trade Evaluated</span>
                <span className="font-bold text-[#03203D] mt-0.5 block">6G Pipe Welder</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase block">NDT X-Ray Score</span>
                <span className="font-bold text-emerald-700 mt-0.5 block">98.4% (Grade A)</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase block">BMET Clearance</span>
                <span className="font-bold text-[#03203D] mt-0.5 block">Smart Card Issued</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase block">Warranty SLA</span>
                <span className="font-bold text-[#EB2F33] mt-0.5 block">90-Day Guarantee</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-[11px] text-amber-950 font-sans flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Confidentiality & Integrity Declaration:</strong> Under GDPR and Bangladesh Emigration Rules, full candidate biometric dossiers (unredacted passport scans, GAMCA fit certificates, and original radiographic bend films) are released exclusively upon execution of a Bilateral Manpower Demand SLA.
              </p>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-4 bg-[#F5F5F7] border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs font-mono text-slate-500">
            Compliance Inquiry Line: {PHONE_DISPLAY}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Close Window
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-full shadow-md transition-all flex items-center gap-2 cursor-pointer apple-spring"
            >
              <Printer className="w-4 h-4 text-[#EB2F33]" />
              <span>Print / Save Board PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
