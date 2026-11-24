import React, { useState } from 'react';
import { 
  HardHat, 
  ShieldCheck, 
  CheckCircle2, 
  Flame, 
  Cpu, 
  Zap, 
  Truck, 
  Wrench, 
  UserCheck, 
  ArrowRight, 
  Camera, 
  Upload, 
  Phone, 
  MapPin, 
  Clock, 
  FileCheck,
  Building2,
  CalendarCheck,
  SearchCheck,
  AlertCircle
} from 'lucide-react';
import { useCandidate } from '../../layouts/CandidateContext';
import { 
  BRAND_NAME, 
  TRADE_FACILITY_ADDRESS, 
  PHONE_DISPLAY, 
  RECRUITING_LICENSE 
} from '../../constants';
import BayScheduler from './BayScheduler';
import MilestoneTracker from './MilestoneTracker';

interface TradeCard {
  id: string;
  nameBn: string;
  nameEn: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TRADE_LIST: TradeCard[] = [
  {
    id: '6g-welder',
    nameBn: '৬জি পাইপ ওয়েল্ডার (টিআইজি / এমআইজি / এসএন্ডডব্লিউ)',
    nameEn: '6G Pipe Welder (TIG / MIG / SMAW)',
    category: 'Welding',
    icon: Flame
  },
  {
    id: '3g-welder',
    nameBn: '৩জি স্ট্রাকচারাল ওয়েল্ডার',
    nameEn: '3G Structural Steel Welder',
    category: 'Welding',
    icon: Flame
  },
  {
    id: 'cnc-machinist',
    nameBn: 'সিএনসি টার্নিং ও মিলিং অপারেটর',
    nameEn: 'CNC Lathe & Milling Machinist',
    category: 'Machining',
    icon: Cpu
  },
  {
    id: 'crane-operator',
    nameBn: 'টাওয়ার ক্রেন ও ভারী যন্ত্রপাতি অপারেটর',
    nameEn: 'Potain/Liebherr Heavy Crane Operator',
    category: 'Heavy Equipment',
    icon: Truck
  },
  {
    id: 'forklift-operator',
    nameBn: 'ফর্কলিফ্ট ও হাই-বে ওয়্যারহাউজ চালক',
    nameEn: 'Reach Truck & Forklift Operator',
    category: 'Logistics',
    icon: Truck
  },
  {
    id: 'industrial-electrician',
    nameBn: 'ইন্ডাস্ট্রিয়াল ইলেকট্রিশিয়ান ও এমইপি',
    nameEn: 'Industrial MEP & High-Voltage Electrician',
    category: 'Electrical',
    icon: Zap
  },
  {
    id: 'formwork-carpenter',
    nameBn: 'শাটারিং কাঠমিস্ত্রি ও রড বাইন্ডার',
    nameEn: 'Formwork Carpenter & Rebar Binder',
    category: 'Civil Construction',
    icon: Wrench
  },
  {
    id: 'heavy-driver',
    nameBn: 'ভারী যানবাহন চালক (হেভি লাইসেন্স)',
    nameEn: 'Category C/CE Heavy Logistics Driver',
    category: 'Logistics',
    icon: Truck
  }
];

export default function CandidatePortal() {
  const { 
    lang, 
    activeTab, 
    setActiveTab, 
    registeredPhone, 
    setRegisteredPhone,
    registeredName,
    setRegisteredName,
    registeredTrade,
    setRegisteredTrade,
    passToken,
    setPassToken
  } = useCandidate();

  // Registration Form State
  const [nameInput, setNameInput] = useState(registeredName || '');
  const [phoneInput, setPhoneInput] = useState(registeredPhone || '');
  const [selectedTradeId, setSelectedTradeId] = useState('6g-welder');
  const [expYears, setExpYears] = useState('5-8 Years');
  const [division, setDivision] = useState('Dhaka');
  const [nidPassport, setNidPassport] = useState('');
  const [hasDocPhoto, setHasDocPhoto] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedTradeObj = TRADE_LIST.find((t) => t.id === selectedTradeId) || TRADE_LIST[0];

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput || !phoneInput) return;
    setRegisteredName(nameInput);
    setRegisteredPhone(phoneInput);
    setRegisteredTrade(lang === 'bn' ? selectedTradeObj.nameBn : selectedTradeObj.nameEn);
    // Trigger fast 6-digit WhatsApp/SMS simulation
    setOtpStep(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const token = `KS-DH-${Math.floor(1000 + Math.random() * 9000)}`;
    setPassToken(token);
    setOtpStep(false);
    setIsSubmitted(true);
  };

