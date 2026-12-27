# YESODE — INTEGRATION PLAN: IDENTITY ↔ CONSOLE ↔ MESSAGING

**Version:** 1.0 (Executable)  
**Date:** December 25, 2026  
**Documentary Base:** [YESODE-IDENTITY-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-IDENTITY-MASTER-PLAN.md) · [YESODE-MESSAGING-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MESSAGING-MASTER-PLAN.md) · [YESODE-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MASTER-PLAN.md)  
**Target Repositories:** `YesodeDF/identity` (`a460c6c`) · `YesodeDF/Yesode` (`origin/main: 31612bd`) · `YesodeDF/messaging` (`b43c89e`)  
**Official Go-Live Order:** `Security Center` → `Console` → `Messaging (Phase 1)`

---

## 1. Objective and Scope

Connect end-to-end in production with no security gaps:
1. **Yesode Console ↔ Yesode Identity (Admin Realm):** Administrative login via OIDC + PKCE (`S256`) + phishing-resistant Passkey (`amr=hwk`), BFF callback (`/api/auth/callback`), AES-256-GCM encrypted session, and explicit 1:1 binding (`CONSOLE_ADMIN_BINDINGS_JSON`), also compatible with **Yesode Shield (Gateway / Phantom Token)**.
2. **Yesode Identity ↔ Yesode Messaging (S2S):** Real delivery of Identity transactional emails (confirmation, password recovery, admin invite, security alerts, passkey recovery) via Outbox → `Identity.Worker` → S2S JWT (`ES256`, `aud=api://yesode-messaging`, `realm_id`) → `messaging-api` (Rust) → `messaging-worker` → Resend Free (quotas 80+20/day, 3,000/month) + Svix webhooks.
3. **Out of today's blocking scope (Wave 2):** Migration of direct Console emails (Observatory and meeting invites) to `messaging-api`, distributed back-channel logout, and Messaging Phase 2 (Stalwart/Webmail).

---

## 2. Architecture and End-to-End Flows

### Flow A — OIDC Login & Callback (Console ↔ Identity Admin Realm)

```mermaid
sequenceDiagram
    autonumber
    participant Browser as Browser (Admin)
    participant Console as Console BFF (Vercel)<br/>console.yesode.com
    participant IdAdmin as Identity Server Admin (OCI)<br/>admin-id.yesode.com
    participant DBConsole as Neon Postgres<br/>(console_auth)

    Browser->>Console: GET /api/auth/login?returnTo=/
    Console->>DBConsole: INSERT oidc_transactions (txHash, state, nonce, codeVerifier)
    Console-->>Browser: 302 /connect/authorize + cookie __Host-yesode_console_tx
    Browser->>IdAdmin: GET /connect/authorize (PKCE S256, scope=console.*)
    IdAdmin-->>Browser: 302 /Account/AdminLogin?ReturnUrl=/connect/authorize?...
    Browser->>IdAdmin: WebAuthn Passkey (POST /auth/admin/passkey/options + /verify)
    IdAdmin-->>Browser: Cookie __Host-yesode-login (realm=admin, amr=hwk) + redirect ReturnUrl
    Browser->>IdAdmin: GET /connect/authorize (authenticated)
    IdAdmin-->>Browser: 302 https://console.yesode.com/api/auth/callback?code=...&state=...
    Browser->>Console: GET /api/auth/callback
    Console->>DBConsole: DELETE ... RETURNING oidc_transactions (atomic)
    Console->>IdAdmin: POST /connect/token (Basic auth, NO client_id in body, code_verifier)
    IdAdmin-->>Console: access_token (opaque) + refresh_token + id_token (ES256)
    Console->>IdAdmin: GET /.well-known/jwks.json
    Console->>Console: Validate ES256, iss, aud, nonce, realm=admin, amr=hwk + CONSOLE_ADMIN_BINDINGS_JSON
    Console->>DBConsole: INSERT oidc_sessions (AES-256-GCM, AAD=sessionIdHash)
    Console-->>Browser: 302 / + cookie __Host-yesode_console_session
```

