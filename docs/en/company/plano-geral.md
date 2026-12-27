# YESODE — COMPANY MASTER PLAN

**Version:** 1.0 (Final Consolidated)  
**Date:** December 25, 2026  
**Leadership:** Filipe Nogueira · Davi Ribeiro  
**Scope:** Institutional vision, Engineering Manifesto (v0.2.0 + Systems profile), Product Ecosystem Architecture, Official Infrastructure, Security Governance, Financial Model, and Consolidated Roadmap.

---

## 1. Institutional Identity and Philosophy

**Yesode** is a software engineering company focused on building **high-reliability proprietary products** and **custom solutions for clients**, supported by its own identity, security, communication, and observability infrastructure.

> **Yesode's Core Philosophy:**  
> *Business-driven. Governed by architecture. Proven by tests. Improved by metrics. Committed to security, performance, and simplicity.*

### Structural Ecosystem Principle
**Centralized governance, distributed protection, and domain autonomy.**  
Each product maintains its own database, business rules, and delivery lifecycle. **Identity** centralizes people, credentials, and memberships; **Shield** enforces policies at the API boundary; **Console** administers organizations and operations; **Observatory** independently monitors health. An Identity outage must **never** take down the institutional website, public Labs tools, or public Fluxo workflows.

---

## 2. Yesode Engineering Manifesto (Consolidated)

Consolidated from the **62 engineering decisions** aligned between Filipe Nogueira and Davi Ribeiro (v0.2.0, evolved with the *Yesode Systems* profile).

### The 10 Core Principles
1. **Business comes before technology:** Architecture represents the problem being solved, not the framework adopted.
2. **The domain protects its own rules:** Behaviors and invariants live in the model responsible for them.
3. **Infrastructure is a detail:** Business rules in Core do not depend on persistence, transport, or external providers.
4. **Simplicity is intentional:** No abstraction exists without a real, verifiable responsibility.
5. **Dependencies respect boundaries:** Modules are cohesive, decoupled, and communicate through explicit contracts.
6. **Security is born with the code:** Security and privacy are native requirements, never afterthoughts.
7. **Tests are part of the architecture:** Critical behaviors must be reproducible and verifiable.
8. **Code is communication:** English in code, clear naming, and internal documentation in Portuguese.
9. **Software must be operable:** Observable, maintainable, with tested backups and recoverable according to risk.
10. **Quality does not depend on the author:** Humans and AI agents obey the exact same criteria and Quality Gates.

### The Three Official Architectural Profiles

| Profile | When to Use | Technical Pillars | Examples at Yesode |
| :--- | :--- | :--- | :--- |
| **Yesode Core** | Complex domains or **any critical risk** (identity, security, money) | Strategic/tactical DDD, Clean Architecture, Ports & Adapters, Aggregate Roots, Value Objects, Domain Events, architecture tests | `Yesode Identity`, future `Payments` |
| **Yesode Lean** | Pragmatic business products, CRUDs, MVPs, and fast delivery | Vertical Slices per use case, direct persistence, explicit validation, Clean Code, SOLID, integration/E2E tests | `Console`, `Portal`, `Labs`, `Site`, `Fluxo` |
| **Yesode Systems** | Specialized technical components requiring high efficiency and predictable latency | Rust (Tokio, Axum, Tower, SQLx, Rustls, Tracing), zero `unsafe`, benchmark-driven decisions (p50/p95/p99, RAM, CPU, cost/million) | `Yesode Messaging`, critical agents/daemons |

> **Core vs. Lean decision rule:** A single critical risk factor (financial transactions or identity/access management) justifies **Yesode Core**, even with few use cases. In addition, Vertical Slices inside the Core `Application` layer are allowed.

---

## 3. Yesode Ecosystem Portfolio and Architecture

