export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Corridor Regulatory' | 'Trade Testing' | 'Compliance & Standards';
  author: {
    name: string;
  };
  date: string;
  readTime: string;
  coverImage: string;
}

export const ARTICLE_SUMMARIES: ArticleSummary[] = [
  {
    id: 'art-1',
    slug: 'european-quota-igi-work-permit-fast-track-guide',
    title: '2025/2026 European Quota & IGI Work Permit Fast-Track Guide: Sourcing Bangladeshi Technical Talent',
    excerpt:
      'Strategic operational breakdown for European general contractors and staffing aggregators navigating Romanian IGI Aviz de Muncă quotas, Poland Voivodeship Type A biometric pipelines, and Italian Decreto Flussi attestation.',
    category: 'Corridor Regulatory',
    author: { name: 'Hasibul Munim' },
    date: 'November 24, 2026',
    readTime: '8 min read',
    coverImage: '/hero-bangladeshi-workers-europe.webp',
  },
  {
    id: 'art-2',
    slug: 'dhanmondi-bay-03-iso-9606-radiographic-welding-standard',
    title: 'Inside Dhanmondi Bay 03: The ISO 9606-1 & AWS D1.1 Radiographic Welding Standard',
    excerpt:
      'A technical audit of Keystone Overseas physical screening bays in Dhaka. How 3G/6G welders, structural fitters, and CNC operators undergo non-destructive examination (NDE) and radiographic X-ray testing before European deployment.',
    category: 'Trade Testing',
    author: { name: 'Engr. Tariqul Islam' },
    date: 'November 20, 2026',
    readTime: '7 min read',
    coverImage: '/hero-welder.webp',
  },
  {
    id: 'art-3',
    slug: 'statutory-compliance-standard-rba-compliance',
    title: 'The Statutory Compliance Standard: Why European General Contractors Choose Direct Sovereign Channels',
    excerpt:
      'Under EU CSDDD and the German Supply Chain Due Diligence Act (LkSG), legacy broker kickbacks and worker regulatory liability are corporate liabilities. Here is how Keystone Overseas sovereign model guarantees 100% RBA 7.0 compliance.',
    category: 'Compliance & Standards',
    author: { name: 'Legal & Compliance Directorate' },
    date: 'November 15, 2026',
    readTime: '9 min read',
    coverImage: '/hero-bangladeshi-workers-europe.webp',
  },
];
