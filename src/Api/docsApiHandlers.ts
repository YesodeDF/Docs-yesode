import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  getAdminVisibilityMatrix,
  getAuthorizedDocument,
  getVisibleTree,
  searchAuthorizedDocuments,
  updateVisibility,
} from '../AccessControl/Application/useCases.ts';
import type { IDocsCatalogPort, IVisibilityRepository } from '../AccessControl/Application/ports.ts';
import { AccessPolicyError } from '../AccessControl/Domain/AccessPolicyEvaluator.ts';
import { normalizeLocale } from '../AccessControl/Domain/models.ts';
import { isPreviewRole, type ViewerRole } from '../AccessControl/Domain/ViewerPrincipal.ts';
import { isVisibilityLevel } from '../AccessControl/Domain/VisibilityLevel.ts';
import { PostgresVisibilityRepository } from '../AccessControl/Infrastructure/PostgresVisibilityRepository.ts';
import { InMemoryVisibilityRepository } from '../AccessControl/Infrastructure/InMemoryVisibilityRepository.ts';
import { ResilientVisibilityRepository } from '../AccessControl/Infrastructure/ResilientVisibilityRepository.ts';
import {
  handleDocsCallback,
  handleDocsLogin,
  handleDocsLogout,
  handleDocsRefresh,
  handleDocsSession,
  resolveViewerPrincipal,
  sendJson,
  type AuthBffDependencies,
} from '../Auth/authBffHandlers.ts';
import { isCsrfSafe, isHostAllowed } from '../Auth/HostGuard.ts';

export interface DocsApiDependencies {
  catalog: IDocsCatalogPort;
  visibilityRepo: IVisibilityRepository;
  authDeps?: AuthBffDependencies;
  pdfFilePath?: string;
}

const fallbackRepo = new InMemoryVisibilityRepository();

export function createDefaultVisibilityRepo(): IVisibilityRepository {
  const isProd = process.env.VERCEL_ENV === 'production';
  const dbUrl = (process.env.DATABASE_URL || '').trim();
  const primary = dbUrl ? new PostgresVisibilityRepository(dbUrl) : null;
  return new ResilientVisibilityRepository({
    primary,
    fallback: fallbackRepo,
    allowFallbackWrites: !isProd,
  });
}

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > 64 * 1024) {
      throw new AccessPolicyError('payload_too_large', 'Request body too large.', 413);
    }
    chunks.push(buf);
  }
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
}

function hashClientIp(req: IncomingMessage): string | null {
  const raw = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  if (!raw) return null;
  return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 16);
}

function parsePreviewRole(query: URLSearchParams): ViewerRole | null {
  const raw = query.get('previewAs');
  return isPreviewRole(raw) ? raw : null;
}

export async function handleAuthRouter(
  req: IncomingMessage,
  res: ServerResponse,
  authDeps?: AuthBffDependencies
): Promise<void> {
  const parsed = new URL(req.url || '/', 'https://docs.yesode.com');
  const pathname = parsed.pathname.replace(/\/+$/, '');
  const action = pathname.split('/').pop() || '';

  switch (action) {
    case 'login':
      await handleDocsLogin(req, res, parsed.searchParams, authDeps);
      return;
    case 'callback':
      await handleDocsCallback(req, res, parsed.searchParams, authDeps);
      return;
    case 'session':
    case 'me':
      await handleDocsSession(req, res, authDeps);
      return;
    case 'refresh':
      await handleDocsRefresh(req, res, authDeps);
      return;
    case 'logout':
      await handleDocsLogout(req, res, authDeps);
      return;
    default:
      sendJson(res, 404, { error: 'unknown_auth_route' });
  }
}

