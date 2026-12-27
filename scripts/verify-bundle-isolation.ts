import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.join(process.cwd(), 'dist');

// DOC-VIS-12 / SEC-001: Strings exclusive to compiled markdown/private runbooks that MUST NEVER appear in dist/
const FORBIDDEN_CLIENT_STRINGS = [
  'yesode-release-agent-01',
  '10.20.1.85',
  '192.168.15.19',
  'YesodeReleaseBastion',
  'ssh-identity.yesode.com',
  'YESODE-PLANO-GERAL-DA-EMPRESA.pdf',
  'yesode_identity_auth_admin',
  'yesode-ci-local-01',
  'ADR-001 — Padrão Arquitetural',
  'ADR-001 — Architectural Standard',
  'ADR-001 — Estándar Arquitectónico',
];

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('[verify-bundle-isolation] dist/ does not exist. Run vite build first.');
    process.exit(1);
  }

  const files = walkFiles(DIST_DIR);
  const leaks: Array<{ file: string; match: string }> = [];

  for (const file of files) {
    if (!/\.(js|mjs|css|html|json|txt|map)$/i.test(file)) continue;
    const content = fs.readFileSync(file, 'utf8');
    for (const forbidden of FORBIDDEN_CLIENT_STRINGS) {
      if (content.includes(forbidden)) {
        leaks.push({ file: path.relative(process.cwd(), file), match: forbidden });
      }
    }
  }

  if (leaks.length > 0) {
    console.error('[verify-bundle-isolation] SEC-001 VIOLATION — private/admin_only content leaked into dist/:');
    for (const l of leaks) console.error(`  - ${l.file} contains "${l.match}"`);
    process.exit(1);
  }

  console.log(`[verify-bundle-isolation] PASS — scanned ${files.length} asset(s) in dist/, zero restricted strings leaked.`);
}

main();
