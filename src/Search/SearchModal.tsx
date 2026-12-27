import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { ViewerRole } from '../AccessControl/Domain/ViewerPrincipal.ts';
import { searchDocs, type SearchResultItem } from '../shared/api.ts';

interface SearchModalProps {
  open: boolean;
  previewAs: ViewerRole | null;
  onClose: () => void;
  onSelectSlug: (slug: string) => void;
}

export function SearchModal({ open, previewAs, onClose, onSelectSlug }: SearchModalProps) {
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
        setResults(await searchDocs(query, previewAs));
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [open, query, previewAs]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Buscar na documentação" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Search size={18} color="var(--muted)" />
          <input
            autoFocus
            className="input"
            placeholder="Buscar em documentos autorizados..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar busca">
            <X size={16} />
          </button>
        </div>

        {loading && <p style={{ fontSize: 13, color: 'var(--muted)' }}>Buscando...</p>}
        {!loading && query.trim().length >= 2 && results.length === 0 && (
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>Nenhum resultado encontrado para o seu nível de acesso.</p>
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
