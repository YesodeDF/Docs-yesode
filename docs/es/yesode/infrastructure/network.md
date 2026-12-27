# Red, DNS, Access, Switches y Límites de Exposición

- **Title:** `Red, DNS, Access, Switches y Límites de Exposición`
- **Owner:** `Filipe Nogueira (revisión: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Cloudflare, OCI, Docker, Hyper-V`
- **Prerequisites:** `Acceso autorizado para lectura de DNS/Access/Firewall`
- **Expected output:** `Mapa claro de exposición pública vs. privada y aislamiento de redes`
- **Related ADRs and services:** `ADR-003, ADR-017 · Identity, Shield, Messaging, Tunnel yesode-prod-01`

---

## 1. Frontera Pública (Cloudflare Tunnel + Access)

- **Cero puertos públicos de SSH/DB/Admin abiertos directamente en la VPS OCI.**
- **Administración SSH:** `ssh-identity.yesode.com` protegida por **Cloudflare Access + MFA** y enrutada por el túnel `yesode-prod-01` (`cloudflared`).
- **Regla crítica:** Nunca modificar la ruta SSH existente durante ajustes de rutas públicas de productos (`identity.yesode.com`, `admin-id.yesode.com`, `security.yesode.com`, `shield.yesode.com`, `messaging.yesode.com`, `fluxo.yesode.com`).
- **Messaging (Fase 1):** Exponer públicamente **solo** `POST /api/v1/webhooks/resend`; mantener `/openapi.json`, `/health/*` y `/api/v1/messages` internos.

---

## 2. Aislamiento Interno en la VPS `yesode-identity-01`

### Host y Firewall
- SSH: `PermitRootLogin no`, `PasswordAuthentication no`, `PubkeyAuthentication yes`, `MaxAuthTries 4`, `LogLevel VERBOSE`.
- Firewall IPv4/IPv6 (`yesode-ipv6-firewall`) + regla `DOCKER-USER` que bloquea el acceso al IMDS de la nube (`169.254.0.0/16`).

### Redes Docker
| Red | Alcance | Propósito |
| :--- | :--- | :--- |
| `yesode_identity_edge` | Bridge | Contenedores expuestos localmente en `127.0.0.1:8081..8085` para `cloudflared` |
| `yesode_identity_internal` | `--internal` | PostgreSQL (3 bases), Valkey y comunicación interna sin salida a internet |
| `yesode_identity_kms` | Dedicada | Acceso controlado de `Identity.Server` a OCI Vault HSM (`sa-saopaulo-1`) |
| `yesode_messaging_internal` | `--internal` | Postgres 17 + API + Worker + Migrator de Messaging |
| `yesode_messaging_identity` | Bridge | Comunicación S2S exclusiva entre `identity-worker` y `messaging-api` (`127.0.0.1:8090`) |
| `yesode_messaging_egress` | Bridge | Salida HTTPS exclusiva de `messaging-worker` hacia `api.resend.com` |

---

## 3. Red del Release Agent y de la VM Hyper-V

- **Release Agent (`yesode-release-agent-01`):** Sin IP administrativa directa expuesta; acceso exclusivamente a través de OCI Bastion (`YesodeReleaseBastion`) reenviando `127.0.0.1:2222 -> 10.20.1.85:22`.
- **VM Local (`yesode-ci-local-01`):** Conectividad en la LAN mediante switch Hyper-V (`Yesode-CI-External` tras conflicto histórico en `Default Switch`). Prohibido reenviar el puerto `22` en el router.

---

## STOP conditions & Troubleshooting

- **DETENTE** antes de recrear switches Hyper-V o modificar Netplan sin acceso local (`vmconnect.exe`).
- No inferir ausencia de exposición únicamente por `ss -lnt`; revisar periódicamente las políticas de Cloudflare Access y las Security Lists/NSGs en OCI.
