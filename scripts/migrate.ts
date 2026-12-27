import fs from 'node:fs';
import path from 'node:path';
import { neon } from '@neondatabase/serverless';

const MIGRATIONS_DIR = path.join(process.cwd(), 'database', 'migrations');

async function main(): Promise<void> {
  const dbUrl = (process.env.DATABASE_URL || '').trim();
  if (!dbUrl) {
    console.error('[migrate] DATABASE_URL is required.');
    process.exit(1);
  }
  const sql = neon(dbUrl);
  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  for (const file of files) {
    const content = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');
    const statements = content
      .split(/;\s*(?:\r?\n|$)/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.split('\n').every((l) => l.trim().startsWith('--') || !l.trim()));

    console.log(`[migrate] Applying ${file} (${statements.length} statements)...`);
    for (const stmt of statements) {
      await sql.query(stmt);
    }
  }
  console.log('[migrate] Done.');
}

main().catch((err) => {
  console.error('[migrate] Failed:', err);
  process.exit(1);
});
