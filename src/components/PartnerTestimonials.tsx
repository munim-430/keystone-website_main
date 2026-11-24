import React from 'react';
import { Quote, Star, CheckCircle2, ShieldCheck, ArrowRight, Building } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  corridor: string;
  flag: string;
  metrics: { label: string; value: string }[];
  verifiedProject: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Keystone Overseas mobilized 140 certified 6G pipe welders for Bucharest Metro Lot 2 within 42 days. Every weld underwent radiographic X-ray inspection on site with a 100% zero-defect pass rate. Their Dhanmondi technical testing documentation saved us months of consular friction.",
    author: "Ing. Andrei Popescu",
    role: "Project Technical Director",
    company: "Bucharest Infrastructure Consortia",
    corridor: "Romania (EU)",
    flag: "🇷🇴",
    verifiedProject: "Bucharest Metro Line M6 Infrastructure Lot",
    metrics: [
      { label: "Tradespeople Mobilized", value: "140 Welders" },
      { label: "Deployment Velocity", value: "42 Days" },
      { label: "Radiographic Pass", value: "100% Grade A" }
    ]
  },
  {
    quote: "Sourcing 85 high-reach reach truck operators and CNC lathe machinists from Dhaka seemed complex until we partnered with Keystone Overseas. They handled Voivodeship Type A biometric permits and airport dispatch under strict employer-pays compliance. Zero attrition over 12 months.",
    author: "Marek Wiśniewski",
    role: "VP of Supply Chain Operations",
    company: "Katowice Logistics & Automation Sp. z o.o.",
    corridor: "Poland (EU Schengen)",
    flag: "🇵🇱",
    verifiedProject: "Silesian Automated Fulfillment & Parts Hub",
    metrics: [
      { label: "Specialists Deployed", value: "85 Technicians" },
      { label: "Permit Clearance", value: "Voivodeship Type A" },
      { label: "12-Month Retention", value: "100% Zero Churn" }
    ]
  },
  {
    quote: "For our pre-cast viaduct construction in Milan, we required formwork carpenters capable of reading European structural drawings. Keystone's video candidate portfolios and trade-test recordings let us audit candidates remotely. The mobilization was strictly on schedule.",
    author: "Dott. Matteo Rossi",
    role: "Chief Procurement Officer",
    company: "Milano Costruzioni & Pre-Cast SpA",
    corridor: "Italy (EU Schengen)",
    flag: "🇮🇹",
    verifiedProject: "Lombardy High-Speed Rail Viaduct Framework",
    metrics: [
      { label: "Carpenters Mobilized", value: "60 Specialists" },
      { label: "Decreto Flussi Quota", value: "100% Attested" },
      { label: "On-Site Arrival", value: "Day 44" }
    ]
  }
];

export default function PartnerTestimonials() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-[#03203D] text-xs font-mono font-semibold tracking-wide shadow-2xs mb-3">
            <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
            <span>VERIFIED EUROPEAN & GCC CLIENT TESTIMONIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] tracking-tight font-display">
            Institutional Feedback from Foreign Project Directors.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Read verified case studies from general contractors and industrial employers who mobilize their trade-tested workforce through Keystone Overseas.
          </p>
        </div>

        {/* 3-Column Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header row with Flag & Project */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{t.flag}</span>
                    <span className="text-xs font-bold text-[#03203D] font-display">{t.corridor}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                    VERIFIED EMPLOYER
                  </span>
                </div>

                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-3 text-amber-500">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>

                {/* Quantitative Metrics Box */}
                <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 mb-6 grid grid-cols-3 gap-2 text-center font-mono">
                  {t.metrics.map((m, mIdx) => (
                    <div key={mIdx}>
                      <div className="text-xs font-extrabold text-[#03203D]">{m.value}</div>
                      <div className="text-[9px] text-slate-500 uppercase mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Author & Enterprise Metadata */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs text-[#03203D] font-display">{t.author}</h3>
                  <p className="text-[11px] text-slate-500">{t.role}</p>
                  <p className="text-[11px] font-semibold text-[#1E40AF] mt-0.5">{t.company}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[#03203D]">
                  <Quote className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
