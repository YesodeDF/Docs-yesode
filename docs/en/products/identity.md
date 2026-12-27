# YESODE IDENTITY — MASTER PLAN

**Version:** 1.0 (Final Consolidated)  
**Date:** December 25, 2026  
**Owners:** Filipe Nogueira · Davi Ribeiro  
**Repository:** `YesodeDF/identity` (audited commit: `a460c6c`)  
**Status:** Single source of truth — consolidates the 6 final executive decisions, the Yesode Engineering Manifesto, ADRs 001–017, and the actual source code audit.

---

## 1. Executive Vision and Final Decisions

**Yesode Identity** is Yesode's **Identity & Digital Trust Platform**. It has moved past conception and is entering **integrated staging and production rollout**, preserving the principle of centralized governance with product domain autonomy.

### The 6 Final Executive Decisions (12/25/2026)

| # | Topic | Official Decision |
| :-: | :--- | :--- |
| 1 | **Commercial positioning** | **Internal use first, future commercialization.** |
| 2 | **Integration order** | **Security Center → Console → Messaging → Portal → Fluxo.** |
| 3 | **Future commercial delivery model** | **Multi-tenant SaaS with a dedicated instance option.** |
| 4 | **Initial infrastructure** | **Current OCI (`yesode-identity-01`), R$ 0 additional cost, R$ 250/month growth ceiling.** |
| 5 | **Release Agent** | **Resume in January; develop and validate locally (Hyper-V VM) until then.** |
| 6 | **Initial continuity objectives** | **SLO 99.5% · RPO 1 hour · RTO 4 hours** *(engineering targets subject to practical validation).* |

> **Technological independence:** Yesode Identity is 100% independent and authored by Yesode, with no incorporation of third-party or employer proprietary code or details.

---

## 2. Product Architecture — The Four Pillars + Security Center

The product is organized into four technical pillars under the **Yesode Core** architecture profile (strategic/tactical DDD, Clean Architecture, Ports & Adapters, rich domains, `TreatWarningsAsErrors=true`), operated by the **Security Center**:

1. **Core:** Human and service identities, credentials, Passkeys/WebAuthn, MFA (TOTP + recovery codes), organizations, multi-tenancy, invites, OAuth 2.1 / OpenID Connect authentication, and session lifecycle.
2. **Shield (`Identity.Gateway`):** API Gateway (YARP), **Phantom Token Pattern (ADR-017)**, internal mTLS exchange of opaque tokens for short-lived `at+jwt` (≤ 60s), edge authorization, real-time revocation via Valkey Pub/Sub, and abuse protection.
3. **Trust:** Cryptographic management with **OCI Vault / HSM** (non-exportable P-256 keys via `OciRemoteEcdsa`), AES-256 envelope for OpenIddict, internal mTLS with a private ECDSA P-256 CA, and service identity (S2S).
4. **Governance:** Immutable audit log with verifiable SHA-256 chain, deterministic RBAC/ABAC policies (deny-by-default), just-in-time privilege elevation (JIT), incident management, privacy, and compliance.
5. **Security Center (`apps/security-center`):** Dedicated admin console at `security.yesode.com` to operate all four pillars with a host-only BFF session and CSRF protection.

---

## 3. Technology Stack and Service Topology

