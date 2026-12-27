import { neon } from '@neondatabase/serverless';
import type { EncryptedTokenBundle } from './TokenCipher.ts';

export type OidcAuthMode = 'admin' | 'member';

export interface OidcTransactionRecord {
  txIdHash: string;
  mode: OidcAuthMode;
  state: string;
  nonce: string;
  codeVerifier: string;
  returnTo: string;
  expiresAtIso: string;
}

export interface OidcSessionRecord {
  sessionIdHash: string;
  mode: OidcAuthMode;
  issuer: string;
  subject: string;
  identitySid: string;
  clientId: string;
  email: string;
  scopes: string[];
  encryptedTokens: EncryptedTokenBundle;
  version: number;
  expiresAtIso: string;
  idleExpiresAtIso: string;
  revokedAtIso: string | null;
}

export interface IOidcSessionStore {
  saveTransaction(tx: OidcTransactionRecord): Promise<void>;
  consumeTransaction(txIdHash: string): Promise<OidcTransactionRecord | null>;
  createSession(session: OidcSessionRecord): Promise<void>;
  getActiveSession(sessionIdHash: string, nowIso: string): Promise<OidcSessionRecord | null>;
  touchIdle(sessionIdHash: string, newIdleIso: string): Promise<void>;
  rotateSessionTokens(
    sessionIdHash: string,
    expectedVersion: number,
    newEncrypted: EncryptedTokenBundle,
    newExpiresIso: string,
    newIdleIso: string
  ): Promise<boolean>;
  revokeSession(sessionIdHash: string, nowIso: string): Promise<void>;
}

export class PostgresOidcSessionStore implements IOidcSessionStore {
  private readonly sql;

  constructor(databaseUrl: string) {
    this.sql = neon(databaseUrl);
  }

  public async saveTransaction(tx: OidcTransactionRecord): Promise<void> {
    await this.sql`
      INSERT INTO docs_auth.oidc_transactions (tx_id_hash, mode, state, nonce, code_verifier, return_to, expires_at)
      VALUES (${tx.txIdHash}, ${tx.mode}, ${tx.state}, ${tx.nonce}, ${tx.codeVerifier}, ${tx.returnTo}, ${tx.expiresAtIso}::timestamptz)
    `;
  }

  public async consumeTransaction(txIdHash: string): Promise<OidcTransactionRecord | null> {
    const rows = (await this.sql`
      DELETE FROM docs_auth.oidc_transactions
      WHERE tx_id_hash = ${txIdHash} AND expires_at > NOW()
      RETURNING tx_id_hash, mode, state, nonce, code_verifier, return_to, expires_at
    `) as Array<Record<string, unknown>>;
    if (rows.length !== 1) return null;
    const r = rows[0];
    return {
      txIdHash: String(r.tx_id_hash),
      mode: r.mode === 'admin' ? 'admin' : 'member',
      state: String(r.state),
      nonce: String(r.nonce),
      codeVerifier: String(r.code_verifier),
      returnTo: String(r.return_to),
      expiresAtIso: new Date(String(r.expires_at)).toISOString(),
    };
  }

  public async createSession(session: OidcSessionRecord): Promise<void> {
    await this.sql`
      INSERT INTO docs_auth.oidc_sessions (
        session_id_hash, mode, issuer, subject, identity_sid, client_id, email,
        scopes, encrypted_tokens, version, expires_at, idle_expires_at, revoked_at
      ) VALUES (
        ${session.sessionIdHash}, ${session.mode}, ${session.issuer}, ${session.subject},
        ${session.identitySid}, ${session.clientId}, ${session.email}, ${session.scopes},
        ${JSON.stringify(session.encryptedTokens)}::jsonb, ${session.version},
        ${session.expiresAtIso}::timestamptz, ${session.idleExpiresAtIso}::timestamptz, NULL
      )
    `;
  }

