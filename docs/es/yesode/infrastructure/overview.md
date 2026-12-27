# Visión General de la Infraestructura Yesode

- **Title:** `Visión General de la Infraestructura Yesode`
- **Owner:** `Filipe Nogueira (revisión: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (evidencias históricas hasta 2026-12-24)`
- **Status:** `Draft`
- **Environment:** `Todos (OCI Producción, OCI Release Agent, Hyper-V Local)`
- **Prerequisites:** `Lectura autorizada del repositorio interno`
- **Expected output:** `Identificación inequívoca de los tres hosts, sus funciones, arquitecturas y topología`
- **Related ADRs and services:** `ADR-003, ADR-006, ADR-011, ADR-017 · Identity, Shield, Messaging, Release Agent`

---

## 1. Inventario Operativo

> **Atención:** Son **tres máquinas distintas**. La VM local (`yesode-ci-local-01`) no aloja el Release Agent oficial ni constituye redundancia de producción de la VPS Identity (`yesode-identity-01`).

| Atributo | Producción OCI | Release Agent OCI | Build / CI Local |
| :--- | :--- | :--- | :--- |
| **Nombre** | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |
| **Plataforma** | Oracle Cloud (São Paulo) | Oracle Cloud | Hyper-V (Desktop Windows de Filipe) |
| **SO observado** | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |
| **Arquitectura** | `aarch64` (`linux/arm64`) | `x86_64` (`linux/amd64`) | `x86_64` (`linux/amd64`) |
| **Administración** | Cloudflare Access + Tunnel + SSH | OCI Bastion (SSH port forwarding) | SSH LAN / `vmconnect.exe` |
| **Dirección** | `ssh-identity.yesode.com` | IP privada histórica: `10.20.1.85` | DHCP LAN (histórico: `192.168.15.19`) |
| **Alias SSH** | `yesode-prod` | `yesode-release` *(requiere túnel activo)* | `yesode-ci` *(propuesto)* |
| **Operador** | `filipe` (`davi` por validar) | `ubuntu` | `filipe` |
| **Servicio principal** | Identity, Shield y Messaging Fase 1 | `yesode-release-agent` | `yesode-runner` / build local |
| **Función** | Runtime y despliegue de producción | Orquestación, validación y promoción de releases | Build, pruebas, desarrollo y contingencia |

---

## 2. Topología Actual y Objetivo

```mermaid
flowchart LR
    A["Administrador"]
    CF["Cloudflare Access + Tunnel"]
    B["OCI Bastion"]
    P["OCI: yesode-identity-01"]
    R["OCI: yesode-release-agent-01"]
    W["Desktop / Hyper-V"]
    V["yesode-ci-local-01"]
    GH["GitHub"]
    O["OCI Object Storage / GHCR"]
    A -->|"ssh yesode-prod"| CF --> P
    A -->|"Sesión SSH temporal"| B --> R
    W -->|"VMConnect / SSH LAN"| V
    GH -->|"CI y manifiestos existentes"| O
    V -.->|"Build local / contingencia"| O
    O -->|"Artefactos candidatos"| R
    GH -.->|"Meta: merge dispara el flujo directamente"| R
    R -.->|"Promoción verificada y aprobada"| P
```

### Directriz de Calendario y Costos
- **Costo adicional inicial:** R$ 0/mes en la OCI actual (límite de evolución: R$ 250/mes).
- **Objetivos iniciales de continuidad (sujetos a validación):** SLO `99,5%`, RPO `1 hora`, RTO `4 horas`.
- **Release Agent:** Conservar la VPS dedicada hasta enero/2027; mantener el desarrollo y la validación local en la VM Hyper-V hasta entonces.

---

## 3. Directorios Operativos Históricos (`yesode-identity-01`)

| Ruta | Propósito |
| :--- | :--- |
| `/opt/yesode/infrastructure` | Infraestructura y `compose.yaml` |
| `/opt/yesode/releases/identity` | Artefactos y manifiestos de release (`release.env`) |
| `/opt/yesode/scripts` | Scripts operativos |
| `/opt/yesode/services/identity` | Definiciones y archivos del servicio |
| `/etc/yesode/identity` | Configuración de producción |
| `/etc/yesode/secrets` | Secretos de runtime (acceso restringido `0400`) |
| `/etc/yesode/backup` | Configuración de backup |
| `/var/lib/yesode/identity` | Datos persistentes |
| `/var/backups/yesode` | Backups locales y evidencias |

---

## Steps / STOP conditions / Troubleshooting / Recovery

- **Steps:** Consultar el runbook específico del host antes de cualquier conexión (`production-oci.md`, `release-agent-oci.md` o `local-ci-hyperv.md`).
- **STOP conditions:** Divergencia de `hostname` o `uname -m`; falta de validación del release activo antes de ejecutar scripts.
- **Troubleshooting / Recovery:** Consultar [operations/incident-response.md](../operations/incident-response.md).
