import React, { Suspense, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Dice5,
  Heart,
  Search,
  Volume2,
  VolumeX,
  Check,
  Sparkles,
  Coffee,
} from 'lucide-react';
import { SITE_CONFIG } from './config';
import { CATEGORIES, TOY_CATALOG, ToyCategory, getToyById } from './toys/catalog';
import { CardArt } from './components/CardArt';
import { AdBanner } from './components/AdBanner';
import { ToySeoFooter } from './components/ToySeoFooter';
import { LegalPage, LegalPageId, LEGAL_META } from './pages/LegalPages';
import { loadStorage, saveStorage } from './utils/storage';
import { isMuted, subscribeMute, toggleMuted, sfx } from './utils/audio';

interface ToyComponentProps {
  onOpenToy?: (toyId: string) => void;
}

const TOY_REGISTRY: Record<string, React.LazyExoticComponent<React.ComponentType<ToyComponentProps>>> = {
  'build-a-samsung': React.lazy(() => import('./toys/BuildSamsungPhone')),
  'infinite-craft': React.lazy(() => import('./toys/InfiniteCraft')),
  'password-game': React.lazy(() => import('./toys/PasswordGame')),
  'spend-money': React.lazy(() => import('./toys/SpendMoney')),
  'perfect-circle': React.lazy(() => import('./toys/PerfectCircle')),
  'phone-drop-test': React.lazy(() => import('./toys/PhoneDropTest')),
  'trolley-problems': React.lazy(() => import('./toys/TrolleyProblems')),
  'stimulation-clicker': React.lazy(() => import('./toys/StimulationClicker')),
  'not-a-robot': React.lazy(() => import('./toys/NotARobot')),
  'falling-sand': React.lazy(() => import('./toys/FallingSand')),
  'asteroid-launcher': React.lazy(() => import('./toys/AsteroidLauncher')),
  'deep-sea': React.lazy(() => import('./toys/DeepSea')),
  'space-elevator': React.lazy(() => import('./toys/SpaceElevator')),
  'size-of-space': React.lazy(() => import('./toys/SizeOfSpace')),
  'size-of-life': React.lazy(() => import('./toys/SizeOfLife')),
  'universe-forecast': React.lazy(() => import('./toys/UniverseForecast')),
  'auction-game': React.lazy(() => import('./toys/AuctionGame')),
  'draw-logos': React.lazy(() => import('./toys/DrawLogos')),
  'internet-artifacts': React.lazy(() => import('./toys/InternetArtifacts')),
  'street-view-wonders': React.lazy(() => import('./toys/StreetViewWonders')),
  'earth-reviews': React.lazy(() => import('./toys/EarthReviews')),
  'life-stats': React.lazy(() => import('./toys/LifeStats')),
  'life-checklist': React.lazy(() => import('./toys/LifeChecklist')),
  'dark-patterns': React.lazy(() => import('./toys/DarkPatterns')),
  'printing-money': React.lazy(() => import('./toys/PrintingMoney')),
  'who-was-alive': React.lazy(() => import('./toys/WhoWasAlive')),
  'ambient-chaos': React.lazy(() => import('./toys/AmbientChaos')),
  'constellation-draw': React.lazy(() => import('./toys/ConstellationDraw')),
  'paper-fold': React.lazy(() => import('./toys/PaperFold')),
  'days-since': React.lazy(() => import('./toys/DaysSince')),
  'sell-stocks': React.lazy(() => import('./toys/SellStocks')),
  'ringtone-composer': React.lazy(() => import('./toys/RingtoneComposer')),
  'emoji-orchestra': React.lazy(() => import('./toys/EmojiOrchestra')),
  'one-button-escape': React.lazy(() => import('./toys/OneButtonEscape')),
  'life-in-pixels': React.lazy(() => import('./toys/LifeInPixels')),
  'reflex-arena': React.lazy(() => import('./toys/ReflexArena')),
};

const LEGAL_PAGES: LegalPageId[] = ['about', 'privacy', 'terms', 'contact'];

