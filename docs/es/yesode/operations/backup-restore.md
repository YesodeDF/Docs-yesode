# Backup y Restauración

- **Title:** `Backup y Restauración`
- **Owner:** `Filipe Nogueira (revisión: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (meta de ensayo periódico)`
- **Status:** `Draft`
- **Environment:** `Producción OCI (yesode-identity-01) · OCI Object Storage (yesode-production-backups)`
- **Prerequisites:** `Acceso autorizado a la VPS yesode-identity-01 y credenciales Restic en /etc/yesode/backup`
- **Expected output:** `Backups cifrados íntegros y restauración validada en base aislada sin afectar producción`
- **Related ADRs and services:** `ADR-010, ADR-011, ADR-014 · Identity · Messaging`

---

## 1. Metas de Continuidad (Sujetas a Validación)

- **SLO:** `99,5%`
- **RPO:** `1 hora` *(exige backups incrementales/WAL archiving además del dump diario)*
- **RTO:** `4 horas`

> **Regla:** No declarar conformidad de backup/restore sin ejecutar una prueba real de restauración en un entorno aislado.

---

## 2. Scripts Oficiales en los Repositorios (No Duplicar)

### Yesode Identity (`YesodeDF/identity`)
- `infrastructure/production/scripts/backup.sh` — Backup lógico de las 3 bases de datos (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`) + roles globales mediante Restic hacia OCI Object Storage.
- `infrastructure/production/scripts/restore.sh` — Restauración controlada y verificación aislada.
- `infrastructure/production/scripts/validate-environment.sh` — Validación de secretos y entorno.
- `infrastructure/production/scripts/migrate.sh` y `provision-infra.sh`.
- Runbook de referencia en el repositorio: `docs/runbooks/backup-and-restore.md`.

### Yesode Messaging (`YesodeDF/messaging`)
- `infrastructure/production/scripts/backup.sh` — `flock` + `pg_dump -F c` + SHA-256 + Restic.
- `infrastructure/production/scripts/restore.sh` — Modo `--verify-only` (estándar seguro en base temporal `yesode_messaging_verify`) y `--confirm-destructive` (con `--env-file`).
- `infrastructure/production/scripts/provision-infra.sh` e `init-roles.sql`.

---

## Steps (Verificación Aislada Segura)

> **Dónde ejecutar:** `yesode-identity-01` (`ssh yesode-prod`).

1. Confirmar host (`yesode-identity-01` / `aarch64`) y verificar el directorio `/var/backups/yesode`.
2. Ejecutar verificación aislada (nunca usar `--confirm-destructive` en rutinas de prueba):
   - En Messaging, ejecutar `restore.sh <backup_dir> --verify-only`.
   - En Identity, seguir `docs/runbooks/backup-and-restore.md` restaurando las 3 bases + roles globales + verificación de `FORCE ROW LEVEL SECURITY` en base/instancia aislada.
3. Registrar fecha, tamaño, duración (RTO medido) y resultado en `CHANGELOG.md` o en el registro de auditoría.

---

## STOP conditions & Recovery

- **DETENTE** inmediatamente si el comando apunta a la base activa de producción sin una ventana de mantenimiento aprobada y `--confirm-destructive` explícito.
- **DETENTE** si el backup no incluye roles globales o no preserva ownership/grants/RLS.
