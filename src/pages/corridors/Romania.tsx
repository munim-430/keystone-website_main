import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  HardHat, 
  Factory, 
  Truck, 
  Cpu, 
  Scale, 
  Clock, 
  HelpCircle, 
  Send, 
  FileCheck2,
  Building2,
  ChevronDown
} from 'lucide-react';
import { 
  BRAND_NAME, 
  RECRUITING_LICENSE, 
  BMET_CLEARANCE, 
  PHONE_DISPLAY, 
  B2B_EMAIL, 
  OFFICE_ADDRESS, 
  WHATSAPP_B2B 
} from '../../constants';
import DemandOrderModal from '../../components/DemandOrderModal';

export default function Romania() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const trades = [
    {
      title: 'Structural Construction & Masonry',
      icon: HardHat,
      items: ['Concrete Formworkers & Shuttering Carpenters', 'Rebar Placers & Steel Fixers', 'Commercial Bricklayers & Plasterers', 'Tile Setters & Drywall Finishers']
    },
    {
      title: 'Industrial Metalworking & Welding',
      icon: Factory,
      items: ['Certified 6G Pipe Welders (SMAW, MIG, TIG)', 'Structural Steel Erectors & Riggers', 'Industrial Lathe & Milling Machinists', 'Mechanical Assemblers & Fitters']
    },
    {
      title: 'Warehousing & Logistics Fulfillment',
      icon: Truck,
      items: ['Certified Reach Truck & Forklift Operators', 'Automated Warehouse Order Pickers', 'Palletizing & Loading Technicians', 'Cold-Chain Cargo Handlers']
    },
    {
      title: 'Commercial Highway Transport',
      icon: Cpu,
      items: ['Category C / CE Heavy Articulated Truck Drivers', 'Dump Truck & Concrete Mixer Drivers', 'Excavator & Bulldozer Operators', 'Heavy Equipment Fleet Mechanics']
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Demand Letter & Quota Verification',
      timing: 'Days 01–07',
      desc: 'Romanian employer issues formal job demand letter attested by AJOFM (County Employment Agency) and registered with Keystone Overseas in Dhaka.'
    },
    {
      step: '02',
      title: 'Trade Testing at Dhanmondi Bays',
      timing: 'Days 08–18',
      desc: 'Practical skill evaluation (3G/6G welding, carpentry, driving) recorded in high-definition video portfolios for Romanian employer sign-off.'
    },
    {
      step: '03',
      title: 'IGI Aviz de Muncă Application',
      timing: 'Days 19–35',
      desc: 'Employer submits candidate dossiers to the General Inspectorate for Immigration (IGI) in Romania for statutory Work Notice issuance.'
    },
    {
      step: '04',
      title: 'Consular Visa (Type D/AM) & BMET Stamping',
      timing: 'Days 36–50',
      desc: 'Biometric submission at the Embassy of Romania in Dhaka / New Delhi, medical fitness confirmation, and BMET Smart Card issuance.'
    },
    {
      step: '05',
      title: 'Deployment & Henri Coandă Arrival',
      timing: 'Days 51–60',
      desc: 'Pre-departure Romanian safety briefing at Dhaka HQ, flight mobilization, and transfer to Bucharest (OTP) / Cluj-Napoca work sites.'
    }
  ];

  const faqs = [
    {
      q: 'Why should Romanian employers hire Bangladeshi workers through Keystone Overseas?',
      a: 'Keystone Overseas is a licensed manpower agency in Bangladesh for Romania operating with complete IGI regulatory compliance. We provide pre-tested, certified construction workers, welders, and warehouse staff with guaranteed trade competencies, zero worker recruitment fees, and a 90-day replacement warranty.'
    },
    {
      q: 'How long does the Romania work permit recruitment process take from Bangladesh?',
      a: 'The typical deployment timeline ranges from 45 to 60 days following the issuance of the statutory Work Notice (Aviz de Muncă) by the Romanian General Inspectorate for Immigration (IGI). We coordinate biometric consular slots and BMET government clearances in parallel to ensure rapid mobilization.'
    },
    {
      q: 'What are the statutory employer obligations under Romanian labor law?',
      a: 'Romanian employers must provide statutory minimum net salaries compliant with national construction/industrial decrees (minimum €600–€900/month depending on trade qualification), employer-sponsored accommodation adhering to hygienic standards, private or public medical health coverage, and one return air ticket upon contract completion under Romanian Law no. 53/2003.'
    },
    {
      q: 'How does Keystone Overseas conduct trade tests for welders and construction trades?',
      a: 'All candidates are tested physically at our Dhanmondi Technical Screening Facility in Dhaka. Welders undergo 3G, 4G, and 6G radiographic weld inspections according to AWS/ISO standards. Remote employers receive high-definition video recordings of individual tests or can join live Zoom/Teams sessions.'
    },
    {
      q: 'Does Keystone Overseas charge recruitment fees to Bangladeshi workers going to Romania?',
      a: 'No. Keystone Overseas strictly enforces the Employer Pays Principle and RBA 7.0 international ethical standard. Candidates pay zero recruitment fees, preventing worker debt bondage and protecting Romanian employers from international supply chain audit violations.'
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
        <title>Hire Bangladeshi Workers for Romania | Licensed Manpower Agency Bangladesh</title>
        <meta 
          name="description" 
          content="Institutional B2B manpower agency in Bangladesh for Romanian employers. Recruit certified construction workers, welders, and logistics staff with IGI work permit clearance in 45 days." 
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/romania" />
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
            <span>🇷🇴 ROMANIA CORRIDOR</span>
            <span>•</span>
            <span>IGI AVIZ DE MUNCĂ PIPELINE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-display">
                Hire Bangladeshi Workers for Romania. <br />
                <span className="text-[#639CC5]">Premier Licensed Manpower Agency in Bangladesh.</span>
              </h1>

              {/* Exact First 100 Words Grounding */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-3xl">
                Romanian general contractors, industrial manufacturers, and logistics aggregators face an acute domestic labor shortage across Bucharest, Cluj-Napoca, and Timișoara. Keystone Overseas is Bangladesh's licensed manpower recruitment agency supplying certified, trade-tested Bangladeshi workers for Romanian enterprises under statutory General Inspectorate for Immigration (IGI) work permit guidelines. From bilateral quota attestation to final Type D/AM consular visa issuance at the Embassy of Romania in Dhaka, we guarantee auditable recruitment, transparent deployment timelines, and zero worker debt bondage.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-xl hover:shadow-red-900/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Romanian Manpower Sourcing Protocol</span>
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
                <span className="text-[#639CC5] font-bold">ROMANIA CORRIDOR METRICS</span>
                <span className="text-emerald-400">ACTIVE IGI</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Permit Type:</span>
                <span className="text-white font-bold">Aviz de Muncă (IGI Clearance)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Consular Visa:</span>
                <span className="text-white font-bold">Long-Stay Employment Visa (Type D/AM)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Deployment Velocity:</span>
                <span className="text-emerald-400 font-bold">45–60 Calendar Days</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Ethical Standards:</span>
                <span className="text-white font-bold">Zero Worker Fee / Employer Pays</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Guarantee Warranty:</span>
                <span className="text-white font-bold">90-Day Free Candidate Replacement</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Bangladesh for Romania */}
      <section className="py-20 border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              WHY BANGLADESHI WORKFORCE FOR ROMANIAN INDUSTRY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              A High-Productivity, Fully Compliant Workforce for Romanian Enterprises.
            </h2>
            <p className="text-sm text-slate-300 mt-3">
              As Romanian labor quotas expand to meet EU-funded infrastructure programs, Bangladeshi tradespeople represent the gold standard for skill, discipline, and multi-year contract stability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#011427] border border-[#639CC5]/25 p-6 rounded-xl space-y-3">
              <Clock className="w-8 h-8 text-[#639CC5]" />
              <h3 className="font-bold text-white text-base">Long-Term Contract Stability</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Bangladeshi personnel sign 2 to 3-year initial employment contracts with near-zero attrition rates, ensuring stable staffing for major multi-year civil works.
              </p>
            </div>

            <div className="bg-[#011427] border border-[#639CC5]/25 p-6 rounded-xl space-y-3">
              <FileCheck2 className="w-8 h-8 text-emerald-400" />
              <h3 className="font-bold text-white text-base">Audited Trade Testing</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every candidate is practically examined at our Dhanmondi testing bays. Welders, carpenters, and drivers are certified to European structural standards.
              </p>
            </div>

            <div className="bg-[#011427] border border-[#639CC5]/25 p-6 rounded-xl space-y-3">
              <Scale className="w-8 h-8 text-[#EB2F33]" />
              <h3 className="font-bold text-white text-base">Law 53/2003 Labor Compliance</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Full adherence to Romanian Labor Code wage baselines, social insurance, and medical registrations, shielding employers from regulatory liabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trades in Demand */}
      <section id="trades" className="py-20 bg-[#011427] border-b border-[#639CC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-[#639CC5] uppercase tracking-widest block mb-2">
              ROMANIAN INDUSTRY REQUIREMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              In-Demand Trades for Romanian Enterprises.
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
              AUDITED 45–60 DAY ROADMAP
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Romania Manpower Procurement Protocol.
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
                  IGI COMPLIANT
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
              Romanian Employer Recruitment & Legal FAQs.
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-[#03203D] border border-[#639CC5]/25 rounded-xl overflow-hidden transition-all"
              >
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
              Request Romanian Manpower Sourcing Protocol.
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto mb-8 font-sans">
              Connect directly with our Romanian corridor director in Dhaka. We provide comprehensive trade test portfolios and deployment SLAs within 4 business hours.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-2xl transition-all cursor-pointer"
            >
              Submit Romanian Demand Order
            </button>
          </div>
        </div>
      </section>

      <DemandOrderModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultCountry="Romania" 
      />
    </div>
  );
}
