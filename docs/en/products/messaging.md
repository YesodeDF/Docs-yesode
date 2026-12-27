# YESODE MESSAGING — MASTER PLAN

**Version:** 1.0 (Final Consolidated)  
**Date:** December 25, 2026  
**Owners:** Filipe Nogueira · Davi Ribeiro  
**Repository:** `YesodeDF/messaging` (audited commit: `b43c89e`)  
**Architecture Profile:** **Yesode Systems** (Rust 2024 — low latency, extreme memory/CPU efficiency, memory safety with no `unsafe`).

---

## 1. Product Vision and Positioning

**Yesode Messaging** is an independent product in the Yesode ecosystem, designed as a **transactional communication and private corporate email platform—secure and managed by Yesode**.

Rather than creating permanent lock-in to third-party providers, the platform uses a hexagonal architecture (Ports & Adapters) in which external providers (such as Resend) are **replaceable adapters**, evolving across **two clear phases**:

1. **Phase 1 — Internal Edition (Immediate · R$ 0/month additional cost):** Transactional engine in Rust hosted on the current VPS (`yesode-identity-01`) serving Identity and internal products within Resend's free tier (3 domains, 100 emails/day, 3,000/month) + receiving via Cloudflare Email Routing.
2. **Phase 2 — Private Mail Platform (Commercial Evolution):** Full private corporate email platform for client organizations, featuring its own SMTP/IMAP/JMAP engine (primary candidate: **Stalwart Community**, AGPL-3.0 license, no fork), **Trusted Sender Network** (private email by default), premium webmail in React + TypeScript, and multi-organization management via Yesode Console.

---

## 2. Technical Architecture (Yesode Systems — Rust)

### Mandatory Principles
- **Screaming Architecture & DDD:** Explicit separation by domain boundary (`messages`, `templates`, `delivery`, `governance`, `suppressions`, `webhooks`).
- **Memory Safety and Static Rigor:** `unsafe_code = "forbid"`, `clippy::unwrap_used = "deny"`, `clippy::expect_used = "deny"` across the entire Cargo workspace.
- **Encryption at Rest:** Sensitive payload (`recipient_email` and `variables`) encrypted with **AES-256-GCM** using bound AAD (`"{realm_id}:{message_id}"`) before persistence in PostgreSQL, with automatic redaction to `[REDACTED_AFTER_COMPLETION]` in terminal states.
- **No Redis/extra broker:** Persistent transactional queue directly in PostgreSQL using `FOR UPDATE SKIP LOCKED` + expired-lease recovery (`ADR-001`).

### Workspace Structure (`YesodeDF/messaging`)

| Crate | Role | Current Status |
| :--- | :--- | :--- |
| `contracts` | HTTP DTOs, OpenAPI schemas (Utoipa), and request/response contracts | Active |
| `domain` | Entities, invariants, templates (`v1`), delivery states, and suppression rules | Active |
| `application` | Use cases (`EnqueueMessageUseCase`, `GetMessageStatusUseCase`, etc.) and traits/ports | Active |
| `infrastructure` | `PgMessagingStore` (SQLx), `Aes256GcmPayloadCipher`, `IdentityJwtVerifier`, `ResendEmailProvider`, `SvixSignatureVerifier` | Active |
| `messaging-api` | HTTP API (Axum + Tower), `256 KiB` limit, `15s` timeout, non-root distroless | Active |
| `messaging-worker` | Async worker (Tokio) for queue processing and HTTPS delivery via Resend | Active |
| `messaging-migrator` | Dedicated SQLx migration runner before API/worker startup | Active |
| `mailboxes`, `quotas`, `receiving` | Preparatory libraries for receiving/mailboxes (Cloudflare Worker) | Parked (Phase 1.5 / Phase 2) |

---

## 3. Security, Integration, and Endpoint Contracts

### Exposed HTTP Endpoints (`messaging-api`, bind `127.0.0.1:8090`)
- `GET /health/live` — Liveness probe (unauthenticated).
- `GET /health/ready` — Readiness probe running `SELECT 1` on PostgreSQL (unauthenticated).
- `GET /openapi.json` — OpenAPI specification (must stay internal, outside public ingress).
- `POST /api/v1/messages` — Enqueues a transactional email (`202 Accepted`). Requires Bearer JWT with `messaging.send` scope and access to `realm_id`.
- `GET /api/v1/messages/{id}` — Queries delivery status. Requires Bearer JWT with `messaging.send` or `messages.read`.
- `POST /api/v1/webhooks/resend` — Receives delivery/bounce/complaint events with Svix HMAC validation (`svix-id`, `svix-timestamp`, `svix-signature`) and deduplication in `webhooks.webhook_receipts`.

### Authentication Contract with Yesode Identity
Messaging acts exclusively as an **S2S Resource Server** (it has no OIDC login or OIDC callback):
- **Accepted algorithms:** `ES256` and `RS256` exclusively (rejects `HS256` and `none`).
- **Token type (`typ`):** `"at+jwt"`, `"JWT"`, or `"application/at+jwt"`.
- **Required claims:**
  - `iss`: must match `IDENTITY_ISSUER` (`https://identity.yesode.com`).
  - `aud`: must match `IDENTITY_AUDIENCE` (`api://yesode-messaging`).
  - `sub`: authenticated subject.
  - `realm_id`: **mandatory UUID** (missing returns `403 Forbidden`).
  - `scope` / `scp`: `messaging.send` (send) or `messages.read` (query).
- **Admin realm protection:** Tokens with `realm == "admin"` are rejected with `403`, unless they carry a non-empty `delegated_realms`.
- **Built-in `v1` templates for Identity:** `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery`.