### Flow B — S2S Transactional Dispatch (Identity ↔ Messaging ↔ Resend)

```mermaid
sequenceDiagram
    autonumber
    participant IdCore as Identity Server / Admin API
    participant Outbox as Postgres (messaging.outbox_messages)
    participant Worker as Identity.Worker (OCI)
    participant IdToken as Identity Token / Shield
    participant MsgAPI as messaging-api (Rust)<br/>yesode_messaging_identity
    participant MsgWorker as messaging-worker (Rust)<br/>yesode_messaging_egress
    participant Resend as Resend API / Webhooks

    IdCore->>Outbox: Enqueue transactional event in the same transaction
    Worker->>Outbox: Read pending batch
    Worker->>IdToken: Obtain S2S JWT (client=yesode-identity-outbox, aud=api://yesode-messaging, realm_id, scope=messaging.send)
    Worker->>MsgAPI: POST /api/v1/messages (Authorization: Bearer <JWT>)
    MsgAPI->>IdToken: Validate ES256 signature via IDENTITY_JWKS_URL + iss/aud/realm_id/scope
    MsgAPI->>MsgAPI: Encrypt payload AES-256-GCM (AAD=realm_id:message_id) + check quotas (80+20/day)
    MsgAPI-->>Worker: 202 Accepted
    MsgWorker->>Resend: POST /emails (dedicated HTTPS egress)
    Resend-->>MsgAPI: POST /api/v1/webhooks/resend (HMAC Svix via Cloudflare Tunnel)
    MsgAPI->>MsgAPI: Deduplicate webhook + update status + redact terminal payload
```

---

## 3. Technical Contract Matrix (Mandatory Alignment)

| Contract | Issuer / Client | Receiver / Validator | Required Alignment |
| :--- | :--- | :--- | :--- |
| **Admin Issuer** | `identity-server-admin` | `Console BFF` & `GatewayJwtVerifier` | `https://admin-id.yesode.com` (no trailing `/`) |
| **Customer Issuer** | `identity-server-customer` | `messaging-api` (`IDENTITY_ISSUER`) | `https://identity.yesode.com` (no trailing `/`) |
| **Console Client** | `Identity.Migrator` (`yesode-console-bff`) | `Console BFF` (`IDENTITY_CONSOLE_CLIENT_ID`) | Confidential + PKCE S256 · `redirect_uri`: `https://console.yesode.com/api/auth/callback` |
| **`/connect/token` Auth** | `Console BFF` (`authBffHandlers.ts`) | OpenIddict (`Identity.Server`) | Use **only** `Authorization: Basic` when `clientSecret` exists (**remove** `client_id` from form body — RFC 6749 §2.3) |
| **ID Token Claims (Console)** | `ProtocolEndpoints.cs` | `OidcCryptoVerifier.ts` | `alg=ES256`, `iss`, `aud=yesode-console-bff`, `sub`, `nonce`, `realm="admin"`, `amr=["hwk"]`, `sid` |
| **Phantom JWT Claims (Console)** | `PhantomTokenExchangeValidator.cs` | `GatewayJwtVerifier.ts` | `typ="at+jwt"`, `alg=ES256`, `aud="yesode-console-api"`, `realm="admin"`, **`amr="hwk"`**, `scope` containing `console.access` |
| **S2S JWT Claims (Messaging)** | `Identity.Server` / `Shield` | `messaging/crates/infrastructure/src/auth.rs` | `typ="at+jwt"` or `"JWT"`, `alg=ES256`, `iss="https://identity.yesode.com"`, **`aud="api://yesode-messaging"`**, **`realm_id="<UUID>"`**, `scope` containing `messaging.send` |
| **JWKS Endpoint** | `Identity.Server` | `Console BFF` & `messaging-api` | Expose active OCI HSM keys at `/.well-known/jwks.json` (and align `SetJsonWebKeySetEndpointUris` in OpenIddict for consistency with discovery) |
| **`v1` Templates** | `Identity.Worker` | `messaging/crates/domain/src/templates` | `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery` |

