import type { IVisibilityRepository } from '../Application/ports.ts';
import { AccessPolicyError } from '../Domain/AccessPolicyEvaluator.ts';
import type { VisibilityAuditRecord, VisibilityOverride } from '../Domain/models.ts';
import type { VisibilityLevel } from '../Domain/VisibilityLevel.ts';

/**
 * Wraps an optional backing repository so public read paths degrade safely
 * to compiled defaults if DATABASE_URL is missing or migrations are not applied yet.
 * Write paths (visibility mutations) still fail closed in production when the DB is unavailable.
 */
export class ResilientVisibilityRepository implements IVisibilityRepository {
  private readonly primary: IVisibilityRepository | null;
  private readonly allowFallbackWrites: boolean;
  private readonly fallback: IVisibilityRepository;

  constructor(options: {
    primary: IVisibilityRepository | null;
    fallback: IVisibilityRepository;
    allowFallbackWrites: boolean;
  }) {
    this.primary = options.primary;
    this.fallback = options.fallback;
    this.allowFallbackWrites = options.allowFallbackWrites;
  }

  public async getDocumentOverrides(): Promise<Map<string, VisibilityOverride>> {
    if (!this.primary) {
      return this.fallback.getDocumentOverrides();
    }
    try {
      return await this.primary.getDocumentOverrides();
    } catch {
      return this.fallback.getDocumentOverrides();
    }
  }

  public async getSectionOverrides(): Promise<Map<string, VisibilityOverride>> {
    if (!this.primary) {
      return this.fallback.getSectionOverrides();
    }
    try {
      return await this.primary.getSectionOverrides();
    } catch {
      return this.fallback.getSectionOverrides();
    }
  }

  public async upsertOverrideWithAudit(input: {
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
  }): Promise<VisibilityAuditRecord> {
    if (!this.primary) {
      if (this.allowFallbackWrites) {
        return this.fallback.upsertOverrideWithAudit(input);
      }
      throw new AccessPolicyError(
        'database_unavailable',
        'DATABASE_URL is required in production to persist visibility changes.',
        503
      );
    }
    try {
      return await this.primary.upsertOverrideWithAudit(input);
    } catch {
      if (this.allowFallbackWrites) {
        return this.fallback.upsertOverrideWithAudit(input);
      }
      throw new AccessPolicyError(
        'database_unavailable',
        'Visibility database is unavailable or migrations have not been applied.',
        503
      );
    }
  }

  public async listAuditLogs(limit = 100): Promise<VisibilityAuditRecord[]> {
    if (!this.primary) {
      return this.fallback.listAuditLogs(limit);
    }
    try {
      return await this.primary.listAuditLogs(limit);
    } catch {
      return this.fallback.listAuditLogs(limit);
    }
  }
}
