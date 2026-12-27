import { roleRank, type ViewerPrincipal, type ViewerRole } from './ViewerPrincipal.ts';
import { visibilityRank, type VisibilityLevel } from './VisibilityLevel.ts';
import type { CompiledDocument, VisibilityOverride } from './models.ts';

export class AccessPolicyError extends Error {
  public readonly code: string;
  public readonly statusCode: number;

  constructor(code: string, message: string, statusCode = 400) {
    super(message);
    this.name = 'AccessPolicyError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

export interface EffectiveVisibilityResult {
  readonly visibility: VisibilityLevel;
  readonly source: 'document_override' | 'section_override' | 'frontmatter_default' | 'fail_closed_default';
}

export function resolveEffectiveVisibility(
  doc: Pick<CompiledDocument, 'slug' | 'section' | 'defaultVisibility'>,
  docOverrides: ReadonlyMap<string, VisibilityOverride>,
  sectionOverrides: ReadonlyMap<string, VisibilityOverride>
): EffectiveVisibilityResult {
  const docOverride = docOverrides.get(doc.slug);
  if (docOverride) {
    return { visibility: docOverride.visibility, source: 'document_override' };
  }

  const sectionOverride = sectionOverrides.get(doc.section);
  if (sectionOverride) {
    return { visibility: sectionOverride.visibility, source: 'section_override' };
  }

  if (doc.defaultVisibility) {
    return { visibility: doc.defaultVisibility, source: 'frontmatter_default' };
  }

  // DOC-VIS-05: Fail-closed fallback
  return { visibility: 'admin_only', source: 'fail_closed_default' };
}

export function resolveEffectiveRole(
  viewer: ViewerPrincipal,
  previewAs?: ViewerRole | null
): ViewerRole {
  // Only an authenticated admin may preview as anonymous or member
  if (viewer.role === 'admin' && (previewAs === 'anonymous' || previewAs === 'member')) {
    return previewAs;
  }
  return viewer.role;
}

export function canRoleReadVisibility(role: ViewerRole, visibility: VisibilityLevel): boolean {
  return roleRank(role) >= visibilityRank(visibility);
}

export function canViewerReadDocument(
  viewer: ViewerPrincipal,
  doc: Pick<CompiledDocument, 'slug' | 'section' | 'defaultVisibility'>,
  docOverrides: ReadonlyMap<string, VisibilityOverride>,
  sectionOverrides: ReadonlyMap<string, VisibilityOverride>,
  previewAs?: ViewerRole | null
): boolean {
  const role = resolveEffectiveRole(viewer, previewAs);
  const { visibility } = resolveEffectiveVisibility(doc, docOverrides, sectionOverrides);
  return canRoleReadVisibility(role, visibility);
}

export interface VisibilityChangeRequest {
  readonly targetType: 'document' | 'section';
  readonly targetKey: string;
  readonly toVisibility: VisibilityLevel;
  readonly confirmSensitivePublic?: boolean;
  readonly reason?: string;
  readonly containsSensitiveOps: boolean;
}

export function assertCanChangeVisibility(
  viewer: ViewerPrincipal,
  request: VisibilityChangeRequest
): void {
  if (!viewer.authenticated || viewer.role !== 'admin') {
    throw new AccessPolicyError(
      'admin_passkey_required',
      'Only an authenticated admin (Passkey amr=hwk) can change visibility.',
      403
    );
  }

  if (!viewer.scopes.includes('docs.visibility.manage')) {
    throw new AccessPolicyError(
      'insufficient_scope',
      'Missing required scope docs.visibility.manage.',
      403
    );
  }

  // DOC-VIS-06: Sensitive operational runbooks require explicit acknowledgement and reason to become public
  if (request.containsSensitiveOps && request.toVisibility === 'public') {
    const reason = (request.reason || '').trim();
    if (!request.confirmSensitivePublic) {
      throw new AccessPolicyError(
        'sensitive_ops_confirmation_required',
        'Sensitive operational documentation requires explicit confirmation to be made public.',
        400
      );
    }
    if (reason.length < 10) {
      throw new AccessPolicyError(
        'reason_required',
        'Provide a justification of at least 10 characters when publishing sensitive documentation.',
        400
      );
    }
  }
}
