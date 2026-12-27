import type { IncomingMessage, ServerResponse } from 'node:http';
import { ANONYMOUS_VIEWER, type ViewerPrincipal } from '../AccessControl/Domain/ViewerPrincipal.ts';
import { resolveDocsAdminBinding } from './AdminBinding.ts';
import { isCsrfSafe, isHostAllowed } from './HostGuard.ts';
import {
  computeS256Challenge,
  constantTimeEqual,
  generateRandomBase64Url,
  sanitizeReturnTo,
  sha256Hex,
  verifySignedJwt,
  type JwkSet,
} from './OidcCryptoVerifier.ts';
import {
  PostgresOidcSessionStore,
  type IOidcSessionStore,
  type OidcAuthMode,
} from './OidcSessionStore.ts';
import { TokenCipher } from './TokenCipher.ts';

export const SESSION_COOKIE_NAME = '__Host-yesode_docs_session';
export const TX_COOKIE_NAME = '__Host-yesode_docs_tx';
const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const ABSOLUTE_TIMEOUT_MS = 8 * 60 * 60 * 1000;

export interface AuthBffDependencies {
  store: IOidcSessionStore;
  cipher: TokenCipher;
  fetchImpl?: typeof fetch;
  jwksOverride?: JwkSet;
  enforceBinding?: boolean;
}

export function getModeConfig(mode: OidcAuthMode) {
  const origin = (process.env.DOCS_PUBLIC_ORIGIN || 'https://docs.yesode.com').replace(/\/+$/, '');
  const redirectUri = `${origin}/api/auth/callback`;

  if (mode === 'admin') {
    return {
      mode,
      issuer: (process.env.IDENTITY_ADMIN_ISSUER || 'https://admin-id.yesode.com').replace(/\/+$/, ''),
      clientId: (process.env.IDENTITY_DOCS_ADMIN_CLIENT_ID || 'yesode-docs-admin-bff').trim(),
      clientSecret: (process.env.IDENTITY_DOCS_ADMIN_CLIENT_SECRET || '').trim(),
      redirectUri,
      scopes: 'openid profile email offline_access docs.read.internal docs.visibility.manage docs.audit.read',
      expectedRealm: 'admin' as const,
      requirePasskeyHwk: true,
    };
  }

  return {
    mode,
    issuer: (process.env.IDENTITY_MEMBER_ISSUER || 'https://identity.yesode.com').replace(/\/+$/, ''),
    clientId: (process.env.IDENTITY_DOCS_MEMBER_CLIENT_ID || 'yesode-docs-member-bff').trim(),
    clientSecret: (process.env.IDENTITY_DOCS_MEMBER_CLIENT_SECRET || '').trim(),
    redirectUri,
    scopes: 'openid profile email offline_access docs.read.internal',
    expectedRealm: 'customer' as const,
    requirePasskeyHwk: false,
  };
}

export function parseCookies(req: IncomingMessage): Record<string, string> {
  const header = String(req.headers.cookie || '');
  const out: Record<string, string> = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

export function sendJson(res: ServerResponse, statusCode: number, body: unknown, extraHeaders?: Record<string, string | string[]>): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (extraHeaders) {
    for (const [k, v] of Object.entries(extraHeaders)) res.setHeader(k, v);
  }
  res.end(JSON.stringify(body));
}

function defaultDeps(): AuthBffDependencies | null {
  const dbUrl = (process.env.DATABASE_URL || '').trim();
  const keyB64 = (process.env.DOCS_SESSION_KEY_B64 || '').trim();
  if (!dbUrl || !keyB64) return null;
  return {
    store: new PostgresOidcSessionStore(dbUrl),
    cipher: TokenCipher.fromEnv(),
    fetchImpl: fetch,
    enforceBinding: true,
  };
}

export function buildBasicAuthHeader(clientId: string, clientSecret: string): string {
  const basic = Buffer.from(
    `${encodeURIComponent(clientId)}:${encodeURIComponent(clientSecret)}`,
    'utf8'
  ).toString('base64');
  return `Basic ${basic}`;
}

