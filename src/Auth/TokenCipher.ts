import crypto from 'node:crypto';

export interface EncryptedTokenBundle {
  keyId: string;
  ivB64: string;
  tagB64: string;
  ciphertextB64: string;
}

export class TokenCipher {
  private readonly activeKeyId: string;
  private readonly keys: Map<string, Buffer>;

  constructor(activeKeyId: string, activeKeyB64: string, legacyKeys: Record<string, string> = {}) {
    const keyBuf = Buffer.from(activeKeyB64, 'base64');
    if (keyBuf.length !== 32) {
      throw new Error('DOCS_SESSION_KEY_B64 must decode to exactly 32 bytes for AES-256-GCM.');
    }
    this.activeKeyId = activeKeyId;
    this.keys = new Map([[activeKeyId, keyBuf]]);
    for (const [id, b64] of Object.entries(legacyKeys)) {
      const legacyBuf = Buffer.from(b64, 'base64');
      if (legacyBuf.length === 32) {
        this.keys.set(id, legacyBuf);
      }
    }
  }

  public static fromEnv(): TokenCipher {
    const activeKeyB64 = (process.env.DOCS_SESSION_KEY_B64 || '').trim();
    const activeKeyId = (process.env.DOCS_SESSION_KEY_ID || 'v1').trim();
    let legacy: Record<string, string> = {};
    const rawLegacy = (process.env.DOCS_SESSION_LEGACY_KEYS_JSON || '').trim();
    if (rawLegacy) {
      legacy = JSON.parse(rawLegacy) as Record<string, string>;
    }
    return new TokenCipher(activeKeyId, activeKeyB64, legacy);
  }

  public encrypt(aad: string, plaintext: string): EncryptedTokenBundle {
    const key = this.keys.get(this.activeKeyId);
    if (!key) throw new Error('Active encryption key not loaded.');
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    cipher.setAAD(Buffer.from(aad, 'utf8'));
    const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return {
      keyId: this.activeKeyId,
      ivB64: iv.toString('base64'),
      tagB64: tag.toString('base64'),
      ciphertextB64: encrypted.toString('base64'),
    };
  }

  public decrypt(aad: string, bundle: EncryptedTokenBundle): string {
    const key = this.keys.get(bundle.keyId);
    if (!key) throw new Error(`Unknown encryption keyId '${bundle.keyId}'.`);
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(bundle.ivB64, 'base64'));
    decipher.setAAD(Buffer.from(aad, 'utf8'));
    decipher.setAuthTag(Buffer.from(bundle.tagB64, 'base64'));
    const plain = Buffer.concat([
      decipher.update(Buffer.from(bundle.ciphertextB64, 'base64')),
      decipher.final(),
    ]);
    return plain.toString('utf8');
  }
}
