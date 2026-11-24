import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  HardHat, 
  ShieldCheck, 
  ChevronRight, 
  Users, 
  CheckCircle2, 
  MapPin, 
  ArrowRight,
  Flame,
  Cpu,
  Zap,
  Truck
} from 'lucide-react';
import { useCandidate } from '../../layouts/CandidateContext';
import { TRADE_FACILITY_ADDRESS } from '../../constants';
import DigitalPassModal from './DigitalPassModal';

interface BayOption {
  id: string;
  code: string;
  nameBn: string;
  nameEn: string;
  descBn: string;
  descEn: string;
  capacityPerDay: number;
  icon: React.ComponentType<{ className?: string }>;
}

const BAY_OPTIONS: BayOption[] = [
  {
    id: 'bay-01',
    code: 'Bay 01 & 02',
    nameBn: 'ওয়েল্ডিং টেস্টিং বে (৬জি / ৩জি পাইপ ও স্ট্রাকচারাল)',
    nameEn: 'Welding Testing Bay (6G/3G Pipe & Structural)',
    descBn: 'লিঙ্কন ইলেকট্রিক ও মিলার টিআইজি / এমআইজি / এসএন্ডডব্লিউ প্র্যাকটিক্যাল টেস্ট স্ট্যান্ড।',
    descEn: 'Lincoln Electric & Miller TIG/MIG/SMAW radiographic test benches.',
    capacityPerDay: 8,
    icon: Flame
  },
  {
    id: 'bay-03',
    code: 'Bay 03',
    nameBn: 'সিএনসি ও লেদ মেকানিক্যাল ল্যাব',
    nameEn: 'CNC & Precision Lathe Lab',
    descBn: 'মাজাক ও হাস সিএনসি টার্নিং ও মিলিং টলারেন্স ভেরিফিকেশন বেঞ্চ।',
    descEn: 'Mazak & Haas CNC turning and milling tolerance verification beds.',
    capacityPerDay: 4,
    icon: Cpu
  },
  {
    id: 'bay-04',
    code: 'Bay 04',
    nameBn: 'ইলেকট্রিক্যাল ও এমইপি সিমুলেশন রিগ',
    nameEn: 'Industrial MEP & Electrical Rig',
    descBn: 'হাই-ভোল্টেজ ওয়্যারিং, এইচভিএসি কন্ট্রোল ও পাইপলাইন প্রেশার টেস্ট রিগ।',
    descEn: 'High-voltage circuitry, HVAC controllers, and pressure testing rigs.',
    capacityPerDay: 6,
    icon: Zap
  },
  {
    id: 'bay-05',
    code: 'Bay 05',
    nameBn: 'হেভি মেশিনারিজ ও ক্রেন সিমুলেটর',
    nameEn: 'Heavy Equipment & Crane Rigging',
    descBn: 'পোতেইন ও লিবহের টাওয়ার ক্রেন, ফর্কলিফ্ট ও হেভি হাইড্রোলিক টেস্ট ল্যাব।',
    descEn: 'Potain/Liebherr tower crane and heavy hydraulic simulation console.',
    capacityPerDay: 6,
    icon: Truck
  }
];

