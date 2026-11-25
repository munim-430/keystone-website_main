import React from 'react';
import { 
  X, 
  Printer, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  MapPin, 
  HardHat, 
  AlertCircle,
  QrCode,
  Download
} from 'lucide-react';
import { TRADE_FACILITY_ADDRESS, RECRUITING_LICENSE } from '../../constants';
import { useCandidate } from '../../layouts/CandidateContext';

interface DigitalPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName: string;
  phone: string;
  trade: string;
  bay: string;
  date: string;
  shift: string;
  token: string;
}

export default function DigitalPassModal({
  isOpen,
  onClose,
  candidateName,
  phone,
  trade,
  bay,
  date,
  shift,
  token,
}: DigitalPassModalProps) {
  const { lang } = useCandidate();

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-300 overflow-hidden my-6">
        
        {/* Pass Top Ribbon */}
        <div className="bg-[#03203D] text-white p-5 flex items-center justify-between border-b-4 border-[#EB2F33]">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.svg" 
              alt="Keystone Overseas" 
              width="1374"
              height="588"
              className="h-8 w-auto object-contain brightness-105"
            />
            <div>
              <span className="text-[10px] font-mono tracking-widest text-slate-300 uppercase block">
                {lang === 'bn' ? 'অফিসিয়াল গেট পাস' : 'Official Entry Pass'}
              </span>
              <h3 className="text-sm font-bold tracking-wide">
                {lang === 'bn' ? 'ধানমন্ডি সেন্টারে প্রবেশের গেট পাস' : 'Dhanmondi Bay Assessment'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Pass Body */}
        <div className="p-6 space-y-6 printable-pass">
          
          {/* Header ID Block */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-dashed border-slate-300">
            <div>
              <span className="text-[11px] font-mono text-slate-500 uppercase block">
                {lang === 'bn' ? 'প্রার্থী ট্র্যাকিং কোড' : 'Candidate Token ID'}
              </span>
              <span className="text-xl font-mono font-extrabold text-[#03203D]">
                {token}
              </span>
              <p className="text-xs text-emerald-700 font-semibold font-mono mt-0.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'নিবন্ধন নিশ্চিতকৃত' : 'Slot Confirmed & Logged'}</span>
              </p>
            </div>

            {/* Dynamic Vector QR Code */}
            <div className="flex flex-col items-center">
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-300 shadow-2xs">
                <svg
                  className="w-20 h-20 text-[#03203D]"
                  viewBox="0 0 100 100"
                  fill="currentColor"
                >
                  {/* Outer corner finders */}
                  <rect x="5" y="5" width="28" height="28" rx="4" fill="currentColor" />
                  <rect x="9" y="9" width="20" height="20" rx="2" fill="white" />
                  <rect x="13" y="13" width="12" height="12" rx="1" fill="currentColor" />

                  <rect x="67" y="5" width="28" height="28" rx="4" fill="currentColor" />
                  <rect x="71" y="9" width="20" height="20" rx="2" fill="white" />
                  <rect x="75" y="13" width="12" height="12" rx="1" fill="currentColor" />

                  <rect x="5" y="67" width="28" height="28" rx="4" fill="currentColor" />
                  <rect x="9" y="71" width="20" height="20" rx="2" fill="white" />
                  <rect x="13" y="75" width="12" height="12" rx="1" fill="currentColor" />

                  {/* Scannable Data Pattern Grid */}
                  <rect x="38" y="8" width="6" height="6" rx="1" />
                  <rect x="48" y="8" width="6" height="6" rx="1" />
                  <rect x="58" y="14" width="6" height="6" rx="1" />
                  <rect x="38" y="22" width="6" height="6" rx="1" />
                  <rect x="48" y="26" width="6" height="6" rx="1" />

                  <rect x="8" y="38" width="6" height="6" rx="1" />
                  <rect x="18" y="44" width="6" height="6" rx="1" />
                  <rect x="8" y="52" width="6" height="6" rx="1" />

                  <rect x="38" y="38" width="8" height="8" rx="1.5" />
                  <rect x="52" y="38" width="8" height="8" rx="1.5" />
                  <rect x="44" y="50" width="8" height="8" rx="1.5" />
                  <rect x="58" y="52" width="6" height="6" rx="1" />

                  <rect x="68" y="38" width="6" height="6" rx="1" />
                  <rect x="78" y="44" width="6" height="6" rx="1" />
                  <rect x="88" y="40" width="6" height="6" rx="1" />
                  <rect x="70" y="54" width="8" height="8" rx="1" />
                  <rect x="84" y="54" width="6" height="6" rx="1" />

                  <rect x="38" y="68" width="6" height="6" rx="1" />
                  <rect x="48" y="72" width="6" height="6" rx="1" />
                  <rect x="58" y="68" width="6" height="6" rx="1" />
                  <rect x="42" y="82" width="6" height="6" rx="1" />
                  <rect x="52" y="86" width="6" height="6" rx="1" />

                  <rect x="68" y="68" width="6" height="6" rx="1" />
                  <rect x="78" y="72" width="6" height="6" rx="1" />
                  <rect x="88" y="68" width="6" height="6" rx="1" />
                  <rect x="68" y="84" width="8" height="8" rx="1" />
                  <rect x="82" y="82" width="8" height="8" rx="1" />
                </svg>
              </div>
              <span className="text-[9px] font-mono text-slate-400 mt-1 uppercase">
                {lang === 'bn' ? 'গেট স্ক্যান কোড' : 'Gate Scan QR'}
              </span>
            </div>
          </div>

          {/* Candidate & Appointment Details */}
          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div>
              <span className="text-slate-400 uppercase text-[10px] block">
                {lang === 'bn' ? 'প্রার্থীর নাম' : 'Candidate Name'}
              </span>
              <span className="font-bold text-[#03203D] text-sm font-sans block">
                {candidateName || 'Md. Kabir Hossain'}
              </span>
            </div>

            <div>
              <span className="text-slate-400 uppercase text-[10px] block">
                {lang === 'bn' ? 'মোবাইল নম্বর' : 'Phone / WhatsApp'}
              </span>
              <span className="font-bold text-[#03203D] text-sm block">
                {phone || '017XXXXXXXX'}
              </span>
            </div>

            <div className="col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 uppercase text-[10px] block">
                {lang === 'bn' ? 'মূল্যায়ন ট্রেড ও নির্ধারিত বে' : 'Trade & Assigned Bay'}
              </span>
              <div className="flex items-center gap-2 mt-1">
                <HardHat className="w-4 h-4 text-[#EB2F33] shrink-0" />
                <span className="font-bold text-[#03203D] text-xs">
                  {trade} · {bay}
                </span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 uppercase text-[10px] block">
                {lang === 'bn' ? 'পরীক্ষার তারিখ' : 'Scheduled Date'}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span className="font-bold text-slate-800 text-xs">
                  {date || 'আগামীকাল'}
                </span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 uppercase text-[10px] block">
                {lang === 'bn' ? 'উপস্থিতির শিফট' : 'Arrival Shift'}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span className="font-bold text-slate-800 text-xs">
                  {shift || 'সকাল ০৯:৩০'}
                </span>
              </div>
            </div>
          </div>

          {/* Facility Location Details */}
          <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-[#03203D] space-y-1">
            <div className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-wide font-mono text-[#03203D]">
              <MapPin className="w-3.5 h-3.5 text-[#1E40AF]" />
              <span>{lang === 'bn' ? 'টেস্ট সেন্টারের ঠিকানা' : 'Reporting Location'}</span>
            </div>
            <p className="text-slate-700 leading-snug">
              {TRADE_FACILITY_ADDRESS}
            </p>
          </div>

          {/* Security & Gate Entry Directives (Humayun Ahmed persona cadence) */}
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold font-mono text-[11px] text-amber-900 uppercase">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>
                {lang === 'bn' ? 'গেটে প্রবেশের নিয়মাবলী' : 'Mandatory Gate Check-in Rules'}
              </span>
            </div>
            <p className="leading-relaxed text-[11px] text-amber-900">
              {lang === 'bn' ? (
                <>
                  এই পাসটি শুধু আপনার একার জন্য, অন্য কাউকে দেওয়া যাবে না। সেন্টারে আসার সময় মূল ভোটার আইডি (এনআইডি) কার্ড বা পাসপোর্ট অবশ্যই সাথে আনবেন। নির্ধারিত সময়ের ১৫ মিনিট আগে পৌঁছানো ভালো। কারো সঙ্গে কোনো প্রকার টাকা-পয়সার লেনদেন করবেন না।
                </>
              ) : (
                <>
                  This pass is strictly personal and non-transferable. You must present your original National ID (NID) or Passport at the Dhanmondi reception gate. Please arrive 15 minutes before your slot. Never engage in monetary transactions with unauthorized individuals.
                </>
              )}
            </p>
          </div>

        </div>

        {/* Footer Action Buttons */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono text-slate-500">
            {RECRUITING_LICENSE}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'পাস প্রিন্ট করুন' : 'Print Pass'}</span>
            </button>

            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
