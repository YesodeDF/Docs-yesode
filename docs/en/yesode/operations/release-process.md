# Release, Validation, and Rollback Process

- **Title:** `Release, Validation, and Rollback Process`
- **Owner:** `Filipe Nogueira (review: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Local VM (yesode-ci-local-01) · Release Agent (yesode-release-agent-01) · OCI Production (yesode-identity-01)`
- **Prerequisites:** `Reviewed and approved PR merged to main; access to authorized environments`
- **Expected output:** `Signed, verified ARM64 release deployed with a preserved rollback path`
- **Related ADRs and services:** `ADR-014 · YesodeDF/identity · YesodeDF/messaging · YesodeDF/release-agent`

---

## 1. Mandatory Environment Guard

Before running any build, migration, or deployment script, validate the target host:

```bash
# OCI Production:
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }

# OCI Release Agent:
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }

# Local CI Hyper-V:
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
```

---

## 2. Interim Manual ARM64 Workflow (Through January 2027)

1. Develop and run tests on the local machine / CI VM (`yesode-ci-local-01`).
2. Build `linux/arm64` images, generate CycloneDX SBOMs, run Trivy (`HIGH,CRITICAL`), sign with Cosign, and generate `release.env` with immutable digests (`infrastructure/production/scripts/manual-arm64-release.sh` in the `Identity` and `Messaging` repositories).
   - **Never** store the Cosign private key on the production VPS or in the Git repository.
3. Approve manual promotion by an authorized administrator.
4. Transfer `cosign.pub` and `release.env` to `yesode-prod` via authenticated `scp`, verifying hashes before and after:
   ```powershell
   scp "filipe@<VM_IP>:~/VALIDATED_ARTIFACT" .
   scp ".\VALIDATED_ARTIFACT" yesode-prod:~/
   ```
5. On the production VPS (`yesode-identity-01`), take a pre-deploy backup, verify the release, migrate, and bring up containers:
   - **Identity:** `verify-release.sh` → `BOOTSTRAP_INTERNAL_CLIENTS=true ./scripts/migrate.sh` → `./scripts/deploy.sh`
   - **Messaging:** `verify-release.sh` → `./scripts/deploy.sh`
6. Confirm health checks (`/health/ready`) and end-to-end flows.

---

## 3. Future Workflow via Release Agent (January 2027+)

- Merge to `main` (with PR approved by an independent reviewer and green CI) → `discover` → isolated validation on `yesode-release-agent-01` (including real OCI HSM tests and cryptographic receipts) → controlled promotion only after explicit approval.
- Do not change `promotion_mode = "dry_run"` or `enable_controlled_dispatch = false` before sign-off is complete.

---

## STOP conditions & Recovery / rollback

- **STOP:** Trivy failure, missing/invalid Cosign signature, digest mismatch, or `migrate.sh` failure.
- **Safe rollback:** Keep the previous `release.env` saved as `release.env.prev` in `/opt/yesode/releases/<service>/`. To roll back, restore `release.env.prev` and re-run `deploy.sh` (migrations follow additive `ADR-014`; confirm schema compatibility before reverting).
