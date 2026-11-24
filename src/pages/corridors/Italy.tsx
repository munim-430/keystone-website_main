import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Wheat, 
  Truck, 
  HardHat, 
  HeartHandshake, 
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

export default function Italy() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const trades = [
    {
      title: 'Agri-Business & Horticulture',
      icon: Wheat,
      items: ['Mechanized Harvest Machine Operators', 'Greenhouse Climate & Irrigation Technicians', 'Vineyard & Orchard Maintenance Workers', 'Fruit & Produce Packaging Sorters']
    },
    {
      title: 'Logistics, Transport & Intermodal Freight',
      icon: Truck,
      items: ['Cargo Handlers & Port Sorters', 'Category C/CE Commercial Drivers', 'Intermodal Container Yard Technicians', 'Cold-Chain Delivery & Distribution Staff']
    },
    {
      title: 'Civil Infrastructure & Restoration',
      icon: HardHat,
      items: ['Specialized Stone & Brick Masons', 'Formwork & Structural Concrete Trades', 'Road Paving & Asphalt Machine Crews', 'Interior Renovation & Plastering Technicians']
    },
    {
      title: 'Hospitality & Commercial Services',
      icon: HeartHandshake,
      items: ['Commercial Kitchen Stewards & Prep Cooks', 'Facility Housekeeping Supervisors', 'Groundskeeping & Landscape Crew Leads', 'Institutional Laundry Operators']
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Decreto Flussi Click Day Submission',
      timing: 'Quota Day',
      desc: 'Italian employer submits electronic quota request to the Ministry of Interior during official Decreto Flussi windows.'
    },
    {
      step: '02',
      title: 'Prefettura Sportello Unico Nulla Osta',
      timing: 'Days 01–20',
      desc: 'The Single Desk for Immigration (SUI) conducts police and labor clearances and issues the formal Nulla Osta work authorization.'
    },
    {
      step: '03',
      title: 'Dhanmondi Candidate Pre-Screening',
      timing: 'Days 10–25',
      desc: 'Practical trade verification, baseline conversational Italian instruction, and health checks conducted at Dhaka facility.'
    },
    {
      step: '04',
      title: 'Dhaka Embassy Visa Stamping & BMET Card',
      timing: 'Days 26–35',
      desc: 'Biometric submission via VFS Global Gulshan, national Type D visa stamping by Embassy of Italy, and BMET Smart Card issuance.'
    },
    {
      step: '05',
      title: 'Rome / Milan Arrival & Contract Execution',
      timing: 'Days 36–45',
      desc: 'Arrival at Malpensa (MXP) / Fiumicino (FCO), SUI contract signing, and issuance of Italian Permesso di Soggiorno.'
    }
  ];

  const faqs = [
    {
      q: 'How does the Decreto Flussi quota system work for Bangladeshi workers?',
      a: 'The Italian Republic establishes bilateral annual quotas specifically allocating non-EU work authorizations for Bangladeshi nationals under the Decreto Flussi decree. Italian employers apply via the Ministry of Interior portal, obtaining a Nulla Osta through the local Prefettura Sportello Unico.'
    },
    {
      q: 'What is the deployment turnaround time once Nulla Osta is issued?',
      a: 'Keystone Overseas mobilizes candidate files within 30 days of official Nulla Osta transmission. We coordinate biometric appointments at VFS Global Gulshan, medical clearance, and BMET Smart Card processing in parallel.'
    },
    {
      q: 'What labor protections apply to workers deployed to Italy?',
      a: 'Workers are covered under applicable Italian National Collective Labor Agreements (CCNL), guaranteeing statutory wage parity, national healthcare enrollment (SSN), social security contributions (INPS), and formal Schengen residency rights.'
    },
    {
      q: 'Does Keystone Overseas provide Italian language and cultural preparation?',
      a: 'Yes. At our Dhanmondi Technical Screening Facility in Dhaka, all deployed workers undergo mandatory Italian workplace safety terminology and basic conversational orientation before departure.'
    },
    {
      q: 'What fees are involved for Italian employers partnering with Keystone Overseas?',
      a: 'We operate transparent corporate B2B SLA agreements with Italian employers and aggregators. In accordance with international ethical recruitment standards and the Employer Pays Principle, workers pay zero recruitment fees.'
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
        <title>Hire Bangladeshi Workers for Italy | Licensed Manpower Recruitment Bangladesh</title>
        <meta 
          name="description" 
          content="Official Italian bilateral workforce partner in Bangladesh. Mobilizing agricultural, transport, and hospitality personnel under Decreto Flussi Nulla Osta government quotas." 
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/italy" />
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
            <span>🇮🇹 ITALY CORRIDOR</span>
            <span>•</span>
            <span>DECRETO FLUSSI NULLA OSTA PIPELINE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-display">
                Hire Bangladeshi Workers for Italy. <br />
                <span className="text-[#639CC5]">Licensed Bilateral Manpower Recruitment Partner.</span>
              </h1>

              {/* Exact First 100 Words Grounding */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-3xl">
                The Italian Republic operates Europe’s most established bilateral labor quota framework with Bangladesh through the annual Decreto Flussi decree. Keystone Overseas acts as the institutional manpower recruitment partner for Italian job aggregators, agricultural consortia, and logistics enterprises across Lombardy, Veneto, and Emilia-Romagna. We mobilize skilled and semi-skilled Bangladeshi personnel under formal Nulla Osta authorization, handling consular submission through the Embassy of Italy in Dhaka and VFS Global Gulshan. Every worker is trade-vetted, health-cleared, and deployed with full Schengen legal employment contracts.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-xl hover:shadow-red-900/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Mobilize Italian Labor Quota</span>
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
                <span className="text-[#639CC5] font-bold">ITALY CORRIDOR SPECIFICATIONS</span>
                <span className="text-emerald-400">DECRETO FLUSSI</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Statutory Authorization:</span>
                <span className="text-white font-bold">Prefettura Sportello Unico Nulla Osta</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Consular Channel:</span>
                <span className="text-white font-bold">Embassy of Italy in Dhaka (VFS Gulshan)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Turnaround Post-Nulla Osta:</span>
                <span className="text-emerald-400 font-bold">30 Calendar Days</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Contract Compliance:</span>
                <span className="text-white font-bold">CCNL Italian Collective Agreement</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Candidate Replacement:</span>
                <span className="text-white font-bold">90-Day Free Replacement Warranty</span>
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
              ITALIAN INDUSTRY SECTORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Core Trades for Italian Consortia & Employers.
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
              DECRETO FLUSSI EXECUTION CYCLE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Italy Workforce Procurement Protocol.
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
                  NULLA OSTA ATTESTED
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
              Italian Employer Recruitment & Legal FAQs.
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
              Mobilize Your Italian Labor Quotas.
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto mb-8 font-sans">
              Partner with Bangladesh's premier institutional agency for Decreto Flussi execution. We ensure 30-day mobilization upon Nulla Osta issuance.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-2xl transition-all cursor-pointer"
            >
              Submit Italian Demand Order
            </button>
          </div>
        </div>
      </section>

      <DemandOrderModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultCountry="Italy" 
      />
    </div>
  );
}
