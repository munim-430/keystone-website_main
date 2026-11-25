import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  User, 
  ShieldCheck, 
  CheckCircle2, 
  Share2, 
  FileText, 
  ArrowRight,
  Building2,
  Phone
} from 'lucide-react';
import { getArticleBySlug, ARTICLES } from '../data/articles';
import DemandOrderModal from '../components/DemandOrderModal';
import { BRAND_NAME, RECRUITING_LICENSE, PHONE_DISPLAY, B2B_EMAIL } from '../constants';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="min-h-screen bg-white py-24 text-center px-4">
        <h1 className="text-2xl font-bold text-[#03203D]">Article Not Found</h1>
        <p className="text-sm text-slate-600 mt-2">The requested intelligence briefing does not exist.</p>
        <Link to="/blog" className="mt-4 inline-block bg-[#03203D] text-white text-xs font-bold px-4 py-2 rounded-lg">
          Return to Intelligence Index
        </Link>
      </div>
    );
  }

  const relatedArticles = ARTICLES.filter(a => a.id !== article.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-white text-[#03203D] font-sans selection:bg-red-100 selection:text-[#EB2F33]">
      <Helmet>
        <title>
          {article.title.length > 46
            ? `${article.title.slice(0, 45).trimEnd()} | Keystone`
            : `${article.title} | Keystone`}
        </title>
        <meta name="description" content={article.excerpt} />
        <link rel="canonical" href={`https://www.keystoneoverseasbd.com/blog/${article.slug}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TechArticle",
            "headline": article.title,
            "description": article.excerpt,
            "image": `https://www.keystoneoverseasbd.com${article.coverImage}`,
            "datePublished": article.date,
            "author": {
              "@type": "Person",
              "name": article.author.name,
              "jobTitle": article.author.role,
              "worksFor": {
                "@type": "Organization",
                "name": BRAND_NAME
              }
            },
            "publisher": {
              "@type": "Organization",
              "name": BRAND_NAME,
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.keystoneoverseasbd.com/logo.svg"
              }
            }
          })}
        </script>
      </Helmet>

      {/* Breadcrumb Navigation Strip */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-xs font-mono text-slate-500">
          <Link to="/blog" className="flex items-center gap-1.5 hover:text-[#03203D] transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Intelligence Index</span>
          </Link>
          <span className="text-[#03203D] font-bold uppercase">{article.category}</span>
        </div>
      </div>

      {/* Main Article Container */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        
        {/* Article Header */}
        <header className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
            <span className="bg-[#03203D] text-white px-2.5 py-0.5 rounded font-bold uppercase tracking-wider text-[10px]">
              {article.category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.date}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#03203D] tracking-tight leading-[1.15] font-display">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
            {article.excerpt}
          </p>

          {/* Author Byline Box */}
          <div className="pt-4 pb-2 border-y border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#03203D] text-white flex items-center justify-center font-bold text-sm">
                {article.author.name.charAt(0)}
              </div>
              <div>
                <div className="text-xs font-bold text-[#03203D] font-display">{article.author.name}</div>
                <div className="text-[11px] text-slate-500">{article.author.role}</div>
                <div className="text-[10px] font-mono text-[#1E40AF]">{article.author.organization}</div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-400 hidden sm:block">
              RL-1840 Regulatory Clearance
            </div>
          </div>
        </header>

        {/* Feature Cover Image */}
        <div className="rounded-2xl overflow-hidden mb-10 shadow-lg border border-slate-200 aspect-video max-h-[460px] w-full bg-slate-900">
          <img
            src={article.coverImage}
            alt={article.title}
            width="1200"
            height="675"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Executive Key Takeaways Card */}
        {article.keyTakeaways && article.keyTakeaways.length > 0 && (
          <div className="bg-slate-50 rounded-2xl p-6 border-l-4 border-[#03203D] shadow-xs mb-10">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#03203D] flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
              <span>Executive Briefing Key Takeaways</span>
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {article.keyTakeaways.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Article Body Content (Rendered Markdown) */}
        <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-[#03203D] prose-h2:text-2xl prose-h2:font-extrabold prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:font-bold prose-h3:mt-6 prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-code:font-mono prose-code:text-[#03203D] prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-table:font-mono text-sm sm:text-base leading-relaxed">
          <div className="whitespace-pre-line">
            {article.content}
          </div>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap gap-2">
          {article.tags.map((tag, i) => (
            <span key={i} className="text-xs font-mono bg-slate-100 text-slate-700 px-3 py-1 rounded-md border border-slate-200">
              #{tag}
            </span>
          ))}
        </div>

        {/* Embedded Executive Demand Order Box */}
        <div className="mt-12 p-8 rounded-2xl bg-[#03203D] text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-white text-xs font-mono font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#EB2F33]" />
              <span>DIRECT CORRIDOR MOBILIZATION</span>
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight font-display">
              Need Verified Technical Manpower for Your Projects?
            </h3>

            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Keystone Overseas operates specialized trade-testing bays in Dhanmondi, Dhaka. Sourcing 3G/6G welders, CNC machinists, heavy equipment crews, and automated logistics personnel with guaranteed 45-day SLAs and 100% regulatory indemnity.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit Institutional Demand Order</span>
              </button>

              <a
                href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold px-5 py-3.5 rounded-xl transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>B2B Desk: {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-200">
            <h3 className="text-xl font-extrabold text-[#03203D] font-display mb-6">
              Related Corridor Intelligence Briefings
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map(rel => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="bg-slate-50 hover:bg-white border border-slate-200 p-5 rounded-xl transition-all shadow-2xs hover:shadow-md flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#1E40AF] uppercase">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-bold text-[#03203D] group-hover:text-[#1E40AF] mt-1 font-display line-clamp-2">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>{rel.readTime}</span>
                    <span className="text-[#EB2F33] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Read Brief <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </article>

      <DemandOrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
