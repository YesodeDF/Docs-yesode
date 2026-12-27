import type {
  CompiledDocument,
  VisibilityAuditRecord,
  VisibilityOverride,
} from '../Domain/models.ts';
import type { VisibilityLevel } from '../Domain/VisibilityLevel.ts';

export interface IVisibilityRepository {
  getDocumentOverrides(): Promise<Map<string, VisibilityOverride>>;
  getSectionOverrides(): Promise<Map<string, VisibilityOverride>>;
  upsertOverrideWithAudit(input: {
    targetType: 'document' | 'section';
    targetKey: string;
    fromVisibility: VisibilityLevel;
    toVisibility: VisibilityLevel;
    sensitiveOpsAck: boolean;
    reason: string | null;
    actorIssuer: string;
    actorSub: string;
    actorEmail: string;
    ipHash: string | null;
    nowUtc: string;
  }): Promise<VisibilityAuditRecord>;
  listAuditLogs(limit?: number): Promise<VisibilityAuditRecord[]>;
}

export interface IDocsCatalogPort {
  getAllDocuments(): readonly CompiledDocument[];
  getBySlug(slug: string): CompiledDocument | null;
}