### Planned Ecosystem Addresses

| Address | Purpose | Phase |
| :--- | :--- | :-: |
| `messaging.yesode.com` | Communication API and public webhooks (`/api/v1/webhooks/resend`) | Phase 1 |
| `mail.yesode.com` | Exclusive Yesode webmail (React + TypeScript) | Phase 1.5 / 2 |
| `mx.yesode.com` | Direct SMTP receiving | Phase 2 |
| `smtp.yesode.com` | Authenticated SMTP submission | Phase 2 |

---

## 4. Network Isolation, Costs, and Quota Control (Phase 1)

### Docker Network Topology (`infrastructure/production/compose.yaml`)
- `yesode_messaging_internal` (`--internal`): PostgreSQL 17 Alpine + API + Worker + Migrator (no internet access).
- `yesode_messaging_identity`: Restricted S2S communication between Identity (`identity-worker` / `identity-gateway`) and `messaging-api`.
- `yesode_messaging_egress`: Dedicated HTTPS egress from `messaging-worker` to `api.resend.com` (with IMDS block `169.254.0.0/16`).

### Resend Free Quota Governance (Target: R$ 0/month)

| Control | Configured Limit | Purpose |
| :--- | :---: | :--- |
| Daily non-critical sending | **80 / day** | Prevent regular notifications from exhausting the quota |
| Mandatory daily reserve for Identity | **20 / day** | Guarantee critical emails (MFA, recovery, invites) |
| Preventive monthly alert | **2,400 / month** | Early warning before the free ceiling (80%) |
| Hard monthly cap | **3,000 / month** | Stay within Resend's free tier |
| Automatic plan upgrade | **Disabled** | Guaranteed zero additional cost |

---

## 5. Audited Current State and P0 Blockers for Production

### What Is Already Solid in the Repository (`b43c89e`)
- Multi-stage non-root distroless images (`UID 65532`), `read_only: true`, `cap_drop: [ALL]`, `pids_limit: 128`, strict CPU/RAM limits (`0.50/256m` API, `0.25/192m` worker).
- Manual ARM64 release pipeline (`manual-arm64-release.sh`) with CycloneDX SBOM, Trivy gate (`HIGH/CRITICAL`), and Cosign signing, plus `verify-release.sh`, `deploy.sh`, and `backup.sh` (Restic).
- AES-256-GCM encryption with AAD, post-delivery redaction, and Svix verification implemented.

### P0 Blockers Identified in the Real Audit

1. **Incomplete SQL roles and secrets:** `provision-infra.sh` generates only 2 of the 8 secrets required by `compose.yaml`/`deploy.sh`, and **there is no SQL script creating the `api`, `worker`, and `migrator` roles**. In addition, `0001_initial_schema.sql` uses `ENABLE ROW LEVEL SECURITY` without `FORCE ROW LEVEL SECURITY` (risk of bypass if run as owner).
2. **S2S alignment with Identity:** `Identity.Worker` must issue/obtain a signed JWT with `aud=api://yesode-messaging` and `realm_id` (UUID); `messaging-api` must document and configure `IDENTITY_JWKS_URL` pointing to Identity's internal endpoint if it lacks direct internet egress.
3. **Missing `SIGTERM` graceful shutdown:** `messaging-api` and `messaging-worker` listen only to `ctrl_c()` (`SIGINT`), causing `SIGKILL` during Docker deploys.
4. **Public webhook ingress:** Missing Cloudflare Tunnel / reverse proxy config exposing **exclusively** `POST /api/v1/webhooks/resend` (keeping `/openapi.json` and `/health/*` private).
5. **Bug in restore script (`restore.sh`):** Invokes `docker compose up -d` without `--env-file /opt/yesode/releases/messaging/release.env`, leaving image digests empty.
6. **Hardening gaps (immediate P1):**
   - Encryption key rotation (`add_legacy_key`) implemented in the library but not wired into the binaries.
   - Concurrency races in idempotency (`500` instead of replay `202`/`409`) and global quota under `READ COMMITTED`.
   - `GetMessageStatusUseCase` ignores `delegated_realms`.
   - `correlate_provider_event` writes success events (`email.sent`/`email.delivered`) to the `last_error_code` column.
   - Zero automated tests against real PostgreSQL / real `IdentityJwtVerifier` (CI runs only manually via `workflow_dispatch`).

---

## 6. Phase 2 Vision — Private Mail Platform & Trusted Sender Network

After stabilizing Phase 1 in production, Messaging evolves into multi-organization private corporate email (`yesode.com`, `somosmoven.org`, client domains):

### Competitive Differentiator: Trusted Sender Network
Five configurable modes per mailbox (default: **Private**), always combined with real cryptographic validation of **SPF, DKIM, and DMARC**:
- **Private (default):** Receives only from previously authorized senders.
- **Organization:** Members of the same organization + authorized external senders.
- **Partner:** Authorized partner organizations and domains.
- **Controlled:** Unknown senders go to quarantine awaiting approval.
- **Public:** Receives external emails normally with antispam protection.

### Critical Infrastructure Constraint (Oracle Cloud)
Oracle Cloud blocks **outbound port 25 (SMTP)** by default on tenancies created after June 2021. Transitioning to a self-hosted SMTP server (Stalwart Community on dedicated infrastructure) will only occur after:
1. Approval of a port 25 exception or adoption of a dedicated VPS/relay with clean rDNS;
2. Proven IP reputation and real deliverability to Gmail and Outlook;
3. Implementation of admin routes + CORS/BFF for managing domains, mailboxes, aliases, quotas, and audit logs via **Yesode Console**.
