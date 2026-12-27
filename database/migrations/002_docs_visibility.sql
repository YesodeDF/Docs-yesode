-- 002_docs_visibility.sql: Dynamic document/section visibility overrides and immutable audit logs
CREATE SCHEMA IF NOT EXISTS docs_portal;

CREATE TABLE IF NOT EXISTS docs_portal.document_visibility (
    slug text PRIMARY KEY,
    visibility text NOT NULL CHECK (visibility IN ('public', 'internal', 'admin_only')),
    updated_by_sub text NOT NULL,
    updated_by_email text NOT NULL,
    reason text NULL,
    updated_at timestamptz NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS docs_portal.section_visibility (
    section_id text PRIMARY KEY,
    visibility text NOT NULL CHECK (visibility IN ('public', 'internal', 'admin_only')),
    updated_by_sub text NOT NULL,
    updated_by_email text NOT NULL,
    reason text NULL,
    updated_at timestamptz NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS docs_portal.visibility_audit_logs (
    id uuid PRIMARY KEY,
    target_type text NOT NULL CHECK (target_type IN ('document', 'section')),
    target_key text NOT NULL,
    from_visibility text NOT NULL CHECK (from_visibility IN ('public', 'internal', 'admin_only')),
    to_visibility text NOT NULL CHECK (to_visibility IN ('public', 'internal', 'admin_only')),
    sensitive_ops_ack boolean NOT NULL DEFAULT false,
    reason text NULL,
    actor_issuer text NOT NULL,
    actor_sub text NOT NULL,
    actor_email text NOT NULL,
    ip_hash text NULL,
    occurred_at_utc timestamptz NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ix_docs_audit_occurred
    ON docs_portal.visibility_audit_logs (occurred_at_utc DESC);
