import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Factory, 
  Truck, 
  Cpu, 
  Scale, 
  Clock, 
  Send, 
  ChevronDown 
} from 'lucide-react';
import DemandOrderModal from '../../components/DemandOrderModal';

export default function Poland() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const trades = [
    {
      title: 'Automotive & Electronics Assembly',
      icon: Cpu,
      items: ['SMT Cleanroom Machine Operators', 'Automotive Wiring Harness Assemblers', 'Quality Assurance Optical Inspectors', 'Electro-Mechanical Assembly Line Workers']
    },
    {
      title: 'Metal Fabrication & CNC Machinery',
      icon: Factory,
      items: ['CNC Milling & Lathe Programmers / Operators', 'Hydraulic Press Brake Technicians', 'Precision Surface Grinders & Deburrers', 'Industrial Spot & Arc Welders']
    },
    {
      title: 'Food Processing & Industrial Packaging',
      icon: ShieldCheck,
      items: ['Automated Sorting & Packaging Operators', 'Cold-Chain Meat & Poultry Handlers', 'Sanitation & Clean-in-Place (CIP) Crews', 'Conveyor Line Sorters & Loaders']
    },
    {
      title: 'E-commerce & High-Bay Warehousing',
      icon: Truck,
      items: ['High-Bay Reach Truck & Forklift Drivers', 'RF Scanner Order Pickers & Packers', 'Inbound Container Unloaders & Palletizers', 'Cross-Docking Logistics Assistants']
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Demand Registration & Voivodeship Prep',
      timing: 'Days 01–07',
      desc: 'Polish employer prepares Voivodeship application with local Labour Office (PUP) labor market test exemption.'
    },
    {
      step: '02',
      title: 'Dhanmondi Technical Screening',
      timing: 'Days 08–20',
      desc: 'Screening of CNC, assembly, and warehouse skills. Video testing portfolios prepared for Polish HR department review.'
    },
    {
      step: '03',
      title: 'Zezwolenie Typ A Issuance',
      timing: 'Days 21–45',
      desc: 'Regional Voivode office in Poland issues the official Type A Work Permit for the selected candidate list.'
    },
    {
      step: '04',
      title: 'National Visa (Type D) & BMET Smart Card',
      timing: 'Days 46–65',
      desc: 'Submission via VFS Global Dhaka / Embassy of Poland protocol, biometric validation, and BMET clearance.'
    },
    {
      step: '05',
      title: 'Deployment & Warsaw Chopin Arrival',
      timing: 'Days 66–75',
      desc: 'Pre-departure Polish climate and labor safety orientation, flight dispatch, and site reception in Warsaw/Wrocław.'
    }
  ];

  const faqs = [
    {
      q: 'How does Keystone Overseas support Polish employers in hiring Bangladeshi workers?',
      a: 'Keystone Overseas provides licensed manpower supply from Bangladesh to Poland under regional Voivodeship Type A Work Permit regulations. We provide pre-screened factory operators, warehouse staff, and CNC technicians with verified trade competencies and zero employer recruitment liability.'
    },
    {
      q: 'What is the processing timeline for a Polish Voivodeship Type A work permit?',
      a: 'Regional Voivodeship processing typically takes 30 to 45 days, followed by 20 to 30 days for consular Type D visa issuance in Dhaka and BMET Smart Card endorsement. Total mobilization time is 60 to 75 days.'
    },
    {
      q: 'What labor standards must Polish employers satisfy?',
      a: 'Employers must comply with Polish National Labor Inspectorate (PIP) regulations, including statutory minimum hourly wages (PLN 28.10+ gross), standard 40-hour workweeks with statutory overtime pay, and employer-assisted accommodation adhering to sanitary norms.'
    },
    {
      q: 'Can Polish employers interview Bangladeshi candidates remotely before permit submission?',
      a: 'Yes. Our Dhanmondi headquarters features dedicated video testing bays where Polish recruitment teams can conduct live Zoom or Teams interviews and review practical technical demonstrations.'
    },
    {
      q: 'Are workers charged any recruitment fees for deployment to Poland?',
      a: 'No. In compliance with the Employer Pays Principle and international RBA 7.0 standards, Bangladeshi candidates mobilized to Poland are not subjected to recruitment fees or debt bondage.'
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  return (
    <div className="min-h-screen bg-white text-[#03203D] font-sans selection:bg-red-100 selection:text-[#EB2F33]">
      <Helmet>
        <title>Hire Bangladeshi Workers for Poland | Licensed Manpower Supply Bangladesh</title>
        <meta 
          name="description" 
          content="Authorized Polish workforce recruitment agency in Bangladesh. Sourcing skilled factory operators, warehouse staff, and CNC technicians with Voivodeship Type A work permits." 
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/poland" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-200 overflow-hidden bg-white">
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#03203D 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-[#03203D] text-xs font-mono font-semibold tracking-wide mb-6">
            <span>🇵🇱 POLAND CORRIDOR</span>
            <span>•</span>
            <span className="text-[#1E40AF]">VOIVODESHIP TYPE A PIPELINE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#03203D] tracking-tight leading-[1.1] font-display">
                Hire Bangladeshi Workers for Poland. <br />
                <span className="text-[#1E40AF]">Licensed Manpower Supply Agency from Bangladesh.</span>
              </h1>

              {/* Exact First 100 Words Grounding */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans max-w-3xl">
                Poland stands as Central Europe's premier industrial and logistics engine, with employers across Warsaw, Katowice, and Wrocław requiring dependable international workforce partners. Keystone Overseas delivers audited manpower supply from Bangladesh to Poland, connecting certified manufacturing operators, warehouse specialists, and metal fabrication technicians with Polish enterprises. Operating strictly under regional Voivodeship Governor-endorsed Type A Work Permit regulations (Zezwolenie Typ A), Keystone provides complete end-to-end recruitment with zero employer liability, biometric vetting, and rapid consular execution through official European diplomatic channels in Dhaka.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-lg hover:shadow-red-500/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Polish Workforce Demand Order</span>
                </button>
                <a
                  href="#trades"
                  className="bg-white hover:bg-slate-50 border-2 border-[#03203D] text-[#03203D] font-bold text-sm px-6 py-3.5 rounded-lg transition-all flex items-center gap-2"
                >
                  <span>In-Demand Trades</span>
                  <ArrowRight className="w-4 h-4 text-[#1E40AF]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#03203D] text-white border border-[#03203D] rounded-2xl p-6 text-xs font-mono space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/15">
                <span className="text-blue-300 font-bold">POLAND WORK PERMIT SPECS</span>
                <span className="text-emerald-300">ZEZWOLENIE TYP A</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Permit Type:</span>
                <span className="text-white font-bold">Voivodeship Type A Work Permit</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Consular Visa:</span>
                <span className="text-white font-bold">National D-Type Schengen Visa (D05/D06)</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Deployment Velocity:</span>
                <span className="text-emerald-300 font-bold">60–75 Calendar Days</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Jurisdiction Authority:</span>
                <span className="text-white font-bold">Regional Voivode / PIP Labor Inspectorate</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Replacement Guarantee:</span>
                <span className="text-white font-bold">90-Day Free Candidate Replacement</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-Demand Trades */}
      <section id="trades" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#1E40AF] uppercase tracking-widest block mb-2">
              POLISH INDUSTRIAL SECTORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Core Trades in Demand Across Poland.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {trades.map((t, idx) => {
              const Icon = t.icon;
              return (
                <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#1E40AF]" />
                    </div>
                    <h3 className="font-bold text-[#03203D] text-base font-display">{t.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {t.items.map((item, iIdx) => (
                      <li key={iIdx} className="text-xs text-slate-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E40AF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Step Process Timeline */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#1E40AF] uppercase tracking-widest block mb-2">
              DEPLOYMENT SLA TIMELINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Poland Workforce Procurement Protocol.
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black font-display text-[#1E40AF]">{s.step}</span>
                    <span className="text-[11px] font-mono font-bold text-[#EB2F33] bg-red-50 border border-red-200 px-2 py-0.5 rounded">{s.timing}</span>
                  </div>
                  <h3 className="font-bold text-[#03203D] text-sm mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-mono font-semibold text-emerald-700">
                  VOIVODESHIP COMPLIANT
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-bold text-[#1E40AF] uppercase tracking-widest block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Polish Employer Recruitment & Legal FAQs.
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all shadow-xs">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50"
                >
                  <span className="font-bold text-[#03203D] text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#1E40AF] transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] mb-4 font-display">
              Mobilize Your Polish Industrial Quota.
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto mb-8 font-sans">
              Connect directly with our Polish corridor desk. We deliver verified candidate dossiers, trade test recordings, and consular scheduling within 4 business hours.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg hover:shadow-red-500/20 transition-all cursor-pointer"
            >
              Submit Polish Demand Order
            </button>
          </div>
        </div>
      </section>

      <DemandOrderModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultCountry="Poland" 
      />
    </div>
  );
}
