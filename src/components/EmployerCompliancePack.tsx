import { FileCheck2, Landmark, Mail, MessageCircle } from 'lucide-react';

export interface EmployerCostRow {
  item: string;
  benchmark: string;
  notes: string;
}

interface EmployerCompliancePackProps {
  country: string;
  authority: string;
  employerDocs: string[];
  costRows: EmployerCostRow[];
  footnote: string;
}

export function buildCorridorServiceSchema({
  country,
  path,
  serviceType,
  description,
}: {
  country: string;
  path: string;
  serviceType: string;
  description: string;
}) {
  const url = `https://www.keystoneoverseasbd.com${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}/#service`,
        name: `${country} Workforce Recruitment & Mobilization`,
        serviceType,
        description,
        url,
        provider: { '@id': 'https://www.keystoneoverseasbd.com/#organization' },
        areaServed: [
          { '@type': 'Country', name: country },
          { '@type': 'Country', name: 'Bangladesh' },
        ],
        audience: {
          '@type': 'BusinessAudience',
          audienceType: `Employers, general contractors, and staffing agencies in ${country}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.keystoneoverseasbd.com/' },
          { '@type': 'ListItem', position: 2, name: `${country} Manpower Recruitment`, item: url },
        ],
      },
    ],
  };
}

export default function EmployerCompliancePack({
  country,
  authority,
  employerDocs,
  costRows,
  footnote,
}: EmployerCompliancePackProps) {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200" aria-labelledby="employer-compliance-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-2 block">
            EMPLOYER ONBOARDING &amp; STATUTORY BUDGET
          </span>
          <h2 id="employer-compliance-heading" className="text-3xl sm:text-4xl font-extrabold text-[#03203D] font-display">
            What {country} Employers Need to Sponsor Bangladeshi Workers.
          </h2>
          <p className="text-sm text-slate-600 mt-3">
            A practical pre-filing checklist for HR and procurement teams working with {authority}, plus indicative statutory employer-side costs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <FileCheck2 className="w-5 h-5 text-[#1E40AF]" />
              </div>
              <h3 className="font-bold text-[#03203D] text-lg font-display">Employer Document Checklist</h3>
            </div>
            <ul className="space-y-3">
              {employerDocs.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-1 w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-black flex items-center justify-center flex-shrink-0 border border-emerald-200">
                    {idx + 1}
                  </span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Landmark className="w-5 h-5 text-[#1E40AF]" />
              </div>
              <h3 className="font-bold text-[#03203D] text-lg font-display">Indicative Employer Cost Benchmarks</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[#03203D]">
                    <th className="pb-3 pr-3 font-bold">Cost Item</th>
                    <th className="pb-3 pr-3 font-bold whitespace-nowrap">Benchmark</th>
                    <th className="pb-3 font-bold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {costRows.map((row, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="py-3 pr-3 font-semibold text-slate-800">{row.item}</td>
                      <td className="py-3 pr-3 font-mono font-bold text-[#1E40AF] whitespace-nowrap">{row.benchmark}</td>
                      <td className="py-3 text-slate-600 leading-relaxed">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed mt-4 pt-3 border-t border-slate-100">{footnote}</p>
          </div>
        </div>

        <div className="mt-8 bg-[#03203D] text-white rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-bold text-sm">Direct B2B Corridor Desk — Dhaka Headquarters</div>
            <p className="text-xs text-slate-300 mt-1">Share your draft demand letter or quota notice for a document-gap review within 4 business hours.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-mono">
            <a href="mailto:b2b@keystoneoverseasbd.com" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2.5 rounded-lg transition-colors">
              <Mail className="w-4 h-4 text-blue-300" /> b2b@keystoneoverseasbd.com
            </a>
            <a href="https://wa.me/8801941646278" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-lg transition-colors">
              <MessageCircle className="w-4 h-4" /> +880 1941 646278
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
