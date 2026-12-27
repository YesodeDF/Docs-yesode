import { useCallback, useEffect, useState } from 'react';
import { History, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { VisibilityLevel } from '../AccessControl/Domain/VisibilityLevel.ts';
import type { VisibilityAuditRecord } from '../AccessControl/Domain/models.ts';
import { useI18n } from '../i18n/I18nContext.tsx';
import {
  fetchAdminMatrix,
  fetchAuditLogs,
  patchVisibility,
  type AdminMatrixResponse,
} from '../shared/api.ts';

interface VisibilityPanelProps {
  onChanged: () => void;
  onOpenDoc: (slug: string) => void;
}

interface PendingSensitiveChange {
  targetType: 'document' | 'section';
  targetKey: string;
  label: string;
  toVisibility: VisibilityLevel;
}

export function VisibilityPanel({ onChanged, onOpenDoc }: VisibilityPanelProps) {
  const { locale, t } = useI18n();
  const [tab, setTab] = useState<'matrix' | 'audit'>('matrix');
  const [matrix, setMatrix] = useState<AdminMatrixResponse | null>(null);
  const [logs, setLogs] = useState<VisibilityAuditRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<PendingSensitiveChange | null>(null);
  const [reason, setReason] = useState('');
  const [ack, setAck] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [m, a] = await Promise.all([fetchAdminMatrix(locale), fetchAuditLogs()]);
      setMatrix(m);
      setLogs(a);
    } catch (e) {
      setError(e instanceof Error ? e.message : t.adminLoadError);
    }
  }, [locale, t.adminLoadError]);

  useEffect(() => {
    void load();
  }, [load]);

  const applyChange = async (
    targetType: 'document' | 'section',
    targetKey: string,
    label: string,
    toVisibility: VisibilityLevel,
    containsSensitiveOps: boolean
  ) => {
    if (containsSensitiveOps && toVisibility === 'public') {
      setPending({ targetType, targetKey, label, toVisibility });
      setReason('');
      setAck(false);
      return;
    }
    try {
      await patchVisibility({ targetType, targetKey, toVisibility });
      await load();
      onChanged();
    } catch (e) {
      setError(e instanceof Error ? e.message : t.adminUpdateError);
    }
  };

  const confirmSensitive = async () => {
    if (!pending) return;
    try {
      await patchVisibility({
        targetType: pending.targetType,
        targetKey: pending.targetKey,
        toVisibility: pending.toVisibility,
        confirmSensitivePublic: ack,
        reason,
      });
      setPending(null);
      await load();
      onChanged();
    } catch (e) {
      setError(e instanceof Error ? e.message : t.adminConfirmError);
    }
  };

  return (
    <div>
      <div className="hero" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 24, margin: 0 }}>{t.adminTitle}</h1>
            <p style={{ margin: '4px 0 0 0' }}>{t.adminSubtitle}</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`icon-btn ${tab === 'matrix' ? 'btn-accent' : ''}`}
              onClick={() => setTab('matrix')}
            >
              <ShieldCheck size={15} /> {t.adminTabMatrix}
            </button>
            <button
              type="button"
              className={`icon-btn ${tab === 'audit' ? 'btn-accent' : ''}`}
              onClick={() => setTab('audit')}
            >
              <History size={15} /> {t.adminTabAudit(logs.length)}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div style={{ padding: 12, borderRadius: 8, background: 'var(--danger-bg)', color: 'var(--danger)', marginBottom: 14 }}>
          {error}
        </div>
      )}

      {tab === 'matrix' && matrix && (
        <>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>{t.adminBySection}</h2>
          <div className="table-scroll" style={{ marginBottom: 24 }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>{t.adminColSection}</th>
                  <th>{t.adminColDocs}</th>
                  <th>{t.adminColDefault}</th>
                  <th>{t.adminColEffective}</th>
                  <th>{t.adminColChange}</th>
                </tr>
              </thead>
              <tbody>
                {matrix.sections.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <strong>{s.title}</strong>
                      {s.containsSensitiveOps && (
                        <span className="badge badge-sensitive" style={{ marginLeft: 8 }}>
                          <ShieldAlert size={10} /> {t.sensitiveOps}
                        </span>
                      )}
                    </td>
                    <td>{s.documentCount}</td>
                    <td>
                      <span className={`badge badge-${s.defaultVisibility}`}>{s.defaultVisibility}</span>
                    </td>
                    <td>
                      <span className={`badge badge-${s.effectiveVisibility}`}>{s.effectiveVisibility}</span>
                    </td>
                    <td>
                      <select
                        className="select"
                        style={{ minHeight: 34, padding: '2px 8px', width: 'auto' }}
                        value={s.effectiveVisibility}
                        onChange={(e) =>
                          void applyChange('section', s.id, s.title, e.target.value as VisibilityLevel, s.containsSensitiveOps)
                        }
                      >
                        <option value="public">{t.visPublic}</option>
                        <option value="internal">{t.visInternal}</option>
                        <option value="admin_only">{t.visAdminOnly}</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>{t.adminByDocument}</h2>
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>{t.adminColDocument}</th>
                  <th>{t.adminColSection}</th>
                  <th>{t.adminColEffectiveSource}</th>
                  <th>{t.adminColChange}</th>
                </tr>
              </thead>
              <tbody>
                {matrix.documents.map((d) => (
                  <tr key={d.slug}>
                    <td>
                      <button
                        type="button"
                        onClick={() => onOpenDoc(d.slug)}
                        style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent-text)', cursor: 'pointer', fontWeight: 600, textAlign: 'left' }}
                      >
                        {d.title}
                      </button>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>{d.slug}</div>
                      {d.sensitiveOps && (
                        <span className="badge badge-sensitive" style={{ marginTop: 4 }}>
                          <ShieldAlert size={10} /> {t.sensitiveOps}
                        </span>
                      )}
                    </td>
                    <td>{d.section}</td>
                    <td>
                      <span className={`badge badge-${d.effectiveVisibility}`}>{d.effectiveVisibility}</span>
                      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 3 }}>{d.visibilitySource}</div>
                    </td>
                    <td>
                      <select
                        className="select"
                        style={{ minHeight: 34, padding: '2px 8px', width: 'auto' }}
                        value={d.effectiveVisibility}
                        onChange={(e) =>
                          void applyChange('document', d.slug, d.title, e.target.value as VisibilityLevel, d.sensitiveOps)
                        }
                      >
                        <option value="public">{t.visPublic}</option>
                        <option value="internal">{t.visInternal}</option>
                        <option value="admin_only">{t.visAdminOnly}</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'audit' && (
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t.adminColDateUtc}</th>
                <th>{t.adminColTarget}</th>
                <th>{t.adminColTransition}</th>
                <th>{t.adminColOperator}</th>
                <th>{t.adminColReason}</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ color: 'var(--muted)' }}>
                    {t.adminAuditEmpty}
                  </td>
                </tr>
              )}
              {logs.map((l) => (
                <tr key={l.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{l.occurredAtUtc}</td>
                  <td>
                    <code>{l.targetKey}</code>
                  </td>
                  <td>
                    <span className={`badge badge-${l.fromVisibility}`}>{l.fromVisibility}</span>
                    {' → '}
                    <span className={`badge badge-${l.toVisibility}`}>{l.toVisibility}</span>
                  </td>
                  <td>{l.actorEmail}</td>
                  <td>{l.reason || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pending && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.adminSensitiveDialogLabel}>
          <div className="modal-card">
            <h2 style={{ margin: '0 0 8px 0', color: 'var(--danger)' }}>{t.adminSensitiveTitle}</h2>
            <p style={{ fontSize: 14, color: 'var(--muted)' }}>
              {t.adminSensitiveBody} <strong>{pending.label}</strong>
            </p>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
              {t.adminSensitiveReasonLabel}
            </label>
            <textarea className="textarea" value={reason} onChange={(e) => setReason(e.target.value)} />
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '12px 0', fontSize: 13 }}>
              <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} />
              {t.adminSensitiveAck}
            </label>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="icon-btn" onClick={() => setPending(null)}>
                {t.cancel}
              </button>
              <button
                type="button"
                className="icon-btn btn-accent"
                disabled={!ack || reason.trim().length < 10}
                onClick={() => void confirmSensitive()}
              >
                {t.confirmPublish}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
