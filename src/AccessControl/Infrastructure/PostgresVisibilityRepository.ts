import crypto from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import type { IVisibilityRepository } from '../Application/ports.ts';
import type { VisibilityAuditRecord, VisibilityOverride } from '../Domain/models.ts';
import { parseVisibilityLevel, type VisibilityLevel } from '../Domain/VisibilityLevel.ts';

export class PostgresVisibilityRepository implements IVisibilityRepository {
  private readonly sql;

  constructor(databaseUrl: string) {
    this.sql = neon(databaseUrl);
  }

  public async getDocumentOverrides(): Promise<Map<string, VisibilityOverride>> {
    const rows = (await this.sql`
      SELECT slug, visibility, updated_by_sub, updated_by_email, reason, updated_at
      FROM docs_portal.document_visibility
    `) as Array<Record<string, unknown>>;

    const map = new Map<string, VisibilityOverride>();
    for (const r of rows) {
      const key = String(r.slug);
      map.set(key, {
        key,
        visibility: parseVisibilityLevel(r.visibility, 'admin_only'),
        updatedBySub: String(r.updated_by_sub),
        updatedByEmail: String(r.updated_by_email),
        reason: r.reason ? String(r.reason) : null,
        updatedAtUtc: new Date(String(r.updated_at)).toISOString(),
      });
    }
    return map;
  }

  public async getSectionOverrides(): Promise<Map<string, VisibilityOverride>> {
    const rows = (await this.sql`
      SELECT section_id, visibility, updated_by_sub, updated_by_email, reason, updated_at
      FROM docs_portal.section_visibility
    `) as Array<Record<string, unknown>>;

    const map = new Map<string, VisibilityOverride>();
    for (const r of rows) {
      const key = String(r.section_id);
      map.set(key, {
        key,
        visibility: parseVisibilityLevel(r.visibility, 'admin_only'),
        updatedBySub: String(r.updated_by_sub),
        updatedByEmail: String(r.updated_by_email),
        reason: r.reason ? String(r.reason) : null,
        updatedAtUtc: new Date(String(r.updated_at)).toISOString(),
      });
    }
    return map;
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
    const auditId = crypto.randomUUID();

    // DOC-VIS-07: Atomic transaction updating override + inserting immutable audit record
    if (input.targetType === 'document') {
      await this.sql.transaction([
        this.sql`
          INSERT INTO docs_portal.document_visibility (slug, visibility, updated_by_sub, updated_by_email, reason, updated_at)
          VALUES (${input.targetKey}, ${input.toVisibility}, ${input.actorSub}, ${input.actorEmail}, ${input.reason}, ${input.nowUtc}::timestamptz)
          ON CONFLICT (slug) DO UPDATE SET
            visibility = EXCLUDED.visibility,
            updated_by_sub = EXCLUDED.updated_by_sub,
            updated_by_email = EXCLUDED.updated_by_email,
            reason = EXCLUDED.reason,
            updated_at = EXCLUDED.updated_at
        `,
        this.sql`
          INSERT INTO docs_portal.visibility_audit_logs (
            id, target_type, target_key, from_visibility, to_visibility,
            sensitive_ops_ack, reason, actor_issuer, actor_sub, actor_email, ip_hash, occurred_at_utc
          ) VALUES (
            ${auditId}::uuid, ${input.targetType}, ${input.targetKey}, ${input.fromVisibility}, ${input.toVisibility},
            ${input.sensitiveOpsAck}, ${input.reason}, ${input.actorIssuer}, ${input.actorSub}, ${input.actorEmail}, ${input.ipHash}, ${input.nowUtc}::timestamptz
          )
        `,
      ]);
    } else {
      await this.sql.transaction([
        this.sql`
          INSERT INTO docs_portal.section_visibility (section_id, visibility, updated_by_sub, updated_by_email, reason, updated_at)
          VALUES (${input.targetKey}, ${input.toVisibility}, ${input.actorSub}, ${input.actorEmail}, ${input.reason}, ${input.nowUtc}::timestamptz)
          ON CONFLICT (section_id) DO UPDATE SET
            visibility = EXCLUDED.visibility,
            updated_by_sub = EXCLUDED.updated_by_sub,
            updated_by_email = EXCLUDED.updated_by_email,
            reason = EXCLUDED.reason,
            updated_at = EXCLUDED.updated_at
        `,
        this.sql`
          INSERT INTO docs_portal.visibility_audit_logs (
            id, target_type, target_key, from_visibility, to_visibility,
            sensitive_ops_ack, reason, actor_issuer, actor_sub, actor_email, ip_hash, occurred_at_utc
          ) VALUES (
            ${auditId}::uuid, ${input.targetType}, ${input.targetKey}, ${input.fromVisibility}, ${input.toVisibility},
            ${input.sensitiveOpsAck}, ${input.reason}, ${input.actorIssuer}, ${input.actorSub}, ${input.actorEmail}, ${input.ipHash}, ${input.nowUtc}::timestamptz
          )
        `,
      ]);
    }

    return {
      id: auditId,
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
  }

  public async listAuditLogs(limit = 100): Promise<VisibilityAuditRecord[]> {
    const safeLimit = Math.min(Math.max(Math.floor(limit), 1), 500);
    const rows = (await this.sql`
      SELECT id, target_type, target_key, from_visibility, to_visibility,
             sensitive_ops_ack, reason, actor_issuer, actor_sub, actor_email, ip_hash, occurred_at_utc
      FROM docs_portal.visibility_audit_logs
      ORDER BY occurred_at_utc DESC
      LIMIT ${safeLimit}
    `) as Array<Record<string, unknown>>;

    return rows.map((r) => ({
      id: String(r.id),
      targetType: r.target_type === 'section' ? 'section' : 'document',
      targetKey: String(r.target_key),
      fromVisibility: parseVisibilityLevel(r.from_visibility, 'admin_only'),
      toVisibility: parseVisibilityLevel(r.to_visibility, 'admin_only'),
      sensitiveOpsAck: Boolean(r.sensitive_ops_ack),
      reason: r.reason ? String(r.reason) : null,
      actorIssuer: String(r.actor_issuer),
      actorSub: String(r.actor_sub),
      actorEmail: String(r.actor_email),
      ipHash: r.ip_hash ? String(r.ip_hash) : null,
      occurredAtUtc: new Date(String(r.occurred_at_utc)).toISOString(),
    }));
  }
}
