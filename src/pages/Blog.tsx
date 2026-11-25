import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Clock, 
  Calendar, 
  User, 
  ArrowRight, 
  ShieldCheck, 
  FileText, 
  Tag, 
  ChevronRight,
  SlidersHorizontal
} from 'lucide-react';
import { ARTICLES, Article } from '../data/articles';
import DemandOrderModal from '../components/DemandOrderModal';
import { BRAND_NAME, RECRUITING_LICENSE } from '../constants';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Intelligence' },
    { id: 'Corridor Regulatory', label: 'Corridor Regulatory' },
    { id: 'Trade Testing', label: 'Trade Testing & Quality' },
    { id: 'Compliance & Standards', label: 'Compliance & Standards' },
  ];

  const filteredArticles = ARTICLES.filter((art) => {
    const matchesSearch = 
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === 'all' || art.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-white text-[#03203D] font-sans selection:bg-red-100 selection:text-[#EB2F33]">
      <Helmet>
        <title>Corridor & Compliance Briefs | Keystone (RL-1840)</title>
        <meta 
          name="description" 
          content="Authoritative legal guides, technical trade-testing protocols, and European cross-border labor compliance whitepapers from Keystone Overseas." 
        />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/blog" />
      </Helmet>

      {/* Hero Header */}
      <section className="bg-[#03203D] text-white py-16 md:py-20 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 mix-blend-overlay">
          <img src="/hero-bangladeshi-workers-europe.webp" alt="European project site" width="1376" height="768" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#03203D] via-[#03203D]/95 to-[#03203D]/80" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-white text-xs font-mono font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
              <span>SOVEREIGN WORKFORCE INTELLIGENCE · {RECRUITING_LICENSE}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display">
              Corridor Intelligence & Compliance Articles.
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Exhaustive operational analysis for European Tier-1 general contractors, EPC consortiums, and staffing aggregators procuring skilled technical trades from Bangladesh.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-6 bg-slate-50 border-b border-slate-200 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#03203D] text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-[#03203D]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guides, regulations, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-xs text-[#03203D] bg-white focus:outline-hidden focus:border-[#03203D] w-full md:w-72 shadow-2xs font-mono"
            />
          </div>

        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20 text-slate-500 font-mono text-sm">
              No intelligence briefings match your search criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Cover Image Frame */}
                    <Link to={`/blog/${article.slug}`} className="block relative aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        width="900"
                        height="506"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      {/* Category Tag */}
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#03203D]/90 text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded backdrop-blur-xs border border-white/10 uppercase tracking-wide">
                          {article.category}
                        </span>
                      </div>

                      {/* Read Time Tag */}
                      <div className="absolute bottom-3 right-3 bg-black/80 text-white font-mono text-[10px] px-2 py-0.5 rounded font-bold flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{article.readTime}</span>
                      </div>
                    </Link>

                    {/* Article Card Body */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono mb-2">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{article.date}</span>
                      </div>

                      <h2 className="text-base sm:text-lg font-extrabold text-[#03203D] group-hover:text-[#1E40AF] transition-colors leading-snug font-display">
                        <Link to={`/blog/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5 line-clamp-3">
                        {article.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {article.tags.slice(0, 3).map((tag, tIdx) => (
                          <span key={tIdx} className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold border border-slate-200">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700">{article.author.name}</span>
                    </div>

                    <Link
                      to={`/blog/${article.slug}`}
                      className="text-xs font-bold text-[#EB2F33] hover:text-[#D62226] flex items-center gap-1 transition-colors group-hover:translate-x-1 duration-200"
                    >
                      <span>Read Briefing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Demand Order Action Strip */}
      <section className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-extrabold text-[#03203D] font-display">
              Procuring Technical Workforce for European Contracts?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Connect directly with our Dhanmondi B2B recruitment desk for quota assessment and trade-test booking.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Submit Institutional Demand Order</span>
          </button>
        </div>
      </section>

      <DemandOrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