  public async getActiveSession(sessionIdHash: string, nowIso: string): Promise<OidcSessionRecord | null> {
    const rows = (await this.sql`
      SELECT session_id_hash, mode, issuer, subject, identity_sid, client_id, email,
             scopes, encrypted_tokens, version, expires_at, idle_expires_at, revoked_at
      FROM docs_auth.oidc_sessions
      WHERE session_id_hash = ${sessionIdHash}
        AND revoked_at IS NULL
        AND expires_at > ${nowIso}::timestamptz
        AND idle_expires_at > ${nowIso}::timestamptz
      LIMIT 1
    `) as Array<Record<string, unknown>>;
    if (rows.length !== 1) return null;
    const r = rows[0];
    return {
      sessionIdHash: String(r.session_id_hash),
      mode: r.mode === 'admin' ? 'admin' : 'member',
      issuer: String(r.issuer),
      subject: String(r.subject),
      identitySid: String(r.identity_sid),
      clientId: String(r.client_id),
      email: String(r.email),
      scopes: Array.isArray(r.scopes) ? r.scopes.map(String) : [],
      encryptedTokens: r.encrypted_tokens as EncryptedTokenBundle,
      version: Number(r.version),
      expiresAtIso: new Date(String(r.expires_at)).toISOString(),
      idleExpiresAtIso: new Date(String(r.idle_expires_at)).toISOString(),
      revokedAtIso: r.revoked_at ? new Date(String(r.revoked_at)).toISOString() : null,
    };
  }

  public async touchIdle(sessionIdHash: string, newIdleIso: string): Promise<void> {
    await this.sql`
      UPDATE docs_auth.oidc_sessions
      SET idle_expires_at = ${newIdleIso}::timestamptz
      WHERE session_id_hash = ${sessionIdHash} AND revoked_at IS NULL
    `;
  }

  public async rotateSessionTokens(
    sessionIdHash: string,
    expectedVersion: number,
    newEncrypted: EncryptedTokenBundle,
    newExpiresIso: string,
    newIdleIso: string
  ): Promise<boolean> {
    const rows = (await this.sql`
      UPDATE docs_auth.oidc_sessions
      SET encrypted_tokens = ${JSON.stringify(newEncrypted)}::jsonb,
          version = version + 1,
          expires_at = ${newExpiresIso}::timestamptz,
          idle_expires_at = ${newIdleIso}::timestamptz
      WHERE session_id_hash = ${sessionIdHash}
        AND version = ${expectedVersion}
        AND revoked_at IS NULL
      RETURNING session_id_hash
    `) as Array<Record<string, unknown>>;
    return rows.length === 1;
  }

  public async revokeSession(sessionIdHash: string, nowIso: string): Promise<void> {
    await this.sql`
      UPDATE docs_auth.oidc_sessions
      SET revoked_at = ${nowIso}::timestamptz
      WHERE session_id_hash = ${sessionIdHash}
    `;
  }
}

export class InMemoryOidcSessionStore implements IOidcSessionStore {
  public readonly txs = new Map<string, OidcTransactionRecord>();
  public readonly sessions = new Map<string, OidcSessionRecord>();

  public async saveTransaction(tx: OidcTransactionRecord): Promise<void> {
    this.txs.set(tx.txIdHash, tx);
  }

  public async consumeTransaction(txIdHash: string): Promise<OidcTransactionRecord | null> {
    const found = this.txs.get(txIdHash);
    if (!found) return null;
    this.txs.delete(txIdHash);
    if (found.expiresAtIso <= new Date().toISOString()) return null;
    return found;
  }

  public async createSession(session: OidcSessionRecord): Promise<void> {
    this.sessions.set(session.sessionIdHash, session);
  }

  public async getActiveSession(sessionIdHash: string, nowIso: string): Promise<OidcSessionRecord | null> {
    const s = this.sessions.get(sessionIdHash);
    if (!s || s.revokedAtIso || s.expiresAtIso <= nowIso || s.idleExpiresAtIso <= nowIso) return null;
    return s;
  }

  public async touchIdle(sessionIdHash: string, newIdleIso: string): Promise<void> {
    const s = this.sessions.get(sessionIdHash);
    if (s && !s.revokedAtIso) s.idleExpiresAtIso = newIdleIso;
  }

  public async rotateSessionTokens(
    sessionIdHash: string,
    expectedVersion: number,
    newEncrypted: EncryptedTokenBundle,
    newExpiresIso: string,
    newIdleIso: string
  ): Promise<boolean> {
    const s = this.sessions.get(sessionIdHash);
    if (!s || s.version !== expectedVersion || s.revokedAtIso) return false;
    s.encryptedTokens = newEncrypted;
    s.version += 1;
    s.expiresAtIso = newExpiresIso;
    s.idleExpiresAtIso = newIdleIso;
    return true;
  }

  public async revokeSession(sessionIdHash: string, nowIso: string): Promise<void> {
    const s = this.sessions.get(sessionIdHash);
    if (s) s.revokedAtIso = nowIso;
  }
}
