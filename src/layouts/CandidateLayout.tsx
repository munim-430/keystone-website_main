import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  Phone, 
  Globe, 
  MapPin, 
  AlertTriangle, 
  ExternalLink,
  UserPlus,
  CalendarCheck,
  SearchCheck,
  BookOpen,
  Linkedin,
  Facebook,
  Instagram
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
  TRADE_FACILITY_ADDRESS,
  LINKEDIN_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL 
} from '../constants';

function CandidateLayoutInner() {
  const { lang, toggleLang, activeTab, setActiveTab } = useCandidate();
  const location = useLocation();
  const navigate = useNavigate();
  const isGuidesRoute = location.pathname.startsWith('/candidate/guides');

  const handlePortalTabClick = (tab: 'register' | 'schedule' | 'status') => {
    setActiveTab(tab);
    if (isGuidesRoute) {
      navigate('/candidate');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-[#03203D] font-sans flex flex-col justify-between selection:bg-[#639CC5]/20 selection:text-[#03203D]">
      <Helmet>
        <title>
          {lang === 'bn' 
            ? 'দক্ষ কারিগর নিবন্ধন ও ট্রেড টেস্ট | কীস্টোন' 
            : 'Candidate Trade Testing Portal | Keystone Overseas'}
        </title>
        <meta name="robots" content="index, follow" />
        {!isGuidesRoute && (
          <link rel="canonical" href="https://www.keystoneoverseasbd.com/candidate" />
        )}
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
                ? 'সোবাহানবাগ সেন্টারে সরাসরি কাজের পরীক্ষা চলছে · RL-1840 অনুমোদিত সাব-এজেন্ট'
                : 'Sobhanbag Testing Bays Active · Authorized RL-1840 Sub-Agent'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-slate-400">
              {lang === 'bn' ? 'সরাসরি ফোন:' : 'Direct Candidate Desk:'}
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
                src="/logo.svg" 
                alt="Keystone Overseas" 
                width="1374"
                height="588"
                className="h-9 w-auto object-contain transition-transform group-hover:scale-102"
              />
            </Link>
            <div className="hidden sm:block border-l border-slate-200 pl-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                {lang === 'bn' ? 'কারিগরি প্রার্থী পোর্টাল' : 'Technical Candidate Portal'}
              </span>
              <span className="text-xs font-extrabold text-[#03203D]">
                {lang === 'bn' ? 'ধানমন্ডি ট্রেড টেস্ট সেন্টার' : 'Dhanmondi Assessment Hub'}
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
              <span className="hidden sm:inline">{lang === 'bn' ? 'ফোন দিন' : 'Help Desk'}</span>
            </a>
          </div>
        </div>

        {/* Portal Horizontal Navigation Tabs */}
        <div className="max-w-5xl mx-auto px-2 sm:px-4 border-t border-slate-100 bg-slate-50/70">
          <div className="grid grid-cols-2 sm:grid-cols-4 text-center">
            <button
              onClick={() => handlePortalTabClick('register')}
              className={`py-2.5 px-2 text-xs font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                !isGuidesRoute && activeTab === 'register'
                  ? 'border-[#EB2F33] text-[#EB2F33] bg-white'
                  : 'border-transparent text-slate-600 hover:text-[#03203D]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === 'bn' ? '১. নিজের নাম ও কাজ' : '1. Register'}
              </span>
            </button>

            <button
              onClick={() => handlePortalTabClick('schedule')}
              className={`py-2.5 px-2 text-xs font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                !isGuidesRoute && activeTab === 'schedule'
                  ? 'border-[#EB2F33] text-[#EB2F33] bg-white'
                  : 'border-transparent text-slate-600 hover:text-[#03203D]'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === 'bn' ? '২. পরীক্ষার দিন' : '2. Bay Booking'}
              </span>
            </button>

            <button
              onClick={() => handlePortalTabClick('status')}
              className={`py-2.5 px-2 text-xs font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                !isGuidesRoute && activeTab === 'status'
                  ? 'border-[#EB2F33] text-[#EB2F33] bg-white'
                  : 'border-transparent text-slate-600 hover:text-[#03203D]'
              }`}
            >
              <SearchCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === 'bn' ? '৩. ফাইলের খবর' : '3. Tracker'}
              </span>
            </button>

            <Link
              to="/candidate/guides"
              className={`py-2.5 px-2 text-xs font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 ${
                isGuidesRoute
                  ? 'border-[#EB2F33] text-[#EB2F33] bg-white'
                  : 'border-transparent text-slate-600 hover:text-[#03203D]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === 'bn' ? '৪. জানার কথা' : '4. Guides'}
              </span>
            </Link>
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
                {lang === 'bn' ? 'একটি বিনীত অনুরোধ' : 'Notice Against Unauthorized Intermediaries'}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-amber-100/90">
              {lang === 'bn' ? (
                <>
                  বিদেশে কাজের সুযোগ পাওয়ার মূল কথা হলো আপনার নিজের হাতের কাজ। কীস্টোন ওভারসিজ (DSCC TRAD/020645/2026, অনুমোদিত RL-1840 সাব-এজেন্ট) সব ট্রেড টেস্ট ও কাগজপত্র যাচাই সরাসরি আমাদের তল্লাবাগ, সোবাহানবাগ অফিস থেকেই পরিচালনা করে। বাইরের কোনো অপরিচিত দালালের সঙ্গে লেনদেন করবেন না। পরীক্ষায় টিকলে বাকি সব প্রক্রিয়া নিয়মমাফিক সরকারি পথেই সম্পন্ন হবে।
                </>
              ) : (
                <>
                  Technical competency and practical trade performance are the sole criteria for overseas mobilization. Keystone Overseas operates as a Dhaka-registered consultancy (DSCC TRAD/DSCC/020645/2026) and authorized sub-agent under BMET Recruiting License RL-1840 from 5/4, Tollabag (Sobhanbag), Shahbag, Dhaka-1000. Never engage in unauthorized transactions with unverified third parties.
                </>
              )}
            </p>
          </div>

          {/* Operational Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-xs border-b border-slate-800 pb-6">
            <div className="space-y-1.5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                {lang === 'bn' ? 'টেস্ট সেন্টার ও অফিস' : 'Assessment Hub & HQ'}
              </p>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-[#639CC5] shrink-0 mt-0.5" />
                <p className="leading-snug">{TRADE_FACILITY_ADDRESS}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                {lang === 'bn' ? 'সরকারি অনুমোদন ও লাইসেন্স' : 'Government Licensing'}
              </p>
              <div className="space-y-1 font-mono text-[11px] text-[#639CC5]">
                <p>• {RECRUITING_LICENSE}</p>
                <p>• {BMET_CLEARANCE}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                {lang === 'bn' ? 'প্রয়োজনে সরাসরি ফোন' : 'Direct Assistance'}
              </p>
              <p className="text-slate-400">
                {lang === 'bn' ? 'পরীক্ষা ও ফাইল সংক্রান্ত তথ্য:' : 'Trade test inquiries:'}
              </p>
              <a 
                href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} 
                className="text-white hover:text-red-400 font-bold block font-mono text-sm"
              >
                {PHONE_DISPLAY}
              </a>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-[#0A66C2] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-[#1877F2] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-[#E4405F] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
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
                  {lang === 'bn' ? 'নিয়োগকর্তাদের মূল ওয়েবসাইট' : 'Corporate Employer Platform'}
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
