import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import test from 'node:test';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { InMemoryVisibilityRepository } from '../../src/AccessControl/Infrastructure/InMemoryVisibilityRepository.ts';
import type { CompiledDocument } from '../../src/AccessControl/Domain/models.ts';
import { handleDocsRouter } from '../../src/Api/docsApiHandlers.ts';
import {
  handleDocsCallback,
  handleDocsLogin,
  SESSION_COOKIE_NAME,
  TX_COOKIE_NAME,
  type AuthBffDependencies,
} from '../../src/Auth/authBffHandlers.ts';
import { InMemoryOidcSessionStore } from '../../src/Auth/OidcSessionStore.ts';
import { TokenCipher } from '../../src/Auth/TokenCipher.ts';
import type { JwkSet } from '../../src/Auth/OidcCryptoVerifier.ts';

function mockReq(
  method: string,
  url: string,
  headers: Record<string, string> = {},
  body?: string
): IncomingMessage {
  const stream = body ? Readable.from([Buffer.from(body)]) : Readable.from([]);
  return Object.assign(stream, {
    method,
    url,
    headers: { host: 'docs.yesode.com', ...headers },
    socket: { remoteAddress: '127.0.0.1' },
  }) as unknown as IncomingMessage;
}

function mockRes() {
  const headers = new Map<string, string | string[]>();
  const chunks: Buffer[] = [];
  const res = {
    statusCode: 200,
    setHeader(k: string, v: string | string[]) {
      headers.set(k.toLowerCase(), v);
    },
    getHeader(k: string) {
      return headers.get(k.toLowerCase());
    },
    end(data?: string | Buffer) {
      if (data) chunks.push(Buffer.isBuffer(data) ? data : Buffer.from(data));
    },
  };
  return {
    res: res as unknown as ServerResponse,
    headers,
    getBody: () => Buffer.concat(chunks).toString('utf8'),
    getJson: () => JSON.parse(Buffer.concat(chunks).toString('utf8')),
  };
}

function signEs256Jwt(claims: Record<string, unknown>, privateKey: crypto.KeyObject, kid = 'k1'): string {
  const header = Buffer.from(JSON.stringify({ alg: 'ES256', typ: 'JWT', kid })).toString('base64url');
  const payload = Buffer.from(JSON.stringify(claims)).toString('base64url');
  const sig = crypto.sign('sha256', Buffer.from(`${header}.${payload}`), {
    key: privateKey,
    dsaEncoding: 'ieee-p1363',
  });
  return `${header}.${payload}.${sig.toString('base64url')}`;
}

const TEST_DOCS: CompiledDocument[] = [
  {
    slug: 'engineering/manifesto',
    id: 'manifesto',
    title: 'Manifesto',
    section: 'engineering',
    order: 10,
    defaultVisibility: 'public',
    sensitiveOps: false,
    owner: 'Filipe',
    status: 'Validated',
    lastValidatedUtc: '2026-12-27',
    summary: 'Principios publicos',
    tags: [],
    sourcePath: 'docs/engineering/manifesto.md',
    kind: 'markdown',
    markdown: '# Manifesto\nConteudo publico',
    searchText: 'manifesto conteudo publico',
    headings: [],
  },
  {
    slug: 'infrastructure/production-oci',
    id: 'prod-oci',
    title: 'Producao OCI',
    section: 'infrastructure',
    order: 20,
    defaultVisibility: 'admin_only',
    sensitiveOps: true,
    owner: 'Filipe',
    status: 'Draft',
    lastValidatedUtc: 'Pending',
    summary: 'Runbook restrito',
    tags: [],
    sourcePath: 'docs/yesode/infrastructure/production-oci.md',
    kind: 'markdown',
    markdown: '# Producao OCI\nsegredo-operacional-10-20-1-85',
    searchText: 'producao oci segredo-operacional-10-20-1-85',
    headings: [],
  },
];

const catalog = {
  getAllDocuments: () => TEST_DOCS,
  getBySlug: (slug: string) => TEST_DOCS.find((d) => d.slug === slug) ?? null,
};

