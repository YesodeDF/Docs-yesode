import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const ROOT = process.cwd();
const API_DIR = path.join(ROOT, 'api');
const GEN_DIR = path.join(ROOT, 'generated', 'api');

async function main(): Promise<void> {
  fs.mkdirSync(path.join(API_DIR, 'auth'), { recursive: true });
  fs.mkdirSync(path.join(API_DIR, 'docs'), { recursive: true });
  fs.mkdirSync(GEN_DIR, { recursive: true });

  // 1. Write lightweight health endpoint (no heavy imports)
  const healthCode = `export default function handler(req, res) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ status: 'ok', service: 'yesode-docs' }));
}
`;
  fs.writeFileSync(path.join(API_DIR, 'health.js'), healthCode, 'utf8');

  // 2. Write server-only entry wrappers for esbuild
  const authEntry = path.join(GEN_DIR, 'auth-entry.ts');
  fs.writeFileSync(
    authEntry,
    `import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleAuthRouter } from '../../src/Api/docsApiHandlers.ts';
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  await handleAuthRouter(req, res);
}
`,
    'utf8'
  );

  const docsEntry = path.join(GEN_DIR, 'docs-entry.ts');
  fs.writeFileSync(
    docsEntry,
    `import type { IncomingMessage, ServerResponse } from 'node:http';
import { COMPILED_DOCS } from '../docs/catalog.server.js';
import { createDefaultVisibilityRepo, handleDocsRouter } from '../../src/Api/docsApiHandlers.ts';
const catalog = {
  getAllDocuments: () => COMPILED_DOCS,
  getBySlug: (slug: string) => COMPILED_DOCS.find((d: { slug: string }) => d.slug === slug) ?? null,
};
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  await handleDocsRouter(req, res, { catalog, visibilityRepo: createDefaultVisibilityRepo() });
}
`,
    'utf8'
  );

  const commonOpts = {
    bundle: true,
    platform: 'node' as const,
    format: 'esm' as const,
    target: 'node22',
    minify: true,
    banner: {
      js: `import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);`,
    },
  };

  await build({
    ...commonOpts,
    entryPoints: [authEntry],
    outfile: path.join(API_DIR, 'auth', '[action].js'),
  });

  await build({
    ...commonOpts,
    entryPoints: [docsEntry],
    outfile: path.join(API_DIR, 'docs', '[action].js'),
  });

  console.log('[bundle-api] Bundled 3 Vercel serverless functions: api/health.js, api/auth/[action].js, api/docs/[action].js');
}

main().catch((err) => {
  console.error('[bundle-api] Failed:', err);
  process.exit(1);
});
