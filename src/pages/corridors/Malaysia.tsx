import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Factory, 
  Wheat, 
  Cpu, 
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

export default function Malaysia() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const trades = [
    {
      title: 'Electrical & Electronics (E&E)',
      icon: Cpu,
      items: ['Semiconductor Cleanroom Machine Operators', 'SMT Surface Mount Technology Technicians', 'Wafer Fabrication & Component Assemblers', 'Quality Control & Optical Inspection Technicians']
    },
    {
      title: 'Palm Oil & Sustainable Plantation',
      icon: Wheat,
      items: ['Mechanized Palm Oil Fruit Harvesters', 'Plantation Nursery & Irrigation Supervisors', 'Palm Oil Processing Mill Mechanics', 'Tractor & Agricultural Machinery Drivers']
    },
    {
      title: 'Precision Rubber & Polymer Manufacturing',
      icon: Factory,
      items: ['Injection Molding Machine Operators', 'Vulcanization Press & Curing Line Operators', 'Medical Glove Dipping Line Technicians', 'Extrusion & Tooling Maintenance Techs']
    },
    {
      title: 'Commercial Logistics & Retail Services',
      icon: Building2,
      items: ['Distribution Center Pallet Jack & Forklift Drivers', 'Central Kitchen Food Preparation Stewards', 'Cold-Chain Storage Logistics Assistants', 'Commercial Facility Housekeeping Teams']
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'KESUMA Quota Approval & Attestation',
      timing: 'Days 01–07',
      desc: 'Malaysian employer secures quota approval under KESUMA (Ministry of Human Resources) and registers demand with High Commission of Bangladesh in KL.'
    },
    {
      step: '02',
      title: 'Dhanmondi Skill & Bio-Medical Screening',
      timing: 'Days 08–20',
      desc: 'Screening of cleanroom, plantation, and assembly skills. Full FOMEMA-aligned medical examination conducted in Dhaka.'
    },
    {
      step: '03',
      title: 'Calling Visa (e-VDR / MyIMMs) Issuance',
      timing: 'Days 21–32',
      desc: 'Malaysian Immigration Department (JIM) issues electronic Visa with Reference (e-VDR).'
    },
    {
      step: '04',
      title: 'Single Entry Visa (SEV) & BMET Smart Card',
      timing: 'Days 33–38',
      desc: 'Passport stamping at High Commission of Malaysia in Dhaka and Government of Bangladesh BMET clearance.'
    },
    {
      step: '05',
      title: 'Group Air Mobilization to KLIA / Penang',
      timing: 'Days 39–45',
      desc: 'Pre-departure industrial safety briefing, scheduled flight dispatch, employer reception at KLIA Terminal 1, and FOMEMA validation.'
    }
  ];

  const faqs = [
    {
      q: 'How does Keystone Overseas ensure compliance with JTKSM Section 60K and Minimum Wage Orders?',
      a: 'We operate strictly under the Employment Act 1955 (Act 265) Section 60K provisions as enforced by Jabatan Tenaga Kerja Semenanjung Malaysia (JTKSM). We enforce statutory contract registration, minimum wage compliance (RM 1,700 standard base under MWO 2024/2025), digital salary disbursement, and complete employer-paid recruitment costs.'
    },
    {
      q: 'What is the deployment turnaround time for Malaysian KESUMA quotas?',
      a: 'From the formal transmission of the KESUMA quota and calling visa (e-VDR via FWCMS), average mobilization to Kuala Lumpur International Airport (KLIA) is completed within 35 to 45 calendar days.'
    },
    {
      q: 'How does Keystone Overseas eliminate forced labor and debt bondage risks?',
      a: 'Keystone Overseas adheres strictly to the Employer Pays Principle and international RBA 8.0 standards. Bangladeshi candidates are never charged recruitment fees, safeguarding Malaysian export manufacturers against US-CBP Withhold Release Orders (WROs). Under Section 12(1)(f) of the Passport Act 1966 (Act 150), workers retain physical custody of their passports at all times.'
    },
    {
      q: 'What accommodation and welfare standards must Malaysian employers provide?',
      a: 'Employers must provide workers with accommodation certified by JTKSM (Perakuan Penginapan) under the Workers\' Minimum Standards of Housing and Amenities Act 1990 (Act 446), as well as mandatory SOCSO (PERKESO) Employment Injury Scheme coverage and medical insurance.'
    },
    {
      q: 'Are candidate replacement warranties provided for Malaysian deployments?',
      a: 'Yes. Keystone Overseas provides a 90-day contractual candidate replacement warranty at zero additional charge in the event of medical disqualification or failure to meet technical standards.'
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
        <title>Hire Bangladeshi Workers for Malaysia | JTKSM Compliant Manpower Agency</title>
        <meta 
          name="description" 
          content="Audited Malaysian workforce recruitment agency in Bangladesh. Sourcing electronics manufacturing, plantation, and construction personnel under KESUMA and JTKSM Section 60K standards." 
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/malaysia" />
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
            <span>🇲🇾 MALAYSIA CORRIDOR</span>
            <span>•</span>
            <span>KESUMA & JTKSM SEC 60K PIPELINE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-display">
                Hire Bangladeshi Workers for Malaysia. <br />
                <span className="text-[#639CC5]">JTKSM Compliant Manpower Agency in Bangladesh.</span>
              </h1>

              {/* Exact First 100 Words Grounding */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-3xl">
                Malaysian industrial employers across Selangor, Penang, and Johor require compliant, reliable workforce supply that satisfies strict KESUMA regulatory quotas and international ethical labor standards. Keystone Overseas is Bangladesh's dedicated workforce partner operating in full compliance with the Malaysian Employment Act 1955 (JTKSM Section 60K) and the Employer Pays Principle. We provide Malaysian manufacturers, plantation conglomerates, and construction leaders with pre-screened, medical-certified Bangladeshi personnel, eliminating debt bondage risks and providing full legal indemnity against US-CBP forced labor scrutiny.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-xl hover:shadow-red-900/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Malaysian Employer Manpower Inquiry</span>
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
                <span className="text-[#639CC5] font-bold">MALAYSIA STATUTORY SPEC</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  KESUMA & JTKSM AUDITED
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Statutory Framework:</span>
                <span className="text-white font-bold">Employment Act 1955 Sec 60K & Act 446 (JTKSM)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Wage & Passport Guarantee:</span>
                <span className="text-emerald-400 font-bold">RM 1,700 Baseline (MWO 2024/25) • Act 150 Self-Held Passport</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Visa Endorsement:</span>
                <span className="text-white font-bold">Calling Visa (FWCMS / e-VDR Endorsement)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Deployment SLA:</span>
                <span className="text-emerald-400 font-bold">35–45 Calendar Days</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Ethical Guarantee:</span>
                <span className="text-white font-bold">Zero Worker Fee / US-CBP WRO Indemnity</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Warranty:</span>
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
              MALAYSIAN INDUSTRY REQUIREMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Core Trades for Malaysian Industry.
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
              AUDITED DEPLOYMENT TIMELINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Malaysia Workforce Mobilization Protocol.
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
                  JTKSM COMPLIANT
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
              Malaysian Employer Recruitment & Legal FAQs.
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
              Mobilize Compliant Malaysian Workforce Quotas.
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto mb-8 font-sans">
              Partner with an agency that safeguards your supply chain against US-CBP forced labor violations. 100% employer-pay and JTKSM compliance.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-2xl transition-all cursor-pointer"
            >
              Submit Malaysian Demand Order
            </button>
          </div>
        </div>
      </section>

      <DemandOrderModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultCountry="Malaysia" 
      />
    </div>
  );
}
