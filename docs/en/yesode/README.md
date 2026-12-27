# Yesode — Internal Infrastructure and Operations Documentation

**Classification:** Internal / Restricted — Engineering and Operations  
**Owners:** Filipe Nogueira (engineering/infrastructure) · Davi Ribeiro (review and continuity)  
**Last updated:** 2026-12-27

Single, versioned source of truth for operating Yesode environments securely, traceably, and autonomously — without relying on chat histories or isolated configurations on individual workstations.

---

## Quick Access

| Environment | Hostname | Architecture | SSH Alias | Runbook |
| :--- | :--- | :--- | :--- | :--- |
| **OCI Production** | `yesode-identity-01` | `aarch64` (`linux/arm64`) | `ssh yesode-prod` | [production-oci.md](infrastructure/production-oci.md) |
| **OCI Release Agent** | `yesode-release-agent-01` | `x86_64` (`linux/amd64`) | `ssh yesode-release` *(Bastion tunnel)* | [release-agent-oci.md](infrastructure/release-agent-oci.md) |
| **Local Build / CI VM** | `yesode-ci-local-01` | `x86_64` (`linux/amd64`) | `ssh yesode-ci` / `vmconnect.exe` | [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) |

---

## Mandatory Security Stops (STOP)

1. **Identify the environment before taking any action:**
   - OCI Production: `hostname` = `yesode-identity-01`, `uname -m` = `aarch64`
   - OCI Release Agent: `hostname` = `yesode-release-agent-01`, `uname -m` = `x86_64`
   - Local CI Hyper-V: `hostname` = `yesode-ci-local-01`, `uname -m` = `x86_64`
   - **STOP** immediately if `hostname` or `uname -m` differs from expected.
2. **Never store secrets here:** No private keys, passwords, tokens, Cloudflare Access cookies, or `/etc/yesode/secrets` dumps may be committed.
3. **Never weaken controls to work around failures:** Do not open public port 22, do not enable password authentication in production, do not disable MFA, and do not use `StrictHostKeyChecking=no`.

---

## Documentation Index

### Infrastructure (`infrastructure/`)
- [overview.md](infrastructure/overview.md) — Host inventory, roles, topology, and operational directories
- [production-oci.md](infrastructure/production-oci.md) — Main OCI VPS (`yesode-identity-01`), Cloudflare Access + SSH, and diagnostics
- [release-agent-oci.md](infrastructure/release-agent-oci.md) — Dedicated VPS (`yesode-release-agent-01`), OCI Bastion, and agent validation
- [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) — Local Hyper-V VM (`yesode-ci-local-01`), creation, networking, SSH, and runners
- [network.md](infrastructure/network.md) — DNS, Cloudflare Tunnel/Access, firewalls, Hyper-V switches, and Docker networks

### Operations (`operations/`)
- [access-management.md](operations/access-management.md) — Workstation onboarding, SSH keys, fingerprints, and revocation
- [health-checks.md](operations/health-checks.md) — Read-only diagnostics per environment
- [release-process.md](operations/release-process.md) — Host guards, manual ARM64 workflow, Release Agent, and rollback
- [backup-restore.md](operations/backup-restore.md) — Official scripts (`Identity` and `Messaging`), Restic/OCI, and restore tests
- [incident-response.md](operations/incident-response.md) — Troubleshooting, loss of access, and escalation

### Templates and Governance
- [templates/ssh-config.example](templates/ssh-config.example) — `~/.ssh/config` template without cryptographic material
- [templates/runbook-template.md](templates/runbook-template.md) — Mandatory standard for new runbooks
- [templates/access-validation.md](templates/access-validation.md) — Access validation checklist per operator/device
- [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) — Official implementation plan for this documentation
- [CHANGELOG.md](CHANGELOG.md) — Change and validation history