export async function resolveViewerPrincipal(
  req: IncomingMessage,
  deps?: AuthBffDependencies
): Promise<{
  viewer: ViewerPrincipal;
  sessionIdHash?: string;
  mode?: OidcAuthMode;
  version?: number;
  refreshToken?: string;
  expiresAtIso?: string;
}> {
  // Optional dev-only role simulation (NEVER active in production)
  if (!deps && process.env.VERCEL_ENV !== 'production') {
    const devRole = (process.env.DOCS_DEV_ROLE || '').trim();
    if (devRole === 'admin') {
      return {
        viewer: {
          role: 'admin',
          authenticated: true,
          issuer: 'https://admin-id.yesode.com',
          subject: 'dev-admin',
          email: 'dev-admin@yesode.com',
          scopes: ['docs.read.internal', 'docs.visibility.manage', 'docs.audit.read'],
        },
      };
    }
    if (devRole === 'member') {
      return {
        viewer: {
          role: 'member',
          authenticated: true,
          issuer: 'https://identity.yesode.com',
          subject: 'dev-member',
          email: 'dev-member@yesode.com',
          scopes: ['docs.read.internal'],
        },
      };
    }
  }

  const cookies = parseCookies(req);
  const rawSessionId = cookies[SESSION_COOKIE_NAME] || '';
  if (!rawSessionId) return { viewer: ANONYMOUS_VIEWER };

  const d = deps ?? defaultDeps();
  if (!d) return { viewer: ANONYMOUS_VIEWER };

  const sessionIdHash = sha256Hex(rawSessionId);
  const session = await d.store.getActiveSession(sessionIdHash, new Date().toISOString());
  if (!session) return { viewer: ANONYMOUS_VIEWER };

  const cfg = getModeConfig(session.mode);
  if (session.issuer !== cfg.issuer || session.clientId !== cfg.clientId) {
    return { viewer: ANONYMOUS_VIEWER };
  }

  if (session.mode === 'admin') {
    if (d.enforceBinding !== false && !resolveDocsAdminBinding(session.issuer, session.subject)) {
      return { viewer: ANONYMOUS_VIEWER };
    }
  } else if (!session.scopes.includes('docs.read.internal')) {
    return { viewer: ANONYMOUS_VIEWER };
  }

  await d.store.touchIdle(sessionIdHash, new Date(Date.now() + IDLE_TIMEOUT_MS).toISOString());

  let refreshToken: string | undefined;
  try {
    const plain = JSON.parse(d.cipher.decrypt(sessionIdHash, session.encryptedTokens)) as {
      refreshToken?: string;
    };
    refreshToken = plain.refreshToken;
  } catch {
    return { viewer: ANONYMOUS_VIEWER };
  }

  return {
    viewer: {
      role: session.mode === 'admin' ? 'admin' : 'member',
      authenticated: true,
      issuer: session.issuer,
      subject: session.subject,
      email: session.email,
      scopes: session.scopes,
    },
    sessionIdHash,
    mode: session.mode,
    version: session.version,
    refreshToken,
    expiresAtIso: session.expiresAtIso,
  };
}

export async function handleDocsLogin(
  req: IncomingMessage,
  res: ServerResponse,
  query: URLSearchParams,
  deps?: AuthBffDependencies
): Promise<void> {
  if (!isHostAllowed(req)) {
    sendJson(res, 403, { error: 'forbidden_host' });
    return;
  }
  const d = deps ?? defaultDeps();
  if (!d) {
    sendJson(res, 503, { error: 'oidc_not_configured' });
    return;
  }

  const mode: OidcAuthMode = query.get('mode') === 'member' ? 'member' : 'admin';
  const cfg = getModeConfig(mode);
  const returnTo = sanitizeReturnTo(query.get('returnTo'), '/');

  const rawTxId = generateRandomBase64Url(24);
  const state = generateRandomBase64Url(24);
  const nonce = generateRandomBase64Url(24);
  const codeVerifier = generateRandomBase64Url(32);
  const codeChallenge = computeS256Challenge(codeVerifier);

  await d.store.saveTransaction({
    txIdHash: sha256Hex(rawTxId),
    mode,
    state,
    nonce,
    codeVerifier,
    returnTo,
    expiresAtIso: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
  });

  const authUrl = new URL(`${cfg.issuer}/connect/authorize`);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('client_id', cfg.clientId);
  authUrl.searchParams.set('redirect_uri', cfg.redirectUri);
  authUrl.searchParams.set('scope', cfg.scopes);
  authUrl.searchParams.set('state', state);
  authUrl.searchParams.set('nonce', nonce);
  authUrl.searchParams.set('code_challenge', codeChallenge);
  authUrl.searchParams.set('code_challenge_method', 'S256');

  res.statusCode = 302;
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader(
    'Set-Cookie',
    `${TX_COOKIE_NAME}=${encodeURIComponent(rawTxId)}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=300`
  );
  res.setHeader('Location', authUrl.toString());
  res.end();
}

