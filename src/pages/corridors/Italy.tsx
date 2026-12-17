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
import DemandOrderModal from '../../components/DemandOrderModal';
import EmployerCompliancePack, { buildCorridorServiceSchema } from '../../components/EmployerCompliancePack';

const ITALY_EMPLOYER_DOCS = [
  'Italian Chamber of Commerce registration (Visura Camerale), Partita IVA, and valid DURC certifying regular INPS/INAIL social-security contributions.',
  'Confirmed Decreto Flussi Click Day quota allocation (ricevuta telematica) from the Ministry of Interior portal for the Bangladeshi bilateral quota.',
  'Draft CCNL employment contract (fixed-term or permanent) specifying gross monthly pay, working hours, and accommodation/meal terms.',
  'Municipal certificate of housing suitability (idoneità alloggiativa) where required by the local Prefettura Sportello Unico (SUI).',
  'Employer undertaking to cover repatriation travel costs if the employment relationship ends prematurely, as required under Italian immigration law.',
  'Candidate passport biodata copies and digital Nulla Osta transmission from SUI to the Embassy of Italy in Dhaka for VFS Gulshan visa filing.',
];

const ITALY_COST_ROWS = [
  { item: 'Gross monthly wage (CCNL)', benchmark: '€1,200–€1,600', notes: 'Entry-level CCNL rates for agriculture, logistics, hospitality, and civil works; higher for skilled trades.' },
  { item: 'Employer social contributions', benchmark: '~28–32% of gross', notes: 'INPS pension/assistance and INAIL workplace insurance contributions paid by the Italian employer.' },
  { item: 'Nulla Osta & residence permit fees', benchmark: '~€100–€130', notes: 'SUI authorization is free; post-arrival Permesso di Soggiorno kit, revenue stamp, and biometric fees apply.' },
  { item: 'National Type D visa (Dhaka)', benchmark: '€116 + VFS charge', notes: 'Statutory Embassy of Italy visa fee plus VFS Global Gulshan center charge and official BMET clearance.' },
  { item: 'Accommodation & meals', benchmark: 'Per CCNL / employer', notes: 'Often provided on-site or subsidized in agriculture and hospitality; must meet municipal habitability standards.' },
  { item: 'International airfare (DAC → FCO/MXP)', benchmark: '€550–€800', notes: 'One-way mobilization ticket to Rome Fiumicino or Milan Malpensa; employer repatriation liability applies.' },
];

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
      a: 'We operate transparent corporate B2B SLA agreements with Italian employers and aggregators. In accordance with international ethical recruitment standards and the Statutory Ethical Standards, workers pay statutory labor compliance.'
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
        <title>Italy Decreto Flussi Staffing — Keystone Overseas</title>
        <meta 
          name="description" 
          content="Italian Decreto Flussi manpower partner in Bangladesh. Mobilizing agricultural, transport & hospitality workers under Nulla Osta quotas."
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/italy" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            buildCorridorServiceSchema({
              country: 'Italy',
              path: '/italy',
              serviceType: 'B2B Decreto Flussi quota mobilization, Nulla Osta coordination, trade screening, and BMET RL-1840 emigration clearance',
              description: 'Compliant recruitment and 30-day post-Nulla Osta mobilization of Bangladeshi agricultural, logistics, construction, and hospitality workers for Italian employers.',
            })
          )}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-200 overflow-hidden bg-white">
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#03203D 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-[#03203D] text-xs font-mono font-semibold tracking-wide mb-6">
            <span>🇮🇹 ITALY CORRIDOR</span>
            <span>•</span>
            <span className="text-[#1E40AF]">DECRETO FLUSSI NULLA OSTA PIPELINE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#03203D] tracking-tight leading-[1.1] font-display">
                Hire Bangladeshi Workers for Italy. <br />
                <span className="text-[#1E40AF]">Licensed Bilateral Manpower Recruitment Partner.</span>
              </h1>

              {/* Exact First 100 Words Grounding */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans max-w-3xl">
                The Italian Republic operates Europe’s most established bilateral labor quota framework with Bangladesh through the annual Decreto Flussi decree. Keystone Overseas acts as the institutional manpower recruitment partner for Italian job aggregators, agricultural consortia, and logistics enterprises across Lombardy, Veneto, and Emilia-Romagna. We mobilize skilled and semi-skilled Bangladeshi personnel under formal Nulla Osta authorization, handling consular submission through the Embassy of Italy in Dhaka and VFS Global Gulshan. Every worker is trade-vetted, health-cleared, and deployed with full Schengen legal employment contracts.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-lg hover:shadow-red-500/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Mobilize Italian Labor Quota</span>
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
                <span className="text-blue-300 font-bold">ITALY CORRIDOR SPECIFICATIONS</span>
                <span className="text-emerald-300">DECRETO FLUSSI</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Statutory Authorization:</span>
                <span className="text-white font-bold">Prefettura Sportello Unico Nulla Osta</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Consular Channel:</span>
                <span className="text-white font-bold">Embassy of Italy in Dhaka (VFS Gulshan)</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Turnaround Post-Nulla Osta:</span>
                <span className="text-emerald-300 font-bold">30 Calendar Days</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Contract Compliance:</span>
                <span className="text-white font-bold">CCNL Italian Collective Agreement</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Candidate Replacement:</span>
                <span className="text-white font-bold">90-Day Replacement Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-Demand Trades */}
      <section id="trades" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">
              ITALIAN INDUSTRY SECTORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Core Trades for Italian Consortia & Employers.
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
            <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">
              DECRETO FLUSSI EXECUTION CYCLE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Italy Workforce Procurement Protocol.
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
                  NULLA OSTA ATTESTED
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmployerCompliancePack
        country="Italy"
        authority="the Ministry of Interior (Click Day) and Prefettura Sportello Unico (SUI)"
        employerDocs={ITALY_EMPLOYER_DOCS}
        costRows={ITALY_COST_ROWS}
        footnote="Indicative statutory benchmarks for employer budgeting under applicable CCNL agreements; confirm current INPS/INAIL rates and Prefettura requirements before Click Day. Zero worker-paid recruitment fees."
      />

      {/* FAQs */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Italian Employer Recruitment & Legal FAQs.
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
              Mobilize Your Italian Labor Quotas.
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto mb-8 font-sans">
              Partner with Bangladesh's premier institutional agency for Decreto Flussi execution. We ensure 30-day mobilization upon Nulla Osta issuance.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg hover:shadow-red-500/20 transition-all cursor-pointer"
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
