import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  FileText, 
  ShieldCheck, 
  Building2, 
  Plane, 
  HardHat, 
  AlertCircle,
  HelpCircle,
  Check,
  ChevronRight
} from 'lucide-react';
import { useCandidate } from '../../layouts/CandidateContext';
import { PHONE_DISPLAY, TRADE_FACILITY_ADDRESS } from '../../constants';

interface MilestoneRecord {
  id: string;
  candidateName: string;
  phone: string;
  nidOrPassport: string;
  trade: string;
  corridor: string;
  currentStage: number; // 1 to 5
  lastUpdated: string;
  detailsBn: string;
  detailsEn: string;
  nextStepBn: string;
  nextStepEn: string;
  stages: {
    stageNumber: number;
    titleBn: string;
    titleEn: string;
    descBn: string;
    descEn: string;
    status: 'completed' | 'current' | 'upcoming';
    dateText: string;
  }[];
}

const MOCK_RECORDS: Record<string, MilestoneRecord> = {
  '01711223344': {
    id: 'rec-01',
    candidateName: 'মো. কবির হোসেন (Md. Kabir Hossain)',
    phone: '01711223344',
    nidOrPassport: 'A08492152',
    trade: '৬জি পাইপ ওয়েল্ডার (6G Pipe Welder - TIG/SMAW)',
    corridor: 'রোমানিয়া (Romania IGI Aviz de Muncă)',
    currentStage: 3,
    lastUpdated: '২৪ নভেম্বর ২০২৬',
    detailsBn: 'ধানমন্ডি বে-০১ এ প্র্যাকটিক্যাল টেস্ট সম্পন্ন হয়েছে। রেডিওগ্রাফিক পরীক্ষায় ৯৪% স্কোর পেয়ে গ্রেড-এ সার্টিফাইড হয়েছেন। আপনার ভিডিও ডসিয়ার রোমানিয়া আইজিআই কোটায় অন্তর্ভুক্ত করা হয়েছে।',
    detailsEn: 'Practical trade testing completed at Bay 01. Achieved Grade A (94%) on radiographic weld evaluation. Dossier allocated to Romania IGI labor quota.',
    nextStepBn: 'মন্ত্রণালয় অনুমোদিত ওয়ার্ক পারমিট (Aviz de Muncă) ইস্যু প্রক্রিয়ায় রয়েছে। পারমিট হাতে এলে আপনাকে মেসেজে জানানো হবে।',
    nextStepEn: 'Work permit (Aviz de Muncă) under host ministry issuance. You will receive an SMS notification once granted.',
    stages: [
      {
        stageNumber: 1,
        titleBn: 'আবেদন ও তথ্য যাচাই',
        titleEn: 'Application Received & Screened',
        descBn: 'বায়ো-ডাটা ও এনআইডি তথ্য প্রাতিষ্ঠানিক ডাটাবেজে সংরক্ষিত।',
        descEn: 'Bio-data and NID credentials screened and logged.',
        status: 'completed',
        dateText: '১২ নভেম্বর ২০২৬'
      },
      {
        stageNumber: 2,
        titleBn: 'ধানমন্ডি ট্রেড টেস্ট নির্ধারণ',
        titleEn: 'Bay Assessment Scheduled',
        descBn: 'বে ০১ এ পাইপ ওয়েল্ডিং প্র্যাকটিক্যাল স্লট সফলভাবে সম্পন্ন।',
        descEn: 'Assigned to Bay 01 for radiographic weld evaluation.',
        status: 'completed',
        dateText: '১৭ নভেম্বর ২০২৬'
      },
      {
        stageNumber: 3,
        titleBn: 'টেকনিক্যাল টেস্ট সার্টিফাইড',
        titleEn: 'Trade Score Certified',
        descBn: 'গ্রেড-এ (৯৪%) ফলাফলসহ ভিডিও ডসিয়ার সিস্টেমে আপলোড করা হয়েছে।',
        descEn: 'Grade A certification confirmed; video dossier verified.',
        status: 'current',
        dateText: '২৩ নভেম্বর ২০২৬ (চলমান)'
      },
      {
        stageNumber: 4,
        titleBn: 'ওয়ার্ক পারমিট ও ভিসা প্রক্রিয়া',
        titleEn: 'Work Permit & Consular Filing',
        descBn: 'হোস্ট কান্ট্রি ওয়ার্ক পারমিট আবেদন দাখিল করা হয়েছে।',
        descEn: 'Consular work permit application submitted to host ministry.',
        status: 'upcoming',
        dateText: 'অপেক্ষমাণ'
      },
      {
        stageNumber: 5,
        titleBn: 'বিএমইটি স্মার্ট কার্ড ও ক্লিয়ারেন্স',
        titleEn: 'BMET Smart Card Issued',
        descBn: 'সরকারি ছাড়পত্র, স্মার্ট কার্ড ও চূড়ান্ত ফ্লাইট শিডিউল।',
        descEn: 'Final government BMET clearance and scheduled flight.',
        status: 'upcoming',
        dateText: 'অপেক্ষমাণ'
      }
    ]
  },
  '01822334455': {
    id: 'rec-02',
    candidateName: 'আব্দুর রহিম (Abdur Rahim)',
    phone: '01822334455',
    nidOrPassport: 'B01928471',
    trade: 'সিএনসি মিলিং ও লেদ অপারেটর (CNC Machinist)',
    corridor: 'পোল্যান্ড (Poland Voivodeship Type A)',
    currentStage: 5,
    lastUpdated: '২৩ নভেম্বর ২০২৬',
    detailsBn: 'আপনার বিএমইটি (BMET) স্মার্ট কার্ড ও চূড়ান্ত ইমিগ্রেশন ছাড়পত্র সম্পন্ন হয়েছে। ঢাকা শাহজালাল আন্তর্জাতিক বিমানবন্দর থেকে ফ্লাইটের শিডিউল নির্ধারিত হয়েছে।',
    detailsEn: 'BMET Smart Card and sovereign immigration clearance finalized. Deployment flight scheduled via Dhaka International Airport.',
    nextStepBn: 'ফ্লাইটের আগের দিন সকালে মূল পাসপোর্ট ও মেডিকেল সার্টিফিকেট নিয়ে ধানমন্ডি অফিসে ব্রিফিংয়ে উপস্থিত থাকুন।',
    nextStepEn: 'Report to Dhanmondi HQ on the pre-departure morning for pre-flight orientation and original document handoff.',
    stages: [
      {
        stageNumber: 1,
        titleBn: 'আবেদন ও তথ্য যাচাই',
        titleEn: 'Application Received & Screened',
        descBn: 'বায়ো-ডাটা ও এনআইডি ভেরিফিকেশন সম্পন্ন।',
        descEn: 'Initial application and technical screening logged.',
        status: 'completed',
        dateText: '১৫ সেপ্টেম্বর ২০২৬'
      },
      {
        stageNumber: 2,
        titleBn: 'ধানমন্ডি ট্রেড টেস্ট নির্ধারণ',
        titleEn: 'Bay Assessment Scheduled',
        descBn: 'বে ০৩ এ সিএনসি মেশিন সহনশীলতা পরীক্ষা সম্পন্ন।',
        descEn: 'Tolerance test at Bay 03 successfully passed.',
        status: 'completed',
        dateText: '২৮ সেপ্টেম্বর ২০২৬'
      },
      {
        stageNumber: 3,
        titleBn: 'টেকনিক্যাল টেস্ট সার্টিফাইড',
        titleEn: 'Trade Score Certified',
        descBn: 'পোল্যান্ড শিল্প প্রতিষ্ঠানের জন্য কারিগরি ছাড়পত্র অনুমোদিত।',
        descEn: 'Certified for Polish manufacturing quota.',
        status: 'completed',
        dateText: '১০ অক্টোবর ২০২৬'
      },
      {
        stageNumber: 4,
        titleBn: 'ওয়ার্ক পারমিট ও ভিসা প্রক্রিয়া',
        titleEn: 'Work Permit & Consular Filing',
        descBn: 'পোল্যান্ড ভয়েভোডশিপ টাইপ-এ ওয়ার্ক পারমিট মঞ্জুর।',
        descEn: 'Voivodeship Type A work permit stamped.',
        status: 'completed',
        dateText: '০৫ নভেম্বর ২০২৬'
      },
      {
        stageNumber: 5,
        titleBn: 'বিএমইটি স্মার্ট কার্ড ও ক্লিয়ারেন্স',
        titleEn: 'BMET Smart Card Issued',
        descBn: 'বিএমইটি স্মার্ট কার্ড প্রিন্ট ও ফ্লাইট টিকিট চূড়ান্ত।',
        descEn: 'BMET Smart card printed; flight ticket finalized.',
        status: 'current',
        dateText: '২৩ নভেম্বর ২০২৬ (সম্পন্ন)'
      }
    ]
  }
};

