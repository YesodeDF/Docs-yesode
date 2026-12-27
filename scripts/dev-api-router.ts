import type { IncomingMessage, ServerResponse } from 'node:http';
import type { CompiledDocument } from '../src/AccessControl/Domain/models.ts';
import {
  createDefaultVisibilityRepo,
  handleAuthRouter,
  handleDocsRouter,
} from '../src/Api/docsApiHandlers.ts';
import { sendJson } from '../src/Auth/authBffHandlers.ts';
// @ts-expect-error generated at build/dev time
import { COMPILED_DOCS } from '../generated/docs/catalog.server.js';

const docs = COMPILED_DOCS as CompiledDocument[];
const visibilityRepo = createDefaultVisibilityRepo();
const catalog = {
  getAllDocuments: () => docs,
  getBySlug: (slug: string) => docs.find((d) => d.slug === slug) ?? null,
};

export async function handleDevApiRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const pathname = (req.url || '/').split('?')[0];
  if (pathname === '/api/health') {
    sendJson(res, 200, { status: 'ok', service: 'yesode-docs-dev' });
    return;
  }
  if (pathname.startsWith('/api/auth/')) {
    await handleAuthRouter(req, res);
    return;
  }
  if (pathname.startsWith('/api/docs/')) {
    await handleDocsRouter(req, res, { catalog, visibilityRepo });
    return;
  }
  sendJson(res, 404, { error: 'not_found' });
}
