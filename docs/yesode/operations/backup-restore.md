# Backup e Restauração

- **Title:** `Backup e Restauração`
- **Owner:** `Filipe Nogueira (revisão: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (meta de ensaio periódico)`
- **Status:** `Draft`
- **Environment:** `Produção OCI (yesode-identity-01) · OCI Object Storage (yesode-production-backups)`
- **Prerequisites:** `Acesso autorizado à VPS yesode-identity-01 e credenciais Restic em /etc/yesode/backup`
- **Expected output:** `Backups criptografados íntegros e restauração validada em banco isolado sem afetar produção`
- **Related ADRs and services:** `ADR-010, ADR-011, ADR-014 · Identity · Messaging`

---

## 1. Metas de Continuidade (Sujeitas a Validação)

- **SLO:** `99,5%`
- **RPO:** `1 hora` *(exige backups incrementais/WAL archiving além do dump diário)*
- **RTO:** `4 horas`

> **Regra:** Não declarar conformidade de backup/restore sem executar teste real de restauração em ambiente isolado.

---

## 2. Scripts Oficiais nos Repositórios (Não Duplicar)

### Yesode Identity (`YesodeDF/identity`)
- `infrastructure/production/scripts/backup.sh` — Backup lógico dos 3 bancos (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`) + roles globais via Restic para OCI Object Storage.
- `infrastructure/production/scripts/restore.sh` — Restauração controlada e verificação isolada.
- `infrastructure/production/scripts/validate-environment.sh` — Validação de segredos e ambiente.
- `infrastructure/production/scripts/migrate.sh` e `provision-infra.sh`.
- Runbook de referência no repositório: `docs/runbooks/backup-and-restore.md`.

### Yesode Messaging (`YesodeDF/messaging`)
- `infrastructure/production/scripts/backup.sh` — `flock` + `pg_dump -F c` + SHA-256 + Restic.
- `infrastructure/production/scripts/restore.sh` — Modo `--verify-only` (padrão seguro em banco temporário `yesode_messaging_verify`) e `--confirm-destructive` (com `--env-file`).
- `infrastructure/production/scripts/provision-infra.sh` e `init-roles.sql`.

---

## Steps (Verificação Isolada Segura)

> **Onde executar:** `yesode-identity-01` (`ssh yesode-prod`).

1. Confirmar host (`yesode-identity-01` / `aarch64`) e verificar diretório `/var/backups/yesode`.
2. Executar verificação isolada (nunca usar `--confirm-destructive` em rotina de teste):
   - No Messaging, rodar `restore.sh <backup_dir> --verify-only`.
   - No Identity, seguir `docs/runbooks/backup-and-restore.md` restaurando os 3 bancos + roles globais + conferência de `FORCE ROW LEVEL SECURITY` em banco/instância isolada.
3. Registrar data, tamanho, duração (RTO medido) e resultado no `CHANGELOG.md` ou registro de auditoria.

---

## STOP conditions & Recovery

- **PARE** imediatamente se o comando apontar para o banco ativo de produção sem janela de manutenção aprovada e `--confirm-destructive` explícito.
- **PARE** se o backup não incluir roles globais ou não preservar ownership/grants/RLS.