---

## 4. Phased Execution Plan

### Phase 0 — Synchronization and Workspace Baseline
1. **Update `Yesode` repository to `main`:**
   - Today `c:\Repos\Me\Yesode` is on `feat/labs-utility-first` (`da53e7a`), behind `origin/main` (`31612bd`, PRs #31–#34).
   - Run `git checkout main && git pull --ff-only origin main` before editing any Console file.
2. **Confirm clean baseline:**
   - `identity`: `a460c6c` (`main`)
   - `messaging`: `b43c89e` (`main`)
   - `Yesode`: `31612bd` (`main`)

---

### Phase 1 — P0 Fixes in `YesodeDF/identity`

| # | Task | Target Files | Concrete Change |
| :-: | :--- | :--- | :--- |
| **1.1** | **Passkey Login Screen in Admin Realm (fixes `404`)** | `src/Hosts/Identity.Server/Endpoints/CustomerLoginEndpoints.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`apps/account-ui` (or dedicated page in `wwwroot/admin-login/`) | When `ActiveRealm == "admin"`, serve a Passkey login page at `/Account/Login` (strictly validating `ReturnUrl` to `/connect/authorize?...`) that executes `POST /auth/admin/passkey/options` → `navigator.credentials.get(...)` → `POST /auth/admin/passkey/verify` and redirects via `window.location.assign(ReturnUrl)`. |
| **1.2** | **Resolve Resources (`aud`) in OpenIddict** | `src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | In `HandleAuthorizeAsync` and `HandleTokenAsync` (`client_credentials`, `authorization_code`, `refresh_token`), query `IOpenIddictScopeManager.ListResourcesAsync(identity.GetScopes())` and call `identity.SetResources(resources)` to populate `aud` (`yesode-console-api`, `api://yesode-messaging`, `api://yesode-portal`). |
| **1.3** | **Propagate `amr` and `realm_id` in Phantom JWT** | `src/Hosts/Identity.Server/Endpoints/PhantomTokenExchangeValidator.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | Include `amr` (e.g., `"hwk"` in the `admin` realm) and `realm_id` (UUID) in the validated metadata and claim list of the `at+jwt` issued by `BuildSignedInternalJwtAsync`. |
| **1.4** | **Align JWKS in Discovery** | `src/Hosts/Identity.Server/Program.cs` | Configure `options.SetJsonWebKeySetEndpointUris("/.well-known/jwks.json")` (or align the custom handler) ensuring discovery and the direct endpoint point to the same OCI HSM key. |
| **1.5** | **Align Security Center Scopes & Client Bootstrap** | `src/Hosts/Identity.Migrator/Program.cs`<br>`infrastructure/production/scripts/migrate.sh` | Seed all granular `admin.*` scopes on `yesode-security-center-bff`; update `migrate.sh` to support `--bootstrap-internal-clients=true` with secure reading of `Clients:*Secret` from `/run/secrets`. |
| **1.6** | **Fix `Identity.Worker` → Messaging S2S** | `src/Hosts/Identity.Worker/Program.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`infrastructure/production/compose.yaml` | (a) Issue `realm_id` (customer realm UUID) and `aud=api://yesode-messaging` for the `yesode-identity-outbox` client (via signed JWT in `client_credentials` or exchange via internal Gateway); (b) Implement OAuth2 token acquisition and caching in `Identity.Worker` (replacing static `Messaging:BearerToken`); (c) Attach `identity-worker` to the `yesode_messaging_identity` network and configure `Messaging:BaseUrl=http://messaging-api:8090`. |
| **1.7** | **Production Hardening in Compose** | `infrastructure/production/compose.yaml`<br>`src/Hosts/Identity.Admin.Api/Program.cs` | Mount `appsettings.Production.json` in containers; add `UseForwardedHeaders()` and persistent `AddDataProtection()` in `Identity.Admin.Api`; configure `PhantomTokens:ExchangeEndpointUrl` (supporting `customer`/`admin` realm routing) and YARP routes in `identity-gateway`. |
| **1.8** | **Contract Tests** | `tests/Yesode.Identity.SecurityTests` / `IntegrationTests` | Cover: (a) `authorization_code` + PKCE flow of `yesode-console-bff` issuing `aud`, `realm=admin`, `amr=hwk`; (b) Phantom Exchange returning `aud=yesode-console-api` + `amr=hwk`; (c) S2S token of `yesode-identity-outbox` with `aud=api://yesode-messaging`, `realm_id` UUID, and `scope=messaging.send`. |

---

### Phase 2 — P0 Fixes in `YesodeDF/Yesode` (Console)

| # | Task | Target Files | Concrete Change |
| :-: | :--- | :--- | :--- |
| **2.1** | **Fix duplicate `client_id` sent to `/connect/token`** | `apps/console/src/auth/bff/authBffHandlers.ts` | In `handleOidcCallback` and `handleOidcRefresh`: when `cfg.clientSecret` is set, authenticate **only** via `Authorization: Basic` and do **not** include `client_id` in the body `URLSearchParams` (include `client_id` in the body only if `clientSecret` is empty). |
| **2.2** | **Validate Admin Binding and scope right at Callback and Session** | `apps/console/src/auth/bff/authBffHandlers.ts` | In `handleOidcCallback`, `handleOidcSession`, and `handleOidcRefresh`: verify `scopes.includes('console.access')`, `resolveAdminBinding(issuer, subject)`, and `storage.getActiveAdminById(adminId)` — rejecting with `403 admin_not_bound` before creating/returning an authenticated session (eliminates `401` loop). |
| **2.3** | **Enable Sliding Idle Timeout and Preserve Absolute Timeout** | `apps/console/src/auth/bff/authBffHandlers.ts`<br>`apps/console/src/observatory/infrastructure/security/AdminCookieSessionManager.ts` | Call `store.touchIdle(sessionIdHash)` on valid authenticated requests and do **not** extend `expires_at` (8h absolute) during `/api/auth/refresh` (update only `idle_expires_at`). |
| **2.4** | **Connection String Fallback** | `apps/console/src/auth/bff/authBffHandlers.ts` | Accept `process.env.DATABASE_URL \|\| process.env.OBSERVATORY_DATABASE_URL \|\| process.env.POSTGRES_URL` to avoid `500` errors on Vercel. |
| **2.5** | **Close legacy mode gaps (`410 OIDC_ONLY_MODE`)** | `apps/console/src/observatory/infrastructure/http/adminHandler.ts` | Replace the `totp-setup` typo with the actual names `setup-2fa`, `verify-2fa`, `disable-2fa`, and also block `reset-admin-password`, `create-admin`, and legacy `refresh` when `YESODE_OIDC_ENABLED=true`. |
| **2.6** | **Rebuild Bundles + Run Full Tests** | `scripts/bundle-api.ts`<br>`apps/console/generated/auth/*.js`<br>`apps/console/api/*.js`<br>`package.json` | Run `pnpm --filter @yesode/console run build` (updating bundles that still carry `adminId: 1`), include `tests/integration/console-auth-router.test.mjs` in the `test` script, and validate `console-oidc-bff.test.ts`, `console-admin-binding.test.ts`, and `console-auth-router.test.mjs`. |

---

### Phase 3 — P0 Fixes in `YesodeDF/messaging`

| # | Task | Target Files | Concrete Change |
| :-: | :--- | :--- | :--- |
| **3.1** | **Least-Privilege Roles + `FORCE ROW LEVEL SECURITY`** | `migrations/0001_initial_schema.sql` (or new migration `0002_rls_and_roles.sql`)<br>`infrastructure/production/scripts/provision-infra.sh` | Create an idempotent SQL script for roles `yesode_messaging_api`, `yesode_messaging_worker`, `yesode_messaging_migrator` with minimal grants; add `FORCE ROW LEVEL SECURITY` on multi-realm tables; finish `provision-infra.sh` to generate/validate all 8 files in `/etc/yesode/messaging/secrets/` and `/etc/yesode/messaging/production.env`. |
| **3.2** | **Graceful Shutdown (`SIGTERM`)** | `crates/messaging-api/src/main.rs`<br>`crates/messaging-worker/src/main.rs` | Listen to `tokio::signal::unix::SignalKind::terminate()` (in addition to `ctrl_c()`) on Unix builds so requests and batches finish without `SIGKILL`. |
| **3.3** | **Internal JWKS and Quota Configuration** | `infrastructure/production/.env.example`<br>`crates/infrastructure/src/auth.rs` | Document and set `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json` (with `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`), add `.error_for_status()` when fetching JWKS, and enforce Resend Free limits (`80` non-critical + `20` Identity reserve/day, `3000`/month). |
| **3.4** | **Fix `restore.sh` and `correlate_provider_event`** | `infrastructure/production/scripts/restore.sh`<br>`crates/infrastructure/src/postgres.rs` | Pass `--env-file /opt/yesode/releases/messaging/release.env` to `docker compose up -d` in `restore.sh`; do not write success events (`email.sent`/`email.delivered`) to the `last_error_code` column. |
| **3.5** | **Publish Secure Ingress for Resend Webhooks** | Cloudflare Tunnel configuration (`yesode-prod-01`) | Expose **only** `POST https://messaging.yesode.com/api/v1/webhooks/resend` → `http://127.0.0.1:8090/api/v1/webhooks/resend`; block `/openapi.json`, `/health/*`, and `/api/v1/messages` at the public edge. |

---

### Phase 4 — ARM64 Build, Coordinated Deploy, and End-to-End Validation

1. **Build & Signing (Hyper-V VM `yesode-ci-local-01`):**
   - Run `manual-arm64-release.sh` for `YesodeDF/identity` (6 `linux/arm64` images + SBOM + Trivy + Cosign + `release.env`).
   - Run `manual-arm64-release.sh` for `YesodeDF/messaging` (3 `linux/arm64` images + SBOM + Trivy + Cosign + `release.env`).
2. **Deploy on VPS (`yesode-identity-01`):**
   - Ensure the shared `yesode_messaging_identity` network exists.
   - Start `messaging` (`verify-release.sh` → `deploy.sh`, validating `/health/ready`).
   - Run `identity`'s `migrate.sh` across all 3 databases with `--bootstrap-internal-clients=true` (registering `yesode-security-center-bff`, `yesode-console-bff`, `yesode-portal-bff`, `yesode-identity-outbox`).
   - Start the 6 `identity` containers and validate internal connectivity: `identity-worker` → `http://messaging-api:8090/health/ready` and `messaging-api` → `IDENTITY_JWKS_URL`.
3. **First Admin Bootstrap & Console Binding:**
   - Run the Passkey bootstrap ceremony at `admin-id.yesode.com` and validate login at `security.yesode.com`.
   - Capture the admin user's `sub` in `admin-id.yesode.com` and the matching active `id` in `public.observatory_admin_users` in the Console database.
   - Configure `CONSOLE_ADMIN_BINDINGS_JSON` and other variables on Vercel and deploy `Yesode` `main`.

---

## 5. Environment Variables and Secrets Checklist (Sanitized)

### A. Console on Vercel (`console.yesode.com`)
- `YESODE_OIDC_ENABLED=true`
- `DATABASE_URL` (Console Postgres with `CREATE SCHEMA` permission for `console_auth`)
- `CONSOLE_SESSION_KEY_B64` (32 random bytes in Base64)
- `CONSOLE_SESSION_KEY_ID=v1`
- `IDENTITY_ADMIN_ISSUER=https://admin-id.yesode.com`
- `IDENTITY_CONSOLE_CLIENT_ID=yesode-console-bff`
- `IDENTITY_CONSOLE_CLIENT_SECRET` (same secret provisioned in `Identity.Migrator`)
- `CONSOLE_PUBLIC_ORIGIN=https://console.yesode.com`
- `CONSOLE_API_AUDIENCE=yesode-console-api`
- `CONSOLE_ADMIN_BINDINGS_JSON=[{"issuer":"https://admin-id.yesode.com","subject":"<SUB_ADMIN>","adminId":<ACTIVE_ID>}]`
- `OBSERVATORY_ENFORCE_CONSOLE_HOST=true`

### B. Identity on VPS (`yesode-identity-01`)
- `/etc/yesode/identity/production.env`: `REALMS__CUSTOMERISSUER=https://identity.yesode.com`, `REALMS__ADMINISSUER=https://admin-id.yesode.com`, `KMS__PROVIDER=OciVault`, `KMS__REGION=sa-saopaulo-1`, OCI Crypto/Management endpoints, `Messaging__BaseUrl=http://messaging-api:8090`.
- `/etc/yesode/secrets/*` (mode `0400`): connection strings for the 3 databases + Valkey, OCI HSM keys, internal mTLS certificates, `Clients__ConsoleSecret`, `Clients__SecurityCenterSecret`, `Clients__IdentityOutboxSecret`.

### C. Messaging on VPS (`yesode-identity-01`)
- `/etc/yesode/messaging/production.env`: `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`, `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json`.
- `/etc/yesode/messaging/secrets/*`: `postgres_password`, `encryption_key_b64`, `api_database_url`, `worker_database_url`, `migrator_database_url`, `resend_api_key`, `resend_webhook_secret`, `cosign.pub`.

---

## 6. Acceptance Criteria (Definition of Done)

### 1. Console ↔ Identity
- [ ] Visiting `https://console.yesode.com` without a session redirects to `/api/auth/login` → `https://admin-id.yesode.com/connect/authorize` → Passkey screen (no `404`).
- [ ] Authenticating with a Passkey returns `302` to `https://console.yesode.com/api/auth/callback?code=...&state=...`, exchanges the code at `/connect/token` with `200`, writes the encrypted session to `console_auth.oidc_sessions`, and opens the authenticated dashboard.
- [ ] A user in `admin-id.yesode.com` **without** an entry in `CONSOLE_ADMIN_BINDINGS_JSON` is blocked with `403` at callback (no dashboard loop).
- [ ] Protected calls (`/api/observatory/admin`, `/api/internal/os`, `/api/seo`) work with both the BFF session and a Bearer Phantom JWT issued by `Identity.Gateway` (`aud=yesode-console-api`, `amr=hwk`).
- [ ] Legacy password/2FA endpoints in Console return `410 OIDC_ONLY_MODE`.

### 2. Identity ↔ Messaging
- [ ] Triggering a real Identity flow (e.g., admin invite or recovery) creates a record in `messaging.outbox_messages`.
- [ ] `Identity.Worker` obtains a valid S2S JWT (`ES256`, `aud=api://yesode-messaging`, `realm_id` UUID, `scope=messaging.send`) and receives `202 Accepted` from `POST /api/v1/messages`.
- [ ] `messaging-worker` delivers the real email via Resend; the Svix webhook at `POST https://messaging.yesode.com/api/v1/webhooks/resend` returns `200`, updates status without polluting `last_error_code`, and redacts the sensitive payload.
- [ ] `https://messaging.yesode.com/openapi.json` and `/api/v1/messages` are unreachable from the public internet; the container responds to `SIGTERM` with a clean shutdown.

---

## 7. Safe Rollback Plan

- **Console:** If OIDC login fails after cutover, setting `YESODE_OIDC_ENABLED=false` on Vercel immediately restores the previous flow with no data loss (`console_auth.*` tables are additive).
- **Identity & Messaging:** Keep the previous `release.env` saved at `/opt/yesode/releases/<service>/release.env.prev`; rollback consists of restoring `release.env.prev` and re-running `deploy.sh` (migrations follow additive ADR-014).
- **Next step post-stabilization (Wave 2):** Create an S2S endpoint/adapter so Console sends Observatory alerts and meeting invites via `Yesode Messaging`, retiring direct Resend usage in Console.
