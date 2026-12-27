-- 001_docs_auth.sql: Persistent OIDC BFF transactions and AES-256-GCM encrypted sessions
CREATE SCHEMA IF NOT EXISTS docs_auth;

CREATE TABLE IF NOT EXISTS docs_auth.oidc_transactions (
    tx_id_hash text PRIMARY KEY,
    mode text NOT NULL CHECK (mode IN ('admin', 'member')),
    state text NOT NULL,
    nonce text NOT NULL,
    code_verifier text NOT NULL,
    return_to text NOT NULL,
    expires_at timestamptz NOT NULL,
    created_at timestamptz NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS docs_auth.oidc_sessions (
    session_id_hash text PRIMARY KEY,
    mode text NOT NULL CHECK (mode IN ('admin', 'member')),
    issuer text NOT NULL,
    subject text NOT NULL,
    identity_sid text NOT NULL,
    client_id text NOT NULL,
    email text NOT NULL,
    scopes text[] NOT NULL DEFAULT '{}',
    encrypted_tokens jsonb NOT NULL,
    version integer NOT NULL DEFAULT 1,
    expires_at timestamptz NOT NULL,
    idle_expires_at timestamptz NOT NULL,
    revoked_at timestamptz NULL,
    created_at timestamptz NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ix_docs_oidc_sessions_sid
    ON docs_auth.oidc_sessions (identity_sid);
