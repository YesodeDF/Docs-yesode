import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { ViewerRole } from '../AccessControl/Domain/ViewerPrincipal.ts';
import { useI18n } from '../i18n/I18nContext.tsx';
import { searchDocs, type SearchResultItem } from '../shared/api.ts';

interface SearchModalProps {
  open: boolean;
  previewAs: ViewerRole | null;
  onClose: () => void;
  onSelectSlug: (slug: string) => void;
}

export function SearchModal({ open, previewAs, onClose, onSelectSlug }: SearchModalProps) {
  const { locale, t } = useI18n();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        setResults(await searchDocs(query, previewAs, locale));
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [open, query, previewAs, locale]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t.searchDialogLabel}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Search size={18} color="var(--muted)" />
          <input
            autoFocus
            className="input"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.closeSearch}>
            <X size={16} />
          </button>
        </div>

        {loading && <p style={{ fontSize: 13, color: 'var(--muted)' }}>{t.searching}</p>}
        {!loading && query.trim().length >= 2 && results.length === 0 && (
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>{t.searchEmpty}</p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {results.map((r) => (
            <button
              key={r.slug}
              type="button"
              className="doc-card"
              style={{ padding: 12 }}
              onClick={() => {
                onSelectSlug(r.slug);
                onClose();
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong>{r.title}</strong>
                <span className="badge badge-internal">{r.section}</span>
              </div>
              <p style={{ marginTop: 4 }}>{r.snippet}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
