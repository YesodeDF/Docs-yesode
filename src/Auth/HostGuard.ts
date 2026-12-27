import type { IncomingMessage } from 'node:http';

function extractHostname(rawHost: string): string {
  const h = rawHost.trim().toLowerCase();
  return h.includes(':') ? h.split(':')[0] : h;
}

export function getAllowedHosts(): Set<string> {
  const hosts = new Set<string>(['docs.yesode.com']);
  const extra = (process.env.DOCS_ALLOWED_HOSTS || '').trim();
  if (extra) {
    for (const h of extra.split(',')) {
      const clean = extractHostname(h);
      if (clean) hosts.add(clean);
    }
  }
  const vercelHost = extractHostname(process.env.VERCEL_URL || '');
  if (vercelHost) hosts.add(vercelHost);
  const vercelProdHost = extractHostname(process.env.VERCEL_PROJECT_PRODUCTION_URL || '');
  if (vercelProdHost) hosts.add(vercelProdHost);
  if (process.env.VERCEL_ENV !== 'production') {
    hosts.add('localhost');
    hosts.add('127.0.0.1');
  }
  return hosts;
}

export function isHostAllowed(req: IncomingMessage): boolean {
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0];
  const host = extractHostname(rawHost);
  if (!host) return false;
  return getAllowedHosts().has(host);
}

export function isCsrfSafe(req: IncomingMessage): boolean {
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (fetchSite === 'cross-site') return false;

  const originHeader = String(req.headers.origin || '').trim();
  if (!originHeader) {
    // Allow non-browser tests/clients only when Sec-Fetch-Site is absent
    return !fetchSite || fetchSite === 'same-origin';
  }
  try {
    const originHost = extractHostname(new URL(originHeader).host);
    const reqHost = extractHostname(
      String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0]
    );
    return originHost === reqHost && getAllowedHosts().has(originHost);
  } catch {
    return false;
  }
}
