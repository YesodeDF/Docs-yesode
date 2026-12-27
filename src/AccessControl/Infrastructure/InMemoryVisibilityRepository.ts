import crypto from 'node:crypto';
import type { IVisibilityRepository } from '../Application/ports.ts';
import type { VisibilityAuditRecord, VisibilityOverride } from '../Domain/models.ts';
import type { VisibilityLevel } from '../Domain/VisibilityLevel.ts';

export class InMemoryVisibilityRepository implements IVisibilityRepository {
  public readonly documentOverrides = new Map<string, VisibilityOverride>();
  public readonly sectionOverrides = new Map<string, VisibilityOverride>();
  public readonly auditLogs: VisibilityAuditRecord[] = [];

  public async getDocumentOverrides(): Promise<Map<string, VisibilityOverride>> {
    return new Map(this.documentOverrides);
  }

  public async getSectionOverrides(): Promise<Map<string, VisibilityOverride>> {
    return new Map(this.sectionOverrides);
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
    const override: VisibilityOverride = {
      key: input.targetKey,
      visibility: input.toVisibility,
      updatedBySub: input.actorSub,
      updatedByEmail: input.actorEmail,
      reason: input.reason,
      updatedAtUtc: input.nowUtc,
    };

    if (input.targetType === 'document') {
      this.documentOverrides.set(input.targetKey, override);
    } else {
      this.sectionOverrides.set(input.targetKey, override);
    }

    const record: VisibilityAuditRecord = {
      id: crypto.randomUUID(),
      targetType: input.targetType,
      targetKey: input.targetKey,
      fromVisibility: input.fromVisibility,
      toVisibility: input.toVisibility,
      sensitiveOpsAck: input.sensitiveOpsAck,
      reason: input.reason,
      actorIssuer: input.actorIssuer,
      actorSub: input.actorSub,
      actorEmail: input.actorEmail,
      ipHash: input.ipHash,
      occurredAtUtc: input.nowUtc,
    };
    this.auditLogs.unshift(record);
    return record;
  }

  public async listAuditLogs(limit = 100): Promise<VisibilityAuditRecord[]> {
    return this.auditLogs.slice(0, Math.min(Math.max(Math.floor(limit), 1), 500));
  }
}
