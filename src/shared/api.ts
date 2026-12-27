import type { ViewerRole } from '../AccessControl/Domain/ViewerPrincipal.ts';
import type { VisibilityLevel } from '../AccessControl/Domain/VisibilityLevel.ts';
import type { DocSectionId, TocHeading, VisibilityAuditRecord } from '../AccessControl/Domain/models.ts';

export interface SessionInfo {
  authenticated: boolean;
  role: ViewerRole;
  email?: string;
  scopes: string[];
  oidcConfigured: boolean;
}

export interface TreeItem {
  slug: string;
  id: string;
  title: string;
  section: DocSectionId;
  order: number;
  summary: string;
  status: string;
  kind: 'markdown' | 'pdf_asset';
  tags: string[];
  visibility?: VisibilityLevel;
  sensitiveOps?: boolean;
}

export interface TreeSection {
  id: DocSectionId;
  title: string;
  description: string;
  order: number;
  items: TreeItem[];
}

export interface TreeResponse {
  role: ViewerRole;
  effectiveRole: ViewerRole;
  sections: TreeSection[];
}

export interface DocumentResponse {
  slug: string;
  id: string;
  title: string;
  section: DocSectionId;
  summary: string;
  owner: string;
  status: string;
  lastValidatedUtc: string;
  tags: string[];
  kind: 'markdown' | 'pdf_asset';
  markdown: string;
  headings: TocHeading[];
  visibility?: VisibilityLevel;
  visibilitySource?: string;
  sensitiveOps?: boolean;
}

export interface SearchResultItem {
  slug: string;
  title: string;
  section: DocSectionId;
  summary: string;
  kind: 'markdown' | 'pdf_asset';
  snippet: string;
}

export interface AdminMatrixResponse {
  sections: Array<{
    id: DocSectionId;
    title: string;
    defaultVisibility: VisibilityLevel;
    effectiveVisibility: VisibilityLevel;
    hasOverride: boolean;
    containsSensitiveOps: boolean;
    documentCount: number;
  }>;
  documents: Array<{
    slug: string;
    title: string;
    section: DocSectionId;
    kind: 'markdown' | 'pdf_asset';
    status: string;
    sensitiveOps: boolean;
    defaultVisibility: VisibilityLevel;
    effectiveVisibility: VisibilityLevel;
    visibilitySource: string;
    updatedByEmail: string | null;
    updatedAtUtc: string | null;
    reason: string | null;
  }>;
}

function previewQuery(previewAs: ViewerRole | null): string {
  return previewAs && previewAs !== 'admin' ? `&previewAs=${encodeURIComponent(previewAs)}` : '';
}

export async function fetchSession(): Promise<SessionInfo> {
  const res = await fetch('/api/auth/session', { credentials: 'include' });
  if (!res.ok) throw new Error('session_error');
  return (await res.json()) as SessionInfo;
}

export async function fetchTree(previewAs: ViewerRole | null): Promise<TreeResponse> {
  const q = previewAs && previewAs !== 'admin' ? `?previewAs=${encodeURIComponent(previewAs)}` : '';
  const res = await fetch(`/api/docs/tree${q}`, { credentials: 'include' });
  if (!res.ok) throw new Error('tree_error');
  return (await res.json()) as TreeResponse;
}

export async function fetchDocument(slug: string, previewAs: ViewerRole | null): Promise<DocumentResponse | null> {
  const res = await fetch(`/api/docs/page?slug=${encodeURIComponent(slug)}${previewQuery(previewAs)}`, {
    credentials: 'include',
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('page_error');
  return (await res.json()) as DocumentResponse;
}

export async function searchDocs(query: string, previewAs: ViewerRole | null): Promise<SearchResultItem[]> {
  const res = await fetch(`/api/docs/search?q=${encodeURIComponent(query)}${previewQuery(previewAs)}`, {
    credentials: 'include',
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { results: SearchResultItem[] };
  return data.results;
}

export async function fetchAdminMatrix(): Promise<AdminMatrixResponse> {
  const res = await fetch('/api/docs/admin-matrix', { credentials: 'include' });
  if (!res.ok) throw new Error('admin_matrix_error');
  return (await res.json()) as AdminMatrixResponse;
}

export async function fetchAuditLogs(): Promise<VisibilityAuditRecord[]> {
  const res = await fetch('/api/docs/audit?limit=100', { credentials: 'include' });
  if (!res.ok) throw new Error('audit_error');
  const data = (await res.json()) as { logs: VisibilityAuditRecord[] };
  return data.logs;
}

export async function patchVisibility(input: {
  targetType: 'document' | 'section';
  targetKey: string;
  toVisibility: VisibilityLevel;
  confirmSensitivePublic?: boolean;
  reason?: string;
}): Promise<void> {
  const res = await fetch('/api/docs/visibility', {
    method: 'PATCH',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
    throw new Error(err.message || err.error || 'update_visibility_failed');
  }
}

export async function logout(): Promise<void> {
  await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
}
