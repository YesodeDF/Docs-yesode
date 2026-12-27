# Backup and Restore

- **Title:** `Backup and Restore`
- **Owner:** `Filipe Nogueira (review: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (periodic drill target)`
- **Status:** `Draft`
- **Environment:** `OCI Production (yesode-identity-01) · OCI Object Storage (yesode-production-backups)`
- **Prerequisites:** `Authorized access to VPS yesode-identity-01 and Restic credentials in /etc/yesode/backup`
- **Expected output:** `Intact encrypted backups and validated restore into an isolated database without affecting production`
- **Related ADRs and services:** `ADR-010, ADR-011, ADR-014 · Identity · Messaging`

---

## 1. Continuity Targets (Subject to Validation)

- **SLO:** `99.5%`
- **RPO:** `1 hour` *(requires incremental backups/WAL archiving in addition to the daily dump)*
- **RTO:** `4 hours`

> **Rule:** Do not claim backup/restore compliance without performing a real restore test in an isolated environment.

---

## 2. Official Repository Scripts (Do Not Duplicate)

### Yesode Identity (`YesodeDF/identity`)
- `infrastructure/production/scripts/backup.sh` — Logical backup of the 3 databases (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`) + global roles via Restic to OCI Object Storage.
- `infrastructure/production/scripts/restore.sh` — Controlled restore and isolated verification.
- `infrastructure/production/scripts/validate-environment.sh` — Secrets and environment validation.
- `infrastructure/production/scripts/migrate.sh` and `provision-infra.sh`.
- Reference runbook in the repository: `docs/runbooks/backup-and-restore.md`.

### Yesode Messaging (`YesodeDF/messaging`)
- `infrastructure/production/scripts/backup.sh` — `flock` + `pg_dump -F c` + SHA-256 + Restic.
- `infrastructure/production/scripts/restore.sh` — `--verify-only` mode (safe default into temporary database `yesode_messaging_verify`) and `--confirm-destructive` (with `--env-file`).
- `infrastructure/production/scripts/provision-infra.sh` and `init-roles.sql`.

---

## Steps (Safe Isolated Verification)

> **Where to run:** `yesode-identity-01` (`ssh yesode-prod`).

1. Confirm the host (`yesode-identity-01` / `aarch64`) and check the `/var/backups/yesode` directory.
2. Run isolated verification (never use `--confirm-destructive` in a routine test):
   - For Messaging, run `restore.sh <backup_dir> --verify-only`.
   - For Identity, follow `docs/runbooks/backup-and-restore.md` restoring the 3 databases + global roles + `FORCE ROW LEVEL SECURITY` check in an isolated database/instance.
3. Record date, size, duration (measured RTO), and result in `CHANGELOG.md` or the audit log.

---

## STOP conditions & Recovery

- **STOP** immediately if the command targets the active production database without an approved maintenance window and explicit `--confirm-destructive`.
- **STOP** if the backup omits global roles or fails to preserve ownership/grants/RLS.