- **Backend:** `.NET 10`, OpenIddict `7.10.1`, ASP.NET Core Identity `10.0.16`, YARP `2.3.0`, EF Core (`Yesode.Identity.sln` — 25 projects).
- **Frontends:** React 19 + Vite 6 (`apps/account-ui` embedded in `Identity.Server/wwwroot/account/`, `apps/security-center` served by Nginx).
- **Data and Cache:** PostgreSQL `16.16` with **3 isolated databases** (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`), `FORCE ROW LEVEL SECURITY`, and a matrix of 10 least-privilege roles; Valkey `8.1.13` with ACL.
- **KMS / HSM:** OCI Vault (`sa-saopaulo-1`) with IMDS blocking (`169.254.0.0/16`) and explicit credentials mounted only in containers requiring access.

### Production Services and Exposure (`yesode-identity-01` — OCI ARM64)

| Container | Local Bind | Public Domain (Cloudflare Tunnel) | Responsibility |
| :--- | :--- | :--- | :--- |
| `identity-server-customer` | `127.0.0.1:8081` | `https://identity.yesode.com` | `customer` realm (OIDC/OAuth2 + Account UI) |
| `identity-server-admin` | `127.0.0.1:8082` | `https://admin-id.yesode.com` | `admin` realm (OIDC/OAuth2 Passkey `amr=hwk`) |
| `security-center` | `127.0.0.1:8083` | `https://security.yesode.com/` | Admin SPA (Nginx) |
| `identity-admin-api` | `127.0.0.1:8084` | `https://security.yesode.com/api/admin/*` | BFF + admin and governance API |
| `identity-gateway` | `127.0.0.1:8085` | `https://shield.yesode.com` | Yesode Shield (YARP + Phantom Token Exchange) |
| `identity-worker` | Internal (no port) | — | Transactional outbox → Yesode Messaging |
| `identity-migrator` | Ephemeral job | — | EF Core migrations + RLS + client bootstrap |

---

## 4. Realm Isolation, Protocols, and Token Contracts

### Official Realms (ADR-003)
- **Customer Realm (`https://identity.yesode.com`):** Database `yesode_identity_auth_customer`. Planned clients: `yesode-portal-bff`, `yesode-identity-outbox`, `yesode-messaging-s2s`. Human authentication with MFA (`amr=mfa`, `acr=PasswordPlusTotp` / Passkey).
- **Admin Realm (`https://admin-id.yesode.com`):** Database `yesode_identity_auth_admin`. Planned clients: `yesode-security-center-bff`, `yesode-console-bff`. Requires phishing-resistant Passkey (`amr=hwk`, `acr=PhishingResistantPasskey`). The `client_credentials` grant is blocked in this realm.

### Token Model (ADR-005 and ADR-017)
- **External Access Token:** Opaque reference token (300s TTL) stored exclusively in the client BFF (never exposed to the browser).
- **External Refresh Token:** Opaque reference token (7-day TTL) with rotation.
- **ID Token:** JWT signed via OCI HSM (`ES256`, `kid` = active version in OCI Vault).
- **Internal Phantom Token (`at+jwt`):** Issued only over the internal mTLS channel (`POST :8443/internal/phantom-token/exchange`), maximum 60s TTL, restricted to the audience (`aud`) and effective scopes of the route in Shield.

### Ecosystem OAuth/OIDC Clients

| Client ID | Realm | Type / Grant | Official Redirect URI | Key Scopes |
| :--- | :--- | :--- | :--- | :--- |
| `yesode-security-center-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://security.yesode.com/api/admin/auth/callback` | `openid profile email offline_access` + granular `admin.*` scopes |
| `yesode-console-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://console.yesode.com/api/auth/callback` | `openid profile email offline_access console.access console.observatory.* console.crm.* console.internal.os.* console.seo.* console.audit.read` |
| `yesode-portal-bff` | `customer` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://portal.yesode.com/api/auth/callback` | `openid profile email offline_access projects.read` |
| `yesode-identity-outbox` | `customer` | Confidential (`client_credentials`) | — | `messaging.send` (`aud: api://yesode-messaging`) |
| `yesode-messaging-s2s` | `customer` | Confidential (`client_credentials`) | — | `messaging.send` (`aud: api://yesode-messaging`) |

---

## 5. Audited Current State and P0 Gaps for Production

### Locally Verified Evidence (`a460c6c`)
- **.NET Release build:** 25/25 projects compiled (`0 warnings`, `0 errors`).
- **.NET tests (local/in-memory):** 112/112 passed (`UnitTests` 26, `SecurityTests` 75, `IntegrationTests` 6, `ArchitectureTests` 2, `ConformanceTests` 2, `EndToEndTests` 1).
- **Frontends:** `account-ui` (3/3 tests + build) and `security-center` (3/3 tests + build) passed.
- **OCI Infrastructure:** VPS `yesode-identity-01` provisioned, 3 PostgreSQL databases + Valkey active, OCI Vault/HSM validated (7/7 real tests), Restic + Object Storage backup tested.

### P0 Blockers Identified in the Source Code Audit (Mandatory Before Go-Live)

1. **Interactive Admin Realm login returns `404`:**
   - `ProtocolEndpoints.cs` challenges `/Account/Login`, but `CustomerLoginEndpoints.cs` returns `404` when `ActiveRealm != "customer"`, and there is no WebAuthn UI (`navigator.credentials`) in `account-ui` or `security-center` to complete Passkey login and return to `/connect/authorize`.
2. **`SetResources(...)` missing in `ProtocolEndpoints.cs`:**
   - Granted scopes are not being mapped to resources (`aud`), leaving `Audiences` empty and causing `PhantomTokenExchangeValidator` to reject exchanges with `403 audience_not_authorized`.
3. **Missing claims in the Phantom JWT (`PhantomTokenExchangeValidator.cs`):**
   - Does not propagate `amr` (required by Console's `GatewayJwtVerifier`: `amr=hwk`) or `realm_id` (required by `messaging-api`).
4. **Token mismatch in `Identity.Worker` → Messaging:**
   - `Identity.Worker` uses a static `Messaging:BearerToken` without acquiring a token via `client_credentials`, is isolated on the `--internal` network with no access to `yesode_messaging_identity`, and `/connect/token` issues an opaque token while Messaging requires a signed JWT with `aud` and `realm_id`.
5. **Scope and production config misalignment:**
   - `Identity.Migrator` seeds `admin`/`audit.read` for `yesode-security-center-bff`, while `AdminBffAuthEndpoints` requires granular `admin.*` scopes.
   - `migrate.sh` does not run `--bootstrap-internal-clients=true` or inject `Clients:*Secret`.
   - `appsettings.Production.json` is not mounted/copied into containers in `compose.yaml`.
   - `identity-admin-api` lacks `UseForwardedHeaders()`, persistent `AddDataProtection()`, `AdminBff:ClientSecret`/`RedirectUri`, and controlled access to the OpenIddict stores of both realms.
   - `identity-gateway` lacks `PhantomTokens:ExchangeEndpointUrl` (routing `customer` and `admin`) and configured YARP routes.
6. **Customer onboarding and auxiliary protocols:**
   - Circular TOTP dependency (login requires `TwoFactorEnabled=true`, but `/auth/customer/mfa/totp/enroll` requires an authenticated session).
   - `/connect/userinfo` fails in the `admin` realm (queries `CustomerSessionStore`).
   - `GET /connect/logout` returns `400 logout_confirmation_required` with no confirmation page.

---

## 6. Delivery Roadmap and Acceptance Criteria

### Stage 1 — P0 Closure and Local/ARM64 Validation (Immediate)
- [ ] Implement Passkey (WebAuthn) login page for the Admin Realm returning to `ReturnUrl`.
- [ ] Resolve `identity.SetResources(...)` in `ProtocolEndpoints.cs` and propagate `amr` + `realm_id` in the Phantom JWT.
- [ ] Align granular `admin.*` scopes between `Identity.Migrator` and `Identity.Admin.Api`, fix `DataProtection`, `ForwardedHeaders`, and `appsettings.Production.json` in `compose.yaml`.
- [ ] Fix Customer TOTP onboarding and `/connect/userinfo` in the Admin Realm.
- [ ] Implement S2S token acquisition in `Identity.Worker` and attach it to the `yesode_messaging_identity` network.
- [ ] Run `manual-arm64-release.sh` on the Hyper-V VM (`yesode-ci-local-01`): x64 tests, build of all 6 `linux/arm64` images, CycloneDX SBOM, Trivy (`HIGH/CRITICAL`), Cosign signing, and native ARM64 tests.

### Stage 2 — Production Go-Live (Official Order)
1. **Security Center:** Deploy the 6 signed images to `yesode-identity-01`, migrations on the 3 databases + `--bootstrap-internal-clients=true`, full browser validation (Passkey bootstrap → Security Center → revocation via Valkey).
2. **Console:** Enable `YESODE_OIDC_ENABLED=true` after fixing duplicate `client_id` in `/connect/token` and rebuilding Console bundles.
3. **Messaging:** Validate real delivery of confirmation, invite, recovery, and security alert emails via Outbox → `messaging-api` → Resend.
4. **Portal & Fluxo:** Integrate `yesode-portal-bff` and `Fluxo` while keeping public flows independent of Identity outages.

### Stage 3 — Evolution (Starting January)
- Resume **Yesode Release Agent** certification (replacing manual promotion).
- Periodic Disaster Recovery drill (restore all 3 databases + global roles + RLS in an isolated environment validating RPO ≤ 1h and RTO ≤ 4h).
- Multi-tenant commercial readiness (automated external client onboarding, custom domains, commercial SLA).

---

## 7. Consolidated ADR Registry

| ADR | Architectural Decision |
| :--- | :--- |
| ADR-001 / 002 | Modular Monolith (`Yesode Core`) + protocol ownership with OpenIddict |
| ADR-003 / 004 | Physical isolation of Realms/Issuers and 3 PostgreSQL databases with `FORCE RLS` |
| ADR-005 / 017 | Host-only BFF sessions + Phantom Token Pattern via internal mTLS (≤ 60s) |
| ADR-006 / 012 | OCI Vault HSM for signing/envelopes + cryptographic agility (PQ-ready) |
| ADR-007 / 008 | Deterministic RBAC/ABAC authorization + distributed revocation via Valkey |
| ADR-009 / 010 | Chained immutable audit log (SHA-256) + transactional Outbox + LGPD/retention |
| ADR-011 / 014 | Zero-cost initial model / 99.5% SLO + additive migrations and safe rollback |
| ADR-013 / 015 / 016 | Workload/agent delegation + compliance evidence + SDK distribution |