test('DOC-VIS-04 & DOC-VIS-11: anonymous gets 404 on admin_only slug and zero leaks in tree/search', async () => {
  const repo = new InMemoryVisibilityRepository();
  const authStore = new InMemoryOidcSessionStore();
  const cipher = new TokenCipher('v1', crypto.randomBytes(32).toString('base64'));
  const authDeps: AuthBffDependencies = { store: authStore, cipher };

  const treeRes = mockRes();
  await handleDocsRouter(mockReq('GET', '/api/docs/tree'), treeRes.res, { catalog, visibilityRepo: repo, authDeps });
  assert.equal(treeRes.res.statusCode, 200);
  const treeJson = treeRes.getJson();
  assert.equal(treeJson.sections.length, 1);
  assert.equal(treeJson.sections[0].items[0].slug, 'engineering/manifesto');

  const pageRes = mockRes();
  await handleDocsRouter(mockReq('GET', '/api/docs/page?slug=infrastructure/production-oci'), pageRes.res, { catalog, visibilityRepo: repo, authDeps });
  assert.equal(pageRes.res.statusCode, 404);

  const searchRes = mockRes();
  await handleDocsRouter(mockReq('GET', '/api/docs/search?q=10-20-1-85'), searchRes.res, { catalog, visibilityRepo: repo, authDeps });
  assert.equal(searchRes.res.statusCode, 200);
  assert.equal(searchRes.getJson().results.length, 0);
});

