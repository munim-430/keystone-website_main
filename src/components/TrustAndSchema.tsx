import { Helmet } from 'react-helmet-async';
import { ShieldCheck, FileCheck2, Scale, Building2, CheckCircle2 } from 'lucide-react';
import {
  BRAND_NAME,
  B2B_EMAIL,
  PHONE_DISPLAY,
  OFFICE_ADDRESS,
  RECRUITING_LICENSE,
  BMET_CLEARANCE,
  ETHICAL_STANDARD,
  LINKEDIN_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  GOOGLE_MAPS_URL,
} from '../constants';

export function StructuredData() {
  const e164 = `+${PHONE_DISPLAY.replace(/\D/g, '')}`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['ProfessionalService', 'Organization'],
        '@id': 'https://www.keystoneoverseasbd.com/#organization',
        name: BRAND_NAME,
        slogan: 'Your Pathway Beyond Borders',
        url: 'https://www.keystoneoverseasbd.com/',
        logo: 'https://www.keystoneoverseasbd.com/logo.svg',
        image: 'https://www.keystoneoverseasbd.com/hero-bangladeshi-workers-europe.webp',
        description:
          'Dhaka-registered workforce consultancy (DSCC TRAD/DSCC/020645/2026) and authorized sub-agent under BMET RL-1840 supplying trade-tested technical talent to European and GCC employers.',
        telephone: e164,
        email: B2B_EMAIL,
        sameAs: [LINKEDIN_URL, FACEBOOK_URL, INSTAGRAM_URL, GOOGLE_MAPS_URL],
        address: {
          '@type': 'PostalAddress',
          streetAddress: OFFICE_ADDRESS,
          addressLocality: 'Shahbag',
          addressRegion: 'Dhaka',
          postalCode: '1000',
          addressCountry: 'BD',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 23.7533,
          longitude: 90.3769,
        },
        hasMap: GOOGLE_MAPS_URL,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: e164,
          email: B2B_EMAIL,
          contactType: 'B2B workforce recruitment',
          areaServed: ['RO', 'PL', 'IT', 'SA', 'MY', 'BD'],
          availableLanguage: ['English', 'Bengali', 'Romanian', 'Italian'],
        },
        areaServed: [
          { '@type': 'Country', name: 'Romania' },
          { '@type': 'Country', name: 'Poland' },
          { '@type': 'Country', name: 'Italy' },
          { '@type': 'Country', name: 'Saudi Arabia' },
          { '@type': 'Country', name: 'Malaysia' },
        ],
        knowsAbout: [
          'Authorized BMET RL-1840 sub-agent workforce coordination',
          'European IGI and Voivodeship work permit facilitation',
          'Decreto Flussi bilateral Italian quotas',
          'Certified 3G/6G welders and heavy construction crews',
          'Statutory clearance recruitment compliance (RBA 7.0)',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.keystoneoverseasbd.com/#website',
        url: 'https://www.keystoneoverseasbd.com/',
        name: BRAND_NAME,
        publisher: { '@id': 'https://www.keystoneoverseasbd.com/#organization' },
        inLanguage: ['en', 'bn'],
      },
    ],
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
            <p className="font-bold text-white font-display">Keystone Overseas Consultancy & B2B Desk</p>
            <p className="text-slate-400">Suite- 1, 4th Floor, 5/4, Tollabag (Sobhanbag), Shahbag, Dhaka-1000</p>
          </div>
        </div>
        <div className="flex items-center gap-6 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Audited Video Portfolios</span>
          </span>
          <span className="flex items-center gap-1.5 text-[#639CC5]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>90-Day Replacement Warranty</span>
          </span>
        </div>
      </div>
    </section>
  );
}

