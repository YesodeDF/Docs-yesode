# Network, DNS, Access, Switches, and Exposure Boundaries

- **Title:** `Network, DNS, Access, Switches, and Exposure Boundaries`
- **Owner:** `Filipe Nogueira (review: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Cloudflare, OCI, Docker, Hyper-V`
- **Prerequisites:** `Authorized read access to DNS/Access/Firewall`
- **Expected output:** `Clear map of public vs. private exposure and network isolation`
- **Related ADRs and services:** `ADR-003, ADR-017 · Identity, Shield, Messaging, Tunnel yesode-prod-01`

---

## 1. Public Boundary (Cloudflare Tunnel + Access)

- **Zero public SSH/DB/Admin ports opened directly on the OCI VPS.**
- **SSH administration:** `ssh-identity.yesode.com` protected by **Cloudflare Access + MFA** and routed through tunnel `yesode-prod-01` (`cloudflared`).
- **Critical rule:** Never alter the existing SSH route while adjusting public product routes (`identity.yesode.com`, `admin-id.yesode.com`, `security.yesode.com`, `shield.yesode.com`, `messaging.yesode.com`, `fluxo.yesode.com`).
- **Messaging (Phase 1):** Expose **only** `POST /api/v1/webhooks/resend` publicly; keep `/openapi.json`, `/health/*`, and `/api/v1/messages` internal.

---

## 2. Internal Isolation on VPS `yesode-identity-01`

### Host & Firewall
- SSH: `PermitRootLogin no`, `PasswordAuthentication no`, `PubkeyAuthentication yes`, `MaxAuthTries 4`, `LogLevel VERBOSE`.
- IPv4/IPv6 firewall (`yesode-ipv6-firewall`) + `DOCKER-USER` rule blocking access to the cloud IMDS (`169.254.0.0/16`).

### Docker Networks
| Network | Scope | Purpose |
| :--- | :--- | :--- |
| `yesode_identity_edge` | Bridge | Containers exposed locally on `127.0.0.1:8081..8085` for `cloudflared` |
| `yesode_identity_internal` | `--internal` | PostgreSQL (3 databases), Valkey, and internal communication with no internet egress |
| `yesode_identity_kms` | Dedicated | Controlled access from `Identity.Server` to OCI Vault HSM (`sa-saopaulo-1`) |
| `yesode_messaging_internal` | `--internal` | Messaging Postgres 17 + API + Worker + Migrator |
| `yesode_messaging_identity` | Bridge | Dedicated S2S communication between `identity-worker` and `messaging-api` (`127.0.0.1:8090`) |
| `yesode_messaging_egress` | Bridge | Dedicated HTTPS egress from `messaging-worker` to `api.resend.com` |

---

## 3. Release Agent and Hyper-V VM Networking

- **Release Agent (`yesode-release-agent-01`):** No direct administrative IP exposed; access exclusively via OCI Bastion (`YesodeReleaseBastion`) forwarding `127.0.0.1:2222 -> 10.20.1.85:22`.
- **Local VM (`yesode-ci-local-01`):** LAN connectivity via Hyper-V switch (`Yesode-CI-External` following a historical conflict on `Default Switch`). Forwarding port `22` on the router is prohibited.

---

## STOP conditions & Troubleshooting

- **STOP** before recreating Hyper-V switches or altering Netplan without local console access (`vmconnect.exe`).
- Do not infer absence of exposure from `ss -lnt` alone; periodically review Cloudflare Access policies and OCI Security Lists/NSGs.
