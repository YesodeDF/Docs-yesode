export interface DocsAdminBindingEntry {
  issuer: string;
  subject: string;
  email?: string;
}

export function resolveDocsAdminBinding(
  issuer: string,
  subject: string,
  rawBindingsEnv: string | undefined = process.env.DOCS_ADMIN_BINDINGS_JSON
): DocsAdminBindingEntry | null {
  const normIss = (issuer || '').trim().replace(/\/+$/, '');
  const normSub = (subject || '').trim();
  if (!normIss || !normSub || !rawBindingsEnv) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBindingsEnv);
  } catch {
    return null;
  }
  if (!Array.isArray(parsed) || parsed.length === 0) return null;

  const seen = new Set<string>();
  let match: DocsAdminBindingEntry | null = null;
  for (const item of parsed) {
    if (!item || typeof item !== 'object') return null;
    const rec = item as Record<string, unknown>;
    const rowIss = typeof rec.issuer === 'string' ? rec.issuer.trim().replace(/\/+$/, '') : '';
    const rowSub = typeof rec.subject === 'string' ? rec.subject.trim() : '';
    if (!rowIss || !rowSub) return null;

    const key = `${rowIss}\n${rowSub}`;
    if (seen.has(key)) return null; // Fail closed on duplicates
    seen.add(key);

    if (rowIss === normIss && rowSub === normSub) {
      match = {
        issuer: rowIss,
        subject: rowSub,
        email: typeof rec.email === 'string' ? rec.email.trim() : undefined,
      };
    }
  }
  return match;
}
