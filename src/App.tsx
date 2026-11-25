import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import B2BLayout from './layouts/B2BLayout';
import Home from './pages/Home';

const CandidateLayout = lazy(() => import('./layouts/CandidateLayout'));
const CandidatePortal = lazy(() => import('./pages/CandidatePortal/CandidatePortal'));
const WorkerGuides = lazy(() => import('./pages/CandidatePortal/WorkerGuides'));
const WorkerGuidePost = lazy(() => import('./pages/CandidatePortal/WorkerGuidePost'));

const WorkerPortal = lazy(() => import('./pages/WorkerPortal'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Romania = lazy(() => import('./pages/corridors/Romania'));
const Poland = lazy(() => import('./pages/corridors/Poland'));
const Italy = lazy(() => import('./pages/corridors/Italy'));
const SaudiArabia = lazy(() => import('./pages/corridors/SaudiArabia'));
const Malaysia = lazy(() => import('./pages/corridors/Malaysia'));
const PrivacyPolicy = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicy })));
const TermsOfService = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsOfService })));
const VerifiedSuccessStories = lazy(() =>
  import('./components/TrustAndSchema').then((m) => ({ default: m.VerifiedSuccessStories }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FBFBFD] text-[#03203D]">
      <div className="w-6 h-6 rounded-full border-2 border-[#03203D] border-t-transparent animate-spin" />
    </div>
  );
}

function RedirectToAcademy() {
  React.useEffect(() => {
    window.location.href = 'https://keystoneacademy.bd';
  }, []);
  return (
    <div className="min-h-screen bg-[#03203D] flex items-center justify-center p-4">
      <div className="text-center font-mono text-sm text-[#639CC5]">
        Redirecting to Keystone Academy (Higher Education Division) at keystoneacademy.bd…
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-[#03203D] flex flex-col items-center justify-center text-center px-4 pt-24 pb-24 text-slate-100 font-sans">
      <div className="text-6xl mb-4 text-[#639CC5]">404</div>
      <h1 className="text-3xl font-extrabold text-white mb-3 font-display">Page Not Found</h1>
      <p className="text-[#639CC5] mb-8 text-sm max-w-md">
        This resource does not exist on the Keystone Overseas B2B recruitment portal.
      </p>
      <a 
        href="/" 
        className="bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg shadow-lg transition-all"
      >
        Return to B2B Homepage
      </a>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ErrorBoundary>
          <ScrollToTop />
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              {/* Standalone Worker-Side Candidate Portal (Isolated Layout & Mobile-First UX) */}
              <Route path="/candidate" element={<CandidateLayout />}>
                <Route index element={<CandidatePortal />} />
                <Route path="guides" element={<WorkerGuides />} />
                <Route path="guides/:slug" element={<WorkerGuidePost />} />
                <Route path="*" element={<Navigate to="/candidate" replace />} />
              </Route>
              <Route path="/worker-apply" element={<Navigate to="/candidate" replace />} />

              {/* Corporate B2B Platform (Standard Navbar, Compliance Strip & B2B Footer) */}
              <Route element={<B2BLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/worker-portal" element={<WorkerPortal />} />
                <Route path="/workers" element={<Navigate to="/worker-portal" replace />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/articles" element={<Navigate to="/blog" replace />} />
                <Route path="/articles/:slug" element={<Navigate to="/blog/:slug" replace />} />
                <Route path="/romania" element={<Romania />} />
                <Route path="/poland" element={<Poland />} />
                <Route path="/italy" element={<Italy />} />
                <Route path="/saudi-arabia" element={<SaudiArabia />} />
                <Route path="/malaysia" element={<Malaysia />} />
                <Route path="/success-stories" element={<VerifiedSuccessStories />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />

                {/* Legacy Manpower Path Normalization */}
                <Route path="/manpower-recruitment" element={<Navigate to="/" replace />} />
                <Route path="/manpower-recruitment/:region" element={<Navigate to="/" replace />} />
                <Route path="/workforce" element={<Navigate to="/" replace />} />
                <Route path="/bn/manpower-recruitment" element={<Navigate to="/" replace />} />
                <Route path="/bn/manpower/:region" element={<Navigate to="/" replace />} />

                {/* Absolute Separation: Student Consultancy Routed to keystoneacademy.bd */}
                <Route path="/student-consultancy" element={<RedirectToAcademy />} />
                <Route path="/student-consultancy/*" element={<RedirectToAcademy />} />
                <Route path="/bn/student-consultancy" element={<RedirectToAcademy />} />
                <Route path="/bn/study/*" element={<RedirectToAcademy />} />
                <Route path="/bn/guide/*" element={<RedirectToAcademy />} />
                <Route path="/districts" element={<RedirectToAcademy />} />
                <Route path="/compare" element={<RedirectToAcademy />} />

                {/* Catch-All */}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </Router>
    </HelmetProvider>
  );
}
