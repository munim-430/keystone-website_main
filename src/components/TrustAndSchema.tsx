import { Helmet } from 'react-helmet-async';
import { ShieldCheck, FileCheck2, Scale, Building2, CheckCircle2 } from 'lucide-react';
import { 
  BRAND_NAME, 
  B2B_EMAIL, 
  PHONE_DISPLAY, 
  OFFICE_ADDRESS, 
  RECRUITING_LICENSE, 
  BMET_CLEARANCE, 
  ETHICAL_STANDARD 
} from '../constants';

export function StructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'EmploymentAgency',
    '@id': 'https://keystoneoverseasbd.com/#employmentagency',
    name: BRAND_NAME,
    url: 'https://keystoneoverseasbd.com/',
    logo: 'https://keystoneoverseasbd.com/logo.png',
    image: 'https://keystoneoverseasbd.com/logo.png',
    telephone: PHONE_DISPLAY,
    email: B2B_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: OFFICE_ADDRESS,
      addressLocality: 'Dhanmondi',
      addressRegion: 'Dhaka',
      postalCode: '1207',
      addressCountry: 'BD',
    },
    areaServed: [
      { '@type': 'Country', name: 'Romania' },
      { '@type': 'Country', name: 'Poland' },
      { '@type': 'Country', name: 'Italy' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'Malaysia' }
    ],
    knowsAbout: [
      'Licensed cross-border recruitment from Bangladesh',
      'European IGI and Voivodeship work permit facilitation',
      'Decreto Flussi bilateral Italian quotas',
      'Certified 3G/6G welders and heavy construction crews',
      'statutory clearance recruitment compliance (RBA 7.0)'
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(graph)}</script>
    </Helmet>
  );
}

export function ComplianceStrip() {
  return (
    <section className="bg-[#011427] text-slate-300 border-t border-[#639CC5]/20 py-5 font-mono text-xs" aria-label="Regulatory compliance verification">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="text-emerald-400 flex-shrink-0 w-5 h-5 mt-0.5" />
          <div>
            <div className="font-bold text-white uppercase">{RECRUITING_LICENSE.split('(')[0].trim()}</div>
            <div className="text-slate-400 text-[11px] font-sans mt-0.5">Ministry of Expatriates' Welfare & Overseas Employment Approved</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <FileCheck2 className="text-[#639CC5] flex-shrink-0 w-5 h-5 mt-0.5" />
          <div>
            <div className="font-bold text-white uppercase">BMET & BOESL Integrated</div>
            <div className="text-slate-400 text-[11px] font-sans mt-0.5">Government Emigration Smart Card and Biometric Clearance</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Scale className="text-[#EB2F33] flex-shrink-0 w-5 h-5 mt-0.5" />
          <div>
            <div className="font-bold text-white uppercase">Statutory Ethical Standards</div>
            <div className="text-slate-400 text-[11px] font-sans mt-0.5">RBA 7.0 & JTKSM Act 1955 Sec 60K · full regulatory compliance</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomepageTrust() {
  return (
    <section className="bg-[#03203D] py-12 border-t border-[#639CC5]/15 text-slate-300 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Building2 className="w-6 h-6 text-[#639CC5]" />
          <div>
            <p className="font-bold text-white font-display">Keystone Overseas Sovereign B2B Desk</p>
            <p className="text-slate-400">Dhanmondi Technical Screening Facility & Welding Testing Bays, Dhaka</p>
          </div>
        </div>
        <div className="flex items-center gap-6 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Audited Video Portfolios</span>
          </span>
          <span className="flex items-center gap-1.5 text-[#639CC5]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>90-Day Free Replacement Warranty</span>
          </span>
        </div>
      </div>
    </section>
  );
}

export function VerifiedSuccessStories() {
  return (
    <div className="min-h-screen bg-[#03203D] text-slate-100 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 font-display">
          Verified Cross-Border Deployment Track Record
        </h1>
        <p className="text-sm text-slate-300 mb-8 max-w-2xl font-sans">
          Audited batch deployments across European industrial corridors and GCC giga-projects. All personnel deployed under strict bilateral consular attestation.
        </p>
        <div className="grid md:grid-cols-2 gap-6 font-mono text-xs">
          <div className="bg-[#011427] border border-[#639CC5]/30 p-6 rounded-xl">
            <span className="text-[#639CC5] font-bold block mb-1">🇷🇴 ROMANIA INFRASTRUCTURE BATCH</span>
            <p className="text-white font-bold text-sm mb-2">120 Structural Formwork Carpenters & 6G Welders</p>
            <p className="text-slate-400 font-sans">Turnaround: 48 Days from IGI Aviz de Muncă to Bucharest OTP arrival. Client: Tier-1 Romanian Highway Consortium.</p>
          </div>
          <div className="bg-[#011427] border border-[#639CC5]/30 p-6 rounded-xl">
            <span className="text-[#639CC5] font-bold block mb-1">🇵🇱 POLAND AUTOMOTIVE LINE</span>
            <p className="text-white font-bold text-sm mb-2">85 CNC Machinists & SMT Cleanroom Technicians</p>
            <p className="text-slate-400 font-sans">Turnaround: 62 Days Voivodeship Type A processing. Client: Katowice Special Economic Zone OEM Supplier.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
