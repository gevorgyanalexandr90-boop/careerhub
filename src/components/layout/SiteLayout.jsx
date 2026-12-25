import { useCallback, useEffect, useRef, useState, ViewTransition } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { ACCOUNT_LINKS } from './navigation.js';

const ACCOUNT_PATHS = ACCOUNT_LINKS.map((link) => link.to);

export default function SiteLayout() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const changeMenu = useCallback((open) => setMenuOpen(open), []);

  // Account pages share one frame, so only their inner part should change.
  const area = ACCOUNT_PATHS.includes(pathname) ? 'account' : pathname;

  // Links such as /about#contact jump to a section after the page has changed.
  useEffect(() => {
    if (!hash) return undefined;
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 80);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-dvh flex-col">
      <button
        type="button"
        onClick={() => mainRef.current?.focus()}
        className="fixed top-3 left-3 z-60 -translate-y-20 rounded-lg bg-navy-900 px-4 py-2.5 font-semibold text-white focus:translate-y-0"
      >
        Skip to content
      </button>
      <Header menuOpen={menuOpen} onMenuChange={changeMenu} />
      <ViewTransition key={area} enter="page-in" exit="page-out" default="none">
        <main ref={mainRef} tabIndex={-1} inert={menuOpen} className="flex-1 outline-none">
          <Outlet />
        </main>
      </ViewTransition>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