export function VerifiedSuccessStories() {
  return (
    <div className="min-h-screen bg-[#03203D] text-slate-100 pt-24 pb-20">
      <Helmet>
        <title>Verified Manpower Deployments | Keystone Overseas</title>
        <meta
          name="description"
          content="Audited manpower deployments from Bangladesh to Romania, Poland, Italy, Saudi Arabia & Malaysia under the BMET RL-1840 channel."
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/success-stories" />
      </Helmet>
      <div className="max-w-5xl mx-auto px-4 space-y-10">
        <div>
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#639CC5] mb-3">
            Audit Dossier · RL-1840 Sub-Agent Track Record
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 font-display">
            Verified Cross-Border Deployment Track Record
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-sans leading-relaxed">
            Audited batch mobilizations across European Union industrial corridors and GCC infrastructure giga-projects. Every candidate deployed from our Dhanmondi practical testing facility completes third-party ISO trade inspection, embassy consular legalization, and biometric BMET Smart Card clearance prior to flight departure.
          </p>
        </div>

        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
            Corridor Batch Mobilization Audits
          </h2>
          <div className="grid md:grid-cols-2 gap-6 font-mono text-xs">
            <article className="bg-[#011427] border border-[#639CC5]/30 p-6 rounded-xl space-y-2.5">
              <span className="text-[#639CC5] font-bold block">🇷🇴 ROMANIA INFRASTRUCTURE BATCH</span>
              <h3 className="text-white font-bold text-base font-display">
                120 Structural Formwork Carpenters & 6G Welders
              </h3>
              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                Turnaround completed in 48 days from IGI Aviz de Muncă permit issuance to Bucharest Henri Coandă arrival for a Tier-1 Romanian highway consortium. Full Dhanmondi UT weld inspection dossiers and Bucharest embassy visa stamping delivered on schedule.
              </p>
            </article>

            <article className="bg-[#011427] border border-[#639CC5]/30 p-6 rounded-xl space-y-2.5">
              <span className="text-[#639CC5] font-bold block">🇵🇱 POLAND AUTOMOTIVE LINE</span>
              <h3 className="text-white font-bold text-base font-display">
                85 CNC Machinists & SMT Cleanroom Technicians
              </h3>
              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                Turnaround completed in 62 days under Voivodeship Type A work authorization for a Katowice Special Economic Zone OEM automotive supplier. Live remote technical interviews linked Polish engineering leads directly with Dhaka testing bays.
              </p>
            </article>

            <article className="bg-[#011427] border border-[#639CC5]/30 p-6 rounded-xl space-y-2.5">
              <span className="text-[#639CC5] font-bold block">🇸🇦 SAUDI ARABIA VISION 2030 CORRIDOR</span>
              <h3 className="text-white font-bold text-base font-display">
                210 MEP HVAC Technicians & Heavy Civil Riggers
              </h3>
              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                Mobilized through synchronized Qiwa e-contracting, Takamul skills verification, and Riyadh embassy biometric clearance. All personnel arrived on site with verified bilingual safety orientation and full accommodation readiness.
              </p>
            </article>

            <article className="bg-[#011427] border border-[#639CC5]/30 p-6 rounded-xl space-y-2.5">
              <span className="text-[#639CC5] font-bold block">🇲🇾 MALAYSIA SEMICONDUCTOR & ASSEMBLY</span>
              <h3 className="text-white font-bold text-base font-display">
                160 ESD Cleanroom Operators & Forklift Logistics Crew
              </h3>
              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                Deployed under strict KESUMA and JTKSM Section 60K audit governance for Penang and Johor industrial parks. Digital employment contracts, medical clearance verification, and RBA 7.0 ethical compliance records were maintained end to end.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-[#011427] border border-[#639CC5]/25 p-6 sm:p-8 rounded-2xl space-y-3">
          <h2 className="text-xl font-bold text-white font-display">
            Verification & Replacement Governance
          </h2>
          <p className="text-sm text-slate-300 font-sans leading-relaxed">
            Employers receive unedited video evidence from each candidate testing bay, passport validity logs, and digital BMET emigration clearance records before deployment authorization. Every batch remains covered by our statutory 90-day skill replacement warranty to safeguard continuous project delivery across European and GCC construction, manufacturing, and logistics sites.
          </p>
        </section>
      </div>
    </div>
  );
}
