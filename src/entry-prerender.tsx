import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';

import B2BLayout from './layouts/B2BLayout';
import CandidateLayout from './layouts/CandidateLayout';
import CandidatePortal from './pages/CandidatePortal/CandidatePortal';
import WorkerGuides from './pages/CandidatePortal/WorkerGuides';
import WorkerGuidePost from './pages/CandidatePortal/WorkerGuidePost';

import Home from './pages/Home';
import WorkerPortal from './pages/WorkerPortal';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Romania from './pages/corridors/Romania';
import Poland from './pages/corridors/Poland';
import Italy from './pages/corridors/Italy';
import SaudiArabia from './pages/corridors/SaudiArabia';
import Malaysia from './pages/corridors/Malaysia';
import { PrivacyPolicy, TermsOfService } from './pages/LegalPages';
import { VerifiedSuccessStories } from './components/TrustAndSchema';

import { ARTICLES } from './data/articles';
import { WORKER_ARTICLES } from './data/workerArticles';

export const PRERENDER_ROUTES: string[] = [
  '/',
  '/worker-portal',
  '/romania',
  '/poland',
  '/italy',
  '/saudi-arabia',
  '/malaysia',
  '/blog',
  ...ARTICLES.map((a) => `/blog/${a.slug}`),
  '/success-stories',
  '/candidate',
  '/candidate/guides',
  ...WORKER_ARTICLES.map((w) => `/candidate/guides/${w.slug}`),
  '/privacy',
  '/terms',
];

export function renderRoute(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <Routes>
          <Route path="/candidate" element={<CandidateLayout />}>
            <Route index element={<CandidatePortal />} />
            <Route path="guides" element={<WorkerGuides />} />
            <Route path="guides/:slug" element={<WorkerGuidePost />} />
          </Route>

          <Route element={<B2BLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/worker-portal" element={<WorkerPortal />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/romania" element={<Romania />} />
            <Route path="/poland" element={<Poland />} />
            <Route path="/italy" element={<Italy />} />
            <Route path="/saudi-arabia" element={<SaudiArabia />} />
            <Route path="/malaysia" element={<Malaysia />} />
            <Route path="/success-stories" element={<VerifiedSuccessStories />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Route>
        </Routes>
      </StaticRouter>
    </HelmetProvider>
  );

  const helmet = helmetContext.helmet;
  return {
    html: appHtml,
    title: helmet?.title?.toString() || '',
    meta: helmet?.meta?.toString() || '',
    link: helmet?.link?.toString() || '',
    script: helmet?.script?.toString() || '',
  };
}