export async function handleDocsCallback(
  req: IncomingMessage,
  res: ServerResponse,
  query: URLSearchParams,
  deps?: AuthBffDependencies
): Promise<void> {
  if (!isHostAllowed(req)) {
    sendJson(res, 403, { error: 'forbidden_host' });
    return;
  }
  const code = (query.get('code') || '').trim();
  const state = (query.get('state') || '').trim();
  if (!code || !state) {
    sendJson(res, 400, { error: 'missing_code_or_state' });
    return;
  }

  const rawTxId = parseCookies(req)[TX_COOKIE_NAME] || '';
  if (!rawTxId) {
    sendJson(res, 401, { error: 'missing_oidc_transaction' });
    return;
  }

  const d = deps ?? defaultDeps();
  if (!d) {
    sendJson(res, 503, { error: 'oidc_not_configured' });
    return;
  }

  const tx = await d.store.consumeTransaction(sha256Hex(rawTxId));
  if (!tx || !constantTimeEqual(tx.state, state)) {
    sendJson(res, 401, { error: 'invalid_or_replayed_oidc_transaction' }, {
      'Set-Cookie': `${TX_COOKIE_NAME}=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0`,
    });
    return;
  }

  const cfg = getModeConfig(tx.mode);
  const doFetch = d.fetchImpl ?? fetch;
  const headers: Record<string, string> = {
    'content-type': 'application/x-www-form-urlencoded',
    accept: 'application/json',
  };
  // DOC-VIS-09 / RFC 6749 §2.3: never duplicate client_id in form body when Basic auth is sent
  const formParams: Record<string, string> = {
    grant_type: 'authorization_code',
    code,
    redirect_uri: cfg.redirectUri,
    code_verifier: tx.codeVerifier,
  };
  if (cfg.clientSecret) {
    headers.authorization = buildBasicAuthHeader(cfg.clientId, cfg.clientSecret);
  } else {
    formParams.client_id = cfg.clientId;
  }

  const tokenResp = await doFetch(`${cfg.issuer}/connect/token`, {
    method: 'POST',
    headers,
    body: new URLSearchParams(formParams).toString(),
  });
  if (!tokenResp.ok) {
    sendJson(res, 401, { error: 'token_exchange_failed' });
    return;
  }

  const tokenBody = (await tokenResp.json()) as {
    access_token?: string;
    refresh_token?: string;
    id_token?: string;
    scope?: string;
  };
  if (!tokenBody.access_token || !tokenBody.id_token) {
    sendJson(res, 401, { error: 'incomplete_token_response' });
    return;
  }

  let jwks = d.jwksOverride;
  if (!jwks) {
    const jwksResp = await doFetch(`${cfg.issuer}/.well-known/jwks.json`, {
      headers: { accept: 'application/json' },
    });
    if (!jwksResp.ok) {
      sendJson(res, 503, { error: 'jwks_unavailable' });
      return;
    }
    jwks = (await jwksResp.json()) as JwkSet;
  }

  let claims;
  try {
    claims = await verifySignedJwt(tokenBody.id_token, jwks, cfg.issuer, cfg.clientId, {
      expectedNonce: tx.nonce,
      expectedRealm: cfg.expectedRealm,
      requirePasskeyHwk: cfg.requirePasskeyHwk,
    });
  } catch (err) {
    sendJson(res, 401, {
      error: 'id_token_validation_failed',
      message: err instanceof Error ? err.message : 'invalid id_token',
    });
    return;
  }

  const scopes = String(tokenBody.scope || cfg.scopes)
    .split(/\s+/)
    .filter(Boolean);

  // DOC-VIS-10: Fail closed when admin binding is missing
  if (tx.mode === 'admin') {
    if (d.enforceBinding !== false && !resolveDocsAdminBinding(cfg.issuer, claims.sub)) {
      sendJson(res, 403, { error: 'admin_not_bound' }, {
        'Set-Cookie': `${TX_COOKIE_NAME}=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0`,
      });
      return;
    }
  } else if (!scopes.includes('docs.read.internal')) {
    sendJson(res, 403, { error: 'missing_internal_docs_scope' });
    return;
  }

  const rawSessionId = generateRandomBase64Url(32);
  const sessionIdHash = sha256Hex(rawSessionId);
  const now = Date.now();
  const encryptedTokens = d.cipher.encrypt(
    sessionIdHash,
    JSON.stringify({
      accessToken: tokenBody.access_token,
      refreshToken: tokenBody.refresh_token,
      idToken: tokenBody.id_token,
      scopes,
    })
  );

  await d.store.createSession({
    sessionIdHash,
    mode: tx.mode,
    issuer: cfg.issuer,
    subject: claims.sub,
    identitySid: claims.sid || claims.sub,
    clientId: cfg.clientId,
    email: claims.email || claims.sub,
    scopes,
    encryptedTokens,
    version: 1,
    expiresAtIso: new Date(now + ABSOLUTE_TIMEOUT_MS).toISOString(),
    idleExpiresAtIso: new Date(now + IDLE_TIMEOUT_MS).toISOString(),
    revokedAtIso: null,
  });

  res.statusCode = 302;
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Set-Cookie', [
    `${TX_COOKIE_NAME}=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0`,
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(rawSessionId)}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(ABSOLUTE_TIMEOUT_MS / 1000)}`,
  ]);
  res.setHeader('Location', sanitizeReturnTo(tx.returnTo, '/'));
  res.end();
}

export async function handleDocsSession(
  req: IncomingMessage,
  res: ServerResponse,
  deps?: AuthBffDependencies
): Promise<void> {
  if (!isHostAllowed(req)) {
    sendJson(res, 403, { error: 'forbidden_host' });
    return;
  }
  const resolved = await resolveViewerPrincipal(req, deps);
  sendJson(res, 200, {
    authenticated: resolved.viewer.authenticated,
    role: resolved.viewer.role,
    email: resolved.viewer.email,
    scopes: resolved.viewer.scopes,
    oidcConfigured: Boolean((process.env.DATABASE_URL || '').trim() && (process.env.DOCS_SESSION_KEY_B64 || '').trim()),
  });
}

export async function handleDocsRefresh(
  req: IncomingMessage,
  res: ServerResponse,
  deps?: AuthBffDependencies
): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'method_not_allowed' });
    return;
  }
  if (!isHostAllowed(req) || !isCsrfSafe(req)) {
    sendJson(res, 403, { error: 'csrf_or_host_check_failed' });
    return;
  }
  const d = deps ?? defaultDeps();
  if (!d) {
    sendJson(res, 503, { error: 'oidc_not_configured' });
    return;
  }
  const resolved = await resolveViewerPrincipal(req, d);
  if (!resolved.viewer.authenticated || !resolved.sessionIdHash || !resolved.refreshToken || !resolved.mode || !resolved.version) {
    sendJson(res, 401, { error: 'session_not_refreshable' });
    return;
  }
  const cfg = getModeConfig(resolved.mode);
  const headers: Record<string, string> = {
    'content-type': 'application/x-www-form-urlencoded',
    accept: 'application/json',
  };
  const params: Record<string, string> = {
    grant_type: 'refresh_token',
    refresh_token: resolved.refreshToken,
  };
  if (cfg.clientSecret) {
    headers.authorization = buildBasicAuthHeader(cfg.clientId, cfg.clientSecret);
  } else {
    params.client_id = cfg.clientId;
  }

  const doFetch = d.fetchImpl ?? fetch;
  const resp = await doFetch(`${cfg.issuer}/connect/token`, {
    method: 'POST',
    headers,
    body: new URLSearchParams(params).toString(),
  });
  if (!resp.ok) {
    await d.store.revokeSession(resolved.sessionIdHash, new Date().toISOString());
    sendJson(res, 401, { error: 'refresh_rejected' });
    return;
  }
  const body = (await resp.json()) as { access_token?: string; refresh_token?: string };
  if (!body.access_token) {
    sendJson(res, 401, { error: 'refresh_missing_access_token' });
    return;
  }

  const newEncrypted = d.cipher.encrypt(
    resolved.sessionIdHash,
    JSON.stringify({
      accessToken: body.access_token,
      refreshToken: body.refresh_token || resolved.refreshToken,
      scopes: resolved.viewer.scopes,
    })
  );
  const ok = await d.store.rotateSessionTokens(
    resolved.sessionIdHash,
    resolved.version,
    newEncrypted,
    resolved.expiresAtIso || new Date(Date.now() + ABSOLUTE_TIMEOUT_MS).toISOString(),
    new Date(Date.now() + IDLE_TIMEOUT_MS).toISOString()
  );
  if (!ok) {
    sendJson(res, 409, { error: 'concurrent_refresh_conflict' });
    return;
  }
  sendJson(res, 200, { refreshed: true });
}

export async function handleDocsLogout(
  req: IncomingMessage,
  res: ServerResponse,
  deps?: AuthBffDependencies
): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'method_not_allowed' });
    return;
  }
  if (!isHostAllowed(req) || !isCsrfSafe(req)) {
    sendJson(res, 403, { error: 'csrf_or_host_check_failed' });
    return;
  }
  const rawSessionId = parseCookies(req)[SESSION_COOKIE_NAME] || '';
  if (rawSessionId) {
    const d = deps ?? defaultDeps();
    if (d) {
      await d.store.revokeSession(sha256Hex(rawSessionId), new Date().toISOString());
    }
  }
  sendJson(res, 200, { signedOut: true }, {
    'Set-Cookie': `${SESSION_COOKIE_NAME}=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0`,
  });
}
