# Yesode — Documentación Interna de Infraestructura y Operaciones

**Clasificación:** Internal / Restricted — Ingeniería y Operaciones  
**Responsables:** Filipe Nogueira (ingeniería/infraestructura) · Davi Ribeiro (revisión y continuidad)  
**Última actualización:** 2026-12-27

Fuente única y versionada para operar los entornos de Yesode con seguridad, trazabilidad y autonomía operativa — sin depender de historiales de chat ni configuraciones aisladas en estaciones individuales.

---

## Acceso Rápido

| Entorno | Hostname | Arquitectura | Alias SSH | Runbook |
| :--- | :--- | :--- | :--- | :--- |
| **Producción OCI** | `yesode-identity-01` | `aarch64` (`linux/arm64`) | `ssh yesode-prod` | [production-oci.md](infrastructure/production-oci.md) |
| **Release Agent OCI** | `yesode-release-agent-01` | `x86_64` (`linux/amd64`) | `ssh yesode-release` *(túnel Bastion)* | [release-agent-oci.md](infrastructure/release-agent-oci.md) |
| **VM Build / CI Local** | `yesode-ci-local-01` | `x86_64` (`linux/amd64`) | `ssh yesode-ci` / `vmconnect.exe` | [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) |

---

## Paradas Obligatorias de Seguridad (STOP)

1. **Identifica el entorno antes de cualquier acción:**
   - Producción OCI: `hostname` = `yesode-identity-01`, `uname -m` = `aarch64`
   - Release Agent OCI: `hostname` = `yesode-release-agent-01`, `uname -m` = `x86_64`
   - CI Local Hyper-V: `hostname` = `yesode-ci-local-01`, `uname -m` = `x86_64`
   - **DETENTE** inmediatamente si `hostname` o `uname -m` difieren de lo esperado.
2. **Nunca almacenes secretos aquí:** Ninguna clave privada, contraseña, token, cookie de Cloudflare Access ni volcado de `/etc/yesode/secrets` debe confirmarse (commitearse) en el repositorio.
3. **Nunca debilites los controles para eludir fallos:** No abrir el puerto 22 público, no habilitar autenticación por contraseña en producción, no desactivar MFA y no usar `StrictHostKeyChecking=no`.

---

## Índice de la Documentación

### Infraestructura (`infrastructure/`)
- [overview.md](infrastructure/overview.md) — Inventario de hosts, roles, topología y directorios operativos
- [production-oci.md](infrastructure/production-oci.md) — VPS principal OCI (`yesode-identity-01`), Cloudflare Access + SSH y diagnóstico
- [release-agent-oci.md](infrastructure/release-agent-oci.md) — VPS dedicada (`yesode-release-agent-01`), OCI Bastion y validación del agente
- [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) — VM local Hyper-V (`yesode-ci-local-01`), creación, red, SSH y runners
- [network.md](infrastructure/network.md) — DNS, Cloudflare Tunnel/Access, firewalls, switches Hyper-V y redes Docker

### Operaciones (`operations/`)
- [access-management.md](operations/access-management.md) — Onboarding de estación, claves SSH, fingerprints y revocación
- [health-checks.md](operations/health-checks.md) — Diagnóstico de solo lectura por entorno
- [release-process.md](operations/release-process.md) — Guardas de host, flujo manual ARM64, Release Agent y rollback
- [backup-restore.md](operations/backup-restore.md) — Scripts oficiales (`Identity` y `Messaging`), Restic/OCI y pruebas de restauración
- [incident-response.md](operations/incident-response.md) — Diagnóstico de fallos, pérdida de acceso y escalamiento

### Plantillas y Gobernanza
- [templates/ssh-config.example](templates/ssh-config.example) — Plantilla de `~/.ssh/config` sin material criptográfico
- [templates/runbook-template.md](templates/runbook-template.md) — Estándar obligatorio para nuevos runbooks
- [templates/access-validation.md](templates/access-validation.md) — Lista de verificación de validación de acceso por operador/dispositivo
- [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) — Plan oficial de implementación de esta documentación
- [CHANGELOG.md](CHANGELOG.md) — Historial de cambios y validaciones
