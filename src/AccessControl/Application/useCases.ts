import {
  assertCanChangeVisibility,
  canViewerReadDocument,
  resolveEffectiveRole,
  resolveEffectiveVisibility,
  AccessPolicyError,
} from '../Domain/AccessPolicyEvaluator.ts';
import {
  SECTION_DEFINITIONS,
  type CompiledDocument,
  type DocSectionId,
  type LocalizedDocContent,
  type SupportedLocale,
} from '../Domain/models.ts';
import type { ViewerPrincipal, ViewerRole } from '../Domain/ViewerPrincipal.ts';
import type { VisibilityLevel } from '../Domain/VisibilityLevel.ts';
import type { IDocsCatalogPort, IVisibilityRepository } from './ports.ts';

function pickLocalizedContent(doc: CompiledDocument, locale: SupportedLocale): LocalizedDocContent {
  const localized = doc.locales?.[locale];
  if (localized) return localized;
  const fallbackPt = doc.locales?.['pt-BR'];
  if (fallbackPt) return fallbackPt;
  return {
    title: doc.title,
    summary: doc.summary,
    markdown: doc.markdown,
    searchText: doc.searchText,
    headings: doc.headings,
  };
}

export interface TreeItemDto {
  slug: string;
  id: string;
  title: string;
  section: DocSectionId;
  order: number;
  summary: string;
  status: string;
  kind: 'markdown' | 'pdf_asset';
  tags: readonly string[];
  visibility?: VisibilityLevel;
  sensitiveOps?: boolean;
}

export interface TreeSectionDto {
  id: DocSectionId;
  title: string;
  description: string;
  order: number;
  items: TreeItemDto[];
}

export async function getVisibleTree(
  catalog: IDocsCatalogPort,
  repo: IVisibilityRepository,
  viewer: ViewerPrincipal,
  previewAs?: ViewerRole | null,
  locale: SupportedLocale = 'pt-BR'
): Promise<{ role: ViewerRole; effectiveRole: ViewerRole; locale: SupportedLocale; sections: TreeSectionDto[] }> {
  const [docOverrides, sectionOverrides] = await Promise.all([
    repo.getDocumentOverrides(),
    repo.getSectionOverrides(),
  ]);
  const effectiveRole = resolveEffectiveRole(viewer, previewAs);
  const showMeta = viewer.role === 'admin' && effectiveRole === 'admin';

  const bySection = new Map<DocSectionId, TreeItemDto[]>();
  for (const doc of catalog.getAllDocuments()) {
    if (!canViewerReadDocument(viewer, doc, docOverrides, sectionOverrides, previewAs)) {
      continue;
    }
    const { visibility } = resolveEffectiveVisibility(doc, docOverrides, sectionOverrides);
    const loc = pickLocalizedContent(doc, locale);
    const list = bySection.get(doc.section) ?? [];
    list.push({
      slug: doc.slug,
      id: doc.id,
      title: loc.title,
      section: doc.section,
      order: doc.order,
      summary: loc.summary,
      status: doc.status,
      kind: doc.kind,
      tags: doc.tags,
      ...(showMeta ? { visibility, sensitiveOps: doc.sensitiveOps } : {}),
    });
    bySection.set(doc.section, list);
  }

  const sections: TreeSectionDto[] = [];
  for (const sec of [...SECTION_DEFINITIONS].sort((a, b) => a.order - b.order)) {
    const items = (bySection.get(sec.id) ?? []).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
    if (items.length > 0) {
      sections.push({
        id: sec.id,
        title: sec.titles?.[locale] ?? sec.title,
        description: sec.descriptions?.[locale] ?? sec.description,
        order: sec.order,
        items,
      });
    }
  }

  return { role: viewer.role, effectiveRole, locale, sections };
}

export async function getAuthorizedDocument(
  catalog: IDocsCatalogPort,
  repo: IVisibilityRepository,
  viewer: ViewerPrincipal,
  slug: string,
  previewAs?: ViewerRole | null,
  locale: SupportedLocale = 'pt-BR'
) {
  const doc = catalog.getBySlug(slug);
  if (!doc) return null;

  const [docOverrides, sectionOverrides] = await Promise.all([
    repo.getDocumentOverrides(),
    repo.getSectionOverrides(),
  ]);
  if (!canViewerReadDocument(viewer, doc, docOverrides, sectionOverrides, previewAs)) {
    // DOC-VIS-04: Return null -> HTTP 404 to prevent slug existence oracle
    return null;
  }

  const effective = resolveEffectiveVisibility(doc, docOverrides, sectionOverrides);
  const effectiveRole = resolveEffectiveRole(viewer, previewAs);
  const showMeta = viewer.role === 'admin' && effectiveRole === 'admin';
  const loc = pickLocalizedContent(doc, locale);

  return {
    slug: doc.slug,
    id: doc.id,
    title: loc.title,
    section: doc.section,
    summary: loc.summary,
    owner: doc.owner,
    status: doc.status,
    lastValidatedUtc: doc.lastValidatedUtc,
    tags: doc.tags,
    kind: doc.kind,
    markdown: loc.markdown,
    headings: loc.headings,
    locale,
    ...(showMeta
      ? {
          visibility: effective.visibility,
          visibilitySource: effective.source,
          sensitiveOps: doc.sensitiveOps,
        }
      : {}),
  };
}