| Product / Component | Role in the Ecosystem | Domain / Access | Stack & Hosting | Current State |
| :--- | :--- | :--- | :--- | :--- |
| **Yesode Identity** | People, SSO, Passkeys/MFA, sessions, organizations, HSM, governance | `identity.yesode.com` · `admin-id.yesode.com` · `security.yesode.com` | .NET 10 + OpenIddict + React 19 · OCI ARM64 (Docker) | Advanced codebase (112/112 local tests); P0s for Admin login, `SetResources`, and live validation pending |
| **Yesode Shield** | API Gateway, Phantom Tokens (≤ 60s), edge policies, revocation | `shield.yesode.com` | .NET 10 + YARP + Valkey · OCI ARM64 | Implemented; YARP/mTLS config and live validation pending |
| **Yesode Messaging** | S2S transactional email (Phase 1) and private corporate email (Phase 2) | `messaging.yesode.com` (future `mail.yesode.com`) | Rust (Axum/Tokio/SQLx) + Postgres 17 + Resend · OCI ARM64 | Rust core ready; SQL roles/RLS, `SIGTERM`, webhook ingress, and live S2S pending |
| **Yesode Console** | Enterprise administration, Observatory, CRM, Internal OS, SEO | `console.yesode.com` | React/Vite + Vercel Functions + Neon/Postgres | PRs #31–#34 merged to `origin/main` (OIDC BFF + Admin Binding); P0 fixes and bundle rebuild pending |
| **Yesode Portal** | Client area and management of contracted projects | `portal.yesode.com` | `Yesode` monorepo (Vercel) | Waiting for Identity/Console completion for OIDC integration |
| **Yesode Site & Labs** | Institutional website and free public tools | `yesode.com` · `labs.yesode.com` | `Yesode` monorepo (Vercel) | In production; operate publicly independent of Identity |
| **Fluxo by Yesode** | Operational management and scheduling | `fluxo.yesode.com` | Cloudflare Tunnel + Turnstile | Route and DNS configured; Identity integration in wave 5 |
| **Yesode Release Agent** | Independent validation, SBOM, Trivy, Cosign, and release promotion | Dedicated VPS (`yesode-release-agent-01`) | Containerized + GitHub App | Resumption planned for **January**; until then, manual release via Hyper-V VM |
| **Client Projects** | `Moven` (`somosmoven.org`), `See You`, `Awake Decor`, etc. | Client domains | Isolated per client | `Moven` and `See You` have local security fixes prioritized before any migration |

---

## 4. Official Infrastructure, Networking, and Security

Yesode infrastructure is designed from day 1 to be **cloud-agnostic and portable** (Docker Compose, PostgreSQL, Cloudflare Tunnel, Restic, GHCR ARM64/AMD64, OpenTelemetry).

### Current Infrastructure Inventory

| Resource | Specification | Function |
| :--- | :--- | :--- |
| **Primary VPS (`yesode-identity-01`)** | Oracle Cloud (OCI) São Paulo · ARM64 · 2 OCPUs · 12 GB RAM · 50 GB SSD · Ubuntu 24.04 LTS | Hosts Identity (6 containers), PostgreSQL 16 (3 databases), Valkey 8, and Messaging Phase 1 |
| **Release Agent VPS (`yesode-release-agent-01`)** | OCI · private access via Bastion (`YesodeReleaseBastion`) | Independent validation and release promotion (resuming in January) |
| **Local CI VM (`yesode-ci-local-01`)** | Hyper-V (Windows 11 Pro) · Ubuntu Server 24.04 LTS · 16 available vCPUs / 6–12 vCPUs · 12 GB RAM · 80 GB | Build, x64 tests, ARM64 cross-build, SBOM, Trivy, and Cosign signing without depending on GitHub Actions minutes |
| **Edge, DNS & Access** | Cloudflare DNS, WAF, TLS, Turnstile, Zero Trust & Cloudflare Tunnel (`yesode-prod-01`) | Zero public ports exposed on the VPS; private administrative SSH |
| **HSM & Secrets** | OCI Vault (`sa-saopaulo-1`) + `/run/secrets` (`0400`, non-root) + IMDS block (`169.254.0.0/16`) | Non-exportable P-256 signing keys and AES-256 envelopes |
| **Backups & DR** | Encrypted Restic → OCI Object Storage (`yesode-production-backups`) | Validated daily backup; monthly restore goal for all 3 databases + global roles |
| **Web Frontend & BFF** | Vercel (Console, Site, Portal, Labs) + Neon PostgreSQL | Global CDN and serverless functions within Hobby/Pro budget |

