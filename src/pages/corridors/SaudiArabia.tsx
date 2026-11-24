import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  HardHat, 
  Cpu, 
  Truck, 
  Building2, 
  Scale, 
  Clock, 
  Send, 
  ChevronDown 
} from 'lucide-react';
import { 
  BRAND_NAME, 
  PHONE_DISPLAY, 
  B2B_EMAIL, 
  OFFICE_ADDRESS 
} from '../../constants';
import DemandOrderModal from '../../components/DemandOrderModal';

export default function SaudiArabia() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const trades = [
    {
      title: 'Giga-Project Civil & Structural',
      icon: HardHat,
      items: ['Formwork & Shuttering Carpenters', 'High-Tensile Steel Fixers & Rebar Fabricators', 'Concrete Batching Plant & Pump Operators', 'Land Surveyors & Scaffolding Supervisors']
    },
    {
      title: 'MEP, Electrical & HVAC Engineering',
      icon: Cpu,
      items: ['Industrial High-Voltage Cable Jointers & Electricians', 'Commercial HVAC Duct Fabricators & Techs', 'Firefighting System Installers & Plumbers', 'Substation & Panel Wiring Technicians']
    },
    {
      title: 'Heavy Plant & Transport Fleet',
      icon: Truck,
      items: ['Caterpillar / Komatsu Excavator & Dozer Operators', 'Tower & Rough-Terrain Crane Operators', 'Transit Concrete Mixer & Heavy Trailer Drivers', 'Heavy Diesel Mechanics & Hydraulic Techs']
    },
    {
      title: 'Camps, Catering & Facility Management',
      icon: Building2,
      items: ['Mega-Camp Facility Operations Managers', 'Executive & Mass-Catering Chefs / Stewards', 'Industrial Cleaning & Waste Management Teams', 'Safety Officers (OSHA / IOSH Certified)']
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Qiwa / Musaned Electronic Demand',
      timing: 'Days 01–05',
      desc: 'Saudi contractor generates digital demand order on the Ministry of Human Resources Qiwa portal and initiates Musaned quota.'
    },
    {
      step: '02',
      title: 'Dhanmondi High-Capacity Skill Vetting',
      timing: 'Days 06–15',
      desc: 'Batch testing of MEP, steel fixing, and heavy machinery operators. Video dossiers submitted for contractor engineering review.'
    },
    {
      step: '03',
      title: 'GAMCA Medical & Biometric Wafid',
      timing: 'Days 16–25',
      desc: 'Certified medical testing through authorized GAMCA centers in Dhaka and biometric registration via Saudi Tasheer / VFS centers.'
    },
    {
      step: '04',
      title: 'Electronic Visa Stamping & BMET Smart Card',
      timing: 'Days 26–33',
      desc: 'Electronic visa clearance via MOFA KSA, contract attestation, and Government of Bangladesh BMET clearance card.'
    },
    {
      step: '05',
      title: 'Batch Air Mobilization to Riyadh / Jeddah / NEOM',
      timing: 'Days 34–40',
      desc: 'Charter or group scheduled flights, airport handling at RUH/JED/NEOM Bay, and on-site camp integration.'
    }
  ];

  const faqs = [
    {
      q: 'How does Keystone Overseas coordinate with the Saudi Qiwa and Musaned portals?',
      a: 'We are directly integrated with the Saudi Ministry of Human Resources and Social Development digital infrastructure. Demands generated on Qiwa or Musaned are matched in real-time with verified candidate pools in Dhaka, enabling rapid electronic contract execution.'
    },
    {
      q: 'What is the mobilization SLA for large batch requirements (100–500 workers)?',
      a: 'For giga-project batch deployments of 100 to 500 personnel, our average mobilization timeframe is 30 to 40 calendar days from demand letter approval to airport arrival in Riyadh, Jeddah, or NEOM Bay.'
    },
    {
      q: 'How does Keystone Overseas guarantee trade competency for Saudi mega-projects?',
      a: 'Candidates undergo practical trade benchmarking at our Dhanmondi Technical Screening Facility. Welders, electricians, and heavy machinery operators are evaluated against Saudi Aramco / SEC / Royal Commission project standards.'
    },
    {
      q: 'What medical certifications are provided before deployment?',
      a: '100% of mobilized personnel complete pre-departure medical fitness screening through GAMCA-authorized medical centers in Dhaka under the Gulf Health Council Wafid electronic system.'
    },
    {
      q: 'Does Keystone Overseas comply with international ethical recruitment guidelines for KSA?',
      a: 'Yes. We strictly adhere to the Employer Pays Principle and international RBA 7.0 standards, eliminating recruitment charges for workers and ensuring total audit transparency for international consortiums.'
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
    <div className="min-h-screen bg-[#03203D] text-slate-100 font-sans selection:bg-[#639CC5]/30 selection:text-white">
      <Helmet>
        <title>Manpower Supply to Saudi Arabia from Bangladesh | Licensed RL Agency KSA</title>
        <meta 
          name="description" 
          content="High-capacity manpower supply from Bangladesh to Saudi Arabia for Vision 2030 giga-projects. Mobilizing MEP, heavy civil, and facility crews via Qiwa & Musaned." 
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/saudi-arabia" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-[#639CC5]/20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.04] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#639CC5 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#011427] border border-[#639CC5]/30 text-[#639CC5] text-xs font-mono font-semibold tracking-wide mb-6">
            <span>🇸🇦 SAUDI ARABIA CORRIDOR</span>
            <span>•</span>
            <span>VISION 2030 GIGA-PROJECT PIPELINE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-display">
                Manpower Supply to Saudi Arabia from Bangladesh. <br />
                <span className="text-[#639CC5]">Licensed RL Recruitment Agency for KSA Giga-Projects.</span>
              </h1>

              {/* Exact First 100 Words Grounding */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-3xl">
                Saudi Arabia's Vision 2030 giga-projects demand unprecedented volumes of certified, disciplined, and immediately mobilizable technical labor. Keystone Overseas is a premier licensed recruitment agency in Bangladesh supplying heavy construction, MEP engineering, industrial fabrication, and facility management personnel to tier-1 contractors across Riyadh, NEOM, Jeddah, and the Eastern Province. Leveraging complete integration with the Saudi Ministry of Human Resources' Qiwa and Musaned platforms, we manage high-capacity batch deployments with verified trade test video dossiers and strict GAMCA medical standards.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-xl hover:shadow-red-900/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request KSA Mega-Project Manpower Proposal</span>
                </button>
                <a
                  href="#trades"
                  className="bg-[#011427] hover:bg-[#639CC5]/10 border border-[#639CC5]/40 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-all flex items-center gap-2"
                >
                  <span>In-Demand Trades</span>
                  <ArrowRight className="w-4 h-4 text-[#639CC5]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#011427] border border-[#639CC5]/30 rounded-2xl p-6 text-xs font-mono space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#639CC5]/20">
                <span className="text-[#639CC5] font-bold">KSA CORRIDOR ARCHITECTURE</span>
                <span className="text-emerald-400">QIWA INTEGRATED</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Labor Platforms:</span>
                <span className="text-white font-bold">Qiwa & Musaned Direct Integration</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Medical Screening:</span>
                <span className="text-white font-bold">GAMCA Wafid Certified Centers</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Batch Mobilization SLA:</span>
                <span className="text-emerald-400 font-bold">30–40 Calendar Days</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Scale Capacity:</span>
                <span className="text-white font-bold">100–500 Workers Per Deployment</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Replacement Warranty:</span>
                <span className="text-white font-bold">90-Day Free Replacement Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-Demand Trades */}
      <section id="trades" className="py-20 bg-[#011427] border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              VISION 2030 TECHNICAL COMPETENCIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Core Trades for Saudi Giga-Projects.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {trades.map((t, idx) => {
              const Icon = t.icon;
              return (
                <div key={idx} className="bg-[#03203D] border border-[#639CC5]/25 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#639CC5]/10 border border-[#639CC5]/30 flex items-center justify-center text-[#639CC5]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-white text-base font-display">{t.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {t.items.map((item, iIdx) => (
                      <li key={iIdx} className="text-xs text-slate-300 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#639CC5]" />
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
      <section className="py-20 border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              HIGH-VOLUME BATCH PROTOCOL
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Saudi Arabia Mobilization Roadmap.
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-[#011427] border border-[#639CC5]/30 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black font-display text-[#639CC5]">{s.step}</span>
                    <span className="text-[11px] font-mono text-[#EB2F33] bg-[#EB2F33]/10 border border-[#EB2F33]/30 px-2 py-0.5 rounded">{s.timing}</span>
                  </div>
                  <h3 className="font-bold text-white text-sm mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#639CC5]/15 text-[10px] font-mono text-emerald-400">
                  QIWA VERIFIED
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-[#011427] border-b border-[#639CC5]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Saudi Contractor Recruitment & Compliance FAQs.
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#03203D] border border-[#639CC5]/25 rounded-xl overflow-hidden transition-all">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#639CC5]/5"
                >
                  <span className="font-bold text-white text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#639CC5] transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-[#639CC5]/15 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-br from-[#011427] to-[#03203D] border-2 border-[#639CC5]/40 rounded-3xl p-8 sm:p-12 shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 font-display">
              Request High-Volume KSA Workforce Mobilization.
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto mb-8 font-sans">
              Deploy audited MEP, heavy civil, and plant machinery crews for your Vision 2030 developments. Full Qiwa contract alignment within 4 business hours.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-2xl transition-all cursor-pointer"
            >
              Submit Saudi Demand Order
            </button>
          </div>
        </div>
      </section>

      <DemandOrderModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultCountry="Saudi Arabia" 
      />
    </div>
  );
}
