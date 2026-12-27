# Proceso de Release, Validación y Rollback

- **Title:** `Proceso de Release, Validación y Rollback`
- **Owner:** `Filipe Nogueira (revisión: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `VM Local (yesode-ci-local-01) · Release Agent (yesode-release-agent-01) · Producción OCI (yesode-identity-01)`
- **Prerequisites:** `PR revisado y aprobado en main; acceso a los entornos autorizados`
- **Expected output:** `Release ARM64 firmada, verificada y desplegada con ruta de rollback preservada`
- **Related ADRs and services:** `ADR-014 · YesodeDF/identity · YesodeDF/messaging · YesodeDF/release-agent`

---

## 1. Guarda Obligatoria de Entorno

Antes de cualquier script de build, migración o despliegue, validar el host objetivo:

```bash
# Producción OCI:
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }

# Release Agent OCI:
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }

# CI Local Hyper-V:
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
```

---

## 2. Flujo Provisional Manual ARM64 (Hasta Enero/2027)

1. Desarrollar y ejecutar pruebas en la máquina local / VM CI (`yesode-ci-local-01`).
2. Construir imágenes `linux/arm64`, generar SBOMs CycloneDX, ejecutar Trivy (`HIGH,CRITICAL`), firmar con Cosign y generar `release.env` con digests inmutables (`infrastructure/production/scripts/manual-arm64-release.sh` en los repositorios `Identity` y `Messaging`).
   - **Nunca** almacenar la clave privada de Cosign en la VPS de producción ni en el repositorio Git.
3. Aprobar la promoción manual por un administrador autorizado.
4. Transferir `cosign.pub` y `release.env` a `yesode-prod` mediante `scp` autenticado, validando hashes antes y después:
   ```powershell
   scp "filipe@<IP_VM>:~/ARTEFACTO_VALIDADO" .
   scp ".\ARTEFACTO_VALIDADO" yesode-prod:~/
   ```
5. En la VPS de producción (`yesode-identity-01`), ejecutar backup previo, verificar release, migrar y levantar contenedores:
   - **Identity:** `verify-release.sh` → `BOOTSTRAP_INTERNAL_CLIENTS=true ./scripts/migrate.sh` → `./scripts/deploy.sh`
   - **Messaging:** `verify-release.sh` → `./scripts/deploy.sh`
6. Confirmar health checks (`/health/ready`) y flujos de extremo a extremo.

---

## 3. Flujo Futuro vía Release Agent (Enero/2027+)

- Merge en `main` (con PR aprobado por revisor independiente y CI verde) → `discover` → validación aislada en `yesode-release-agent-01` (incluyendo pruebas reales OCI HSM y recibos criptográficos) → promoción controlada únicamente tras aprobación explícita.
- No modificar `promotion_mode = "dry_run"` ni `enable_controlled_dispatch = false` antes de concluir la homologación.

---

## STOP conditions & Recovery / rollback

- **STOP:** Fallo en Trivy, firma Cosign ausente/inválida, digest no coincidente o fallo en `migrate.sh`.
- **Rollback seguro:** Mantener el `release.env` anterior guardado como `release.env.prev` en `/opt/yesode/releases/<servicio>/`. Para revertir, restaurar `release.env.prev` y volver a ejecutar `deploy.sh` (las migraciones siguen `ADR-014` aditivo; confirmar compatibilidad de esquema antes de revertir).