### Mandatory Security Controls
- Individual administrative users (`filipe`, `davi`), key-only SSH, restrictive firewall, AppArmor enabled, and automatic updates.
- **Non-root** containers, `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges`, CPU/RAM/PIDs limits, and images pinned by **SHA-256 digest** in GHCR.
- Strict Docker network isolation (`--internal` for databases/Valkey, dedicated networks per S2S boundary, and controlled egress).

---

## 5. Financial Governance and Operational Continuity

### Cost Policy
- **Current phase (Go-Live):** **R$ 0/month additional cost**, using OCI Always Free (ARM64), Cloudflare Free/Zero Trust Free, Resend Free (with internal hard-caps of 80+20/day and 3,000/month), Vercel, and the local Hyper-V VM for CI.
- **Approved ceiling for growth:** **Up to R$ 250/month** when traffic, redundancy, or commercialization requires expansion (e.g., paid VPS upgrade, dedicated managed database, or dedicated server for Messaging Phase 2).
- **Monitored risk:** Oracle Cloud policy of reclaiming idle Always Free instances after 7 days — mitigated by active monitoring (Observatory) and a ready cloud-agnostic migration plan.

### Initial Continuity Objectives (Engineering SLOs)
- **Availability (SLO):** `99.5%`
- **RPO (maximum data loss):** `1 hour` *(requires incremental backups/WAL archiving beyond the daily dump)*
- **RTO (maximum recovery time):** `4 hours`
- **Validation:** Targets subject to practical verification in an isolated restore drill (3 PostgreSQL databases + roles + RLS + secrets).

---

## 6. Consolidated Strategic Roadmap

### Wave 0 — Emergency Security & Production Unblocking (Now)
1. Close prioritized local vulnerabilities in client projects (`Moven` BFLA on admin endpoints; secrets review in `See You`).
2. Resolve the P0 integration blockers for **Identity ↔ Console ↔ Messaging**:
   - WebAuthn/Passkey screen in the Identity Admin Realm;
   - `SetResources(...)` + `amr`/`realm_id` propagation in the Phantom JWT;
   - `/connect/token` fix (`Basic` vs `client_id`), callback binding, and bundle rebuild in Console (`Yesode@main`);
   - S2S token in `Identity.Worker` + SQL roles (`FORCE RLS`), `SIGTERM`, and webhook ingress in Messaging.
3. Run a full manual ARM64 release (tests, SBOM, Trivy, Cosign) and bring up **Security Center + Identity + Console + Messaging Phase 1**.

### Wave 1 — Internal Ecosystem Consolidation (Short Term)
1. **Official integration order:** `Security Center` → `Console` → `Messaging` → `Portal` → `Fluxo`.
2. Migrate Console email delivery (Observatory and invites) from direct Resend to `Yesode Messaging`.
3. Validate a full Disaster Recovery drill (RPO ≤ 1h, RTO ≤ 4h) and isolation audit between `Fluxo` and `Identity`.

### Wave 2 — Automation, Standards, and Scale (Starting January)
1. Resume and certify **Yesode Release Agent** on the dedicated VPS, eliminating manual promotion.
2. Ratify the **Yesode Engineering Manifesto** with Davi Ribeiro, create `YesodeDF/engineering-standards` (templates, Quality Gates, executable policies), and publish `docs.yesode.com`.
3. Start **Yesode Messaging Phase 2** (Stalwart Community + Trusted Sender Network + Webmail `mail.yesode.com`) and multi-tenant commercial preparation for **Yesode Identity** (SaaS + dedicated option).
