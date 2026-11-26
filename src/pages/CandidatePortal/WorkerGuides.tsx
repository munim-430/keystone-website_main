import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  BookOpen,
  Search,
  Clock,
  ArrowRight,
  Wrench,
  FileCheck,
  Plane,
  ShieldCheck,
  CalendarCheck
} from 'lucide-react';
import { useCandidate } from '../../layouts/CandidateContext';
import { WORKER_ARTICLES } from '../../data/workerArticles';

export default function WorkerGuides() {
  const { lang, setActiveTab } = useCandidate();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'test-prep' | 'paperwork' | 'abroad-life'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all' as const, labelBn: 'সব গাইড', labelEn: 'All Guides', icon: BookOpen },
    { id: 'test-prep' as const, labelBn: 'টেস্ট প্রস্তুতি', labelEn: 'Trade Test Prep', icon: Wrench },
    { id: 'paperwork' as const, labelBn: 'সরকারি কাগজপত্র', labelEn: 'BMET & Permits', icon: FileCheck },
    { id: 'abroad-life' as const, labelBn: 'বিদেশের কাজের জীবন', labelEn: 'Work Life Abroad', icon: Plane },
  ];

  const filteredArticles = WORKER_ARTICLES.filter((article) => {
    const matchesCat = selectedCategory === 'all' || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.titleBn.toLowerCase().includes(q) ||
      article.titleEn.toLowerCase().includes(q) ||
      article.excerptBn.toLowerCase().includes(q) ||
      article.excerptEn.toLowerCase().includes(q) ||
      article.corridorTag.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const featuredArticle = WORKER_ARTICLES[0];

  return (
    <div className="space-y-8">
      <Helmet>
        <title>
          {lang === 'bn'
            ? 'কারিগরদের বিদেশ যাত্রার গাইড | কীস্টোন ওভারসিজ'
            : 'Skilled Worker Guides & Tips | Keystone Overseas'}
        </title>
        <meta
          name="description"
          content="Practical Bangla & English field guides for 6G welders, CNC operators, drivers, and electricians: Dhanmondi trade testing tips, BMET Smart Card steps, and European camp life."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.keystoneoverseasbd.com/candidate/guides" />
      </Helmet>

      {/* Hero Header */}
      <div className="bg-[#03203D] text-white rounded-2xl p-6 sm:p-10 relative overflow-hidden shadow-lg border border-[#03203D]">
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-slate-200 text-xs font-mono font-semibold">
            <BookOpen className="w-4 h-4 text-[#EB2F33]" />
            <span>
              {lang === 'bn'
                ? 'কারিগরদের জন্য সহজ গাইড · RL-1840 অনুমোদিত সাব-এজেন্ট'
                : 'SKILLED WORKER HANDBOOK · RL-1840 SUB-AGENT'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold font-display leading-tight">
            {lang === 'bn' ? (
              <>কাজের মানুষদের জানার কথা। সহজ ভাষায়, কোনো রাখঢাক ছাড়া।</>
            ) : (
              <>Practical Field Guides for Bangladeshi Tradespeople.</>
            )}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {lang === 'bn'
              ? 'ধানমন্ডি সেন্টারে পরীক্ষা কেমন হয়, এক্স-রে ওয়েল্ডিংয়ে কী দেখেন, বিএমইটি কার্ড পেতে কী লাগে আর বিদেশে প্রথম সকালটা কেমন কাটে—সবকিছু গল্পের মতো করে পড়ে নিন।'
              : 'Read straight, practical breakdowns on Dhanmondi Bays 01–05 testing, avoiding 6G radiographic weld defects, BMET Smart Card clearance, and European site life.'}
          </p>
        </div>
        <div className="hidden lg:block absolute right-0 bottom-0 top-0 w-1/3 bg-gradient-to-l from-[#1E40AF]/20 to-transparent pointer-events-none" />
      </div>

      {/* Featured Story Card */}
      {selectedCategory === 'all' && !searchQuery && (
        <Link
          to={`/candidate/guides/${featuredArticle.slug}`}
          className="group block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all"
        >
          <div className="grid md:grid-cols-12 items-stretch">
            <div className="md:col-span-5 relative aspect-video md:aspect-auto min-h-[210px] bg-slate-900 overflow-hidden">
              <img
                src={featuredArticle.coverImage}
                alt={lang === 'bn' ? featuredArticle.titleBn : featuredArticle.titleEn}
                width="900"
                height="506"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-[#EB2F33] text-white text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full">
                {lang === 'bn' ? 'প্রথমেই পড়ুন' : 'Start Here'}
              </div>
            </div>
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                  <span className="font-bold text-[#1E40AF]">
                    {lang === 'bn' ? featuredArticle.categoryLabelBn : featuredArticle.categoryLabelEn}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {lang === 'bn' ? featuredArticle.readTimeBn : featuredArticle.readTimeEn}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#03203D] group-hover:text-[#1E40AF] transition-colors font-display leading-snug">
                  {lang === 'bn' ? featuredArticle.titleBn : featuredArticle.titleEn}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'bn' ? featuredArticle.excerptBn : featuredArticle.excerptEn}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EB2F33] group-hover:gap-2.5 transition-all">
                <span>{lang === 'bn' ? 'পুরো লেখাটি পড়ুন' : 'Read Full Field Guide'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Search & Category Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#03203D] text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#EB2F33]' : 'text-slate-500'}`} />
                <span>{lang === 'bn' ? cat.labelBn : cat.labelEn}</span>
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={lang === 'bn' ? 'বিষয় খুঁজুন (যেমন ৬জি, বিএমইটি)...' : 'Search guide (6G, BMET, Romania)...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs text-[#03203D] focus:outline-hidden focus:border-[#03203D]"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <p className="font-bold text-[#03203D] text-sm">
            {lang === 'bn' ? 'এই নামে কোনো লেখা খুঁজে পাওয়া যায়নি।' : 'No guides matched your search.'}
          </p>
          <button
            type="button"
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
            className="text-xs font-bold text-[#EB2F33] underline cursor-pointer"
          >
            {lang === 'bn' ? 'সব গাইড আবার দেখুন' : 'Reset filters'}
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Link
              key={article.id}
              to={`/candidate/guides/${article.slug}`}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={lang === 'bn' ? article.titleBn : article.titleEn}
                    width="900"
                    height="506"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#03203D]/90 backdrop-blur-sm text-white text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-white/20">
                    {lang === 'bn' ? article.categoryLabelBn : article.categoryLabelEn}
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{article.corridorTag}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lang === 'bn' ? article.readTimeBn : article.readTimeEn}
                    </span>
                  </div>

                  <h3 className="font-bold text-[#03203D] text-base leading-snug group-hover:text-[#1E40AF] transition-colors font-display">
                    {lang === 'bn' ? article.titleBn : article.titleEn}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {lang === 'bn' ? article.excerptBn : article.excerptEn}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#EB2F33]">
                <span>{lang === 'bn' ? 'পড়ে দেখুন' : 'Read Guide'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Bottom Direct Booking Strip */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#03203D] font-mono">
            <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
            <span>{lang === 'bn' ? 'কাজের পরীক্ষা দিতে তৈরি?' : 'READY FOR DHANMONDI PRACTICAL TEST?'}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700">
            {lang === 'bn'
              ? 'কোনো দালাল ছাড়াই আজই আপনার সুবিধামতো দিনের টেস্ট স্লট ঠিক করে নিন।'
              : 'Book your practical testing bay slot directly without intermediaries.'}
          </p>
        </div>

        <Link
          to="/candidate"
          onClick={() => setActiveTab('schedule')}
          className="inline-flex items-center justify-center gap-2 bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold px-5 py-3 rounded-xl shadow-xs transition-all shrink-0"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>{lang === 'bn' ? 'সরাসরি টেস্ট স্লট নিন' : 'Book Testing Bay'}</span>
        </Link>
      </div>
    </div>
  );
}