type RouteState =
  | { kind: 'home' }
  | { kind: 'toy'; id: string }
  | { kind: 'legal'; page: LegalPageId };

function parseSlug(raw: string): RouteState {
  const clean = raw.replace(/^\/+|\/+$/g, '').trim();
  if (!clean) return { kind: 'home' };
  if (TOY_REGISTRY[clean]) return { kind: 'toy', id: clean };
  if ((LEGAL_PAGES as string[]).includes(clean)) return { kind: 'legal', page: clean as LegalPageId };
  return { kind: 'home' };
}

function readCurrentRoute(): RouteState {
  // Upgrade legacy hash URLs (e.g. #/build-a-samsung -> /build-a-samsung) seamlessly
  const hashClean = window.location.hash.replace(/^#\/?/, '').trim();
  if (hashClean) {
    const fromHash = parseSlug(hashClean);
    if (fromHash.kind !== 'home') {
      const targetPath = fromHash.kind === 'toy' ? `/${fromHash.id}` : `/${fromHash.page}`;
      window.history.replaceState(null, '', targetPath);
      return fromHash;
    }
  }
  return parseSlug(window.location.pathname);
}

function setHeadMeta(title: string, description: string, canonicalUrl: string) {
  document.title = title;
  const setAttr = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };
  setAttr('meta[name="description"]', 'content', description);
  setAttr('meta[property="og:title"]', 'content', title);
  setAttr('meta[property="og:description"]', 'content', description);
  setAttr('meta[property="og:url"]', 'content', canonicalUrl);
  setAttr('meta[name="twitter:title"]', 'content', title);
  setAttr('meta[name="twitter:description"]', 'content', description);
  setAttr('link[rel="canonical"]', 'href', canonicalUrl);
}

const BADGE_STYLE: Record<string, string> = {
  FLAGSHIP: 'bg-yellow-300 text-slate-950',
  NEW: 'bg-orange-500 text-white',
  VIRAL: 'bg-pink-500 text-white',
  AUDIO: 'bg-teal-400 text-slate-950',
  '3D': 'bg-indigo-500 text-white',
};