export async function handleDocsRouter(
  req: IncomingMessage,
  res: ServerResponse,
  deps: DocsApiDependencies
): Promise<void> {
  if (!isHostAllowed(req)) {
    sendJson(res, 403, { error: 'forbidden_host' });
    return;
  }

  const parsed = new URL(req.url || '/', 'https://docs.yesode.com');
  const pathname = parsed.pathname.replace(/\/+$/, '');
  const action = pathname.split('/').pop() || '';

  try {
    const { viewer } = await resolveViewerPrincipal(req, deps.authDeps);
    const previewAs = parsePreviewRole(parsed.searchParams);
    const locale = normalizeLocale(parsed.searchParams.get('lang'));

    if (action === 'tree' && req.method === 'GET') {
      const data = await getVisibleTree(deps.catalog, deps.visibilityRepo, viewer, previewAs, locale);
      sendJson(res, 200, data);
      return;
    }

    if (action === 'page' && req.method === 'GET') {
      const slug = (parsed.searchParams.get('slug') || '').trim();
      if (!slug) {
        sendJson(res, 400, { error: 'missing_slug' });
        return;
      }
      const doc = await getAuthorizedDocument(deps.catalog, deps.visibilityRepo, viewer, slug, previewAs, locale);
      if (!doc) {
        sendJson(res, 404, { error: 'document_not_found' });
        return;
      }
      sendJson(res, 200, doc);
      return;
    }

    if (action === 'search' && req.method === 'GET') {
      const q = parsed.searchParams.get('q') || '';
      const results = await searchAuthorizedDocuments(deps.catalog, deps.visibilityRepo, viewer, q, previewAs, locale);
      sendJson(res, 200, { results });
      return;
    }

    if (action === 'asset' && req.method === 'GET') {
      const id = (parsed.searchParams.get('id') || '').trim();
      if (id !== 'plano-geral-pdf') {
        sendJson(res, 404, { error: 'asset_not_found' });
        return;
      }
      const doc = await getAuthorizedDocument(
        deps.catalog,
        deps.visibilityRepo,
        viewer,
        'company/plano-geral-pdf',
        previewAs,
        locale
      );
      if (!doc) {
        sendJson(res, 404, { error: 'asset_not_found' });
        return;
      }
      const pdfPath =
        deps.pdfFilePath || path.join(process.cwd(), 'assets-private', 'YESODE-PLANO-GERAL-DA-EMPRESA.pdf');
      if (!fs.existsSync(pdfPath)) {
        sendJson(res, 404, { error: 'asset_unavailable' });
        return;
      }
      const download = parsed.searchParams.get('download') === '1';
      const bytes = fs.readFileSync(pdfPath);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader(
        'Content-Disposition',
        `${download ? 'attachment' : 'inline'}; filename="YESODE-PLANO-GERAL-DA-EMPRESA.pdf"`
      );
      res.end(bytes);
      return;
    }

    if (action === 'admin-matrix' && req.method === 'GET') {
      const data = await getAdminVisibilityMatrix(deps.catalog, deps.visibilityRepo, viewer, locale);
      sendJson(res, 200, data);
      return;
    }

    if (action === 'audit' && req.method === 'GET') {
      if (!viewer.authenticated || viewer.role !== 'admin') {
        sendJson(res, 403, { error: 'admin_passkey_required' });
        return;
      }
      if (!viewer.scopes.includes('docs.audit.read')) {
        sendJson(res, 403, { error: 'insufficient_scope' });
        return;
      }
      const limit = Number(parsed.searchParams.get('limit') || '100');
      const logs = await deps.visibilityRepo.listAuditLogs(Number.isFinite(limit) ? limit : 100);
      sendJson(res, 200, { logs });
      return;
    }

    if (action === 'visibility' && req.method === 'PATCH') {
      if (!isCsrfSafe(req)) {
        sendJson(res, 403, { error: 'csrf_check_failed' });
        return;
      }
      const body = await readJsonBody(req);
      const targetType = body.targetType === 'section' ? 'section' : body.targetType === 'document' ? 'document' : null;
      const targetKey = typeof body.targetKey === 'string' ? body.targetKey.trim() : '';
      const toVisibility = isVisibilityLevel(body.toVisibility) ? body.toVisibility : null;
      if (!targetType || !targetKey || !toVisibility) {
        sendJson(res, 400, { error: 'invalid_visibility_request' });
        return;
      }

      const audit = await updateVisibility(deps.catalog, deps.visibilityRepo, viewer, {
        targetType,
        targetKey,
        toVisibility,
        confirmSensitivePublic: body.confirmSensitivePublic === true,
        reason: typeof body.reason === 'string' ? body.reason : undefined,
        ipHash: hashClientIp(req),
      });
      sendJson(res, 200, { updated: true, audit });
      return;
    }

    sendJson(res, 404, { error: 'unknown_docs_route' });
  } catch (err) {
    if (err instanceof AccessPolicyError) {
      sendJson(res, err.statusCode, { error: err.code, message: err.message });
      return;
    }
    console.error('[docs-api]', err);
    sendJson(res, 500, { error: 'internal_server_error' });
  }
}
