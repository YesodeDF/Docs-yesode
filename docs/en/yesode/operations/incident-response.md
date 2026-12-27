# Incident Response and Loss of Access

- **Title:** `Incident Response and Loss of Access`
- **Owner:** `Filipe Nogueira · Davi Ribeiro`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Desktop, Cloudflare Access, OCI, Hyper-V`
- **Prerequisites:** `Access to the other administrator or the authorized OCI console`
- **Expected output:** `Safe diagnosis without exposing credentials and controlled restoration of access/service`
- **Related ADRs and services:** `access-management.md · network.md · backup-restore.md`

---

## 1. Symptom and Safe Action Matrix

| Symptom | Safe Action |
| :--- | :--- |
| `ssh: Could not resolve hostname yesode-prod` | Check `~/.ssh/config` and run `ssh -G yesode-prod`. |
| `cloudflared` not found | Install/check `PATH` and reopen PowerShell. |
| Cloudflare Access/MFA failure or expired token | Check system clock (`Get-Date` / `Get-Service W32Time`) — clock skew breaks tokens/certificates; re-authenticate. |
| `Permission denied (publickey)` | Check `User`, `IdentityFile`, `.ssh` permissions (`0700`/`0600`), and that the `.pub` key is registered on the server. |
| `REMOTE HOST IDENTIFICATION HAS CHANGED` warning | **STOP.** Compare `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` via a trusted channel before updating `known_hosts`. |
| Timeout on local Hyper-V VM | Verify the VM is running, current IP via `Get-VMNetworkAdapter`, and active switch; use `vmconnect.exe localhost yesode-ci-local-01`. |
| No internet inside Hyper-V VM | Check route/DNS inside the VM without touching OCI. |
| GitHub Actions runner offline | Check `systemctl status actions.runner.*` and whether the pause is intentional. |
| `permission denied` on Docker | Check user/group `docker` and `sudo` policy; **never** run `chmod 777` on the socket. |
| Disk full | Inventory disk usage while preserving volumes/backups before cleaning up. |

---

## 2. Quick Diagnostics on Windows (Without Exposing Secrets)

```powershell
Get-Date
Get-Service W32Time
Resolve-DnsName ssh-identity.yesode.com
ssh -v yesode-prod
```
*(Review any `-v` output before sharing — never post tokens, session URLs, or keys.)*

---

## 3. Escalation for Total Loss of Access

1. **Single operator loses access:** Contact the second administrator (`Filipe` ↔ `Davi`) to validate/register a new public key following [access-management.md](access-management.md).
2. **Cloudflare Access outage / both operators locked out:** Use formal recovery via the **authorized OCI console** (serial console/authorized bastion).
3. **Prohibited:** Opening public port 22 to the Internet, enabling password authentication, or disabling MFA in production.
