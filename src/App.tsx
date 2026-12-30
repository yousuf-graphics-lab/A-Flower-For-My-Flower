import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart, Menu, Shuffle, X } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import BloomMessage from './components/BloomMessage';
import Brand from './components/Brand';
import GardenSection from './components/GardenSection';
import WelcomeScreen from './components/WelcomeScreen';
import { LANGUAGE_COUNT, languages } from './data/languages';
import type { Language } from './data/languages';

const LanguageExplorer = lazy(() => import('./components/LanguageExplorer'));
const SpecialSection = lazy(() => import('./components/SpecialSection'));
const FinalScreen = lazy(() => import('./components/FinalScreen'));
const NewYearPage = lazy(() => import('./components/NewYearPage'));

const STORAGE_KEY = 'samiya-garden-discoveries-v1';
type Page = 'garden' | 'new-year';

function pageFromLocation(): Page {
  return window.location.hash === '#/new-year' ? 'new-year' : 'garden';
}

function readDiscoveries(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as unknown;
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string' && languages.some((language) => language.id === id)) : [];
  } catch {
    return [];
  }
}

function SectionFallback() {
  return <div className="section-fallback" aria-label="Opening another part of the garden"><span>♡</span><p>gathering a few more petals…</p></div>;
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromLocation);
  const [entered, setEntered] = useState(() => pageFromLocation() === 'new-year');
  const [selected, setSelected] = useState<Language | null>(null);
  const [modalLanguage, setModalLanguage] = useState<Language | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(readDiscoveries);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const discovered = useMemo(() => new Set(discoveredIds), [discoveredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(discoveredIds));
    } catch {
      // The garden still works when storage is unavailable (for example, private mode).
    }
  }, [discoveredIds]);

  useEffect(() => {
    const handleLocationChange = () => {
      // Ordinary in-page anchors (including the skip link) are not page routes.
      if (window.location.hash && window.location.hash !== '#/' && window.location.hash !== '#/new-year') return;
      const nextPage = pageFromLocation();
      setPage(nextPage);
      if (nextPage === 'new-year') setEntered(true);
      setModalLanguage(null);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = useCallback((nextPage: Page) => {
    if (pageFromLocation() === nextPage) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    const baseUrl = `${window.location.pathname}${window.location.search}`;
    window.history.pushState({}, '', nextPage === 'new-year' ? `${baseUrl}#/new-year` : baseUrl);
    setPage(nextPage);
    setEntered(true);
    setSelected(null);
    setModalLanguage(null);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [reduceMotion]);

  const discover = useCallback((language: Language) => {
    setDiscoveredIds((current) => current.includes(language.id) ? current : [...current, language.id]);
  }, []);

  const selectGardenFlower = useCallback((language: Language) => {
    setSelected(language);
    setModalLanguage(null);
    discover(language);
  }, [discover]);

  const selectExplorerFlower = useCallback((language: Language) => {
    setSelected(language);
    setModalLanguage(language);
    discover(language);
  }, [discover]);

  const closeModal = useCallback(() => setModalLanguage(null), []);
  const closePanel = useCallback(() => setSelected(null), []);

  const randomGardenFlower = useCallback(() => {
    const next = languages[Math.floor(Math.random() * languages.length)];
    selectGardenFlower(next);
  }, [selectGardenFlower]);

  const randomModalFlower = useCallback(() => {
    const next = languages[Math.floor(Math.random() * languages.length)];
    selectExplorerFlower(next);
  }, [selectExplorerFlower]);

  const scrollTo = useCallback((id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }, [reduceMotion]);

  const enterGarden = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const content = document.getElementById('main-content');
    content?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    content?.focus({ preventScroll: true });
  };

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={skipToContent}>Skip to main content</a>
      <AnimatePresence mode="wait">
        {page === 'new-year' ? (
          <Suspense key="new-year" fallback={<SectionFallback />}><NewYearPage onBack={() => navigateTo('garden')} /></Suspense>
        ) : !entered ? (
          <WelcomeScreen key="welcome" onEnter={enterGarden} languageCount={LANGUAGE_COUNT} />
        ) : (
          <motion.div className="app-shell" key="garden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.8 }}>
            <header className="site-header">
              <button className="brand-button" type="button" onClick={() => scrollTo('garden')} aria-label="Back to the flower garden"><Brand compact /></button>
              <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Garden navigation">
                <button type="button" onClick={() => scrollTo('garden')}>The garden</button>
                <button type="button" onClick={() => scrollTo('languages')}>Languages</button>
                <button type="button" onClick={() => scrollTo('feeling')}>Our feeling</button>
                <button type="button" onClick={() => scrollTo('forever')}>Forever</button>
              </nav>
              <div className="header-actions">
                <span className="header-counter" title="Love messages discovered"><Heart size={14} fill="currentColor" /><strong>{discovered.size}</strong><span>/ {LANGUAGE_COUNT}</span></span>
                <button className="header-random" type="button" onClick={randomModalFlower} aria-label="Open a random love language"><Shuffle size={16} /><span>Surprise me</span></button>
                <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
              </div>
            </header>
            <main id="main-content" tabIndex={-1}>
              <GardenSection selected={selected} discovered={discovered} onSelect={selectGardenFlower} onRandom={randomGardenFlower} onClose={closePanel} onExplore={() => scrollTo('languages')} />
              <Suspense fallback={<SectionFallback />}><LanguageExplorer discovered={discovered} onSelect={selectExplorerFlower} onRandom={randomModalFlower} /></Suspense>
              <Suspense fallback={<SectionFallback />}><SpecialSection /></Suspense>
              <Suspense fallback={<SectionFallback />}><FinalScreen onReturn={() => scrollTo('garden')} onNewYear={() => navigateTo('new-year')} /></Suspense>
            </main>
            <BloomMessage language={modalLanguage} onClose={closeModal} onRandom={randomModalFlower} mode="modal" index={modalLanguage ? languages.findIndex((language) => language.id === modalLanguage.id) : 0} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
