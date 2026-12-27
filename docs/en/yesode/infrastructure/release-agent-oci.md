# OCI Release Agent — Dedicated VPS (`yesode-release-agent-01`)

- **Title:** `OCI Release Agent — Dedicated VPS (yesode-release-agent-01)`
- **Owner:** `Filipe Nogueira (review: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (historical evidence: 2026-12-22)`
- **Status:** `Draft`
- **Environment:** `OCI Release Agent (yesode-release-agent-01)`
- **Prerequisites:** `Access to OCI console (Bastion YesodeReleaseBastion), authorized ~/.ssh/yesode-release-agent key`
- **Expected output:** `Authenticated shell with hostname yesode-release-agent-01, user ubuntu, architecture x86_64, and doctor: OK`
- **Related ADRs and services:** `YesodeDF/release-agent · YesodeDF/identity`

---

## 1. Historical Inventory

| Field | Historical value |
| :--- | :--- |
| Instance | `yesode-release-agent-01` (`VM.Standard.E2.1.Micro`, 1 GB RAM — confirm in console) |
| OS / Architecture | Ubuntu 22.04.5 LTS Minimal · `x86_64` |
| Bastion / Compartment | `YesodeReleaseBastion` (`yesode-identity-staging` — confirm actual location) |
| Private IP / Port | `10.20.1.85` · TCP `22` (local tunnel: `127.0.0.1:2222`) |
| Linux User / Service | `ubuntu` · service account `yesode-release-agent` |

---

## Steps

### 1. Open tunnel via OCI Bastion (Windows)
> **Where to run:** PowerShell on an authorized desktop/laptop. *(Connection/tunnel only)*

1. Copy **only the public key** to create the session:
   ```powershell
   Get-Content "$HOME\.ssh\yesode-release-agent.pub" | Set-Clipboard
   ```
2. In the console **OCI → Identity & Security → Bastion → `YesodeReleaseBastion` → Sessions → Create session**:
   - Type: **SSH port forwarding session** (`YesodeReleaseAdmin`)
   - Target IP: `10.20.1.85`, Port: `22`, TTL up to 180 minutes, paste public key.
3. Wait for status **Active**, copy the session's SSH command, and open the tunnel in **Terminal 1** (keep it open):
   ```powershell
   ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST
   ```
4. In **Terminal 2**, open the shell (or use `ssh yesode-release` from [templates/ssh-config.example](../templates/ssh-config.example)):
   ```powershell
   ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1
   ```

### 2. Environment and policy check (Read-only)
> **Where to run:** Inside the `yesode-release-agent-01` VPS. *(Read-only)*

```bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
sudo grep -E '^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=' /etc/yesode/release-agent/projects.toml
free -h
df -h /
```

**Expected output (historical 2026-12-22):** `doctor: OK`, socket `active`, timer `disabled`, `use_systemd_run = true`, `enable_controlled_dispatch = false`, `promotion_mode = "dry_run"`.

---

## STOP conditions

- **STOP** if `hostname != yesode-release-agent-01` or `uname -m != x86_64`.
- **Do not** enable `yesode-release-agent.timer` or change `promotion_mode` / `enable_controlled_dispatch` before the sign-off planned for January 2027.
- **Do not** run Release Agent commands on the `yesode-identity-01` VPS or on the Hyper-V VM.

---

## Troubleshooting

- **Expired session:** Create a new Bastion session (do not reuse old OCIDs).
- **Port `2222` in use:** Use another free port in both commands without terminating unknown processes.
- **Timeout:** Check that the session is `Active`, the Bastion allowlist, private IP, and NSG/route.
- **`Permission denied`:** Verify the Bastion session key and the `ubuntu` user key separately.

---

## Recovery / rollback

- When finished, close the shell first (`exit`), then the tunnel (`Ctrl+C`), and revoke the session in the OCI console if it is no longer needed.
