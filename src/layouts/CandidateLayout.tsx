import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  Phone, 
  Globe, 
  ShieldCheck, 
  MapPin, 
  AlertTriangle, 
  ExternalLink,
  UserPlus,
  CalendarCheck,
  SearchCheck,
  Building2
} from 'lucide-react';
import { 
  CandidateProvider, 
  useCandidate 
} from './CandidateContext';
import { 
  BRAND_NAME, 
  PHONE_DISPLAY, 
  RECRUITING_LICENSE, 
  BMET_CLEARANCE, 
  OFFICE_ADDRESS, 
  TRADE_FACILITY_ADDRESS 
} from '../constants';

function CandidateLayoutInner() {
  const { lang, toggleLang, activeTab, setActiveTab } = useCandidate();

  return (
    <div className="min-h-screen bg-slate-50 text-[#03203D] font-sans flex flex-col justify-between selection:bg-[#639CC5]/20 selection:text-[#03203D]">
      <Helmet>
        <title>
          {lang === 'bn' 
            ? 'দক্ষ কারিগর নিবন্ধন ও ধানমন্ডি ট্রেড টেস্ট পোর্টাল — কীস্টোন ওভারসিজ' 
            : 'Candidate Trade Testing & Deployment Portal — Keystone Overseas'}
        </title>
        <meta name="robots" content="noindex, nofollow" />
        <meta 
          name="description" 
          content={
            lang === 'bn'
              ? 'কীস্টোন ওভারসিজ কারিগরি মূল্যায়ন পোর্টাল। ৬জি ওয়েল্ডার, সিএনসি অপারেটর ও হেভি মেশিনারিজ প্র্যাকটিক্যাল টেস্টের স্লট বুকিং ও বিএমইটি স্মার্ট কার্ড ট্র্যাকার।'
              : 'Direct candidate registration, trade testing bay appointments at Dhanmondi HQ, and BMET milestone tracking for skilled Bangladeshi tradespeople.'
          } 
        />
      </Helmet>

      {/* Top Notice Bar */}
      <div className="bg-[#03203D] text-slate-200 text-xs py-2 px-4 border-b border-[#03203D]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span>
              {lang === 'bn'
                ? 'ধানমন্ডি ট্রেড ল্যাব ওপেন · অনুমোদিত সরকারি রিক্রুটিং লাইসেন্স RL-2023'
                : 'Dhanmondi Testing Bays Active · BMET Licensed Corridor RL-2023'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-slate-400">
              {lang === 'bn' ? 'সরাসরি হেল্প ডেস্ক:' : 'Direct Candidate Desk:'}
            </span>
            <a 
              href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} 
              className="text-[#EB2F33] hover:text-red-400 font-bold flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Mobile-First Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {/* Logo & Portal Identity */}
          <div className="flex items-center gap-3">
            <Link to="/candidate" className="flex items-center gap-2 group">
              <img 
                src="/logo.png" 
                alt="Keystone Overseas" 
                className="h-9 w-auto object-contain transition-transform group-hover:scale-102"
              />
            </Link>
            <div className="hidden sm:block border-l border-slate-200 pl-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                {lang === 'bn' ? 'কারিগরি প্রার্থী পোর্টাল' : 'Technical Candidate Portal'}
              </span>
              <span className="text-xs font-extrabold text-[#03203D]">
                {lang === 'bn' ? 'ধানমন্ডি ট্রেড টেস্টিং সেন্টার' : 'Dhanmondi Assessment Hub'}
              </span>
            </div>
          </div>

          {/* Controls: Language Switch & Desk Hotline */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold text-[#03203D] hover:bg-slate-100 transition-colors cursor-pointer shadow-2xs"
              title={lang === 'bn' ? 'Switch to English' : 'বাংলা ভাষায় পরিবর্তন করুন'}
            >
              <Globe className="w-3.5 h-3.5 text-[#1E40AF]" />
              <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>

            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#03203D] hover:bg-[#062F59] text-white text-xs font-bold transition-all shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#EB2F33]" />
              <span className="hidden sm:inline">{lang === 'bn' ? 'সহায়তা ডেস্ক' : 'Help Desk'}</span>
            </a>
          </div>
        </div>

        {/* Portal Horizontal Navigation Tabs */}
        <div className="max-w-5xl mx-auto px-4 border-t border-slate-100 bg-slate-50/70">
          <div className="grid grid-cols-3 text-center">
            <button
              onClick={() => setActiveTab('register')}
              className={`py-2.5 text-xs font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'register'
                  ? 'border-[#EB2F33] text-[#EB2F33] bg-white'
                  : 'border-transparent text-slate-600 hover:text-[#03203D]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className="truncate">
                {lang === 'bn' ? '১. নিবন্ধন' : '1. Register'}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('schedule')}
              className={`py-2.5 text-xs font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'schedule'
                  ? 'border-[#EB2F33] text-[#EB2F33] bg-white'
                  : 'border-transparent text-slate-600 hover:text-[#03203D]'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span className="truncate">
                {lang === 'bn' ? '২. টেস্ট বুকিং' : '2. Bay Booking'}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('status')}
              className={`py-2.5 text-xs font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'status'
                  ? 'border-[#EB2F33] text-[#EB2F33] bg-white'
                  : 'border-transparent text-slate-600 hover:text-[#03203D]'
              }`}
            >
              <SearchCheck className="w-3.5 h-3.5" />
              <span className="truncate">
                {lang === 'bn' ? '৩. অগ্রগতি' : '3. Tracker'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Candidate Canvas */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 pb-12">
        <Outlet />
      </main>

      {/* Candidate-Specific Minimal Footer */}
      <footer className="bg-[#011427] text-slate-400 text-xs border-t border-slate-800 pt-10 pb-8 px-4 font-sans">
        <div className="max-w-5xl mx-auto space-y-6">
          
          {/* Middleman Warning Notice (Humayun Ahmed Literary Persona Cadence) */}
          <div className="p-4 sm:p-5 rounded-xl bg-amber-950/40 border border-amber-600/30 text-amber-200/90 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                {lang === 'bn' ? 'একটি বিনীত ও সতর্কবার্তা' : 'Notice Against Unauthorized Intermediaries'}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-amber-100/90">
              {lang === 'bn' ? (
                <>
                  বিদেশে কাজের সুযোগ তৈরির একমাত্র ভিত্তি হলো আপনার আসল কাজের দক্ষতা। কীস্টোন ওভারসিজের যাবতীয় প্রাতিষ্ঠানিক কার্যক্রম পরিচালিত হয় কেবল আমাদের ঢাকার ধানমন্ডি হেডকোয়ার্টার থেকে। দেশের কোনো জেলায় বা মহল্লায় আমাদের কোনো দালাল, মধ্যস্বত্বভোগী কিংবা সাব-এজেন্ট নেই। কারো সঙ্গে কোনো প্রকার ব্যক্তিগত বা অননুমোদিত লেনদেনে জড়াবেন না। ট্রেড মূল্যায়নে উত্তীর্ণ প্রার্থীরা সরকারি নিয়মে সরাসরি বিদেশ গমনের সুযোগ পাবেন।
                </>
              ) : (
                <>
                  Technical competency and practical trade performance are the sole criteria for overseas mobilization. All Keystone Overseas screening operations are conducted exclusively at our Dhanmondi Headquarters in Dhaka. We have no district sub-agents, local brokers, or field middlemen. Never engage in unauthorized transactions with third parties.
                </>
              )}
            </p>
          </div>

          {/* Operational Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-xs border-b border-slate-800 pb-6">
            <div className="space-y-1.5">
              <h5 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                {lang === 'bn' ? 'টেস্টিং ল্যাব ও প্রধান কার্যালয়' : 'Assessment Hub & HQ'}
              </h5>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-[#639CC5] shrink-0 mt-0.5" />
                <p className="leading-snug">{TRADE_FACILITY_ADDRESS}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                {lang === 'bn' ? 'সরকারি অনুমোদন ও লাইসেন্স' : 'Government Licensing'}
              </h5>
              <div className="space-y-1 font-mono text-[11px] text-[#639CC5]">
                <p>• {RECRUITING_LICENSE}</p>
                <p>• {BMET_CLEARANCE}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                {lang === 'bn' ? 'সরাসরি যোগাযোগ' : 'Direct Assistance'}
              </h5>
              <p className="text-slate-400">
                {lang === 'bn' ? 'প্র্যাকটিক্যাল টেস্ট ও ট্র্যাকিং সহায়তা:' : 'Trade test inquiries:'}
              </p>
              <a 
                href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} 
                className="text-white hover:text-red-400 font-bold block font-mono text-sm"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Bottom Line & B2B Switch Seam */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 font-mono">
            <div>
              <p>© {new Date().getFullYear()} {BRAND_NAME}. Statutory Compliance Framework.</p>
            </div>
            <div>
              <a 
                href="/" 
                className="inline-flex items-center gap-1.5 text-[#639CC5] hover:text-white transition-colors"
              >
                <span>
                  {lang === 'bn' ? 'আন্তর্জাতিক নিয়োগকর্তাদের মূল ওয়েবসাইট' : 'Corporate Employer Platform'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default function CandidateLayout() {
  return (
    <CandidateProvider>
      <CandidateLayoutInner />
    </CandidateProvider>
  );
}
