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
        <title>Privacy Policy & Data Protection — Keystone Overseas</title>
        <meta name="description" content="Corporate privacy and data protection framework for Keystone Overseas B2B manpower recruitment operations." />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/privacy" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#011427] border border-[#639CC5]/25 rounded-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 font-display">Privacy & Data Governance Policy</h1>
        <p className="text-[#639CC5] text-xs font-mono mb-8">Corporate Governance Standard · Last Updated: November 2026</p>
        
        <Section title="1. Enterprise Data Ingestion">
          <p>Keystone Overseas collects corporate demand specifications, technical trade benchmarks, and candidate biometric/identity dossiers solely to execute authorized cross-border recruitment mandates under sovereign government licenses.</p>
        </Section>
        
        <Section title="2. Candidate Dossier Confidentiality">
          <p>Candidate passports, GAMCA medical records, and BMET Smart Card records are managed through encrypted channels. Trade test video dossiers are transmitted exclusively to accredited foreign employers with active demand orders.</p>
        </Section>
        
        <Section title="3. Consular & Diplomatic Disclosure">
          <p>Data transmission occurs strictly with verified destination-country diplomatic missions (Embassy of Romania, Embassy of Poland, Embassy of Italy, Saudi MOFA/Qiwa, Malaysian High Commission) and the Bangladesh Ministry of Expatriates' Welfare.</p>
        </Section>
        
        <Section title="4. Compliance Inquiries">
          <p>For inquiries regarding corporate data protection or audit trails, contact our Legal & Compliance Desk at <a className="text-[#639CC5] font-bold underline" href={`mailto:${COMPLIANCE_EMAIL}`}>{COMPLIANCE_EMAIL}</a>.</p>
        </Section>
      </main>
    </div>
  );
}

export function TermsOfService() {
  return (
    <div className="pt-24 pb-24 bg-[#03203D] min-h-screen text-slate-100">
      <Helmet>
        <title>Terms of B2B Service & Recruitment SLA — Keystone Overseas</title>
        <meta name="description" content="Commercial recruitment terms and regulatory service level agreement for Keystone Overseas B2B operations." />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/terms" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#011427] border border-[#639CC5]/25 rounded-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 font-display">Terms of B2B Service & Recruitment SLA</h1>
        <p className="text-[#639CC5] text-xs font-mono mb-8">B2B Master Terms · Last Updated: November 2026</p>
        
        <Section title="1. Sovereign Regulatory Compliance">
          <p>All cross-border recruitment contracts execute in strict accordance with the Bangladesh Emigration Ordinance, BMET clearance regulations, and applicable destination-country labor laws (e.g. Romanian Law 53/2003, Polish PIP, Italian CCNL, Saudi Qiwa, Malaysian JTKSM Act 1955).</p>
        </Section>
        
        <Section title="2. Statutory Compliance Guarantee">
          <p>Foreign employers agree to the international RBA 7.0 standard. Workers are mobilized with statutory labor compliance or illegal salary deductions. Violations of this standard result in immediate termination of recruitment agency representation.</p>
        </Section>
        
        <Section title="3. 90-Day Candidate Replacement Warranty">
          <p>Should any mobilized worker fail practical trade testing or medical standards during their 90-day probationary period, Keystone Overseas mobilizes a qualified replacement at zero replacement charge.</p>
        </Section>
        
        <Section title="4. Corporate Procurement Desk">
          <p>Direct all contractual inquiries and demand letter verifications to <a className="text-[#639CC5] font-bold underline" href={`mailto:${B2B_EMAIL}`}>{B2B_EMAIL}</a>.</p>
        </Section>
      </main>
    </div>
  );
}
