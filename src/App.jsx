import { useCallback, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Loader from './components/layout/Loader';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';
import AllProjectsPage from './pages/AllProjectsPage';
import BrandPage from './pages/BrandPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import { getUiVersion } from './lib/uiVersion';
import Opening from './v2/Opening';

// The opening plays every time the plain home page is loaded or refreshed.
// Moving between pages doesn't replay it: that never reloads the app. A shared
// link to a project or a #section gets its content immediately, and visitors
// who ask for reduced motion don't get it at all.
function shouldShowIntro() {
  try {
    const { pathname, hash } = window.location;
    if (pathname !== '/' || hash) return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

// Decided once, as the page loads. A refresh would otherwise put the reader
// back where they had scrolled to, with the opening playing out of sight.
const PLAY_OPENING = shouldShowIntro();
if (PLAY_OPENING) window.history.scrollRestoration = 'manual';

export default function App() {
  const [introVisible, setIntroVisible] = useState(PLAY_OPENING);

  const handleIntroDone = useCallback(() => {
    window.history.scrollRestoration = 'auto';
    setIntroVisible(false);
    // The page was inert behind the loader, so route-change focus didn't
    // land; put it at the top of the content now.
    requestAnimationFrame(() => {
      document.querySelector('#main h1')?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <>
      {/* display: contents keeps this wrapper out of layout (the navbar's
          sticky positioning still sees the document as its container). */}
      <div style={{ display: 'contents' }} inert={introVisible}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="work" element={<AllProjectsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="work/granitian-branding" element={<BrandPage key="granitian" slug="granitian-branding" />} />
            <Route
              path="work/akshara-sanjeevani-branding"
              element={<BrandPage key="akshara" slug="akshara-sanjeevani-branding" />}
            />
            <Route path="work/:slug" element={<CaseStudyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </div>

      {/* v2 opens through the hero itself; v1 keeps its pill gate */}
      {introVisible &&
        (getUiVersion() === 'v2' ? (
          <Opening onDone={handleIntroDone} />
        ) : (
          <Loader onDone={handleIntroDone} />
        ))}
    </>
  );
}
