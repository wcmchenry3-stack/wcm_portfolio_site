import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n/i18n.js';
import { useHtmlAttributes } from './i18n/useHtmlAttributes.js';
import { Navbar } from './components/layout/Navbar.jsx';
import { Footer } from './components/layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { resumeEnabled } from './config/features.js';

// The env check is inline (not via resumeEnabled) so Vite replaces it with
// a literal and Rollup drops the resume chunk from builds with the resume
// off (#263).
const Resume =
  import.meta.env.VITE_ENABLE_RESUME !== 'false'
    ? lazy(() => import('./pages/Resume.jsx'))
    : null;

/**
 * The page routes. Exported so tests can render them inside a
 * MemoryRouter; the Suspense boundary covers the lazy resume chunk so
 * only the page area waits on it, not the navbar.
 */
export function AppRoutes() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        {resumeEnabled() && Resume && (
          <Route path="/resume" element={<Resume />} />
        )}
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

function AppContent() {
  useHtmlAttributes();
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-brand-dark font-sans">
        <Navbar />
        <AppRoutes />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Suspense fallback={null}>
        <AppContent />
      </Suspense>
    </I18nextProvider>
  );
}
