# <Runbook Title>

- **Title:** `<Runbook Title>`
- **Owner:** `<Owner>`
- **Last validated (UTC):** `YYYY-MM-DD HH:MM UTC` *(or `Pending`)*
- **Status:** `Draft` | `Validated` | `Needs review`
- **Environment:** `Desktop` | `Local VM (yesode-ci-local-01)` | `OCI Production (yesode-identity-01)` | `OCI Release Agent (yesode-release-agent-01)`
- **Prerequisites:** `<Required access, permissions, tools>`
- **Expected output:** `<Expected output confirming success>`
- **Related ADRs and services:** `<Related ADRs, scripts, and services>`

---

## Steps

### 1. Environment identification (Read-only)
```bash
hostname && whoami && uname -m
```

### 2. Operational steps
> Clearly indicate where each command runs and whether it is **read-only** or **modifies state**.

---

## STOP conditions

- Hostname or architecture (`uname -m`) differs from the target environment.
- Missing independent fingerprint verification when required.

---

## Troubleshooting

- `<Symptom>` → `<Safe action>`

---

## Recovery / rollback

- `<Safe rollback procedure without weakening controls>`
