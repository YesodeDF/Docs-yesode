import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Eye,
  FileText,
  Lock,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Search,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import type { ViewerRole } from './AccessControl/Domain/ViewerPrincipal.ts';
import type { VisibilityLevel } from './AccessControl/Domain/VisibilityLevel.ts';
import { useI18n } from './i18n/I18nContext.tsx';
import { LOCALE_OPTIONS } from './i18n/types.ts';
import { MarkdownViewer } from './Reader/MarkdownViewer.tsx';
import { SearchModal } from './Search/SearchModal.tsx';
import {
  fetchDocument,
  fetchSession,
  fetchTree,
  logout,
  patchVisibility,
  type DocumentResponse,
  type SessionInfo,
  type TreeResponse,
} from './shared/api.ts';

// Lazy-loaded so non-admin visitors never download the governance panel chunk.
const VisibilityPanel = lazy(() =>
  import('./AdminGovernance/VisibilityPanel.tsx').then((m) => ({ default: m.VisibilityPanel }))
);

function readSlugFromPath(): string | null {
  const pathname = window.location.pathname;
  if (!pathname.startsWith('/doc/')) return null;
  const slug = decodeURIComponent(pathname.slice(5)).replace(/^\/+|\/+$/g, '');
  return slug || null;
}

function pushUrlForView(nextView: 'home' | 'doc' | 'admin', slug: string | null): void {
  const target =
    nextView === 'doc' && slug ? `/doc/${slug}` : nextView === 'admin' ? '/admin' : '/';
  if (window.location.pathname !== target) {
    window.history.pushState(null, '', target);
  }
}

