import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Check, Copy, Download, ExternalLink, Lock, ShieldAlert } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext.tsx';
import type { DocumentResponse } from '../shared/api.ts';
import type { VisibilityLevel } from '../AccessControl/Domain/VisibilityLevel.ts';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolveDocLink(currentSlug: string, href?: string): string | null {
  if (!href || /^(https?:|mailto:|#)/i.test(href)) return null;
  const clean = href.split('#')[0].split('?')[0];
  if (!clean.endsWith('.md')) return null;

  const baseParts = currentSlug.split('/').slice(0, -1);
  for (const part of clean.replace(/\.md$/i, '').split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') baseParts.pop();
    else baseParts.push(part);
  }
  return baseParts.join('/');
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="code-block-wrap">
      <div className="code-block-header">
        <span>{language || 'text'}</span>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#e2e8f0',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 11,
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? t.copied : t.copy}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

interface MarkdownViewerProps {
  doc: DocumentResponse;
  isAdminMode: boolean;
  onQuickVisibilityChange: (toVisibility: VisibilityLevel) => void;
  onNavigateSlug?: (slug: string) => void;
}

export function MarkdownViewer({
  doc,
  isAdminMode,
  onQuickVisibilityChange,
  onNavigateSlug,
}: MarkdownViewerProps) {
  const { t } = useI18n();

  const visLabels: Record<VisibilityLevel, string> = {
    public: t.visPublic,
    internal: t.visInternal,
    admin_only: t.visAdminShort,
  };

  return (
    <div className="content-with-toc">
      <article className="markdown-body">
        <div className="doc-meta-bar">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span>
              <strong>{t.metaOwner}</strong> {doc.owner}
            </span>
            <span>·</span>
            <span>
              <strong>{t.metaStatus}</strong> {doc.status}
            </span>
            <span>·</span>
            <span>
              <strong>{t.metaValidated}</strong> {doc.lastValidatedUtc}
            </span>
            {isAdminMode && doc.visibility && (
              <span className={`badge badge-${doc.visibility}`}>
                <Lock size={10} /> {visLabels[doc.visibility]}
              </span>
            )}
            {isAdminMode && doc.sensitiveOps && (
              <span className="badge badge-sensitive">
                <ShieldAlert size={10} /> {t.sensitiveOps}
              </span>
            )}
          </div>

          {isAdminMode && doc.visibility && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <label htmlFor="inline-vis" style={{ fontSize: 12, fontWeight: 600 }}>
                {t.inlineVisibility}
              </label>
              <select
                id="inline-vis"
                className="select"
                style={{ width: 'auto', minHeight: 32, padding: '2px 8px', fontSize: 12 }}
                value={doc.visibility}
                onChange={(e) => onQuickVisibilityChange(e.target.value as VisibilityLevel)}
              >
                <option value="public">{t.visPublic}</option>
                <option value="internal">{t.visInternalFull}</option>
                <option value="admin_only">{t.visAdminOnly}</option>
              </select>
            </div>
          )}
        </div>

        {doc.kind === 'pdf_asset' && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              padding: 16,
              marginBottom: 20,
              borderRadius: 12,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <strong style={{ display: 'block' }}>{doc.title}</strong>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t.pdfSubtitle}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <a
                href="/api/docs/asset?id=plano-geral-pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                style={{ textDecoration: 'none' }}
              >
                <ExternalLink size={15} /> {t.pdfOpen}
              </a>
              <a
                href="/api/docs/asset?id=plano-geral-pdf&download=1"
                className="icon-btn btn-accent"
                style={{ textDecoration: 'none' }}
              >
                <Download size={15} /> {t.pdfDownload}
              </a>
            </div>
          </div>
        )}

        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children }) => {
              const id = slugify(String(children));
              return <h2 id={id}>{children}</h2>;
            },
            h3: ({ children }) => {
              const id = slugify(String(children));
              return <h3 id={id}>{children}</h3>;
            },
            a: ({ href, children }) => {
              const targetSlug = resolveDocLink(doc.slug, href);
              if (targetSlug && onNavigateSlug) {
                return (
                  <a
                    href={`/doc/${targetSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSlug(targetSlug);
                    }}
                  >
                    {children}
                  </a>
                );
              }
              return (
                <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  {children}
                </a>
              );
            },
            table: ({ children }) => (
              <div className="table-scroll">
                <table>{children}</table>
              </div>
            ),
            code: ({ className, children }) => {
              const match = /language-([a-zA-Z0-9_-]+)/.exec(className || '');
              const text = String(children).replace(/\n$/, '');
              const isBlock = Boolean(match) || text.includes('\n');
              if (isBlock) {
                return <CodeBlock language={match?.[1] || ''} code={text} />;
              }
              return <code>{children}</code>;
            },
            pre: ({ children }) => <>{children}</>,
          }}
        >
          {doc.markdown}
        </ReactMarkdown>
      </article>

      {doc.headings.length > 0 && (
        <aside className="toc-panel" aria-label={t.onThisPage}>
          <h4>{t.onThisPage}</h4>
          {doc.headings.map((h) => (
            <a key={h.id} href={`#${h.id}`} className={h.level === 3 ? 'lvl-3' : undefined}>
              {h.text}
            </a>
          ))}
        </aside>
      )}
    </div>
  );
}
