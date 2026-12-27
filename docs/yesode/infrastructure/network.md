# Rede, DNS, Access, Switches e Limites de Exposição

- **Title:** `Rede, DNS, Access, Switches e Limites de Exposição`
- **Owner:** `Filipe Nogueira (revisão: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Cloudflare, OCI, Docker, Hyper-V`
- **Prerequisites:** `Acesso autorizado para leitura de DNS/Access/Firewall`
- **Expected output:** `Mapa claro de exposição pública vs. privada e isolamento de redes`
- **Related ADRs and services:** `ADR-003, ADR-017 · Identity, Shield, Messaging, Tunnel yesode-prod-01`

---

## 1. Fronteira Pública (Cloudflare Tunnel + Access)

- **Zero portas públicas de SSH/DB/Admin abertas diretamente na VPS OCI.**
- **Administração SSH:** `ssh-identity.yesode.com` protegida por **Cloudflare Access + MFA** e roteada pelo túnel `yesode-prod-01` (`cloudflared`).
- **Regra crítica:** Nunca alterar a rota SSH existente durante ajustes de rotas públicas de produtos (`identity.yesode.com`, `admin-id.yesode.com`, `security.yesode.com`, `shield.yesode.com`, `messaging.yesode.com`, `fluxo.yesode.com`).
- **Messaging (Fase 1):** Expor publicamente **apenas** `POST /api/v1/webhooks/resend`; manter `/openapi.json`, `/health/*` e `/api/v1/messages` internos.

---

## 2. Isolamento Interno na VPS `yesode-identity-01`

### Host & Firewall
- SSH: `PermitRootLogin no`, `PasswordAuthentication no`, `PubkeyAuthentication yes`, `MaxAuthTries 4`, `LogLevel VERBOSE`.
- Firewall IPv4/IPv6 (`yesode-ipv6-firewall`) + regra `DOCKER-USER` bloqueando acesso ao IMDS da cloud (`169.254.0.0/16`).

### Redes Docker
| Rede | Escopo | Finalidade |
| :--- | :--- | :--- |
| `yesode_identity_edge` | Bridge | Containers expostos localmente em `127.0.0.1:8081..8085` para o `cloudflared` |
| `yesode_identity_internal` | `--internal` | PostgreSQL (3 bancos), Valkey e comunicação interna sem saída à internet |
| `yesode_identity_kms` | Dedicada | Acesso controlado de `Identity.Server` ao OCI Vault HSM (`sa-saopaulo-1`) |
| `yesode_messaging_internal` | `--internal` | Postgres 17 + API + Worker + Migrator do Messaging |
| `yesode_messaging_identity` | Bridge | Comunicação S2S exclusiva entre `identity-worker` e `messaging-api` (`127.0.0.1:8090`) |
| `yesode_messaging_egress` | Bridge | Saída HTTPS exclusiva do `messaging-worker` para `api.resend.com` |

---

## 3. Rede do Release Agent e da VM Hyper-V

- **Release Agent (`yesode-release-agent-01`):** Sem IP administrativo direto exposto; acesso exclusivamente via OCI Bastion (`YesodeReleaseBastion`) encaminhando `127.0.0.1:2222 -> 10.20.1.85:22`.
- **VM Local (`yesode-ci-local-01`):** Conectividade na LAN via switch Hyper-V (`Yesode-CI-External` após conflito histórico no `Default Switch`). Proibido encaminhar porta `22` no roteador.

---

## STOP conditions & Troubleshooting

- **PARE** antes de recriar switches Hyper-V ou alterar Netplan sem acesso local (`vmconnect.exe`).
- Não inferir ausência de exposição apenas por `ss -lnt`; revisar periodicamente políticas do Cloudflare Access e Security Lists/NSGs na OCI.