const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(() => readCurrentRoute());
  const [category, setCategory] = useState<ToyCategory | 'Saved'>('All');
  const [search, setSearch] = useState('');
  const [muted, setMutedState] = useState(() => isMuted());
  const [favorites, setFavorites] = useState<string[]>(() => loadStorage('favorites', ['build-a-samsung']));
  const [played, setPlayed] = useState<string[]>(() => loadStorage('played', []));

  useEffect(() => subscribeMute(setMutedState), []);

  useEffect(() => {
    const onPop = () => setRoute(readCurrentRoute());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  const openToy = (id: string) => {
    sfx.pop();
    if (window.location.pathname !== `/${id}`) {
      window.history.pushState(null, '', `/${id}`);
    }
    setRoute({ kind: 'toy', id });
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!played.includes(id)) {
      const next = [...played, id];
      setPlayed(next);
      saveStorage('played', next);
    }
  };

  const openLegal = (page: LegalPageId) => {
    sfx.click();
    if (window.location.pathname !== `/${page}`) {
      window.history.pushState(null, '', `/${page}`);
    }
    setRoute({ kind: 'legal', page });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goHome = () => {
    sfx.click();
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
    }
    setRoute({ kind: 'home' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeId = route.kind === 'toy' ? route.id : null;

  const surpriseMe = () => {
    const pool = TOY_CATALOG.filter((t) => t.id !== activeId);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) openToy(pick.id);
  };

  const toggleFav = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    sfx.click();
    const next = favorites.includes(id) ? favorites.filter((x) => x !== id) : [...favorites, id];
    setFavorites(next);
    saveStorage('favorites', next);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOY_CATALOG.filter((t) => {
      const catOk =
        category === 'All'
          ? true
          : category === 'Saved'
          ? favorites.includes(t.id)
          : t.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.includes(q))
      );
    });
  }, [category, search, favorites]);

  const activeMeta = activeId ? getToyById(activeId) : undefined;
  const ActiveComp = activeId ? TOY_REGISTRY[activeId] : null;

  // Dynamic title, meta description, canonical URL & OG tags
  useEffect(() => {
    const base = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
    if (route.kind === 'toy' && activeMeta) {
      setHeadMeta(
        `${activeMeta.title} — ${SITE_CONFIG.name}`,
        `${activeMeta.subtitle} Play ${activeMeta.title} free in your browser on ${SITE_CONFIG.name}.`,
        `${base}/${activeMeta.id}`
      );
    } else if (route.kind === 'legal') {
      const meta = LEGAL_META[route.page];
      setHeadMeta(meta.title, meta.description, `${base}/${route.page}`);
    } else {
      setHeadMeta(
        `${SITE_CONFIG.name} — Free Interactive Web Toys, Build a Samsung Phone & Mini Games`,
        `Play ${TOY_CATALOG.length} free browser toys & experiments on ${SITE_CONFIG.name} — including Build a Samsung Phone (with Unpacked Keynote), Phone Drop Test, Draw a Perfect Circle, Infinite Craft, The Password Game & more.`,
        `${base}/`
      );
    }
  }, [route, activeMeta]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-[#111318]">
      {/* Persistent Minimal Header */}
      <header className="sticky top-0 z-50 bg-white/88 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 h-[60px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {route.kind !== 'home' && (
              <button
                onClick={goHome}
                className="p-2 -ml-1 rounded-xl hover:bg-slate-100 text-slate-700 transition"
                aria-label="Back to home"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                goHome();
              }}
              className="flex items-center gap-2 group shrink-0"
            >
              <span className="w-7 h-7 rounded-lg bg-[#111318] text-yellow-300 font-display font-bold text-sm flex items-center justify-center group-hover:rotate-6 transition-transform">
                o
              </span>
              <span className="font-display font-bold text-xl tracking-tight text-[#111318]">
                {SITE_CONFIG.shortName}
                <span className="text-blue-600">.fun</span>
              </span>
            </a>
            {activeMeta && <span className="hidden sm:inline-block text-slate-300 font-light">/</span>}
            {activeMeta && (
              <span className="hidden sm:inline-block font-bold text-sm text-slate-700 truncate">
                {activeMeta.title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {SITE_CONFIG.supportUrl && (
              <a
                href={SITE_CONFIG.supportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 font-bold text-xs flex items-center gap-1 hover:bg-pink-100 transition"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Support</span>
              </a>
            )}
            {activeId && (
              <button
                onClick={() => toggleFav(activeId)}
                className={`p-2 rounded-xl border transition ${
                  favorites.includes(activeId)
                    ? 'bg-pink-50 border-pink-300 text-pink-600'
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
                title="Save favorite"
              >
                <Heart className={`w-4 h-4 ${favorites.includes(activeId) ? 'fill-current' : ''}`} />
              </button>
            )}
            <button
              onClick={surpriseMe}
              className="px-3 py-1.5 rounded-xl bg-amber-300 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition shadow-xs"
            >
              <Dice5 className="w-4 h-4" />
              <span className="hidden sm:inline">Surprise Me</span>
            </button>
            <button
              onClick={toggleMuted}
              className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
              title={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* ACTIVE ROUTE */}
      {route.kind === 'legal' ? (
        <main className="flex-1">
          <LegalPage page={route.page} onGoHome={goHome} />
        </main>
      ) : ActiveComp && activeMeta ? (
        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500">
                <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin" />
                <span className="text-xs font-bold tracking-wide">Loading experiment...</span>
              </div>
            }
          >
            <ActiveComp onOpenToy={openToy} />
          </Suspense>
          <ToySeoFooter toy={activeMeta} onOpenToy={openToy} />
        </main>
      ) : (
        /* HOMEPAGE GALLERY */
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-10 pb-10">
          {/* Playful Hero Masthead */}
          <section className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-600 shadow-xs mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {TOY_CATALOG.length} playable web toys • {played.length} explored
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#111318]">
              {SITE_CONFIG.shortName}
              <span className="text-blue-600">.fun</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-lg mx-auto">
              {SITE_CONFIG.tagline}. {SITE_CONFIG.subtitle}
            </p>
          </section>

          {/* Search + Category Pills */}
          <section className="mb-8 space-y-3">
            <div className="relative max-w-md mx-auto">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Samsung, craft, password, deep sea, audio..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs text-sm outline-none focus:border-slate-900 transition"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategory(cat);
                    sfx.click();
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                    category === cat
                      ? 'bg-[#111318] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                onClick={() => {
                  setCategory('Saved');
                  sfx.click();
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition ${
                  category === 'Saved'
                    ? 'bg-pink-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-pink-600 hover:border-pink-300'
                }`}
              >
                <Heart className="w-3 h-3 fill-current" /> Saved ({favorites.length})
              </button>
            </div>
          </section>

          {/* Illustrated Card Grid (real <a> links for Google crawlability!) */}
          {!filtered.length ? (
            <div className="text-center py-20 text-slate-500 text-sm font-semibold">
              No toys matched &ldquo;{search}&rdquo;. Try another keyword or hit Surprise Me!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((toy) => {
                const isFav = favorites.includes(toy.id);
                const isPlayed = played.includes(toy.id);
                return (
                  <a
                    key={toy.id}
                    href={`/${toy.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openToy(toy.id);
                    }}
                    className={`group rounded-3xl overflow-hidden bg-white border-2 border-slate-200/90 hover:border-slate-900 shadow-sm hover:shadow-[0_14px_30px_-10px_rgba(17,19,24,0.22)] hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col ${
                      toy.featured && category === 'All' && !search ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    {/* Custom Illustrated Cover */}
                    <div
                      className={`relative overflow-hidden ${
                        toy.featured && category === 'All' && !search ? 'h-56 sm:h-60' : 'h-44'
                      }`}
                      style={{ background: toy.bg }}
                    >
                      <div className="w-full h-full group-hover:scale-[1.04] transition-transform duration-300">
                        <CardArt id={toy.id} />
                      </div>

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        {toy.badge && (
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider shadow-sm ${
                              BADGE_STYLE[toy.badge] || 'bg-white text-slate-900'
                            }`}
                          >
                            {toy.badge}
                          </span>
                        )}
                        {isPlayed && (
                          <span className="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-sm text-emerald-300 text-[10px] font-bold flex items-center gap-0.5">
                            <Check className="w-3 h-3" /> Played
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(e) => toggleFav(toy.id, e)}
                        aria-label="Favorite toy"
                        className={`absolute top-3 right-3 p-1.5 rounded-full backdrop-blur-sm transition ${
                          isFav
                            ? 'bg-white text-pink-600 shadow'
                            : 'bg-black/25 text-white/90 hover:bg-white hover:text-pink-600'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Crisp Label Footer */}
                    <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="font-display font-bold text-lg text-[#111318] leading-snug">
                            {toy.title}
                          </h2>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
                            {toy.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{toy.subtitle}</p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* Persistent non-intrusive ad unit (strictly one container ID in DOM) */}
      <AdBanner />

      {/* Global SEO + Trust / Legal Footer */}
      <footer className="max-w-6xl w-full mx-auto px-4 pb-10 pt-4 border-t border-slate-200 text-center text-xs text-slate-500 space-y-2">
        <nav aria-label="Site links" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-semibold text-slate-600">
          {LEGAL_PAGES.map((p) => (
            <a
              key={p}
              href={`/${p}`}
              onClick={(e) => {
                e.preventDefault();
                openLegal(p);
              }}
              className="hover:text-[#111318] hover:underline capitalize transition"
            >
              {p === 'privacy' ? 'Privacy Policy' : p === 'terms' ? 'Terms of Service' : p}
            </a>
          ))}
        </nav>
        <p className="font-semibold text-slate-700">
          {SITE_CONFIG.name} — Independent fan-made web toy playground.
        </p>
        <p className="text-[11px] text-slate-400">{SITE_CONFIG.footerNote}</p>
      </footer>
    </div>
  );
};

export default App;
