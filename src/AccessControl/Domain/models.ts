import type { VisibilityLevel } from './VisibilityLevel.ts';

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
  readonly order: number;
  readonly defaultVisibility: VisibilityLevel;
}

export const SECTION_DEFINITIONS: readonly SectionDefinition[] = [
  {
    id: 'onboarding',
    title: 'Comece Aqui (Onboarding)',
    description: 'Trilha guiada para novos integrantes da Yesode até o primeiro PR.',
    order: 10,
    defaultVisibility: 'internal',
  },
  {
    id: 'engineering',
    title: 'Engenharia & Manifesto (YES)',
    description: 'Manifesto v0.2.0, perfis Core/Lean/Systems e política de Pull Requests.',
    order: 20,
    defaultVisibility: 'public',
  },
  {
    id: 'company',
    title: 'Empresa & Plano Geral',
    description: 'Visão institucional, ecossistema, custos, SLOs e PDF executivo.',
    order: 30,
    defaultVisibility: 'internal',
  },
  {
    id: 'products',
    title: 'Master Plans de Produtos',
    description: 'Identity, Messaging e plano de integração ponta a ponta.',
    order: 40,
    defaultVisibility: 'internal',
  },
  {
    id: 'infrastructure',
    title: 'Infraestrutura & Operações',
    description: 'Runbooks restritos dos hosts OCI, Hyper-V, acessos, backups e incidentes.',
    order: 50,
    defaultVisibility: 'admin_only',
  },
] as const;

export interface TocHeading {
  readonly level: number;
  readonly text: string;
  readonly id: string;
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
