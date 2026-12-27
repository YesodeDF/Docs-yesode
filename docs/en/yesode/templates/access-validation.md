# Access Validation Checklist — Operator / Device

- **Operator:** `<Name>` (`<linux_user>`)
- **Device:** `<Desktop / Laptop>`
- **Date (UTC):** `YYYY-MM-DD`
- **Authorizing reviewer:** `<Other administrator>`

---

## 1. Local Workstation and Key
- [ ] OpenSSH Client and `cloudflared` installed and up to date.
- [ ] Dedicated Ed25519 key created for this device (no private key copied from another host/person).
- [ ] Strong passphrase set on the private key.
- [ ] Only the public key (`.pub`) shared over an authenticated channel.
- [ ] Public fingerprint verified by the responsible administrator: `<SHA256:...>` *(never record private keys)*.

## 2. OCI Production Access (`yesode-identity-01`)
- [ ] Cloudflare Access + MFA policy validated for the operator's corporate email.
- [ ] Host fingerprint (`ssh_host_ed25519_key.pub`) verified via a second trusted source.
- [ ] `ssh yesode-prod` connected and returned `yesode-identity-01` / `aarch64`.
- [ ] `sudo` permissions tested within authorized scope.

## 3. OCI Release Agent Access (`yesode-release-agent-01`)
- [ ] Access to compartment/Bastion `YesodeReleaseBastion` confirmed in the OCI console.
- [ ] Port-forwarding session created successfully and tunnel connected on local port `2222`.
- [ ] `hostname` = `yesode-release-agent-01` and `uname -m` = `x86_64` confirmed.

## 4. Local Hyper-V VM Access (`yesode-ci-local-01`) *(when applicable)*
- [ ] Dedicated CI key registered (separate from the production key).
- [ ] `ssh yesode-ci` or `vmconnect.exe` validated, returning `yesode-ci-local-01` / `x86_64`.
