import { useCallback, useEffect, useState } from 'react';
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
import { VisibilityPanel } from './AdminGovernance/VisibilityPanel.tsx';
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

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('yesode-docs-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [previewAs, setPreviewAs] = useState<ViewerRole | null>(null);
  const [tree, setTree] = useState<TreeResponse | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [view, setView] = useState<'home' | 'doc' | 'admin'>('home');
  const [doc, setDoc] = useState<DocumentResponse | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('yesode-docs-theme', theme);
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
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const refreshData = useCallback(async (currentPreview: ViewerRole | null) => {
    const [s, t] = await Promise.all([fetchSession(), fetchTree(currentPreview)]);
    setSession(s);
    setTree(t);
  }, []);

  useEffect(() => {
    void refreshData(previewAs);
  }, [previewAs, refreshData]);

  const openDocument = useCallback(
    async (slug: string) => {
      setDrawerOpen(false);
      setView('doc');
      setActiveSlug(slug);
      setNotFound(false);
      const loaded = await fetchDocument(slug, previewAs);
      if (!loaded) {
        setDoc(null);
        setNotFound(true);
      } else {
        setDoc(loaded);
      }
    },
    [previewAs]
  );

  useEffect(() => {
    if (view === 'doc' && activeSlug) {
      void openDocument(activeSlug);
    }
  }, [previewAs]);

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
    await openDocument(doc.slug);
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>

      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="icon-btn mobile-only"
            aria-label="Abrir navegação"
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
            }}
          >
            <span className="brand-mark">Y</span>
            <span>Yesode<span className="brand-dot">.</span> Docs</span>
          </button>
        </div>

        <div className="topbar-right">
          <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)}>
            <Search size={15} />
            <span className="desktop-only">Buscar...</span>
            <kbd className="desktop-only">Ctrl K</kbd>
          </button>

          {isAdmin && (
            <button
              type="button"
              className={`icon-btn ${view === 'admin' ? 'btn-accent' : ''}`}
              onClick={() => setView('admin')}
              title="Governança de visibilidade"
            >
              <Shield size={16} />
              <span className="desktop-only">Visibilidade</span>
            </button>
          )}

          <button
            type="button"
            className="icon-btn"
            aria-label="Alternar tema"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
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
                await refreshData(null);
              }}
              title={`Sair (${session.email})`}
            >
              <LogOut size={16} />
              <span className="desktop-only">{session.role === 'admin' ? 'Admin' : 'Sair'}</span>
            </button>
          ) : (
            <button type="button" className="icon-btn btn-accent" onClick={() => setLoginModalOpen(true)}>
              <LogIn size={16} />
              <span className="desktop-only">Entrar</span>
            </button>
          )}
        </div>
      </header>

      {isAdmin && (
        <div className="preview-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Eye size={15} />
            <span>
              Modo de visualização:{' '}
              <strong>
                {previewAs === 'anonymous'
                  ? 'Visitante Público'
                  : previewAs === 'member'
                    ? 'Novo Integrante (Interno)'
                    : 'Administrador (Acesso Total)'}
              </strong>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" className={`icon-btn ${!previewAs ? 'btn-accent' : ''}`} style={{ minHeight: 30, fontSize: 12 }} onClick={() => setPreviewAs(null)}>Admin</button>
            <button type="button" className={`icon-btn ${previewAs === 'member' ? 'btn-accent' : ''}`} style={{ minHeight: 30, fontSize: 12 }} onClick={() => setPreviewAs('member')}>Integrante</button>
            <button type="button" className={`icon-btn ${previewAs === 'anonymous' ? 'btn-accent' : ''}`} style={{ minHeight: 30, fontSize: 12 }} onClick={() => setPreviewAs('anonymous')}>Visitante</button>
          </div>
        </div>
      )}

      <div className="workspace">
        <nav className={`sidebar ${drawerOpen ? 'open' : ''}`} aria-label="Menu de documentação">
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
            <VisibilityPanel
              onChanged={() => void refreshData(previewAs)}
              onOpenDoc={(slug) => void openDocument(slug)}
            />
          ) : view === 'doc' ? (
            notFound ? (
              <div className="hero">
                <h1>Página não encontrada</h1>
                <p>Este documento não existe ou requer autenticação pelo Yesode Identity.</p>
                <button type="button" className="icon-btn btn-accent" onClick={() => setView('home')}>
                  Voltar ao início
                </button>
              </div>
            ) : doc ? (
              <MarkdownViewer
                doc={doc}
                isAdminMode={isAdminMode}
                onQuickVisibilityChange={(to) => void handleQuickVisibility(to)}
              />
            ) : (
              <p style={{ color: 'var(--muted)' }}>Carregando documento...</p>
            )
          ) : (
            <>
              <div className="hero">
                <h1>Documentação Oficial Yesode</h1>
                <p>
                  Manifesto de Engenharia, arquitetura de referência (Core, Lean e Systems), trilha de
                  onboarding, Plano Geral da Empresa e runbooks operacionais — com controle de acesso
                  gerenciado pelo Yesode Identity.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    className="icon-btn btn-accent"
                    onClick={() => void openDocument('engineering/manifesto')}
                  >
                    Ler Manifesto (YES)
                  </button>
                  {!session?.authenticated && (
                    <button type="button" className="icon-btn" onClick={() => setLoginModalOpen(true)}>
                      <LogIn size={15} /> Entrar com Yesode Identity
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
                    <span className="badge badge-internal">{sec.items.length} documento(s)</span>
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
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Entrar no Yesode Docs" onClick={() => setLoginModalOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 440 }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 8px 0', fontFamily: 'var(--font-display)' }}>Entrar com Yesode Identity</h2>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '0 0 18px 0' }}>
              Escolha o tipo de acesso conforme seu perfil:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href="/api/auth/login?mode=member&returnTo=/"
                className="icon-btn"
                style={{ justifyContent: 'flex-start', padding: '12px 14px', textDecoration: 'none' }}
              >
                <BookOpen size={17} />
                <span>
                  <strong>Integrante Yesode (MFA)</strong> — Onboarding, Plano Geral e Master Plans
                </span>
              </a>
              <a
                href="/api/auth/login?mode=admin&returnTo=/"
                className="icon-btn btn-accent"
                style={{ justifyContent: 'flex-start', padding: '12px 14px', textDecoration: 'none' }}
              >
                <Shield size={17} />
                <span>
                  <strong>Administrador (Passkey)</strong> — Runbooks e controle de visibilidade
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