test('DOC-VIS-09 & DOC-VIS-10: Basic auth omits duplicate client_id and enforces DOCS_ADMIN_BINDINGS_JSON', async () => {
  const prevSecret = process.env.IDENTITY_DOCS_ADMIN_CLIENT_SECRET;
  const prevBind = process.env.DOCS_ADMIN_BINDINGS_JSON;
  const prevEnv = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = 'production';
  process.env.IDENTITY_DOCS_ADMIN_CLIENT_SECRET = 'super-secret-value';
  process.env.DOCS_ADMIN_BINDINGS_JSON = JSON.stringify([
    { issuer: 'https://admin-id.yesode.com', subject: 'bound-admin-sub', email: 'filipe@yesode.com' },
  ]);

  try {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
    const jwks: JwkSet = { keys: [{ ...(publicKey.export({ format: 'jwk' }) as object), kid: 'k1', alg: 'ES256', use: 'sig' }] };
    const store = new InMemoryOidcSessionStore();
    const cipher = new TokenCipher('v1', crypto.randomBytes(32).toString('base64'));

    // 1. Login
    const loginRes = mockRes();
    let capturedTokenAuth = '';
    let capturedTokenBody = '';
    let expectedNonce = '';
    const deps: AuthBffDependencies = {
      store,
      cipher,
      jwksOverride: jwks,
      enforceBinding: true,
      fetchImpl: async (_url, init) => {
        const hdrs = (init?.headers ?? {}) as Record<string, string>;
        capturedTokenAuth = hdrs.authorization || '';
        capturedTokenBody = String(init?.body || '');
        const now = Math.floor(Date.now() / 1000);
        const idToken = signEs256Jwt(
          {
            iss: 'https://admin-id.yesode.com',
            aud: 'yesode-docs-admin-bff',
            sub: 'unbound-sub',
            nonce: expectedNonce,
            realm: 'admin',
            amr: ['hwk'],
            exp: now + 300,
          },
          privateKey
        );
        return new Response(
          JSON.stringify({
            access_token: 'opaque-at',
            id_token: idToken,
            scope: 'openid docs.read.internal docs.visibility.manage docs.audit.read',
          }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      },
    };

    await handleDocsLogin(mockReq('GET', '/api/auth/login?mode=admin'), loginRes.res, new URLSearchParams('mode=admin'), deps);
    assert.equal(loginRes.res.statusCode, 302);
    const setCookie = String(loginRes.headers.get('set-cookie'));
    const txCookie = setCookie.split(';')[0];
    const loc = new URL(String(loginRes.headers.get('location')));
    const state = loc.searchParams.get('state') || '';
    expectedNonce = loc.searchParams.get('nonce') || '';

    // 2. Callback with unbound admin subject -> 403 admin_not_bound + no duplicate client_id
    const cbRes = mockRes();
    await handleDocsCallback(
      mockReq('GET', `/api/auth/callback?code=abc&state=${state}`, { cookie: txCookie }),
      cbRes.res,
      new URLSearchParams({ code: 'abc', state }),
      deps
    );
    assert.ok(capturedTokenAuth.startsWith('Basic '));
    assert.equal(capturedTokenBody.includes('client_id='), false);
    assert.equal(cbRes.res.statusCode, 403);
    assert.equal(cbRes.getJson().error, 'admin_not_bound');
    assert.ok(!String(cbRes.headers.get('set-cookie') || '').includes(`${SESSION_COOKIE_NAME}=`));
    assert.ok(String(cbRes.headers.get('set-cookie') || '').includes(`${TX_COOKIE_NAME}=;`));
  } finally {
    process.env.IDENTITY_DOCS_ADMIN_CLIENT_SECRET = prevSecret;
    process.env.DOCS_ADMIN_BINDINGS_JSON = prevBind;
    process.env.VERCEL_ENV = prevEnv;
  }
});

test('DOC-VIS-07 & DOC-VIS-08: visibility change records immutable audit log atomically', async () => {
  const repo = new InMemoryVisibilityRepository();
  const store = new InMemoryOidcSessionStore();
  const cipher = new TokenCipher('v1', crypto.randomBytes(32).toString('base64'));
  const prevBind = process.env.DOCS_ADMIN_BINDINGS_JSON;
  const prevEnv = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = 'production';
  process.env.DOCS_ADMIN_BINDINGS_JSON = JSON.stringify([
    { issuer: 'https://admin-id.yesode.com', subject: 'admin-sub', email: 'filipe@yesode.com' },
  ]);

  try {
    const rawSid = 'sid-admin-test';
    const sidHash = crypto.createHash('sha256').update(rawSid).digest('hex');
    await store.createSession({
      sessionIdHash: sidHash,
      mode: 'admin',
      issuer: 'https://admin-id.yesode.com',
      subject: 'admin-sub',
      identitySid: 'id-sid',
      clientId: 'yesode-docs-admin-bff',
      email: 'filipe@yesode.com',
      scopes: ['docs.read.internal', 'docs.visibility.manage', 'docs.audit.read'],
      encryptedTokens: cipher.encrypt(sidHash, JSON.stringify({ accessToken: 'a', scopes: ['docs.visibility.manage'] })),
      version: 1,
      expiresAtIso: new Date(Date.now() + 3600_000).toISOString(),
      idleExpiresAtIso: new Date(Date.now() + 1800_000).toISOString(),
      revokedAtIso: null,
    });

    const patchRes = mockRes();
    await handleDocsRouter(
      mockReq(
        'PATCH',
        '/api/docs/visibility',
        {
          cookie: `${SESSION_COOKIE_NAME}=${rawSid}`,
          origin: 'https://docs.yesode.com',
          'sec-fetch-site': 'same-origin',
        },
        JSON.stringify({
          targetType: 'document',
          targetKey: 'engineering/manifesto',
          toVisibility: 'internal',
          reason: 'Temporary internal review',
        })
      ),
      patchRes.res,
      { catalog, visibilityRepo: repo, authDeps: { store, cipher, enforceBinding: true } }
    );
    assert.equal(patchRes.res.statusCode, 200);
    assert.equal(repo.documentOverrides.get('engineering/manifesto')?.visibility, 'internal');
    assert.equal(repo.auditLogs.length, 1);
    assert.equal(repo.auditLogs[0].fromVisibility, 'public');
    assert.equal(repo.auditLogs[0].toVisibility, 'internal');

    // Verify anonymous can no longer read it
    const anonRes = mockRes();
    await handleDocsRouter(
      mockReq('GET', '/api/docs/page?slug=engineering/manifesto'),
      anonRes.res,
      { catalog, visibilityRepo: repo, authDeps: { store, cipher } }
    );
    assert.equal(anonRes.res.statusCode, 404);
  } finally {
    process.env.DOCS_ADMIN_BINDINGS_JSON = prevBind;
    process.env.VERCEL_ENV = prevEnv;
  }
});
