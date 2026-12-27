import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Local dev middleware so `npm run dev` serves /api/docs/* and /api/auth/* in-memory
// without exposing restricted docs in dist/.
function yesodeDocsDevApiPlugin() {
  return {
    name: 'yesode-docs-dev-api',
    configureServer(server: {
      middlewares: {
        use: (
          fn: (
            req: import('node:http').IncomingMessage,
            res: import('node:http').ServerResponse,
            next: () => void
          ) => void
        ) => void;
      };
    }) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || '';
        if (!url.startsWith('/api/')) return next();

        (async () => {
          const { handleDevApiRequest } = await import('./scripts/dev-api-router.ts');
          await handleDevApiRequest(req, res);
        })().catch((err) => {
          console.error('[dev-api]', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'internal_dev_api_error' }));
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), yesodeDocsDevApiPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
});