  return (
    <div className="space-y-8">
      
      {/* Tab 1: Candidate Registration View */}
      {activeTab === 'register' && (
        <div className="space-y-8">
          
          {/* Hero Banner with Humayun Ahmed Authorial Cadence */}
          <div className="bg-[#03203D] text-white rounded-2xl p-6 sm:p-10 relative overflow-hidden shadow-lg border border-[#03203D]">
            <div className="max-w-3xl space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-slate-200 text-xs font-mono font-semibold">
                <HardHat className="w-4 h-4 text-[#EB2F33]" />
                <span>
                  {lang === 'bn' ? 'সরাসরি কারিগরি মূল্যায়ন চ্যানেল' : 'Direct Technical Assessment Channel'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-display leading-tight">
                {lang === 'bn' ? (
                  <>
                    হাতের আসল কাজই আপনার জোর।<br />
                    ধানমন্ডির ল্যাবে আসুন, সরাসরি দক্ষতা দেখান।
                  </>
                ) : (
                  <>
                    Your practical skill is your true credential.<br />
                    Test directly in our Dhanmondi technical bays.
                  </>
                )}
              </h1>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                {lang === 'bn' ? (
                  <>
                    বিদেশে চাকরির জন্য কোনো দালাল বা মধ্যস্বত্বভোগীর পেছনে ছোটাছুটির দরকার নেই। আমাদের ধানমন্ডি সেন্টারে সরাসরি এসে মেশিনে কাজ করে আপনার যোগ্যতা প্রমাণ করুন। মূল্যায়নে উত্তীর্ণ কর্মীদের যাবতীয় সরকারি ছাড়পত্র প্রাতিষ্ঠানিকভাবে সম্পন্ন করা হয়।
                  </>
                ) : (
                  <>
                    Eliminate middlemen and broker dependency. Demonstrate your machining, welding, or heavy equipment skills directly in Keystone Overseas’ Dhanmondi bays under certified invigilation.
                  </>
                )}
              </p>

              {/* Strict Institutional Value Pills (Zero Monetary Mentions) */}
              <div className="pt-2 flex flex-wrap gap-3 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{lang === 'bn' ? '১০০% প্রাতিষ্ঠানিক মূল্যায়ন' : 'Institutional Trade Testing'}</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EB2F33]" />
                  <span>{lang === 'bn' ? 'ধানমন্ডি হেডকোয়ার্টার সরাসরি চ্যানেল' : 'Dhanmondi Facility Direct'}</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>{lang === 'bn' ? 'বিএমইটি ও কনস্যুলার অনুমোদন' : 'BMET & Consular Attested'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Form Card or Success Confirmation */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            
            {isSubmitted ? (
              <div className="p-6 sm:p-8 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-emerald-600 text-white">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-emerald-900 font-display">
                      {lang === 'bn' ? 'আপনার বায়ো-ডাটা সফলভাবে সংরক্ষিত হয়েছে' : 'Registration Logged Successfully'}
                    </h3>
                    <span className="text-xs font-mono text-emerald-700">
                      {lang === 'bn' ? `ট্র্যাকিং কোড: ${passToken}` : `Tracking Token: ${passToken}`}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-emerald-900">
                  {lang === 'bn' ? (
                    <>
                      ধন্যবাদ, {nameInput}। আপনার প্রাথমিক তথ্যগুলো আমাদের ডাটাবেজে রেকর্ড করা হয়েছে। কোনো বাড়তি দুশ্চিন্তার কারণ নেই। এখন সরাসরি ২ নম্বর ধাপে গিয়ে আপনার সুবিধাজনক দিন ও শিফটে ধানমন্ডি ল্যাবের টেস্ট স্লট নিশ্চিত করুন।
                    </>
                  ) : (
                    <>
                      Thank you, {nameInput}. Your technical profile has been logged in the Dhanmondi candidate registry. Proceed directly to Step 2 to reserve your practical trade test slot.
                    </>
                  )}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab('schedule')}
                    className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 rounded-lg shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>
                      {lang === 'bn' ? 'ধানমন্ডি টেস্ট স্লট বুক করুন →' : 'Book Dhanmondi Bay Slot →'}
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveTab('status')}
                    className="bg-[#03203D] hover:bg-[#062F59] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 rounded-lg shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <SearchCheck className="w-4 h-4" />
                    <span>
                      {lang === 'bn' ? 'ফাইল অগ্রগতি ট্র্যাক করুন' : 'View File Progress'}
                    </span>
                  </button>
                </div>
              </div>
            ) : otpStep ? (
              /* OTP Verification Step */
              <form onSubmit={handleVerifyOtp} className="max-w-md mx-auto space-y-5 text-center py-4">
                <div className="p-3 rounded-full bg-blue-50 text-[#03203D] inline-block border border-blue-200">
                  <Phone className="w-6 h-6 text-[#1E40AF]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#03203D] font-display">
                    {lang === 'bn' ? 'মোবাইল নম্বর যাচাই' : 'Verify Mobile Phone'}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {lang === 'bn' 
                      ? `${phoneInput} নম্বরে একটি ৬-সংখ্যার ভেরিফিকেশন কোড পাঠানো হয়েছে।`
                      : `A 6-digit verification code has been sent to ${phoneInput}.`}
                  </p>
                </div>

                <div className="max-w-xs mx-auto">
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full text-center tracking-widest text-xl font-mono py-3 rounded-xl border border-slate-300 text-[#03203D] focus:border-[#03203D] focus:outline-hidden"
                  />
                  <span className="text-[11px] font-mono text-slate-400 mt-1 block">
                    {lang === 'bn' ? 'নমুনা ওয়ান-টাইম কোড: 123456' : 'Sample code: 123456'}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  {lang === 'bn' ? 'কোড নিশ্চিত করুন ও এগিয়ে যান' : 'Verify Code & Proceed'}
                </button>
              </form>
            ) : (
              /* Main Registration Form */
              <form onSubmit={handleInitialSubmit} className="space-y-8">
                
                {/* 1. Trade Selection with Visual Cards */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs sm:text-sm font-bold text-[#03203D] uppercase tracking-wide font-mono">
                      {lang === 'bn' ? '১. আপনার পেশা বা কারিগরি ট্রেড বেছে নিন *' : '1. Select Your Trade Specialization *'}
                    </label>
                    <span className="text-[11px] font-mono text-slate-500">
                      {lang === 'bn' ? '৮টি স্পেশালাইজড ট্রেড' : '8 Specialized Trades'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {TRADE_LIST.map((trade) => {
                      const IconComp = trade.icon;
                      const isSelected = selectedTradeId === trade.id;

                      return (
                        <div
                          key={trade.id}
                          onClick={() => setSelectedTradeId(trade.id)}
                          className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between text-left min-h-[92px] ${
                            isSelected
                              ? 'border-[#03203D] bg-slate-50 shadow-xs'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-[#03203D] text-white' : 'bg-slate-100 text-slate-600'}`}>
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div>
                              <span className="text-xs font-bold text-[#03203D] block leading-tight">
                                {lang === 'bn' ? trade.nameBn : trade.nameEn}
                              </span>
                              <span className="text-[10px] font-mono text-slate-400 mt-1 block">
                                {trade.category}
                              </span>
                            </div>
                          </div>

                          <div className="mt-2 text-right">
                            <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-[#EB2F33]' : 'text-slate-300'}`}>
                              {isSelected ? '✓ নির্বাচিত' : 'ট্যাপ করুন'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Personal Bio-Data Inputs */}
                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <label className="text-xs sm:text-sm font-bold text-[#03203D] uppercase tracking-wide font-mono block">
                    {lang === 'bn' ? '২. প্রার্থীর ব্যক্তিগত তথ্য *' : '2. Personal Contact Information *'}
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                        {lang === 'bn' ? 'পুরো নাম *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={lang === 'bn' ? 'যেমন: মো. কবির হোসেন' : 'e.g. Md. Kabir Hossain'}
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:border-[#03203D] focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                        {lang === 'bn' ? 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *' : 'Mobile Phone / WhatsApp *'}
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="017XXXXXXXX"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-lg border border-slate-300 text-xs text-[#03203D] font-mono focus:border-[#03203D] focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                        {lang === 'bn' ? 'কাজের অভিজ্ঞতা *' : 'Years of Experience *'}
                      </label>
                      <select
                        value={expYears}
                        onChange={(e) => setExpYears(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-lg border border-slate-300 text-xs text-[#03203D] bg-white focus:border-[#03203D] focus:outline-hidden"
                      >
                        <option value="1-3 Years">{lang === 'bn' ? '১ থেকে ৩ বছর' : '1 to 3 Years'}</option>
                        <option value="3-5 Years">{lang === 'bn' ? '৩ থেকে ৫ বছর' : '3 to 5 Years'}</option>
                        <option value="5-8 Years">{lang === 'bn' ? '৫ থেকে ৮ বছর' : '5 to 8 Years'}</option>
                        <option value="8+ Years">{lang === 'bn' ? '৮+ বছর (বিদেশ ফেরত দক্ষ কারিগর)' : '8+ Years (Overseas Returnee)'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                        {lang === 'bn' ? 'নিজ বিভাগ *' : 'Home Division *'}
                      </label>
                      <select
                        value={division}
                        onChange={(e) => setDivision(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-lg border border-slate-300 text-xs text-[#03203D] bg-white focus:border-[#03203D] focus:outline-hidden"
                      >
                        <option value="Dhaka">{lang === 'bn' ? 'ঢাকা বিভাগ' : 'Dhaka Division'}</option>
                        <option value="Chattogram">{lang === 'bn' ? 'চট্টগ্রাম বিভাগ' : 'Chattogram Division'}</option>
                        <option value="Sylhet">{lang === 'bn' ? 'সিলেট বিভাগ' : 'Sylhet Division'}</option>
                        <option value="Rajshahi">{lang === 'bn' ? 'রাজশাহী বিভাগ' : 'Rajshahi Division'}</option>
                        <option value="Khulna">{lang === 'bn' ? 'খুলনা বিভাগ' : 'Khulna Division'}</option>
                        <option value="Barishal">{lang === 'bn' ? 'বরিশাল বিভাগ' : 'Barishal Division'}</option>
                        <option value="Rangpur">{lang === 'bn' ? 'রংপুর বিভাগ' : 'Rangpur Division'}</option>
                        <option value="Mymensingh">{lang === 'bn' ? 'ময়মনসিংহ বিভাগ' : 'Mymensingh Division'}</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 3. Document Identification (NID / Passport) */}
                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <label className="text-xs sm:text-sm font-bold text-[#03203D] uppercase tracking-wide font-mono block">
                    {lang === 'bn' ? '৩. এনআইডি অথবা পাসপোর্ট নম্বর (যদি থাকে)' : '3. NID or Passport Number (Optional)'}
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder={lang === 'bn' ? 'যেমন: 198426182910 অথবা A08492152' : 'e.g. NID or Passport Number'}
                        value={nidPassport}
                        onChange={(e) => setNidPassport(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-lg border border-slate-300 text-xs text-[#03203D] font-mono focus:border-[#03203D] focus:outline-hidden"
                      />
                    </div>

                    <div 
                      onClick={() => setHasDocPhoto(!hasDocPhoto)}
                      className={`px-4 py-3 rounded-lg border border-dashed flex items-center justify-between cursor-pointer transition-colors ${
                        hasDocPhoto ? 'bg-emerald-50 border-emerald-400 text-emerald-800' : 'bg-slate-50 border-slate-300 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <Camera className="w-4 h-4 text-slate-500" />
                        <span>
                          {hasDocPhoto 
                            ? (lang === 'bn' ? '✓ ডকুমেন্টের ছবি যুক্ত হয়েছে' : '✓ Document Photo Attached')
                            : (lang === 'bn' ? 'ছবি / সার্টিফিকেট আপলোড করুন' : 'Attach Photo or Certificate')}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">WebP/JPEG</span>
                    </div>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="submit"
                    className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>
                      {lang === 'bn' ? 'ট্রেড নিবন্ধন সম্পন্ন করুন ও কোড যাচাই করুন' : 'Submit Bio-data & Verify Mobile Code'}
                    </span>
                  </button>
                  <p className="text-[11px] font-mono text-slate-400 text-center mt-2">
                    {lang === 'bn' ? `মূল্যায়ন কেন্দ্র: ${TRADE_FACILITY_ADDRESS}` : `Facility: ${TRADE_FACILITY_ADDRESS}`}
                  </p>
                </div>

              </form>
            )}

          </div>

        </div>
      )}

      {/* Tab 2: Dhanmondi Bay Slot Scheduler */}
      {activeTab === 'schedule' && <BayScheduler />}

      {/* Tab 3: BMET & Consular Status Tracker */}
      {activeTab === 'status' && <MilestoneTracker />}

    </div>
  );
}
