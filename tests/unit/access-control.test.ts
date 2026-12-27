import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AccessPolicyError,
  assertCanChangeVisibility,
  canViewerReadDocument,
  resolveEffectiveVisibility,
} from '../../src/AccessControl/Domain/AccessPolicyEvaluator.ts';
import type { CompiledDocument, VisibilityOverride } from '../../src/AccessControl/Domain/models.ts';
import { ANONYMOUS_VIEWER, type ViewerPrincipal } from '../../src/AccessControl/Domain/ViewerPrincipal.ts';

const MEMBER: ViewerPrincipal = {
  role: 'member',
  authenticated: true,
  issuer: 'https://identity.yesode.com',
  subject: 'member-1',
  email: 'dev@yesode.com',
  scopes: ['docs.read.internal'],
};

const ADMIN: ViewerPrincipal = {
  role: 'admin',
  authenticated: true,
  issuer: 'https://admin-id.yesode.com',
  subject: 'admin-1',
  email: 'filipe@yesode.com',
  scopes: ['docs.read.internal', 'docs.visibility.manage', 'docs.audit.read'],
};

const PUBLIC_DOC: Pick<CompiledDocument, 'slug' | 'section' | 'defaultVisibility'> = {
  slug: 'engineering/manifesto',
  section: 'engineering',
  defaultVisibility: 'public',
};

const INTERNAL_DOC: Pick<CompiledDocument, 'slug' | 'section' | 'defaultVisibility'> = {
  slug: 'onboarding/welcome',
  section: 'onboarding',
  defaultVisibility: 'internal',
};

const ADMIN_DOC: Pick<CompiledDocument, 'slug' | 'section' | 'defaultVisibility'> = {
  slug: 'infrastructure/production-oci',
  section: 'infrastructure',
  defaultVisibility: 'admin_only',
};

test('DOC-VIS-01: anonymous viewer reads only public documents', () => {
  const empty = new Map<string, VisibilityOverride>();
  assert.equal(canViewerReadDocument(ANONYMOUS_VIEWER, PUBLIC_DOC, empty, empty), true);
  assert.equal(canViewerReadDocument(ANONYMOUS_VIEWER, INTERNAL_DOC, empty, empty), false);
  assert.equal(canViewerReadDocument(ANONYMOUS_VIEWER, ADMIN_DOC, empty, empty), false);
});

test('DOC-VIS-02: member reads public and internal, never admin_only', () => {
  const empty = new Map<string, VisibilityOverride>();
  assert.equal(canViewerReadDocument(MEMBER, PUBLIC_DOC, empty, empty), true);
  assert.equal(canViewerReadDocument(MEMBER, INTERNAL_DOC, empty, empty), true);
  assert.equal(canViewerReadDocument(MEMBER, ADMIN_DOC, empty, empty), false);
});

test('DOC-VIS-03: admin reads public, internal, and admin_only, and can preview as lower role', () => {
  const empty = new Map<string, VisibilityOverride>();
  assert.equal(canViewerReadDocument(ADMIN, ADMIN_DOC, empty, empty), true);
  assert.equal(canViewerReadDocument(ADMIN, ADMIN_DOC, empty, empty, 'member'), false);
  assert.equal(canViewerReadDocument(ADMIN, INTERNAL_DOC, empty, empty, 'anonymous'), false);
  // Member cannot elevate via previewAs
  assert.equal(canViewerReadDocument(MEMBER, ADMIN_DOC, empty, empty, 'admin'), false);
});

test('DOC-VIS-05: deterministic precedence doc override > section override > frontmatter > fail-closed', () => {
  const docOverrides = new Map<string, VisibilityOverride>();
  const secOverrides = new Map<string, VisibilityOverride>();

  secOverrides.set('onboarding', {
    key: 'onboarding',
    visibility: 'public',
    updatedBySub: 'admin-1',
    updatedByEmail: 'filipe@yesode.com',
    reason: 'open onboarding',
    updatedAtUtc: new Date().toISOString(),
  });
  assert.equal(resolveEffectiveVisibility(INTERNAL_DOC, docOverrides, secOverrides).visibility, 'public');
  assert.equal(resolveEffectiveVisibility(INTERNAL_DOC, docOverrides, secOverrides).source, 'section_override');

  docOverrides.set(INTERNAL_DOC.slug, {
    key: INTERNAL_DOC.slug,
    visibility: 'admin_only',
    updatedBySub: 'admin-1',
    updatedByEmail: 'filipe@yesode.com',
    reason: 'restrict temporarily',
    updatedAtUtc: new Date().toISOString(),
  });
  assert.equal(resolveEffectiveVisibility(INTERNAL_DOC, docOverrides, secOverrides).visibility, 'admin_only');
  assert.equal(resolveEffectiveVisibility(INTERNAL_DOC, docOverrides, secOverrides).source, 'document_override');
});

test('DOC-VIS-06: sensitiveOps document requires explicit confirmation and reason >= 10 chars to become public', () => {
  assert.throws(
    () =>
      assertCanChangeVisibility(ADMIN, {
        targetType: 'document',
        targetKey: 'infrastructure/production-oci',
        toVisibility: 'public',
        containsSensitiveOps: true,
        confirmSensitivePublic: false,
        reason: 'Publishing after full redaction review.',
      }),
    (err: unknown) => err instanceof AccessPolicyError && err.code === 'sensitive_ops_confirmation_required'
  );

  assert.throws(
    () =>
      assertCanChangeVisibility(ADMIN, {
        targetType: 'document',
        targetKey: 'infrastructure/production-oci',
        toVisibility: 'public',
        containsSensitiveOps: true,
        confirmSensitivePublic: true,
        reason: 'short',
      }),
    (err: unknown) => err instanceof AccessPolicyError && err.code === 'reason_required'
  );

  assert.doesNotThrow(() =>
    assertCanChangeVisibility(ADMIN, {
      targetType: 'document',
      targetKey: 'infrastructure/production-oci',
      toVisibility: 'public',
      containsSensitiveOps: true,
      confirmSensitivePublic: true,
      reason: 'Sanitized version reviewed with Davi.',
    })
  );

  assert.throws(
    () =>
      assertCanChangeVisibility(MEMBER, {
        targetType: 'document',
        targetKey: 'engineering/manifesto',
        toVisibility: 'internal',
        containsSensitiveOps: false,
      }),
    (err: unknown) => err instanceof AccessPolicyError && err.code === 'admin_passkey_required'
  );
});
