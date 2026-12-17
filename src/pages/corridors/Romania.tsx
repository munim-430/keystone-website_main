import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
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
  Send, 
  FileCheck2, 
  ChevronDown 
} from 'lucide-react';
import DemandOrderModal from '../../components/DemandOrderModal';
import EmployerCompliancePack, { buildCorridorServiceSchema } from '../../components/EmployerCompliancePack';

const ROMANIA_EMPLOYER_DOCS = [
  'Romanian company registration certificate (ONRC / CUI) and ANAF fiscal clearance showing no outstanding tax or social-security arrears.',
  'County Employment Agency (AJOFM) job-demand registration and allocation under Romania’s annual non-EU work quota (contingent).',
  'Signed employment contract or binding job offer stating gross salary at or above the Romanian statutory minimum for the worker’s qualification level.',
  'Proof of compliant accommodation in Romania (rental or hosting agreement meeting minimum hygienic and space standards).',
  'Candidate passport biodata copies and signed consent for IGI (General Inspectorate for Immigration) Aviz de Muncă filing.',
  'Employer authorization letter empowering the accredited BMET RL-1840 channel in Dhaka to complete emigration clearance and Type D/AM visa submission.',
];

const ROMANIA_COST_ROWS = [
  { item: 'Net monthly worker wage', benchmark: '€600–€900', notes: 'Varies by trade and qualification; must meet or exceed Romanian Law 53/2003 sector minimums.' },
  { item: 'Gross employer payroll cost', benchmark: '€950–€1,450 / mo', notes: 'Includes gross wage plus employer CAS/CASS social and health contributions (~2.25% + benefits).' },
  { item: 'IGI Aviz de Muncă state fee', benchmark: '~€20–€40', notes: 'Statutory immigration work-notice fee (RON 100–200), paid by the employer in Romania.' },
  { item: 'Type D/AM visa & BMET clearance', benchmark: '€120 + statutory', notes: 'Consular visa fee via evisa.mae.ro / Embassy of Romania plus official BMET Smart Card charges in Dhaka.' },
  { item: 'Shared worker accommodation', benchmark: '€80–€150 / worker', notes: 'Employer-arranged housing; utilities and local transport depend on city (Bucharest vs. Cluj/Timișoara).' },
  { item: 'International airfare (DAC → OTP)', benchmark: '€550–€750', notes: 'One-way mobilization ticket; return ticket obligation applies at contract end per Romanian labor rules.' },
];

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
      a: 'Keystone Overseas is a Dhaka-registered consultancy (DSCC TRAD/DSCC/020645/2026) operating as an authorized sub-agent under accredited BMET Recruiting License RL-1840 with full IGI compliance. We coordinate pre-tested construction workers, welders, and warehouse staff alongside a 90-day replacement warranty.'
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
      a: 'No. Keystone Overseas strictly enforces the Statutory Ethical Standards and RBA 7.0 international ethical standard. Candidates pay statutory labor compliance, preventing worker regulatory liability and protecting Romanian employers from international supply chain audit violations.'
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
        <title>Romania Manpower Recruitment — Keystone Overseas</title>
        <meta 
          name="description" 
          content="B2B manpower agency in Bangladesh for Romanian employers. Certified welders, construction & logistics crews with IGI work permits."
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/romania" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            buildCorridorServiceSchema({
              country: 'Romania',
              path: '/romania',
              serviceType: 'B2B manpower recruitment, IGI Aviz de Muncă coordination, trade testing, and BMET RL-1840 emigration clearance',
              description: 'End-to-end recruitment and mobilization of pre-tested Bangladeshi welders, construction workers, and logistics staff for Romanian employers.',
            })
          )}
        </script>
      </Helmet>

      {/* Hero Section — 60% White Canvas */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-200 overflow-hidden bg-white">
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#03203D 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-[#03203D] text-xs font-mono font-semibold tracking-wide mb-6">
            <span>🇷🇴 ROMANIA CORRIDOR</span>
            <span>•</span>
            <span className="text-[#1E40AF]">IGI AVIZ DE MUNCĂ PIPELINE</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#03203D] tracking-tight leading-[1.1] font-display">
                Hire Bangladeshi Workers for Romania. <br />
                <span className="text-[#1E40AF]">Authorized BMET Sub-Agent &amp; Workforce Consultancy.</span>
              </h1>

              {/* Exact First 100 Words Grounding */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans max-w-3xl">
                Romanian general contractors, industrial manufacturers, and logistics aggregators face an acute domestic labor shortage across Bucharest, Cluj-Napoca, and Timișoara. Keystone Overseas operates from Dhaka (DSCC TRAD/DSCC/020645/2026) as an authorized sub-agent and technical testing consultancy under accredited BMET Recruiting License RL-1840, coordinating pre-tested Bangladeshi tradespeople for Romanian employers under General Inspectorate for Immigration (IGI) rules. From quota verification to Type D/AM visa stamping and BMET clearance, we ensure auditable mobilization timelines.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-lg hover:shadow-red-500/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Romanian Manpower Sourcing Protocol</span>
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
                <span className="text-blue-300 font-bold">ROMANIA CORRIDOR METRICS</span>
                <span className="text-emerald-300">ACTIVE IGI</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Permit Type:</span>
                <span className="text-white font-bold">Aviz de Muncă (IGI Clearance)</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Consular Visa:</span>
                <span className="text-white font-bold">Long-Stay Employment Visa (Type D/AM)</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Deployment Velocity:</span>
                <span className="text-emerald-300 font-bold">45–60 Calendar Days</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Ethical Standards:</span>
                <span className="text-white font-bold">Statutory Labor Clearance</span>
              </div>
              <div>
                <span className="text-slate-300 block text-[10px] uppercase">Guarantee Warranty:</span>
                <span className="text-white font-bold">90-Day Candidate Replacement Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Bangladesh for Romania — Crisp White Cards */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">
              WHY BANGLADESHI WORKFORCE FOR ROMANIAN INDUSTRY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              A High-Productivity, Fully Compliant Workforce for Romanian Enterprises.
            </h2>
            <p className="text-sm text-slate-600 mt-3">
              As Romanian labor quotas expand to meet EU-funded infrastructure programs, Bangladeshi tradespeople represent the gold standard for skill, discipline, and multi-year contract stability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-xs">
              <Clock className="w-8 h-8 text-[#1E40AF]" />
              <h3 className="font-bold text-[#03203D] text-base">Long-Term Contract Stability</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bangladeshi personnel sign 2 to 3-year initial employment contracts with near-zero attrition rates, ensuring stable staffing for major multi-year civil works.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-xs">
              <FileCheck2 className="w-8 h-8 text-emerald-600" />
              <h3 className="font-bold text-[#03203D] text-base">Audited Trade Testing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every candidate is practically examined at our Dhanmondi testing bays. Welders, carpenters, and drivers are certified to European structural standards.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-xs">
              <Scale className="w-8 h-8 text-[#EB2F33]" />
              <h3 className="font-bold text-[#03203D] text-base">Law 53/2003 Labor Compliance</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Full adherence to Romanian Labor Code wage baselines, social insurance, and medical registrations, shielding employers from regulatory liabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trades in Demand */}
      <section id="trades" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">
              ROMANIAN INDUSTRY REQUIREMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              In-Demand Trades for Romanian Enterprises.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {trades.map((t, idx) => {
              const Icon = t.icon;
              return (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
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
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">
              AUDITED 45–60 DAY ROADMAP
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Romania Manpower Procurement Protocol.
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black font-display text-[#1E40AF]">{s.step}</span>
                    <span className="text-[11px] font-mono font-bold text-[#EB2F33] bg-red-50 border border-red-200 px-2 py-0.5 rounded">{s.timing}</span>
                  </div>
                  <h3 className="font-bold text-[#03203D] text-sm mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] font-mono font-semibold text-emerald-700">
                  IGI COMPLIANT
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmployerCompliancePack
        country="Romania"
        authority="AJOFM and the General Inspectorate for Immigration (IGI)"
        employerDocs={ROMANIA_EMPLOYER_DOCS}
        costRows={ROMANIA_COST_ROWS}
        footnote="Indicative statutory benchmarks for employer budgeting only; Keystone Overseas never publishes or charges worker-paid recruitment fees. Confirm current RON/EUR rates and AJOFM/IGI fee schedules before filing."
      />

      {/* FAQs */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
              Romanian Employer Recruitment & Legal FAQs.
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100"
                >
                  <span className="font-bold text-[#03203D] text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#1E40AF] transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#03203D] mb-4 font-display">
              Request Romanian Manpower Sourcing Protocol.
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto mb-8 font-sans">
              Connect directly with our Romanian corridor director in Dhaka. We provide comprehensive trade test portfolios and deployment SLAs within 4 business hours.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg hover:shadow-red-500/20 transition-all cursor-pointer"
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
