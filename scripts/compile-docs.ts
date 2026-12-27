import fs from 'node:fs';
import path from 'node:path';
import type {
  CompiledDocument,
  DocSectionId,
  LocalizedDocContent,
  SupportedLocale,
  TocHeading,
} from '../src/AccessControl/Domain/models.ts';
import { isVisibilityLevel, type VisibilityLevel } from '../src/AccessControl/Domain/VisibilityLevel.ts';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const OUT_DIR = path.join(ROOT, 'generated', 'docs');
const OUT_FILE = path.join(OUT_DIR, 'catalog.server.js');
const PRIVATE_PDF_PATH = path.join(ROOT, 'assets-private', 'YESODE-PLANO-GERAL-DA-EMPRESA.pdf');

const SECRET_PATTERNS: RegExp[] = [
  /BEGIN (?:RSA|OPENSSH|EC|PGP) PRIVATE KEY/,
  /ghp_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /re_[A-Za-z0-9_]{20,}/,
  /ocid1\.[a-z]+\.oc1\.[a-z0-9.-]+/,
  /AKIA[0-9A-Z]{16}/,
];

function walkFiles(dir: string, skipTopDirs?: Set<string>): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && skipTopDirs?.has(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile() && /\.(md|example)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort();
}

function parseFrontmatter(raw: string): { meta: Record<string, unknown>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { meta: {}, body: normalized };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { meta: {}, body: normalized };
  }
  const yamlBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5);
  const meta: Record<string, unknown> = {};

  for (const line of yamlBlock.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colon = trimmed.indexOf(':');
    if (colon <= 0) continue;
    const key = trimmed.slice(0, colon).trim();
    const val = trimmed.slice(colon + 1).trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(',')
        .map((x) => x.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else if (val === 'true') {
      meta[key] = true;
    } else if (val === 'false') {
      meta[key] = false;
    } else if (/^\d+$/.test(val)) {
      meta[key] = Number(val);
    } else {
      meta[key] = val.replace(/^["']|["']$/g, '');
    }
  }

  return { meta, body };
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function extractTitleAndHeadings(body: string, fallbackTitle: string): {
  title: string;
  headings: TocHeading[];
} {
  let title = fallbackTitle;
  const headings: TocHeading[] = [];
  let inFence = false;
  for (const line of body.split('\n')) {
    if (line.trim().startsWith('```') || line.trim().startsWith('~~~')) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{1,3})\s+(.+)$/.exec(line.trim());
    if (!m) continue;
    const level = m[1].length;
    const text = m[2].replace(/`/g, '').trim();
    if (level === 1 && title === fallbackTitle) {
      title = text;
    }
    if (level >= 2 && level <= 3) {
      headings.push({ level, text, id: slugifyHeading(text) });
    }
  }
  return { title, headings };
}

function inferDefaultsFromPath(relPosix: string): {
  section: DocSectionId;
  slug: string;
  defaultVisibility: VisibilityLevel;
  sensitiveOps: boolean;
  order: number;
} {
  if (relPosix.startsWith('onboarding/')) {
    return {
      section: 'onboarding',
      slug: relPosix.replace(/\.md$/i, ''),
      defaultVisibility: 'public',
      sensitiveOps: false,
      order: 20,
    };
  }
  if (relPosix.startsWith('engineering/')) {
    return {
      section: 'engineering',
      slug: relPosix.replace(/\.md$/i, ''),
      defaultVisibility: 'public',
      sensitiveOps: false,
      order: relPosix.includes('manifesto') ? 10 : 30,
    };
  }
  if (relPosix.startsWith('company/')) {
    return {
      section: 'company',
      slug: relPosix.replace(/\.md$/i, ''),
      defaultVisibility: 'public',
      sensitiveOps: false,
      order: 10,
    };
  }
  if (relPosix.startsWith('products/')) {
    return {
      section: 'products',
      slug: relPosix.replace(/\.md$/i, ''),
      defaultVisibility: 'public',
      sensitiveOps: false,
      order: relPosix.includes('identity') ? 10 : relPosix.includes('messaging') ? 20 : 30,
    };
  }
  // Initial rollout: all docs default to public; admin can restrict any item/section after login.
  // Keep sensitiveOps = true on docs/yesode/** as a governance reminder in the Admin panel.
  const clean = relPosix.replace(/^yesode\//, '').replace(/\.md$/i, '');
  let order = 50;
  if (clean === 'README') order = 1;
  else if (clean === 'infrastructure/overview') order = 10;
  else if (clean === 'infrastructure/production-oci') order = 20;
  else if (clean === 'infrastructure/release-agent-oci') order = 30;
  else if (clean === 'infrastructure/local-ci-hyperv') order = 40;
  else if (clean === 'infrastructure/network') order = 50;
  else if (clean.startsWith('operations/')) order = 60;
  else if (clean.startsWith('templates/')) order = 80;
  else if (clean === 'IMPLEMENTATION-PLAN') order = 90;
  else if (clean === 'CHANGELOG') order = 95;

  return {
    section: 'infrastructure',
    slug: `infrastructure/${clean.replace(/^infrastructure\//, '')}`,
    defaultVisibility: 'public',
    sensitiveOps: true,
    order,
  };
}

function buildLocalizedContent(
  fullPath: string,
  relPosix: string,
  secretErrors: string[]
): { meta: Record<string, unknown>; content: LocalizedDocContent } {
  const raw = fs.readFileSync(fullPath, 'utf8');
  for (const pat of SECRET_PATTERNS) {
    if (pat.test(raw)) {
      secretErrors.push(`${relPosix} matched forbidden secret pattern ${pat}`);
    }
  }

  const isExampleTemplate = /\.example$/i.test(relPosix);
  const { meta, body: rawBody } = isExampleTemplate
    ? { meta: {}, body: `# Template: ${path.basename(relPosix)}\n\n\`\`\`ssh-config\n${raw.trim()}\n\`\`\`\n` }
    : parseFrontmatter(raw);

  const fallbackTitle = path.basename(relPosix).replace(/\.(md|example)$/i, '');
  const extracted = extractTitleAndHeadings(rawBody, fallbackTitle);
  const title = typeof meta.title === 'string' && meta.title ? meta.title : extracted.title;
  const summary =
    typeof meta.summary === 'string' && meta.summary
      ? meta.summary
      : rawBody
          .replace(/^#.*$/gm, '')
          .replace(/[`*_>#|]/g, '')
          .trim()
          .slice(0, 180);
  const markdown = rawBody.trim();

  return {
    meta,
    content: {
      title,
      summary,
      markdown,
      searchText: `${title}\n${summary}\n${markdown}`.toLowerCase(),
      headings: extracted.headings,
    },
  };
}

function main(): void {
  const ptFiles = walkFiles(DOCS_DIR, new Set(['en', 'es']));
  const documents: CompiledDocument[] = [];
  const seenSlugs = new Set<string>();
  const secretErrors: string[] = [];
  let enCount = 0;
  let esCount = 0;

  for (const fullPath of ptFiles) {
    const relPosix = path.relative(DOCS_DIR, fullPath).split(path.sep).join('/');
    const defaults = inferDefaultsFromPath(relPosix);
    const slug = defaults.slug;
    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate document slug detected: ${slug} (${relPosix})`);
    }
    seenSlugs.add(slug);

    const ptBuilt = buildLocalizedContent(fullPath, relPosix, secretErrors);
    const meta = ptBuilt.meta;
    const locales: Partial<Record<SupportedLocale, LocalizedDocContent>> = {
      'pt-BR': ptBuilt.content,
    };

    const enPath = path.join(DOCS_DIR, 'en', relPosix);
    if (fs.existsSync(enPath)) {
      const enBuilt = buildLocalizedContent(enPath, `en/${relPosix}`, secretErrors);
      locales.en = enBuilt.content;
      enCount += 1;
    }

    const esPath = path.join(DOCS_DIR, 'es', relPosix);
    if (fs.existsSync(esPath)) {
      const esBuilt = buildLocalizedContent(esPath, `es/${relPosix}`, secretErrors);
      locales.es = esBuilt.content;
      esCount += 1;
    }

    // Initial launch policy: all compiled documents start public unless overridden via Admin DB.
    const defaultVisibility: VisibilityLevel =
      process.env.DOCS_STRICT_DEFAULT_VISIBILITY === 'true' && isVisibilityLevel(meta.defaultVisibility)
        ? meta.defaultVisibility
        : defaults.defaultVisibility;
    const sensitiveOps = typeof meta.sensitiveOps === 'boolean' ? meta.sensitiveOps : defaults.sensitiveOps;

    documents.push({
      slug,
      id: typeof meta.id === 'string' && meta.id ? meta.id : slug.replace(/\//g, '-'),
      title: ptBuilt.content.title,
      section: defaults.section,
      order: typeof meta.order === 'number' ? meta.order : defaults.order,
      defaultVisibility,
      sensitiveOps,
      owner: typeof meta.owner === 'string' ? meta.owner : 'Filipe Nogueira',
      status: typeof meta.status === 'string' ? meta.status : 'Draft',
      lastValidatedUtc: typeof meta.lastValidatedUtc === 'string' ? meta.lastValidatedUtc : 'Pending',
      summary: ptBuilt.content.summary,
      tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
      sourcePath: `docs/${relPosix}`,
      kind: 'markdown',
      markdown: ptBuilt.content.markdown,
      searchText: ptBuilt.content.searchText,
      headings: ptBuilt.content.headings,
      locales,
    });
  }

  // Register the executive PDF asset if present
  if (fs.existsSync(PRIVATE_PDF_PATH)) {
    const ptMd =
      '# Plano Geral da Empresa (PDF Executivo)\n\nDocumento consolidado de 8 páginas com capa, visão executiva, Manifesto de Engenharia, diagrama de arquitetura do ecossistema, Master Plans de Identity & Messaging, infraestrutura, custos, SLO/RPO/RTO e roadmap.\n\nUse o botão acima para **visualizar ou baixar o PDF** conforme sua permissão de acesso.';
    const enMd =
      '# Company Master Plan (Executive PDF)\n\nConsolidated 8-page document featuring cover, executive vision, Engineering Manifesto, ecosystem architecture diagram, Identity & Messaging Master Plans, infrastructure, costs, SLO/RPO/RTO, and roadmap.\n\nUse the button above to **view or download the PDF** according to your access permission.';
    const esMd =
      '# Plan General de la Empresa (PDF Ejecutivo)\n\nDocumento consolidado de 8 páginas con portada, visión ejecutiva, Manifiesto de Ingeniería, diagrama de arquitectura del ecosistema, Master Plans de Identity & Messaging, infraestructura, costos, SLO/RPO/RTO y hoja de ruta.\n\nUsa el botón superior para **ver o descargar el PDF** según tu permiso de acceso.';

    documents.push({
      slug: 'company/plano-geral-pdf',
      id: 'plano-geral-pdf',
      title: 'Plano Geral da Empresa (PDF Executivo)',
      section: 'company',
      order: 20,
      defaultVisibility: 'public',
      sensitiveOps: false,
      owner: 'Filipe Nogueira',
      status: 'Validated',
      lastValidatedUtc: '2026-12-25',
      summary: 'Versão executiva em PDF (8 páginas) com capa, arquitetura do ecossistema, Manifesto, Master Plans e roadmap.',
      tags: ['pdf', 'executivo', 'empresa'],
      sourcePath: 'assets-private/YESODE-PLANO-GERAL-DA-EMPRESA.pdf',
      kind: 'pdf_asset',
      markdown: ptMd,
      searchText: 'plano geral da empresa pdf executivo yesode manifesto arquitetura roadmap identidade messaging',
      headings: [],
      locales: {
        'pt-BR': {
          title: 'Plano Geral da Empresa (PDF Executivo)',
          summary: 'Versão executiva em PDF (8 páginas) com capa, arquitetura do ecossistema, Manifesto, Master Plans e roadmap.',
          markdown: ptMd,
          searchText: 'plano geral da empresa pdf executivo yesode manifesto arquitetura roadmap identidade messaging',
          headings: [],
        },
        en: {
          title: 'Company Master Plan (Executive PDF)',
          summary: '8-page executive PDF covering vision, ecosystem architecture, Manifesto, Master Plans, and roadmap.',
          markdown: enMd,
          searchText: 'company master plan executive pdf yesode manifesto architecture roadmap identity messaging',
          headings: [],
        },
        es: {
          title: 'Plan General de la Empresa (PDF Ejecutivo)',
          summary: 'PDF ejecutivo de 8 páginas con visión, arquitectura del ecosistema, Manifiesto, Master Plans y hoja de ruta.',
          markdown: esMd,
          searchText: 'plan general de la empresa pdf ejecutivo yesode manifiesto arquitectura hoja de ruta identity messaging',
          headings: [],
        },
      },
    });
  }

  if (secretErrors.length > 0) {
    console.error('[compile-docs] SEC-001 FAILED:');
    for (const err of secretErrors) console.error('  -', err);
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const moduleCode = `// AUTO-GENERATED BY scripts/compile-docs.ts — SERVER-ONLY ARTIFACT.
// NEVER IMPORT THIS FILE FROM src/ (client bundle).
export const COMPILED_DOCS = ${JSON.stringify(documents)};
`;
  fs.writeFileSync(OUT_FILE, moduleCode, 'utf8');
  console.log(
    `[compile-docs] Compiled ${documents.length} document(s) (EN: ${enCount}, ES: ${esCount}) into generated/docs/catalog.server.js (SEC-001 clean).`
  );
}

main();
