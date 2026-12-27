# OCI Production — Main VPS (`yesode-identity-01`)

- **Title:** `OCI Production — Main VPS (yesode-identity-01)`
- **Owner:** `Filipe Nogueira (review: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (historical evidence: 2026-12-24 02:34 UTC)`
- **Status:** `Draft`
- **Environment:** `OCI Production (yesode-identity-01)`
- **Prerequisites:** `OpenSSH Client, cloudflared, authorized personal Ed25519 key, and Cloudflare Access MFA`
- **Expected output:** `Authenticated shell with hostname yesode-identity-01, user filipe (or davi), and architecture aarch64`
- **Related ADRs and services:** `ADR-003, ADR-006, ADR-011 · Identity, Shield, Messaging Phase 1`

---

## Steps

### 1. Quick access (Pre-configured workstation — Desktop/Laptop)
> **Where to run:** Local PowerShell, Linux, or macOS. *(Connection only)*

```bash
ssh yesode-prod
```

Complete authentication + MFA in the browser opened by Cloudflare Access and unlock the SSH key with your passphrase.

### 2. Mandatory host identity check
> **Where to run:** Inside the VPS (`yesode-identity-01`). *(Read-only)*

```bash
hostname
whoami
uname -m
```

**Expected output:**
```text
yesode-identity-01
filipe
aarch64
```
*(For Davi, `whoami` should return `davi` once his key and policy are validated.)*

### 3. Set up a new Windows machine (First time)
> **Where to run:** PowerShell on the new Windows machine. *(Modifies local user configuration)*

1. Verify clients:
   ```powershell
   Get-Command ssh -ErrorAction SilentlyContinue
   Get-Command cloudflared -ErrorAction SilentlyContinue
   ```
2. If OpenSSH Client is missing (elevated PowerShell):
   ```powershell
   Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
   ```
3. If `cloudflared` is missing:
   ```powershell
   winget install --id Cloudflare.cloudflared -e
   ```
   Reopen PowerShell and verify `ssh -V` and `cloudflared --version`.
4. Generate a **new Ed25519 key unique to this device** (without overwriting existing keys):
   ```powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\.ssh" | Out-Null
   ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\.ssh\yesode-identity-notebook"
   ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-notebook.pub"
   ```
   Share **only the `.pub` file** over an authenticated channel and confirm the fingerprint with the administrator registering the key.
5. Add to `"$env:USERPROFILE\.ssh\config"` (see [templates/ssh-config.example](../templates/ssh-config.example)):
   ```ssh-config
   Host yesode-prod
       HostName ssh-identity.yesode.com
       User filipe
       IdentityFile ~/.ssh/yesode-identity-notebook
       IdentitiesOnly yes
       ProxyCommand cloudflared access ssh --hostname %h
       ServerAliveInterval 30
       ServerAliveCountMax 3
   ```
6. Validate configuration and connect:
   ```powershell
   ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
   Resolve-DnsName ssh-identity.yesode.com
   ssh yesode-prod
   ```

### 4. Read-only diagnostics on the VPS
> **Where to run:** Inside the VPS (`yesode-identity-01`). *(Read-only)*

```bash
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
sudo ss -lnt
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -S DOCKER-USER
```

---

## STOP conditions

- **STOP** if `hostname != yesode-identity-01` or `uname -m != aarch64`.
- **STOP** if you see `REMOTE HOST IDENTIFICATION HAS CHANGED` — verify `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` via a trusted channel.
- **STOP** before running scripts if the active release in `/opt/yesode/releases/identity` has not been confirmed.

---

## Troubleshooting

- `cloudflared` not found in `ProxyCommand`: check `PATH` or use the full path in quotes.
- Token/Access failure: sync the system clock (`Get-Date` / `Get-Service W32Time`) and re-authenticate with Cloudflare Access.
- `Permission denied (publickey)`: verify `User`, `IdentityFile`, and that the `.pub` key is registered in `authorized_keys`.

---

## Recovery / rollback

- Never open public port 22, enable passwords, or disable MFA to work around a failure.
- In case of total loss of access via Cloudflare Access, initiate formal recovery via the OCI console using an authorized account.
- See [../operations/access-management.md](../operations/access-management.md) and [../operations/incident-response.md](../operations/incident-response.md).