export function App() {
  const { locale, setLocale, t } = useI18n();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('yesode-docs-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [previewAs, setPreviewAs] = useState<ViewerRole | null>(null);
  const [tree, setTree] = useState<TreeResponse | null>(null);
  const [treeError, setTreeError] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(() => readSlugFromPath());
  const [view, setView] = useState<'home' | 'doc' | 'admin'>(() =>
    readSlugFromPath() ? 'doc' : 'home'
  );
  const [doc, setDoc] = useState<DocumentResponse | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('yesode-docs-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setLoginModalOpen(false);
        setDrawerOpen(false);
      }
    };
    const onPopState = () => {
      const slug = readSlugFromPath();
      if (slug) {
        setActiveSlug(slug);
        setView('doc');
      } else {
        setActiveSlug(null);
        setView('home');
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const refreshData = useCallback(
    async (currentPreview: ViewerRole | null) => {
      setTreeError(false);
      const [sessionResult, treeResult] = await Promise.allSettled([
        fetchSession(),
        fetchTree(currentPreview, locale),
      ]);

      if (sessionResult.status === 'fulfilled') {
        setSession(sessionResult.value);
      } else {
        setSession({ authenticated: false, role: 'anonymous', scopes: [], oidcConfigured: false });
      }

      if (treeResult.status === 'fulfilled') {
        setTree(treeResult.value);
      } else {
        setTree(null);
        setTreeError(true);
      }
    },
    [locale]
  );

  useEffect(() => {
    void refreshData(previewAs);
  }, [previewAs, refreshData]);

  const openDocument = useCallback(
    async (slug: string, pushHistory = true) => {
      setDrawerOpen(false);
      setView('doc');
      setActiveSlug(slug);
      setNotFound(false);
      if (pushHistory) {
        pushUrlForView('doc', slug);
      }
      try {
        const loaded = await fetchDocument(slug, previewAs, locale);
        if (!loaded) {
          setDoc(null);
          setNotFound(true);
        } else {
          setDoc(loaded);
        }
      } catch {
        setDoc(null);
        setNotFound(true);
      }
    },
    [previewAs, locale]
  );

  useEffect(() => {
    if (view === 'doc' && activeSlug) {
      void openDocument(activeSlug, false);
    }
  }, [previewAs, locale, view, activeSlug, openDocument]);

  const isAdmin = session?.role === 'admin';
  const isAdminMode = isAdmin && (!previewAs || previewAs === 'admin');

  const handleQuickVisibility = async (toVisibility: VisibilityLevel) => {
    if (!doc) return;
    if (doc.sensitiveOps && toVisibility === 'public') {
      setView('admin');
      return;
    }
    await patchVisibility({ targetType: 'document', targetKey: doc.slug, toVisibility });
    await refreshData(previewAs);
    await openDocument(doc.slug, false);
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t.skipToContent}
      </a>

      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="icon-btn mobile-only"
            aria-label={t.openNav}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <button
            type="button"
            className="brand-btn"
            onClick={() => {
              setView('home');
              setActiveSlug(null);
              pushUrlForView('home', null);
            }}
          >
            <span className="brand-mark">Y</span>
            <span>
              Yesode<span className="brand-dot">.</span> Docs
            </span>
          </button>
        </div>

        <div className="topbar-right">
          <div className="lang-switcher" role="group" aria-label={t.languageSelectorLabel}>
            {LOCALE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                className={`lang-btn ${locale === opt.code ? 'active' : ''}`}
                aria-label={opt.ariaLabel}
                aria-pressed={locale === opt.code}
                onClick={() => setLocale(opt.code)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)}>
            <Search size={15} />
            <span className="desktop-only">{t.searchButton}</span>
            <kbd className="desktop-only">Ctrl K</kbd>
          </button>

          {isAdmin && (
            <button
              type="button"
              className={`icon-btn ${view === 'admin' ? 'btn-accent' : ''}`}
              onClick={() => {
                setView('admin');
                pushUrlForView('admin', null);
              }}
              title={t.visibilityTitle}
            >
              <Shield size={16} />
              <span className="desktop-only">{t.visibilityButton}</span>
            </button>
          )}

          <button
            type="button"
            className="icon-btn"
            aria-label={t.toggleTheme}
            onClick={() => setTheme((curr) => (curr === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          {session?.authenticated ? (
            <button
              type="button"
              className="icon-btn"
              onClick={async () => {
                await logout();
                setPreviewAs(null);
                setView('home');
                setActiveSlug(null);
                pushUrlForView('home', null);
                await refreshData(null);
              }}
              title={`${t.logout} (${session.email})`}
            >
              <LogOut size={16} />
              <span className="desktop-only">{session.role === 'admin' ? t.adminShort : t.logout}</span>
            </button>
          ) : (
            <button type="button" className="icon-btn btn-accent" onClick={() => setLoginModalOpen(true)}>
              <LogIn size={16} />
              <span className="desktop-only">{t.login}</span>
            </button>
          )}
        </div>
      </header>

      {isAdmin && (
        <div className="preview-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Eye size={15} />
            <span>
              {t.previewModeLabel}{' '}
              <strong>
                {previewAs === 'anonymous'
                  ? t.previewAnonymous
                  : previewAs === 'member'
                    ? t.previewMember
                    : t.previewAdmin}
              </strong>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`icon-btn ${!previewAs ? 'btn-accent' : ''}`}
              style={{ minHeight: 30, fontSize: 12 }}
              onClick={() => setPreviewAs(null)}
            >
              {t.previewShortAdmin}
            </button>
            <button
              type="button"
              className={`icon-btn ${previewAs === 'member' ? 'btn-accent' : ''}`}
              style={{ minHeight: 30, fontSize: 12 }}
              onClick={() => setPreviewAs('member')}
            >
              {t.previewShortMember}
            </button>
            <button
              type="button"
              className={`icon-btn ${previewAs === 'anonymous' ? 'btn-accent' : ''}`}
              style={{ minHeight: 30, fontSize: 12 }}
              onClick={() => setPreviewAs('anonymous')}
            >
              {t.previewShortVisitor}
            </button>
          </div>
        </div>
      )}

      <div className="workspace">
        <nav className={`sidebar ${drawerOpen ? 'open' : ''}`} aria-label={t.navAriaLabel}>
          {(tree?.sections ?? []).map((sec) => (
            <div key={sec.id} className="sidebar-section">
              <p className="sidebar-section-title">{sec.title}</p>
              {sec.items.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  className={`nav-item ${view === 'doc' && activeSlug === item.slug ? 'active' : ''}`}
                  onClick={() => void openDocument(item.slug)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    {item.kind === 'pdf_asset' ? <FileText size={14} /> : <BookOpen size={14} />}
                    {item.title}
                  </span>
                  {isAdminMode && item.visibility && item.visibility !== 'public' && (
                    <Lock size={11} color="var(--muted)" />
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <main id="main-content" className="main-content">
          {view === 'admin' && isAdmin ? (
            <Suspense fallback={<p style={{ color: 'var(--muted)' }}>{t.loadingDoc}</p>}>
              <VisibilityPanel
                onChanged={() => void refreshData(previewAs)}
                onOpenDoc={(slug) => void openDocument(slug)}
              />
            </Suspense>
          ) : view === 'doc' ? (
            notFound ? (
              <div className="hero">
                <h1>{t.notFoundTitle}</h1>
                <p>{t.notFoundDescription}</p>
                <button
                  type="button"
                  className="icon-btn btn-accent"
                  onClick={() => {
                    setView('home');
                    setActiveSlug(null);
                    pushUrlForView('home', null);
                  }}
                >
                  {t.backHome}
                </button>
              </div>
            ) : doc ? (
              <MarkdownViewer
                doc={doc}
                isAdminMode={isAdminMode}
                onQuickVisibilityChange={(to) => void handleQuickVisibility(to)}
                onNavigateSlug={(slug) => void openDocument(slug)}
              />
            ) : (
              <p style={{ color: 'var(--muted)' }}>{t.loadingDoc}</p>
            )
          ) : treeError ? (
            <div className="hero">
              <h1>{t.loadErrorTitle}</h1>
              <p>{t.loadErrorDescription}</p>
              <button
                type="button"
                className="icon-btn btn-accent"
                onClick={() => void refreshData(previewAs)}
              >
                {t.retry}
              </button>
            </div>
          ) : (
            <>
              <div className="hero">
                <h1>{t.heroTitle}</h1>
                <p>{t.heroDescription}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    className="icon-btn btn-accent"
                    onClick={() => void openDocument('engineering/manifesto')}
                  >
                    {t.readManifesto}
                  </button>
                  {!session?.authenticated && (
                    <button type="button" className="icon-btn" onClick={() => setLoginModalOpen(true)}>
                      <LogIn size={15} /> {t.signInWithIdentity}
                    </button>
                  )}
                </div>
              </div>

              <div className="card-grid">
                {(tree?.sections ?? []).map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    className="doc-card"
                    onClick={() => {
                      const first = sec.items[0];
                      if (first) void openDocument(first.slug);
                    }}
                  >
                    <span className="badge badge-internal">{t.documentCount(sec.items.length)}</span>
                    <h3>{sec.title}</h3>
                    <p>{sec.description}</p>
                  </button>
                ))}
              </div>
            </>
          )}
        </main>
      </div>

      <SearchModal
        open={searchOpen}
        previewAs={previewAs}
        onClose={() => setSearchOpen(false)}
        onSelectSlug={(slug) => void openDocument(slug)}
      />

      {loginModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.loginDialogLabel}
          onClick={() => setLoginModalOpen(false)}
        >
          <div className="modal-card" style={{ maxWidth: 440 }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 8px 0', fontFamily: 'var(--font-display)' }}>{t.loginTitle}</h2>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '0 0 18px 0' }}>
              {t.loginSubtitle}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href="/api/auth/login?mode=member&returnTo=/"
                className="icon-btn"
                style={{ justifyContent: 'flex-start', padding: '12px 14px', textDecoration: 'none' }}
              >
                <BookOpen size={17} />
                <span>
                  <strong>{t.loginMemberTitle}</strong> — {t.loginMemberDesc}
                </span>
              </a>
              <a
                href="/api/auth/login?mode=admin&returnTo=/"
                className="icon-btn btn-accent"
                style={{ justifyContent: 'flex-start', padding: '12px 14px', textDecoration: 'none' }}
              >
                <Shield size={17} />
                <span>
                  <strong>{t.loginAdminTitle}</strong> — {t.loginAdminDesc}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
