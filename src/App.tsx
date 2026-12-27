import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  Copy,
  Eye,
  FileText,
  Home,
  Layers,
  Lock,
  LogIn,
  LogOut,
  Menu,
  Moon,
  PanelLeft,
  PanelLeftClose,
  Rocket,
  Search,
  Server,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import type { DocSectionId } from './AccessControl/Domain/models.ts';
import type { ViewerRole } from './AccessControl/Domain/ViewerPrincipal.ts';
import type { VisibilityLevel } from './AccessControl/Domain/VisibilityLevel.ts';
import { HeroBackdropPattern, SectionArt } from './DesignSystem/SectionArt.tsx';
import { useI18n } from './i18n/I18nContext.tsx';
import { LOCALE_OPTIONS } from './i18n/types.ts';
import { MarkdownViewer, type PagerLink } from './Reader/MarkdownViewer.tsx';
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

function SectionIcon({ id }: { id: DocSectionId }) {
  switch (id) {
    case 'onboarding':
      return <Rocket size={15} />;
    case 'engineering':
      return <BookOpen size={15} />;
    case 'company':
      return <Building2 size={15} />;
    case 'products':
      return <Layers size={15} />;
    case 'infrastructure':
      return <Server size={15} />;
  }
}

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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [copiedPill, setCopiedPill] = useState(false);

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

  const goHome = useCallback(() => {
    setDrawerOpen(false);
    setView('home');
    setActiveSlug(null);
    pushUrlForView('home', null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const flatDocs = useMemo<PagerLink[]>(() => {
    const list: PagerLink[] = [];
    for (const sec of tree?.sections ?? []) {
      for (const item of sec.items) {
        list.push({ slug: item.slug, title: item.title });
      }
    }
    return list;
  }, [tree]);

  const { prevDoc, nextDoc, activeSectionTitle } = useMemo(() => {
    const idx = activeSlug ? flatDocs.findIndex((d) => d.slug === activeSlug) : -1;
    const sec = doc ? (tree?.sections ?? []).find((s) => s.id === doc.section) : undefined;
    return {
      prevDoc: idx > 0 ? flatDocs[idx - 1] : null,
      nextDoc: idx >= 0 && idx < flatDocs.length - 1 ? flatDocs[idx + 1] : null,
      activeSectionTitle: sec?.title,
    };
  }, [activeSlug, flatDocs, doc, tree]);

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

  const handleCopyPill = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/doc/engineering/manifesto`);
      setCopiedPill(true);
      setTimeout(() => setCopiedPill(false), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  const hasManifesto = flatDocs.some((d) => d.slug === 'engineering/manifesto');

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t.skipToContent}
      </a>

      {/* Compact Mobile Topbar (< 1024px) */}
      <header className="mobile-topbar">
        <div className="mobile-topbar-left">
          <button
            type="button"
            className="icon-btn icon-btn-ghost"
            aria-label={drawerOpen ? t.closeNav : t.openNav}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <button type="button" className="brand-btn" onClick={goHome}>
            <span className="brand-mark">Y</span>
            <span>
              Yesode<span className="brand-dot">.</span> Docs
            </span>
          </button>
        </div>

        <button
          type="button"
          className="icon-btn icon-btn-ghost"
          aria-label={t.searchDialogLabel}
          onClick={() => setSearchOpen(true)}
        >
          <Search size={19} />
        </button>
      </header>

      <div className={`workspace ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {drawerOpen && (
          <div
            className="sidebar-backdrop"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />
        )}

        {/* Fixed Full-Height Sidebar (Desktop) / Slide-over Drawer (Mobile) */}
        <nav
          className={`sidebar ${drawerOpen ? 'open' : ''}`}
          aria-label={t.navAriaLabel}
        >
          <div className="sidebar-header">
            <button type="button" className="brand-btn" onClick={goHome}>
              <span className="brand-mark">Y</span>
              <span className="brand-slash">/</span>
              <span>
                Docs<span className="brand-dot">.</span>
              </span>
            </button>

            <button
              type="button"
              className="icon-btn icon-btn-ghost"
              aria-label={drawerOpen ? t.closeNav : t.collapseSidebar}
              onClick={() => {
                if (drawerOpen) setDrawerOpen(false);
                else setSidebarCollapsed(true);
              }}
            >
              {drawerOpen ? <X size={18} /> : <PanelLeftClose size={17} />}
            </button>
          </div>

          <div className="sidebar-search-wrap">
            <button
              type="button"
              className="sidebar-search-btn"
              onClick={() => {
                setDrawerOpen(false);
                setSearchOpen(true);
              }}
            >
              <span className="sidebar-search-left">
                <Search size={14} />
                <span>{t.searchButton}</span>
              </span>
              <kbd>Ctrl K</kbd>
            </button>
          </div>

          <div className="sidebar-scroll">
            <div className="sidebar-primary-nav">
              <button
                type="button"
                className={`sidebar-primary-item ${view === 'home' ? 'active' : ''}`}
                onClick={goHome}
              >
                <Home size={15} />
                <span>{t.home}</span>
              </button>
              {(tree?.sections ?? []).map((sec) => {
                const first = sec.items[0];
                const isActive =
                  view === 'doc' && doc?.section === sec.id;
                return (
                  <button
                    key={`top-${sec.id}`}
                    type="button"
                    className={`sidebar-primary-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      if (first) void openDocument(first.slug);
                    }}
                  >
                    <SectionIcon id={sec.id} />
                    <span>{sec.title}</span>
                  </button>
                );
              })}
            </div>

            {(tree?.sections ?? []).map((sec) => {
              const isCollapsed = Boolean(collapsedSections[sec.id]);
              return (
                <div key={sec.id} className="sidebar-section">
                  <button
                    type="button"
                    className="sidebar-section-toggle"
                    aria-expanded={!isCollapsed}
                    onClick={() =>
                      setCollapsedSections((prev) => ({
                        ...prev,
                        [sec.id]: !prev[sec.id],
                      }))
                    }
                  >
                    <span>{sec.title}</span>
                    <ChevronDown
                      size={13}
                      style={{
                        transform: isCollapsed ? 'rotate(-90deg)' : 'none',
                        transition: 'transform 140ms ease',
                      }}
                    />
                  </button>

                  {!isCollapsed && (
                    <div className="sidebar-section-items">
                      {sec.items.map((item) => (
                        <button
                          key={item.slug}
                          type="button"
                          className={`nav-item ${view === 'doc' && activeSlug === item.slug ? 'active' : ''}`}
                          onClick={() => void openDocument(item.slug)}
                        >
                          <span className="nav-item-label">
                            {item.kind === 'pdf_asset' ? (
                              <FileText size={13} style={{ flexShrink: 0 }} />
                            ) : null}
                            <span>{item.title}</span>
                          </span>
                          {isAdminMode && item.visibility && item.visibility !== 'public' && (
                            <Lock size={11} color="var(--muted)" style={{ flexShrink: 0 }} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="sidebar-footer">
            <div className="sidebar-footer-row">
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

              <button
                type="button"
                className="icon-btn icon-btn-compact"
                aria-label={t.toggleTheme}
                onClick={() => setTheme((curr) => (curr === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              </button>
            </div>

            <div className="sidebar-footer-row">
              {isAdmin && (
                <button
                  type="button"
                  className={`icon-btn icon-btn-compact ${view === 'admin' ? 'btn-accent' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setDrawerOpen(false);
                    setView('admin');
                    pushUrlForView('admin', null);
                  }}
                  title={t.visibilityTitle}
                >
                  <Shield size={14} />
                  <span>{t.visibilityButton}</span>
                </button>
              )}

              {session?.authenticated ? (
                <button
                  type="button"
                  className="icon-btn icon-btn-compact"
                  style={{ flex: isAdmin ? undefined : 1 }}
                  onClick={async () => {
                    await logout();
                    setPreviewAs(null);
                    goHome();
                    await refreshData(null);
                  }}
                  title={`${t.logout} (${session.email})`}
                >
                  <LogOut size={14} />
                  <span>{session.role === 'admin' ? t.adminShort : t.logout}</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="icon-btn icon-btn-compact btn-accent"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setDrawerOpen(false);
                    setLoginModalOpen(true);
                  }}
                >
                  <LogIn size={14} />
                  <span>{t.login}</span>
                </button>
              )}
            </div>
          </div>
        </nav>

        {/* Main Region */}
        <div className="main-shell">
          <button
            type="button"
            className="icon-btn icon-btn-compact sidebar-expand-fab"
            aria-label={t.expandSidebar}
            onClick={() => setSidebarCollapsed(false)}
          >
            <PanelLeft size={16} />
          </button>

          {isAdmin && (
            <div className="preview-banner">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Eye size={14} />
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
                  className={`icon-btn icon-btn-compact ${!previewAs ? 'btn-accent' : ''}`}
                  onClick={() => setPreviewAs(null)}
                >
                  {t.previewShortAdmin}
                </button>
                <button
                  type="button"
                  className={`icon-btn icon-btn-compact ${previewAs === 'member' ? 'btn-accent' : ''}`}
                  onClick={() => setPreviewAs('member')}
                >
                  {t.previewShortMember}
                </button>
                <button
                  type="button"
                  className={`icon-btn icon-btn-compact ${previewAs === 'anonymous' ? 'btn-accent' : ''}`}
                  onClick={() => setPreviewAs('anonymous')}
                >
                  {t.previewShortVisitor}
                </button>
              </div>
            </div>
          )}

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
                  <button type="button" className="icon-btn btn-accent" onClick={goHome}>
                    {t.backHome}
                  </button>
                </div>
              ) : doc ? (
                <MarkdownViewer
                  doc={doc}
                  sectionTitle={activeSectionTitle}
                  isAdminMode={isAdminMode}
                  onQuickVisibilityChange={(to) => void handleQuickVisibility(to)}
                  onNavigateSlug={(slug) => void openDocument(slug)}
                  onGoHome={goHome}
                  prevDoc={prevDoc}
                  nextDoc={nextDoc}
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
                <section className="home-hero">
                  <HeroBackdropPattern />
                  <div className="home-hero-inner">
                    <h1>{t.heroTitle}</h1>
                    <p>{t.heroDescription}</p>

                    {hasManifesto && (
                      <div className="hero-pill-wrap">
                        <button
                          type="button"
                          className="hero-pill-link"
                          onClick={() => void openDocument('engineering/manifesto')}
                        >
                          <span className="hero-pill-dot" aria-hidden="true" />
                          <span>{t.heroPillLabel}</span>
                          <code>{t.heroPillCode}</code>
                        </button>
                        <button
                          type="button"
                          className="hero-pill-copy"
                          aria-label={copiedPill ? t.linkCopied : t.copyLink}
                          title={copiedPill ? t.linkCopied : t.copyLink}
                          onClick={() => void handleCopyPill()}
                        >
                          {copiedPill ? <Check size={13} /> : <Copy size={13} />}
                        </button>
                      </div>
                    )}
                  </div>
                </section>

                <section className="bento-grid" aria-label={t.navAriaLabel}>
                  {(tree?.sections ?? []).map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      className="bento-card"
                      onClick={() => {
                        const first = sec.items[0];
                        if (first) void openDocument(first.slug);
                      }}
                    >
                      <div className="bento-card-header">
                        <div className="bento-card-meta">
                          <span className="badge badge-internal">
                            {t.documentCount(sec.items.length)}
                          </span>
                        </div>
                        <h3>{sec.title}</h3>
                        <p>{sec.description}</p>
                      </div>
                      <div className="bento-art-wrap">
                        <SectionArt sectionId={sec.id} />
                      </div>
                    </button>
                  ))}
                </section>
              </>
            )}
          </main>
        </div>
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
            <h2 style={{ margin: '0 0 8px 0', fontFamily: 'var(--font-display)' }}>
              {t.loginTitle}
            </h2>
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
