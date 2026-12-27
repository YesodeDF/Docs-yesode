# Processo de Release, Validação e Rollback

- **Title:** `Processo de Release, Validação e Rollback`
- **Owner:** `Filipe Nogueira (revisão: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `VM Local (yesode-ci-local-01) · Release Agent (yesode-release-agent-01) · Produção OCI (yesode-identity-01)`
- **Prerequisites:** `PR revisado e aprovado na main; acesso aos ambientes autorizados`
- **Expected output:** `Release ARM64 assinada, verificada e implantada com caminho de rollback preservado`
- **Related ADRs and services:** `ADR-014 · YesodeDF/identity · YesodeDF/messaging · YesodeDF/release-agent`

---

## 1. Guarda Obrigatória de Ambiente

Antes de qualquer script de build, migração ou deploy, validar o host alvo:

```bash
# Produção OCI:
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }

# Release Agent OCI:
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }

# CI Local Hyper-V:
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
```

---

## 2. Fluxo Provisório Manual ARM64 (Até Janeiro/2027)

1. Desenvolver e executar testes na máquina local / VM CI (`yesode-ci-local-01`).
2. Construir imagens `linux/arm64`, gerar SBOMs CycloneDX, rodar Trivy (`HIGH,CRITICAL`), assinar com Cosign e gerar `release.env` com digests imutáveis (`infrastructure/production/scripts/manual-arm64-release.sh` nos repositórios `Identity` e `Messaging`).
   - **Nunca** armazenar a chave privada do Cosign na VPS de produção ou no repositório Git.
3. Aprovar promoção manual por administrador autorizado.
4. Transferir `cosign.pub` e `release.env` para `yesode-prod` via `scp` autenticado, validando hashes antes e depois:
   ```powershell
   scp "filipe@<IP_VM>:~/ARTEFATO_VALIDADO" .
   scp ".\ARTEFATO_VALIDADO" yesode-prod:~/
   ```
5. Na VPS de produção (`yesode-identity-01`), executar backup prévio, verificar release, migrar e subir containers:
   - **Identity:** `verify-release.sh` → `BOOTSTRAP_INTERNAL_CLIENTS=true ./scripts/migrate.sh` → `./scripts/deploy.sh`
   - **Messaging:** `verify-release.sh` → `./scripts/deploy.sh`
6. Confirmar health checks (`/health/ready`) e fluxos ponta a ponta.

---

## 3. Fluxo Futuro via Release Agent (Janeiro/2027+)

- Merge na `main` (com PR aprovado por revisor independente e CI verde) → `discover` → validação isolada em `yesode-release-agent-01` (incluindo testes reais OCI HSM e recibos criptográficos) → promoção controlada apenas após aprovação explícita.
- Não alterar `promotion_mode = "dry_run"` nem `enable_controlled_dispatch = false` antes da conclusão da homologação.

---

## STOP conditions & Recovery / rollback

- **STOP:** Falha no Trivy, assinatura Cosign ausente/inválida, digest não correspondente ou falha no `migrate.sh`.
- **Rollback seguro:** Manter o `release.env` anterior salvo como `release.env.prev` em `/opt/yesode/releases/<servico>/`. Para reverter, restaurar `release.env.prev` e reexecutar `deploy.sh` (migrations seguem `ADR-014` aditivo; confirmar compatibilidade de schema antes de reverter).