export default function BayScheduler() {
  const { 
    lang, 
    registeredName, 
    registeredPhone, 
    registeredTrade,
    bookingBay,
    setBookingBay,
    bookingDate,
    setBookingDate,
    bookingShift,
    setBookingShift,
    passToken,
    setPassToken,
    setActiveTab
  } = useCandidate();

  const [selectedBayId, setSelectedBayId] = useState('bay-01');
  const [candidateNameInput, setCandidateNameInput] = useState(registeredName || 'Md. Kabir Hossain');
  const [candidatePhoneInput, setCandidatePhoneInput] = useState(registeredPhone || '01711223344');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Generate next 14 available dates (skipping Fridays)
  const availableDates = React.useMemo(() => {
    const dates: { dateStr: string; labelBn: string; labelEn: string; slotsRemaining: number }[] = [];
    const today = new Date();
    let count = 0;
    let offset = 1;

    while (count < 10) {
      const d = new Date(today);
      d.setDate(today.getDate() + offset);
      offset++;

      // 5 is Friday
      if (d.getDay() === 5) continue;

      const dayNamesBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
      const dayNamesEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const monthNamesBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
      const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

      const dStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const labelBn = `${dayNamesBn[d.getDay()]}, ${d.getDate()} ${monthNamesBn[d.getMonth()]}`;
      const labelEn = `${dayNamesEn[d.getDay()]}, ${monthNamesEn[d.getMonth()]} ${d.getDate()}`;
      
      // Deterministic realistic slot availability (between 2 and 5 slots left)
      const slotsRemaining = 2 + ((d.getDate() * 3) % 4);

      dates.push({
        dateStr: dStr,
        labelBn,
        labelEn,
        slotsRemaining
      });
      count++;
    }
    return dates;
  }, []);

  const [selectedDateObj, setSelectedDateObj] = useState(availableDates[0]);
  const [shiftChoice, setShiftChoice] = useState<'morning' | 'afternoon'>('morning');

  const selectedBay = BAY_OPTIONS.find((b) => b.id === selectedBayId) || BAY_OPTIONS[0];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const token = passToken || `KS-DH-${Math.floor(1000 + Math.random() * 9000)}`;
    setPassToken(token);
    setBookingBay(selectedBay.code);
    setBookingDate(lang === 'bn' ? selectedDateObj.labelBn : selectedDateObj.labelEn);
    setBookingShift(shiftChoice === 'morning' ? 'Morning (০৯:৩০ AM - ১২:৩০ PM)' : 'Afternoon (০২:০০ PM - ০৫:০০ PM)');
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Introduction Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-[#03203D] text-xs font-mono font-semibold tracking-wide mb-3">
          <Calendar className="w-4 h-4 text-[#1E40AF]" />
          <span>
            {lang === 'bn' ? 'ধানমন্ডি প্র্যাকটিক্যাল টেস্ট শিডিউলার' : 'Dhanmondi Practical Bay Scheduler'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#03203D] font-display">
          {lang === 'bn' 
            ? 'ট্রেড টেস্টের জন্য আপনার সুবিধাজনক দিন ও শিফট বেছে নিন' 
            : 'Select Your Preferred Trade Assessment Date & Shift'}
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          {lang === 'bn' ? (
            <>
              ধানমন্ডি হেডকোয়ার্টারের প্রতিটি টেস্ট বে-তে প্রতিদিন সীমিত সংখ্যক দক্ষ কারিগরকে প্র্যাকটিক্যাল মূল্যায়নের সুযোগ দেওয়া হয়। আপনার পছন্দের দিনটি বেছে নিয়ে গেট পাস সংগ্রহ করুন।
            </>
          ) : (
            <>
              Each specialized bay at our Dhanmondi testing hub operates under strict daily evaluation quotas to maintain international certification standards. Select a slot to generate your official Bay Entry Pass.
            </>
          )}
        </p>
      </div>

      <form onSubmit={handleConfirmBooking} className="space-y-8">
        
        {/* Step A: Select Bay Facility */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-[#03203D] font-display">
              {lang === 'bn' ? 'ধাপ ১: কারিগরি টেস্ট বে নির্ধারণ' : 'Step 1: Choose Evaluation Bay'}
            </h2>
            <span className="text-xs font-mono text-slate-500">
              {lang === 'bn' ? '৪টি অ্যাক্টিভ বে' : '4 Active Testing Bays'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {BAY_OPTIONS.map((bay) => {
              const IconComp = bay.icon;
              const isSelected = selectedBayId === bay.id;

              return (
                <div
                  key={bay.id}
                  onClick={() => setSelectedBayId(bay.id)}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between text-left ${
                    isSelected
                      ? 'border-[#03203D] bg-slate-50/80 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-[#03203D] text-white' : 'bg-slate-100 text-slate-600'}`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        <span className="font-mono text-xs font-bold text-[#03203D]">
                          {bay.code}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {lang === 'bn' ? `দৈনিক কোটা: ${bay.capacityPerDay} জন` : `Capacity: ${bay.capacityPerDay}/day`}
                      </span>
                    </div>

                    <h3 className="font-bold text-xs sm:text-sm text-[#03203D] leading-snug">
                      {lang === 'bn' ? bay.nameBn : bay.nameEn}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                      {lang === 'bn' ? bay.descBn : bay.descEn}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 flex items-center justify-between text-[11px] font-mono">
                    <span className={isSelected ? 'text-[#EB2F33] font-bold' : 'text-slate-400'}>
                      {isSelected ? (lang === 'bn' ? '✓ নির্বাচিত' : '✓ Selected') : (lang === 'bn' ? 'নির্বাচন করতে ট্যাপ করুন' : 'Tap to select')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step B: Select Available Date & Shift */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-[#03203D] font-display">
            {lang === 'bn' ? 'ধাপ ২: তারিখ ও শিফট নির্বাচন' : 'Step 2: Select Date & Reporting Shift'}
          </h2>

          {/* Date Picker Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {availableDates.map((item) => {
              const isSelected = selectedDateObj.dateStr === item.dateStr;

              return (
                <div
                  key={item.dateStr}
                  onClick={() => setSelectedDateObj(item)}
                  className={`p-3 rounded-xl border-2 transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'border-[#EB2F33] bg-red-50/40 text-[#03203D] font-bold shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                  }`}
                >
                  <span className="text-[11px] font-mono block leading-snug">
                    {lang === 'bn' ? item.labelBn.split(',')[0] : item.labelEn.split(',')[0]}
                  </span>
                  <span className="text-xs font-bold block mt-0.5 text-[#03203D]">
                    {lang === 'bn' ? item.labelBn.split(',')[1] : item.labelEn.split(',')[1]}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded mt-1.5 inline-block">
                    {lang === 'bn' ? `${item.slotsRemaining}টি স্লট খালি` : `${item.slotsRemaining} open slots`}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Shifts Selection */}
          <div className="pt-4 border-t border-slate-100">
            <span className="text-xs font-mono font-bold text-slate-700 uppercase block mb-2">
              {lang === 'bn' ? 'উপস্থিতির সময় বেছে নিন:' : 'Choose Reporting Shift:'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                onClick={() => setShiftChoice('morning')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer flex items-center justify-between ${
                  shiftChoice === 'morning'
                    ? 'border-[#03203D] bg-slate-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#1E40AF]" />
                  <div>
                    <span className="text-xs font-bold text-[#03203D] block">
                      {lang === 'bn' ? 'সকাল শিফট' : 'Morning Shift'}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      ০৯:৩০ AM – ১২:৩০ PM
                    </span>
                  </div>
                </div>
                <span className={`text-xs font-mono font-bold ${shiftChoice === 'morning' ? 'text-[#EB2F33]' : 'text-slate-400'}`}>
                  {shiftChoice === 'morning' ? '✓' : ''}
                </span>
              </div>

              <div
                onClick={() => setShiftChoice('afternoon')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer flex items-center justify-between ${
                  shiftChoice === 'afternoon'
                    ? 'border-[#03203D] bg-slate-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#1E40AF]" />
                  <div>
                    <span className="text-xs font-bold text-[#03203D] block">
                      {lang === 'bn' ? 'দুপুর শিফট' : 'Afternoon Shift'}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      ০২:০০ PM – ০৫:০০ PM
                    </span>
                  </div>
                </div>
                <span className={`text-xs font-mono font-bold ${shiftChoice === 'afternoon' ? 'text-[#EB2F33]' : 'text-slate-400'}`}>
                  {shiftChoice === 'afternoon' ? '✓' : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Step C: Candidate Contact Details & Action */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-[#03203D] font-display">
            {lang === 'bn' ? 'ধাপ ৩: প্রার্থীর তথ্য ও পাস নিশ্চিতকরণ' : 'Step 3: Candidate Verification'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                {lang === 'bn' ? 'প্রার্থীর পুরো নাম *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={candidateNameInput}
                onChange={(e) => setCandidateNameInput(e.target.value)}
                placeholder="e.g. Md. Kabir Hossain"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:border-[#03203D] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                {lang === 'bn' ? 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *' : 'Mobile / WhatsApp Number *'}
              </label>
              <input
                type="tel"
                required
                value={candidatePhoneInput}
                onChange={(e) => setCandidatePhoneInput(e.target.value)}
                placeholder="017XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-[#03203D] font-mono focus:border-[#03203D] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#EB2F33] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#03203D]">{lang === 'bn' ? 'সেন্টারের ঠিকানা:' : 'Testing Facility Address:'}</strong> {TRADE_FACILITY_ADDRESS}
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>
              {lang === 'bn' ? 'স্লট নিশ্চিত করুন ও ডিজিটাল পাস সংগ্রহ করুন' : 'Confirm Bay Slot & Generate Entry Pass'}
            </span>
          </button>
        </div>

      </form>

      {/* Render Entry Pass Modal */}
      <DigitalPassModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        candidateName={candidateNameInput}
        phone={candidatePhoneInput}
        trade={registeredTrade || selectedBay.nameBn.split('(')[0].trim()}
        bay={selectedBay.code}
        date={lang === 'bn' ? selectedDateObj.labelBn : selectedDateObj.labelEn}
        shift={shiftChoice === 'morning' ? (lang === 'bn' ? 'সকাল ০৯:৩০ AM' : 'Morning 09:30 AM') : (lang === 'bn' ? 'দুপুর ০২:০০ PM' : 'Afternoon 02:00 PM')}
        token={passToken || 'KS-DH-8492'}
      />
    </div>
  );
}
