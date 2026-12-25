import { createMemoryRouter } from 'react-router';

// Routing for the single-file build, which may be opened from disk or inside
// an embedded frame. The page name goes into the hash as plain words, for
// example /jobs/ux-researcher-lumenary becomes #jobs--ux-researcher-lumenary.
// Filters stay in the history entry, so Back and Forward restore them.
const SEPARATOR = '--';

const toHash = (pathname) => {
  const name = pathname.split('/').filter(Boolean).join(SEPARATOR);
  return name ? `#${name}` : '#home';
};

const toPath = (hash) => {
  const name = hash.replace(/^#/, '');
  if (!/^[a-z0-9-]+$/i.test(name) || name === 'home') return '/';
  return `/${name.split(SEPARATOR).join('/')}`;
};

/** Where to start: the exact place after a refresh, otherwise the page in the hash. */
function firstEntry() {
  const path = toPath(window.location.hash);
  const saved = window.history.state;
  if (saved?.pathname !== path) return path;
  return { pathname: path, search: saved.search ?? '', hash: saved.hash ?? '', state: saved.state };
}

export function createEmbeddedRouter(routes) {
  const router = createMemoryRouter(routes, { initialEntries: [firstEntry()] });
  let restoring = false;
  let current = router.state.location;

  const record = (method, { pathname, search, hash, state }) => {
    try {
      window.history[method]({ pathname, search, hash, state }, '', toHash(pathname));
    } catch {
      // Some frames forbid history changes. The app still works without them.
    }
  };

  router.subscribe(({ location, historyAction, navigation }) => {
    if (navigation.state !== 'idle' || location.key === current.key) return;
    current = location;
    if (restoring) {
      restoring = false;
      return;
    }
    record(historyAction === 'REPLACE' ? 'replaceState' : 'pushState', location);
  });

  window.addEventListener('popstate', ({ state }) => {
    const target = state?.pathname ? state : { pathname: toPath(window.location.hash), search: '', hash: '' };
    const { pathname, search, hash } = router.state.location;
    if (target.pathname === pathname && target.search === search && target.hash === hash) return;
    restoring = true;
    router.navigate(
      { pathname: target.pathname, search: target.search, hash: target.hash },
      { replace: true, state: target.state },
    );
  });

  return router;
}
