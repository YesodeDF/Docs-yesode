import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import test from 'node:test';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { InMemoryVisibilityRepository } from '../../src/AccessControl/Infrastructure/InMemoryVisibilityRepository.ts';
import { handleDocsRouter } from '../../src/Api/docsApiHandlers.ts';
import { SESSION_COOKIE_NAME } from '../../src/Auth/authBffHandlers.ts';
import { InMemoryOidcSessionStore } from '../../src/Auth/OidcSessionStore.ts';
import { TokenCipher } from '../../src/Auth/TokenCipher.ts';

test('DOC-VIS-08: cross-site PATCH visibility is rejected with 403 CSRF guard', async () => {
  const repo = new InMemoryVisibilityRepository();
  const store = new InMemoryOidcSessionStore();
  const cipher = new TokenCipher('v1', crypto.randomBytes(32).toString('base64'));
  const req = Object.assign(
    Readable.from([Buffer.from(JSON.stringify({ targetType: 'document', targetKey: 'a', toVisibility: 'public' }))]),
    {
      method: 'PATCH',
      url: '/api/docs/visibility',
      headers: {
        host: 'docs.yesode.com',
        origin: 'https://evil.example',
        'sec-fetch-site': 'cross-site',
        cookie: `${SESSION_COOKIE_NAME}=anything`,
      },
      socket: { remoteAddress: '127.0.0.1' },
    }
  ) as unknown as IncomingMessage;

  let code = 200;
  const res = {
    set statusCode(v: number) { code = v; },
    get statusCode() { return code; },
    setHeader() {},
    end() {},
  } as unknown as ServerResponse;

  await handleDocsRouter(req, res, {
    catalog: { getAllDocuments: () => [], getBySlug: () => null },
    visibilityRepo: repo,
    authDeps: { store, cipher },
  });
  assert.equal(code, 403);
});

test('DOC-VIS-12: dist/ exists and contains zero restricted runbook identifiers', () => {
  const distDir = path.join(process.cwd(), 'dist');
  assert.equal(fs.existsSync(distDir), true, 'dist/ must exist (run npm run build first)');
  const forbidden = ['yesode-release-agent-01', '10.20.1.85', '192.168.15.19', 'YesodeReleaseBastion', 'ssh-identity.yesode.com'];

  const stack = [distDir];
  while (stack.length > 0) {
    const dir = stack.pop()!;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (/\.(js|mjs|css|html|json)$/i.test(entry.name)) {
        const text = fs.readFileSync(full, 'utf8');
        for (const token of forbidden) {
          assert.equal(text.includes(token), false, `Restricted token "${token}" leaked into ${full}`);
        }
      }
    }
  }
});
