# Yesode Infrastructure Overview

- **Title:** `Yesode Infrastructure Overview`
- **Owner:** `Filipe Nogueira (review: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (historical evidence through 2026-12-24)`
- **Status:** `Draft`
- **Environment:** `All (OCI Production, OCI Release Agent, Local Hyper-V)`
- **Prerequisites:** `Authorized read access to the internal repository`
- **Expected output:** `Unambiguous identification of the three hosts, their roles, architectures, and topology`
- **Related ADRs and services:** `ADR-003, ADR-006, ADR-011, ADR-017 · Identity, Shield, Messaging, Release Agent`

---

## 1. Operational Inventory

> **Note:** These are **three distinct machines**. The local VM (`yesode-ci-local-01`) does not host the official Release Agent and does not provide production redundancy for the Identity VPS (`yesode-identity-01`).

| Attribute | OCI Production | OCI Release Agent | Local Build / CI |
| :--- | :--- | :--- | :--- |
| **Name** | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |
| **Platform** | Oracle Cloud (São Paulo) | Oracle Cloud | Hyper-V (Filipe's Windows Desktop) |
| **Observed OS** | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |
| **Architecture** | `aarch64` (`linux/arm64`) | `x86_64` (`linux/amd64`) | `x86_64` (`linux/amd64`) |
| **Administration** | Cloudflare Access + Tunnel + SSH | OCI Bastion (SSH port forwarding) | LAN SSH / `vmconnect.exe` |
| **Address** | `ssh-identity.yesode.com` | Historical private IP: `10.20.1.85` | LAN DHCP (historical: `192.168.15.19`) |
| **SSH Alias** | `yesode-prod` | `yesode-release` *(requires active tunnel)* | `yesode-ci` *(proposed)* |
| **Operator** | `filipe` (`davi` pending validation) | `ubuntu` | `filipe` |
| **Primary service** | Identity, Shield, and Messaging Phase 1 | `yesode-release-agent` | `yesode-runner` / local build |
| **Role** | Production runtime and deployment | Release orchestration, validation, and promotion | Build, tests, development, and contingency |

---

## 2. Current and Target Topology

```mermaid
flowchart LR
    A["Administrator"]
    CF["Cloudflare Access + Tunnel"]
    B["OCI Bastion"]
    P["OCI: yesode-identity-01"]
    R["OCI: yesode-release-agent-01"]
    W["Desktop / Hyper-V"]
    V["yesode-ci-local-01"]
    GH["GitHub"]
    O["OCI Object Storage / GHCR"]
    A -->|"ssh yesode-prod"| CF --> P
    A -->|"Temporary SSH session"| B --> R
    W -->|"VMConnect / LAN SSH"| V
    GH -->|"Existing CI and manifests"| O
    V -.->|"Local build / contingency"| O
    O -->|"Candidate artifacts"| R
    GH -.->|"Goal: merge triggers flow directly"| R
    R -.->|"Verified and approved promotion"| P
```

### Timeline and Cost Guideline
- **Initial additional cost:** R$ 0/month on current OCI (scaling cap: R$ 250/month).
- **Initial continuity targets (subject to validation):** SLO `99.5%`, RPO `1 hour`, RTO `4 hours`.
- **Release Agent:** Preserve the dedicated VPS through January 2027; keep development and local validation on the Hyper-V VM until then.

---

## 3. Historical Operational Directories (`yesode-identity-01`)

| Path | Purpose |
| :--- | :--- |
| `/opt/yesode/infrastructure` | Infrastructure and `compose.yaml` |
| `/opt/yesode/releases/identity` | Release artifacts and manifests (`release.env`) |
| `/opt/yesode/scripts` | Operational scripts |
| `/opt/yesode/services/identity` | Service definitions and files |
| `/etc/yesode/identity` | Production configuration |
| `/etc/yesode/secrets` | Runtime secrets (restricted access `0400`) |
| `/etc/yesode/backup` | Backup configuration |
| `/var/lib/yesode/identity` | Persistent data |
| `/var/backups/yesode` | Local backups and evidence |

---

## Steps / STOP conditions / Troubleshooting / Recovery

- **Steps:** Consult the host-specific runbook before any connection (`production-oci.md`, `release-agent-oci.md`, or `local-ci-hyperv.md`).
- **STOP conditions:** `hostname` or `uname -m` mismatch; active release not validated before running scripts.
- **Troubleshooting / Recovery:** See [operations/incident-response.md](../operations/incident-response.md).
