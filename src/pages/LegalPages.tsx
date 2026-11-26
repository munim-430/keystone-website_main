import type { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { B2B_EMAIL, COMPLIANCE_EMAIL, BRAND_NAME } from '../constants';

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-xl font-bold text-white mb-3 font-display">{title}</h2>
    <div className="text-slate-300 text-sm leading-relaxed space-y-3 font-sans">{children}</div>
  </section>
);

export function PrivacyPolicy() {
  return (
    <div className="pt-24 pb-24 bg-[#03203D] min-h-screen text-slate-100">
      <Helmet>
        <title>Privacy & Data Protection | Keystone Overseas</title>
        <meta name="description" content="Corporate privacy, GDPR safeguards, and BMET dossier governance policy for Keystone Overseas (DSCC TRAD/DSCC/020645/2026) operating under BMET RL-1840." />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/privacy" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#011427] border border-[#639CC5]/25 rounded-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 font-display">Privacy & Data Governance Policy</h1>
        <p className="text-[#639CC5] text-xs font-mono mb-8">Corporate Governance Standard · Last Updated: November 2026</p>
        
        <Section title="1. Enterprise Demand & Candidate Data Ingestion">
          <p>{BRAND_NAME} (DSCC Trade License TRAD/DSCC/020645/2026, Category: Consultant), operating as an authorized sub-agent under accredited BMET Recruiting License RL-1840, collects corporate employer demand specifications, technical trade benchmarks, passport identifiers, and candidate assessment dossiers solely to execute authorized cross-border manpower coordination mandates.</p>
          <p>Personal data submitted by corporate procurement officers or skilled Bangladeshi tradespeople through our Dhanmondi assessment registry is processed strictly on lawful contractual necessity and explicit applicant consent.</p>
        </Section>
        
        <Section title="2. Candidate Dossier Confidentiality & Encryption">
          <p>Candidate passports, police clearance certificates, GAMCA medical fitness records, and BMET Smart Card biometric enrollments are stored inside encrypted infrastructure with role-based access control. Practical trade test video portfolios captured at our Dhanmondi bays are watermarked and transmitted exclusively to accredited foreign employers reviewing verified manpower quotas.</p>
        </Section>
        
        <Section title="3. Consular, Diplomatic & European Transfer Safeguards">
          <p>Cross-border dossier transfers adhere to European Union GDPR principles and statutory bilateral protocols. Official documentation is shared exclusively with designated diplomatic missions, immigration directorates, and labor platforms—including Romania IGI, Poland Voivodeship offices, Italy Sportello Unico, Saudi Qiwa/Musaned, Malaysian JTKSM, and Bangladesh BMET.</p>
        </Section>

        <Section title="4. Data Retention, Correction & Erasure Rights">
          <p>Active mobilization records are retained only for the statutory duration mandated under the Bangladesh Emigration Rules and destination-country labor inspection frameworks. Candidates and institutional clients may request access, factual rectification, or archival deletion of non-statutory personal records upon completion of deployment.</p>
        </Section>
        
        <Section title="5. Compliance & Data Protection Desk">
          <p>For inquiries regarding corporate data protection, bilateral audit trails, or GDPR data subject requests, contact our Legal &amp; Compliance Desk directly at <a className="text-[#639CC5] font-bold underline" href={`mailto:${COMPLIANCE_EMAIL}`}>{COMPLIANCE_EMAIL}</a>.</p>
        </Section>
      </main>
    </div>
  );
}

export function TermsOfService() {
  return (
    <div className="pt-24 pb-24 bg-[#03203D] min-h-screen text-slate-100">
      <Helmet>
        <title>Terms of B2B Service & SLA | Keystone Overseas</title>
        <meta name="description" content="Commercial workforce consultancy terms, RBA 7.0 governance, and RL-1840 sub-agent service level agreement for Keystone Overseas." />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/terms" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#011427] border border-[#639CC5]/25 rounded-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 font-display">Terms of B2B Service & Recruitment SLA</h1>
        <p className="text-[#639CC5] text-xs font-mono mb-8">B2B Master Terms · Last Updated: November 2026</p>
        
        <Section title="1. Regulatory Registration & RL-1840 Sub-Agent Mandate">
          <p>All cross-border workforce consultancy and screening services executed by {BRAND_NAME} operate under Dhaka South City Corporation Trade License TRAD/DSCC/020645/2026 (Consultant) and an authorized sub-agent mandate under accredited BMET Recruiting License RL-1840, complying with the Overseas Employment and Migrants Act, BMET emigration clearance regulations, Romanian Law 53/2003, Poland Labor Code, Italian Decreto Flussi CCNL, Saudi Qiwa regulations, and Malaysian JTKSM Section 60K.</p>
        </Section>
        
        <Section title="2. Ethical RBA 7.0 Governance & Workplace Welfare">
          <p>Accredited foreign employers and project contractors affirm full adherence to the Responsible Business Alliance (RBA 7.0) and ILO fair recruitment principles. Every mobilized candidate receives a transparent bilingual employment agreement verified prior to BMET Smart Card issuance, ensuring safe accommodation, documented occupational safety orientation, and timely wage protection.</p>
        </Section>
        
        <Section title="3. Practical Trade Invigilation & 90-Day Replacement Warranty">
          <p>Candidates undergo hands-on physical trade testing at our Sobhanbag, Dhanmondi workshops with continuous unedited video verification prior to visa lodgment. Should any mobilized worker fail agreed technical standards or occupational medical criteria during their initial 90-day probationary period on site, Keystone Overseas executes a verified replacement mobilization under contractual SLA warranty.</p>
        </Section>

        <Section title="4. Mobilization Timelines & Dispute Resolution">
          <p>Standard permit-to-boarding workflows execute within agreed corridor timelines subject to embassy biometric scheduling and sovereign ministry processing. Commercial SLA disputes are resolved first through joint bilateral compliance review in Dhaka and, where required, institutional arbitration under recognized chambers of commerce.</p>
        </Section>
        
        <Section title="5. Corporate Procurement Desk">
          <p>Direct all demand letter submissions, embassy Power of Attorney attestations, and institutional SLA inquiries to <a className="text-[#639CC5] font-bold underline" href={`mailto:${B2B_EMAIL}`}>{B2B_EMAIL}</a>.</p>
        </Section>
      </main>
    </div>
  );
}
