# Access Management, Onboarding, and Fingerprints

- **Title:** `Access Management, Onboarding, and Fingerprints`
- **Owner:** `Filipe Nogueira (review: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `All hosts (OCI Production, OCI Release Agent, Local VM)`
- **Prerequisites:** `Active administrative session of an authorized operator`
- **Expected output:** `Operator/device with nominal access, dedicated key, validated MFA, and recorded fingerprint`
- **Related ADRs and services:** `templates/ssh-config.example · templates/access-validation.md`

---

## 1. Mandatory Principles

- Individual nominal accounts (`filipe`, `davi`); never share users or private keys across people or devices.
- Mandatory MFA in Cloudflare Access for `ssh-identity.yesode.com`.
- Never use `StrictHostKeyChecking=no`, never wipe `known_hosts` indiscriminately, and never record private keys, passwords, or tokens in Markdown, Git, or chats.

---

## Steps

### 1. Onboard a new device (Local workstation)
> **Where to run:** Operator's new workstation. *(Modifies local state)*

1. Generate an Ed25519 key unique to the device with a strong passphrase:
   ```powershell
   ssh-keygen -t ed25519 -C "<operator>-yesode-<device>" -f "$env:USERPROFILE\.ssh\yesode-identity-<device>"
   ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-<device>.pub"
   ```
2. Send **only the `.pub` file** over an authenticated internal channel to the administrator registering the key, and confirm the fingerprint verbally or via a second channel.

### 2. Authorize the public key on the server
> **Where to run:** Target host (e.g., `yesode-identity-01`) via an already-authenticated session. *(Modifies host state)*

1. Take a restricted backup of `authorized_keys` before editing.
2. Append **only the new `.pub` line** without overwriting existing keys.
3. Ensure permissions: `~/.ssh` directory `0700` and `~/.ssh/authorized_keys` `0600`, owned by the correct user.
4. **Keep the current session open** and test logging in from a **second session** before disconnecting.
5. Complete [templates/access-validation.md](../templates/access-validation.md), recording date, operator, device, and public fingerprint.

### 3. Verify host fingerprint
> **Where to run:** Target host (via an already-trusted session, OCI console, or VMConnect). *(Read-only)*

```bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

### 4. Revocation for lost or replaced device
1. Revoke the active session in **Cloudflare Zero Trust Access**.
2. Remove **only the compromised public key line** from `authorized_keys` (leaving all other keys intact).
3. Review authentication logs (`/var/log/auth.log`) and rotate any secrets potentially accessible from the device.

---

## STOP conditions & Recovery

- **STOP** if the second connection test fails — do not close the old session.
- If both administrators lose access to Cloudflare Access, recover via the **authorized OCI console** (never by opening public port 22).