export async function searchAuthorizedDocuments(
  catalog: IDocsCatalogPort,
  repo: IVisibilityRepository,
  viewer: ViewerPrincipal,
  rawQuery: string,
  previewAs?: ViewerRole | null,
  locale: SupportedLocale = 'pt-BR'
) {
  const query = rawQuery.trim().toLowerCase();
  if (query.length < 2) return [];

  const [docOverrides, sectionOverrides] = await Promise.all([
    repo.getDocumentOverrides(),
    repo.getSectionOverrides(),
  ]);

  const results = [];
  for (const doc of catalog.getAllDocuments()) {
    if (!canViewerReadDocument(viewer, doc, docOverrides, sectionOverrides, previewAs)) {
      continue;
    }
    const loc = pickLocalizedContent(doc, locale);
    const hay = loc.searchText;
    const idx = hay.indexOf(query);
    if (idx === -1) continue;

    const start = Math.max(0, idx - 50);
    const end = Math.min(hay.length, idx + query.length + 110);
    const snippet = hay.slice(start, end).replace(/\s+/g, ' ').trim();
    results.push({
      slug: doc.slug,
      title: loc.title,
      section: doc.section,
      summary: loc.summary,
      kind: doc.kind,
      snippet: `${start > 0 ? '…' : ''}${snippet}${end < hay.length ? '…' : ''}`,
    });
  }
  return results.slice(0, 25);
}

export async function updateVisibility(
  catalog: IDocsCatalogPort,
  repo: IVisibilityRepository,
  viewer: ViewerPrincipal,
  input: {
    targetType: 'document' | 'section';
    targetKey: string;
    toVisibility: VisibilityLevel;
    confirmSensitivePublic?: boolean;
    reason?: string;
    ipHash?: string | null;
  }
) {
  const [docOverrides, sectionOverrides] = await Promise.all([
    repo.getDocumentOverrides(),
    repo.getSectionOverrides(),
  ]);

  let containsSensitiveOps = false;
  let fromVisibility: VisibilityLevel = 'admin_only';

  if (input.targetType === 'document') {
    const doc = catalog.getBySlug(input.targetKey);
    if (!doc) {
      throw new AccessPolicyError('document_not_found', 'Document not found.', 404);
    }
    containsSensitiveOps = doc.sensitiveOps;
    fromVisibility = resolveEffectiveVisibility(doc, docOverrides, sectionOverrides).visibility;
  } else {
    const sectionDocs = catalog.getAllDocuments().filter((d) => d.section === input.targetKey);
    if (sectionDocs.length === 0) {
      throw new AccessPolicyError('section_not_found', 'Section not found.', 404);
    }
    containsSensitiveOps = sectionDocs.some((d) => d.sensitiveOps);
    const secDef = SECTION_DEFINITIONS.find((s) => s.id === input.targetKey);
    fromVisibility =
      sectionOverrides.get(input.targetKey)?.visibility ??
      secDef?.defaultVisibility ??
      'admin_only';
  }

  assertCanChangeVisibility(viewer, {
    targetType: input.targetType,
    targetKey: input.targetKey,
    toVisibility: input.toVisibility,
    confirmSensitivePublic: input.confirmSensitivePublic,
    reason: input.reason,
    containsSensitiveOps,
  });

  const audit = await repo.upsertOverrideWithAudit({
    targetType: input.targetType,
    targetKey: input.targetKey,
    fromVisibility,
    toVisibility: input.toVisibility,
    sensitiveOpsAck: Boolean(containsSensitiveOps && input.toVisibility === 'public' && input.confirmSensitivePublic),
    reason: input.reason?.trim() || null,
    actorIssuer: viewer.issuer || 'unknown',
    actorSub: viewer.subject || 'unknown',
    actorEmail: viewer.email || 'unknown',
    ipHash: input.ipHash ?? null,
    nowUtc: new Date().toISOString(),
  });

  return audit;
}

export async function getAdminVisibilityMatrix(
  catalog: IDocsCatalogPort,
  repo: IVisibilityRepository,
  viewer: ViewerPrincipal,
  locale: SupportedLocale = 'pt-BR'
) {
  if (!viewer.authenticated || viewer.role !== 'admin') {
    throw new AccessPolicyError('admin_passkey_required', 'Admin session required.', 403);
  }
  const [docOverrides, sectionOverrides] = await Promise.all([
    repo.getDocumentOverrides(),
    repo.getSectionOverrides(),
  ]);

  const sections = [...SECTION_DEFINITIONS]
    .sort((a, b) => a.order - b.order)
    .map((sec) => {
      const secOverride = sectionOverrides.get(sec.id);
      const docs = catalog.getAllDocuments().filter((d) => d.section === sec.id);
      return {
        id: sec.id,
        title: sec.titles?.[locale] ?? sec.title,
        defaultVisibility: sec.defaultVisibility,
        effectiveVisibility: secOverride?.visibility ?? sec.defaultVisibility,
        hasOverride: Boolean(secOverride),
        containsSensitiveOps: docs.some((d) => d.sensitiveOps),
        documentCount: docs.length,
      };
    });

  const documents = [...catalog.getAllDocuments()]
    .sort((a, b) => a.section.localeCompare(b.section) || a.order - b.order)
    .map((doc) => {
      const effective = resolveEffectiveVisibility(doc, docOverrides, sectionOverrides);
      const override = docOverrides.get(doc.slug);
      const loc = pickLocalizedContent(doc, locale);
      return {
        slug: doc.slug,
        title: loc.title,
        section: doc.section,
        kind: doc.kind,
        status: doc.status,
        sensitiveOps: doc.sensitiveOps,
        defaultVisibility: doc.defaultVisibility,
        effectiveVisibility: effective.visibility,
        visibilitySource: effective.source,
        updatedByEmail: override?.updatedByEmail ?? null,
        updatedAtUtc: override?.updatedAtUtc ?? null,
        reason: override?.reason ?? null,
      };
    });

  return { sections, documents };
}
