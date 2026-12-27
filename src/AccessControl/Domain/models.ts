import type { VisibilityLevel } from './VisibilityLevel.ts';

export type SupportedLocale = 'pt-BR' | 'en' | 'es';

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ['pt-BR', 'en', 'es'] as const;

export function normalizeLocale(raw: unknown): SupportedLocale {
  if (typeof raw !== 'string') return 'pt-BR';
  const clean = raw.trim().toLowerCase();
  if (clean === 'en' || clean.startsWith('en-')) return 'en';
  if (clean === 'es' || clean.startsWith('es-')) return 'es';
  return 'pt-BR';
}

export type DocSectionId =
  | 'onboarding'
  | 'engineering'
  | 'company'
  | 'products'
  | 'infrastructure';

export interface SectionDefinition {
  readonly id: DocSectionId;
  readonly title: string;
  readonly description: string;
  readonly titles: Readonly<Record<SupportedLocale, string>>;
  readonly descriptions: Readonly<Record<SupportedLocale, string>>;
  readonly order: number;
  readonly defaultVisibility: VisibilityLevel;
}

export const SECTION_DEFINITIONS: readonly SectionDefinition[] = [
  {
    id: 'onboarding',
    title: 'Comece Aqui (Onboarding)',
    description: 'Trilha guiada para novos integrantes da Yesode até o primeiro PR.',
    titles: {
      'pt-BR': 'Comece Aqui (Onboarding)',
      en: 'Start Here (Onboarding)',
      es: 'Empieza Aquí (Onboarding)',
    },
    descriptions: {
      'pt-BR': 'Trilha guiada para novos integrantes da Yesode até o primeiro PR.',
      en: 'Guided track for new Yesode team members up to the first PR.',
      es: 'Ruta guiada para nuevos integrantes de Yesode hasta el primer PR.',
    },
    order: 10,
    defaultVisibility: 'public',
  },
  {
    id: 'engineering',
    title: 'Engenharia & Manifesto (YES)',
    description: 'Manifesto v0.2.0, perfis Core/Lean/Systems e política de Pull Requests.',
    titles: {
      'pt-BR': 'Engenharia & Manifesto (YES)',
      en: 'Engineering & Manifesto (YES)',
      es: 'Ingeniería & Manifiesto (YES)',
    },
    descriptions: {
      'pt-BR': 'Manifesto v0.2.0, perfis Core/Lean/Systems e política de Pull Requests.',
      en: 'Manifesto v0.2.0, Core/Lean/Systems profiles and Pull Request policy.',
      es: 'Manifiesto v0.2.0, perfiles Core/Lean/Systems y política de Pull Requests.',
    },
    order: 20,
    defaultVisibility: 'public',
  },
  {
    id: 'company',
    title: 'Empresa & Plano Geral',
    description: 'Visão institucional, ecossistema, custos, SLOs e PDF executivo.',
    titles: {
      'pt-BR': 'Empresa & Plano Geral',
      en: 'Company & Master Plan',
      es: 'Empresa & Plan General',
    },
    descriptions: {
      'pt-BR': 'Visão institucional, ecossistema, custos, SLOs e PDF executivo.',
      en: 'Institutional vision, ecosystem, costs, SLOs and executive PDF.',
      es: 'Visión institucional, ecosistema, costos, SLOs y PDF ejecutivo.',
    },
    order: 30,
    defaultVisibility: 'public',
  },
  {
    id: 'products',
    title: 'Master Plans de Produtos',
    description: 'Identity, Messaging e plano de integração ponta a ponta.',
    titles: {
      'pt-BR': 'Master Plans de Produtos',
      en: 'Product Master Plans',
      es: 'Master Plans de Productos',
    },
    descriptions: {
      'pt-BR': 'Identity, Messaging e plano de integração ponta a ponta.',
      en: 'Identity, Messaging and end-to-end integration plan.',
      es: 'Identity, Messaging y plan de integración de extremo a extremo.',
    },
    order: 40,
    defaultVisibility: 'public',
  },
  {
    id: 'infrastructure',
    title: 'Infraestrutura & Operações',
    description: 'Runbooks dos hosts OCI, Hyper-V, acessos, backups e incidentes.',
    titles: {
      'pt-BR': 'Infraestrutura & Operações',
      en: 'Infrastructure & Operations',
      es: 'Infraestructura & Operaciones',
    },
    descriptions: {
      'pt-BR': 'Runbooks dos hosts OCI, Hyper-V, acessos, backups e incidentes.',
      en: 'Runbooks for OCI hosts, Hyper-V, access, backups and incidents.',
      es: 'Runbooks de hosts OCI, Hyper-V, accesos, respaldos e incidentes.',
    },
    order: 50,
    defaultVisibility: 'public',
  },
] as const;

export interface TocHeading {
  readonly level: number;
  readonly text: string;
  readonly id: string;
}

export interface LocalizedDocContent {
  readonly title: string;
  readonly summary: string;
  readonly markdown: string;
  readonly searchText: string;
  readonly headings: readonly TocHeading[];
}

export interface CompiledDocument {
  readonly slug: string;
  readonly id: string;
  readonly title: string;
  readonly section: DocSectionId;
  readonly order: number;
  readonly defaultVisibility: VisibilityLevel;
  readonly sensitiveOps: boolean;
  readonly owner: string;
  readonly status: string;
  readonly lastValidatedUtc: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly sourcePath: string;
  readonly kind: 'markdown' | 'pdf_asset';
  readonly markdown: string;
  readonly searchText: string;
  readonly headings: readonly TocHeading[];
  readonly locales?: Partial<Record<SupportedLocale, LocalizedDocContent>>;
}

export interface VisibilityOverride {
  readonly key: string;
  readonly visibility: VisibilityLevel;
  readonly updatedBySub: string;
  readonly updatedByEmail: string;
  readonly reason: string | null;
  readonly updatedAtUtc: string;
}

export interface VisibilityAuditRecord {
  readonly id: string;
  readonly targetType: 'document' | 'section';
  readonly targetKey: string;
  readonly fromVisibility: VisibilityLevel;
  readonly toVisibility: VisibilityLevel;
  readonly sensitiveOpsAck: boolean;
  readonly reason: string | null;
  readonly actorIssuer: string;
  readonly actorSub: string;
  readonly actorEmail: string;
  readonly ipHash: string | null;
  readonly occurredAtUtc: string;
}
