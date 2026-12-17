import React from 'react';
import { Link, useParams, Navigate, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  Share2,
  CalendarCheck,
  Phone,
  ShieldCheck,
  Lightbulb
} from 'lucide-react';
import { useCandidate } from '../../layouts/CandidateContext';
import { WORKER_ARTICLES, getWorkerArticleBySlug } from '../../data/workerArticles';
import { PHONE_DISPLAY } from '../../constants';

export default function WorkerGuidePost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { lang, setActiveTab } = useCandidate();

  const article = slug ? getWorkerArticleBySlug(slug) : undefined;
  if (!article) {
    return <Navigate to="/candidate/guides" replace />;
  }

  const currentIndex = WORKER_ARTICLES.findIndex((a) => a.slug === article.slug);
  const nextArticle = WORKER_ARTICLES[(currentIndex + 1) % WORKER_ARTICLES.length];

  const title = lang === 'bn' ? article.titleBn : article.titleEn;
  const excerpt = lang === 'bn' ? article.excerptBn : article.excerptEn;
  const canonicalUrl = `https://www.keystoneoverseasbd.com/candidate/guides/${article.slug}`;

  const handleBookSlot = () => {
    setActiveTab('schedule');
    navigate('/candidate');
  };

  const handleWhatsAppShare = () => {
    const shareText = `${title}\n${canonicalUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: excerpt,
    image: ['https://www.keystoneoverseasbd.com/hero-bangladeshi-workers-europe.webp'],
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    author: {
      '@type': 'Organization',
      name: 'Keystone Overseas (RL-1840 Sub-Agent)',
    },
    publisher: { '@id': 'https://www.keystoneoverseasbd.com/#organization' },
    mainEntityOfPage: canonicalUrl,
  };

  return (
    <article className="max-w-3xl mx-auto space-y-6">
      <Helmet>
        <title>
          {title.length > 46
            ? `${title.slice(0, 45).trimEnd()} | Keystone`
            : `${title} | Keystone`}
        </title>
        <meta name="description" content={excerpt} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      {/* Back Link & Share Row */}
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/candidate/guides"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#03203D] hover:text-[#EB2F33] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'সব গাইডে ফিরে যান' : 'Back to All Guides'}</span>
        </Link>

        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-2xs cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপে শেয়ার করুন' : 'Share on WhatsApp'}</span>
        </button>
      </div>

      {/* Main White Story Card */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="relative aspect-video bg-slate-900 overflow-hidden">
          <img
            src={article.coverImage}
            alt={title}
            width="1200"
            height="675"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
            <span className="bg-[#EB2F33] px-3 py-1 rounded-full font-bold text-[11px]">
              {lang === 'bn' ? article.categoryLabelBn : article.categoryLabelEn}
            </span>
            <span className="font-mono bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full border border-white/15 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              {lang === 'bn' ? article.readTimeBn : article.readTimeEn}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          {/* Header */}
          <header className="space-y-3 border-b border-slate-100 pb-6">
            <span className="text-[11px] font-mono text-[#1E40AF] font-bold uppercase tracking-wider block">
              {article.corridorTag}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#03203D] font-display leading-snug">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {excerpt}
            </p>
            <div className="text-xs font-mono text-slate-400 pt-1">
              {lang === 'bn' ? article.authorBn : article.authorEn} · {article.datePublished}
            </div>
          </header>

          {/* Body Sections */}
          <div className="space-y-7">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#03203D] font-display">
                  {lang === 'bn' ? sec.headingBn : sec.headingEn}
                </h2>
                <div className="space-y-3.5 text-[15px] sm:text-base text-slate-700 leading-[1.85]">
                  {(lang === 'bn' ? sec.paragraphsBn : sec.paragraphsEn).map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
                {(lang === 'bn' ? sec.calloutBn : sec.calloutEn) && (
                  <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3 text-sm leading-relaxed">
                    <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <p>{lang === 'bn' ? sec.calloutBn : sec.calloutEn}</p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Checklist Box */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="text-sm font-bold text-[#03203D] uppercase tracking-wider font-display flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#EB2F33]" />
              <span>{lang === 'bn' ? article.checklistTitleBn : article.checklistTitleEn}</span>
            </h3>
            <ul className="space-y-2.5">
              {(lang === 'bn' ? article.checklistBn : article.checklistEn).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Worker Conversion CTA */}
          <div className="bg-[#03203D] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <h4 className="font-bold text-lg font-display">
                {lang === 'bn' ? 'নিজের হাতের কাজ দেখাতে চান?' : 'Ready to Prove Your Trade Skill?'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === 'bn'
                  ? 'সরাসরি ধানমন্ডি ১৬ নম্বর রোডের সেন্টারে এসে কাজের পরীক্ষা দিন। কোনো দালালের কাছে যাবেন না।'
                  : 'Reserve your practical assessment slot at Sobhanbag Road No. 16 directly—zero middlemen.'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleBookSlot}
                className="bg-[#EB2F33] hover:bg-[#D62226] text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{lang === 'bn' ? 'পরীক্ষার দিন বুক করুন' : 'Book Bay Slot'}</span>
              </button>
              <a
                href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>{lang === 'bn' ? 'সরাসরি কল' : 'Call Desk'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Next Guide Card */}
      <Link
        to={`/candidate/guides/${nextArticle.slug}`}
        className="flex items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#03203D] transition-all group shadow-2xs"
      >
        <div className="space-y-1 min-w-0">
          <span className="text-[11px] font-mono text-slate-400 uppercase block">
            {lang === 'bn' ? 'পরবর্তী গাইড পড়ুন' : 'Next Recommended Guide'}
          </span>
          <span className="font-bold text-sm sm:text-base text-[#03203D] group-hover:text-[#1E40AF] block truncate">
            {lang === 'bn' ? nextArticle.titleBn : nextArticle.titleEn}
          </span>
        </div>
        <ArrowRight className="w-5 h-5 text-[#EB2F33] shrink-0 group-hover:translate-x-1 transition-transform" />
      </Link>
    </article>
  );
}