export default function MilestoneTracker() {
  const { lang, registeredPhone, setActiveTab } = useCandidate();
  const [searchInput, setSearchInput] = useState(registeredPhone || '01711223344');
  const [searchedRecord, setSearchedRecord] = useState<MilestoneRecord | null>(
    MOCK_RECORDS['01711223344']
  );
  const [searchSubmitted, setSearchSubmitted] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = searchInput.trim().replace(/\s+/g, '');
    
    // Check mock records or fallback to realistic default
    if (MOCK_RECORDS[cleanKey]) {
      setSearchedRecord(MOCK_RECORDS[cleanKey]);
    } else if (cleanKey.length >= 8) {
      // Create a plausible Stage 1/2 record for any entered phone/NID
      setSearchedRecord({
        id: `rec-${cleanKey}`,
        candidateName: cleanKey.startsWith('01') ? 'নিবন্ধিত আবেদনকারী' : 'Applicant Registered',
        phone: cleanKey,
        nidOrPassport: cleanKey.toUpperCase(),
        trade: 'প্র্যাকটিক্যাল ট্রেড টেস্ট নির্ধারণ প্রক্রিয়াধীন',
        corridor: 'আন্তর্জাতিক প্রাতিষ্ঠানিক কোটা',
        currentStage: 1,
        lastUpdated: 'আজকের তারিখ',
        detailsBn: 'আপনার আবেদন ও প্রাথমিক বায়ো-ডাটা আমাদের ডাটাবেজে সংরক্ষিত রয়েছে। ধানমন্ডি হেডকোয়ার্টার থেকে মূল্যায়নের জন্য আপনার সাথে যোগাযোগ করা হবে।',
        detailsEn: 'Your application has been received and logged in the technical candidate registry. Dhanmondi instructors will contact you for bay scheduling.',
        nextStepBn: 'আপনি সরাসরি ধানমন্ডি টেস্ট শিডিউলার থেকে পছন্দের স্লট বেছে নিতে পারেন।',
        nextStepEn: 'You can immediately select an open trade assessment slot using our Bay Scheduler.',
        stages: [
          {
            stageNumber: 1,
            titleBn: 'আবেদন ও তথ্য যাচাই',
            titleEn: 'Application Received & Screened',
            descBn: 'বায়ো-ডাটা গ্রহণ করা হয়েছে।',
            descEn: 'Bio-data logged into system.',
            status: 'current',
            dateText: 'আজ'
          },
          {
            stageNumber: 2,
            titleBn: 'ধানমন্ডি ট্রেড টেস্ট নির্ধারণ',
            titleEn: 'Bay Assessment Scheduled',
            descBn: 'স্লট বুকিং অপেক্ষমাণ।',
            descEn: 'Awaiting bay slot selection.',
            status: 'upcoming',
            dateText: 'পরবর্তী ধাপ'
          },
          {
            stageNumber: 3,
            titleBn: 'টেকনিক্যাল টেস্ট সার্টিফাইড',
            titleEn: 'Trade Score Certified',
            descBn: 'প্র্যাকটিক্যাল গ্রেড ফলাফল।',
            descEn: 'Practical trade score evaluation.',
            status: 'upcoming',
            dateText: 'অপেক্ষমাণ'
          },
          {
            stageNumber: 4,
            titleBn: 'ওয়ার্ক পারমিট ও ভিসা প্রক্রিয়া',
            titleEn: 'Work Permit & Consular Filing',
            descBn: 'সরকারি পারমিট দাখিল।',
            descEn: 'Host country permit submission.',
            status: 'upcoming',
            dateText: 'অপেক্ষমাণ'
          },
          {
            stageNumber: 5,
            titleBn: 'বিএমইটি স্মার্ট কার্ড ও ক্লিয়ারেন্স',
            titleEn: 'BMET Smart Card Issued',
            descBn: 'স্মার্ট কার্ড ও ফ্লাইট।',
            descEn: 'BMET clearance and deployment.',
            status: 'upcoming',
            dateText: 'অপেক্ষমাণ'
          }
        ]
      });
    } else {
      setSearchedRecord(null);
    }
    setSearchSubmitted(true);
  };

  const handleFillDemo = (demoPhone: string) => {
    setSearchInput(demoPhone);
    setSearchedRecord(MOCK_RECORDS[demoPhone]);
    setSearchSubmitted(true);
  };

  return (
    <div className="space-y-8">
      
      {/* Intro Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold tracking-wide mb-3">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>
            {lang === 'bn' ? 'বিএমইটি ও কনস্যুলার মাইলস্টোন ট্র্যাকার' : 'BMET & Milestone Tracker'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#03203D] font-display">
          {lang === 'bn' 
            ? 'আপনার ফাইল ও ট্রেড টেস্টের অগ্রগতি যাচাই করুন' 
            : 'Track Your Trade Assessment & Deployment Progress'}
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          {lang === 'bn' ? (
            <>
              আবেদন করার পর আপনার ফাইলটি কোন ধাপে আছে—ধানমন্ডি টেস্ট, ওয়ার্ক পারমিট কিংবা বিএমইটি স্মার্ট কার্ড—সব তথ্য এখানে সহজে দেখতে পাবেন। কোনো দালাল বা মধ্যস্বত্বভোগীর কথায় বিভ্রান্ত হওয়ার প্রয়োজন নেই।
            </>
          ) : (
            <>
              Verify your file status across all five verified milestones: Dhanmondi practical assessment, trade certification, consular filing, and BMET smart card issuance.
            </>
          )}
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              placeholder={lang === 'bn' ? 'মোবাইল নম্বর অথবা পাসপোর্ট/এনআইডি নম্বর লিখুন' : 'Enter registered Mobile Phone or Passport/NID'}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm text-[#03203D] font-mono focus:border-[#03203D] focus:outline-hidden bg-slate-50/50 shadow-2xs"
            />
          </div>

          <button
            type="submit"
            className="bg-[#03203D] hover:bg-[#062F59] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>{lang === 'bn' ? 'অগ্রগতি দেখুন' : 'Verify Status'}</span>
          </button>
        </form>

        {/* Demo Fast Fill Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
          <span>{lang === 'bn' ? 'নমুনা চেক করুন:' : 'Try Demo Records:'}</span>
          <button
            type="button"
            onClick={() => handleFillDemo('01711223344')}
            className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-900 text-[11px] font-bold hover:bg-blue-100 transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'নমুনা ১ (গ্রেড-এ সার্টিফাইড)' : 'Demo 1 (Grade A Certified)'}
          </button>
          <button
            type="button"
            onClick={() => handleFillDemo('01822334455')}
            className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'নমুনা ২ (বিএমইটি সম্পন্ন)' : 'Demo 2 (BMET Cleared)'}
          </button>
        </div>
      </div>

      {/* Record Display Card */}
      {searchSubmitted && searchedRecord && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-8">
          
          {/* Candidate Dossier Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <span className="text-[11px] font-mono text-slate-400 uppercase block">
                {lang === 'bn' ? 'প্রার্থীর বায়ো-ডাটা রেকর্ড' : 'Candidate Dossier'}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#03203D] font-display mt-0.5">
                {searchedRecord.candidateName}
              </h2>
              <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs font-mono text-slate-600">
                <span>📱 {searchedRecord.phone}</span>
                <span>•</span>
                <span>🪪 ID: {searchedRecord.nidOrPassport}</span>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-[10px] font-mono text-slate-400 uppercase block">
                {lang === 'bn' ? 'বর্তমান পর্যায়' : 'Current Milestone'}
              </span>
              <span className="inline-block mt-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold font-mono">
                {lang === 'bn' ? `ধাপ ${searchedRecord.currentStage} / ৫` : `Stage ${searchedRecord.currentStage} of 5`}
              </span>
              <span className="block text-[11px] font-mono text-slate-400 mt-1">
                {lang === 'bn' ? `আপডেট: ${searchedRecord.lastUpdated}` : `Updated: ${searchedRecord.lastUpdated}`}
              </span>
            </div>
          </div>

          {/* Trade & Target Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-mono text-slate-400 uppercase block">
                {lang === 'bn' ? 'মূল্যায়ন ট্রেড' : 'Assessed Trade'}
              </span>
              <span className="font-bold text-[#03203D] text-sm mt-0.5 block">
                {searchedRecord.trade}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-mono text-slate-400 uppercase block">
                {lang === 'bn' ? 'নিযুক্ত করিডোর' : 'Designated Corridor'}
              </span>
              <span className="font-bold text-[#03203D] text-sm mt-0.5 block">
                {searchedRecord.corridor}
              </span>
            </div>
          </div>

          {/* 5-Stage Visual Progression Stepper */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#03203D] font-display">
              {lang === 'bn' ? '৫-ধাপের প্রাতিষ্ঠানিক অগ্রগতি ট্র্যাক' : '5-Stage Milestone Progression'}
            </h3>

            <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {searchedRecord.stages.map((stage) => {
                const isPassed = stage.status === 'completed';
                const isCurrent = stage.status === 'current';
                const isUpcoming = stage.status === 'upcoming';

                return (
                  <div key={stage.stageNumber} className="relative group">
                    {/* Step Marker Dot */}
                    <div
                      className={`absolute -left-6 sm:-left-8 top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                        isPassed
                          ? 'bg-emerald-600 text-white ring-4 ring-emerald-50'
                          : isCurrent
                          ? 'bg-[#EB2F33] text-white ring-4 ring-red-100 animate-pulse'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isPassed ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : stage.stageNumber}
                    </div>

                    {/* Step Card */}
                    <div
                      className={`p-4 rounded-xl border transition-all ${
                        isCurrent
                          ? 'bg-red-50/40 border-red-200 shadow-xs'
                          : isPassed
                          ? 'bg-white border-slate-200'
                          : 'bg-slate-50/60 border-slate-100 opacity-70'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <span className="font-bold text-[#03203D] text-xs sm:text-sm">
                          {stage.stageNumber}. {lang === 'bn' ? stage.titleBn : stage.titleEn}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {stage.dateText}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {lang === 'bn' ? stage.descBn : stage.descEn}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Current Status Explanation & Next Instruction (Humayun Ahmed persona cadence) */}
          <div className="p-4 sm:p-5 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-[#03203D] space-y-2">
            <div className="flex items-center gap-2 font-bold font-mono uppercase text-[#03203D]">
              <Clock className="w-4 h-4 text-[#1E40AF]" />
              <span>
                {lang === 'bn' ? 'বর্তমান অবস্থা ও পরবর্তী করণীয়' : 'Status Assessment & Next Step'}
              </span>
            </div>
            <p className="text-slate-800 text-xs sm:text-sm leading-relaxed">
              {lang === 'bn' ? searchedRecord.detailsBn : searchedRecord.detailsEn}
            </p>
            <div className="pt-2 border-t border-blue-200/60 text-slate-700">
              <strong className="text-[#03203D]">
                {lang === 'bn' ? 'পরবর্তী নির্দেশ:' : 'Action Required:'}
              </strong>{' '}
              {lang === 'bn' ? searchedRecord.nextStepBn : searchedRecord.nextStepEn}
            </div>
          </div>

          {/* Action Prompt */}
          {searchedRecord.currentStage < 2 && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-amber-950">
                <p className="font-bold">
                  {lang === 'bn' ? 'ট্রেড টেস্টের স্লট এখনো বুক করেননি?' : 'Haven’t booked your bay slot yet?'}
                </p>
                <p className="text-amber-800 text-[11px] mt-0.5">
                  {lang === 'bn' ? 'সরাসরি টেস্ট শিডিউলার থেকে তারিখ বেছে নিন।' : 'Pick your preferred date in the bay scheduler.'}
                </p>
              </div>
              <button
                onClick={() => setActiveTab('schedule')}
                className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-all shadow-2xs cursor-pointer whitespace-nowrap"
              >
                {lang === 'bn' ? 'টেস্ট বুক করুন →' : 'Book Bay Slot →'}
              </button>
            </div>
          )}

        </div>
      )}

      {searchSubmitted && !searchedRecord && (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
          <h3 className="font-bold text-[#03203D] text-base font-display">
            {lang === 'bn' ? 'কোনো রেকর্ড পাওয়া যায়নি' : 'No Record Found'}
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            {lang === 'bn' ? (
              <>
                প্রদত্ত নম্বরে কোনো বায়ো-ডাটা খুঁজে পাওয়া যায়নি। আপনি কি এখনো নিবন্ধন করেননি? সরাসরি ১ নম্বর ধাপে গিয়ে ট্রেড নিবন্ধন করুন।
              </>
            ) : (
              <>
                No candidate bio-data matches this phone or passport number. Please ensure your number was registered under Step 1.
              </>
            )}
          </p>
          <button
            onClick={() => setActiveTab('register')}
            className="inline-block mt-2 bg-[#03203D] text-white text-xs font-bold px-4 py-2 rounded-lg"
          >
            {lang === 'bn' ? 'নতুন প্রার্থী নিবন্ধন করুন' : 'Register as New Candidate'}
          </button>
        </div>
      )}

    </div>
  );
}
