# Yesode — Internal Documentation Implementation Plan

**Version:** 1.2 — full access and local VM creation  
**Date:** 2026-12-26  
**Classification:** Internal / Restricted — engineering and operations  
**Scope:** `docs/yesode/`  
**Proposed owners:** Filipe (engineering/infrastructure), Davi (review and continuity)  
**Status:** technical proposal; access commands recovered from history, with no new host connections performed in this revision.

## 1. Objective

Create an official, versioned source of truth for operating Yesode's infrastructure without relying on ChatGPT conversation history, configurations that exist only on one founder's desktop, or instructions scattered across repositories.

In the first deliverable, an authorized administrator must be able to:

- Configure SSH on a new computer and access the main VPS with Cloudflare Access, MFA, and a personal key.
- Connect to the dedicated Release Agent VPS via OCI Bastion.
- Find the current IP of the local build/contingency VM and connect via SSH or the Hyper-V console.
- Identify the correct environment before running commands.
- Check host and runner health without modifying production.
- Troubleshoot common failures and contact the other administrator in case of loss of access.

The documentation must not contain private keys, passwords, tokens, Access cookies, secret values, or sensitive configuration dumps. The raw `yesode.md` history is a private research source, not material to be published in the repository.

## 2. Initial Operational Inventory

Data observed in the history through 2026-12-24. Reconfirm before marking any page as validated.

| Attribute | OCI Production | OCI Release Agent | Local Build/CI |
|---|---|---|---|
| Name | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |
| Platform | Oracle Cloud | Oracle Cloud | Hyper-V on Filipe's Windows desktop |
| Observed OS | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |
| Architecture | aarch64 / linux/arm64 | x86_64 / linux/amd64 | x86_64 / linux/amd64 |
| Administration | Cloudflare Access + Tunnel + SSH | OCI Bastion, SSH port forwarding | LAN SSH / VMConnect |
| Address | `ssh-identity.yesode.com` | Historical private IPv4: `10.20.1.85` | DHCP; last IPv4: `192.168.15.19` |
| SSH Alias | `yesode-prod` | `yesode-release` (proposed; requires active tunnel) | `yesode-ci` (proposed) |
| Operator | `filipe`; Davi pending validation | `ubuntu` (historically validated) | `filipe` |
| Service | Identity and approved production services | `yesode-release-agent` | `yesode-runner` |
| Role | Runtime and service deployment | Release orchestration and validation; future centralized CI/CD | Build, testing, development, and contingency |
| Last relevant evidence | Login 24/12, 02:34 UTC | Login and doctor OK, 22/12 | Login 24/12, 02:47 UTC |

**These are three distinct machines.** The local VM does not host the official Release Agent instance. It was created as an alternative to run builds and jobs when GitHub Actions minutes became unavailable. The second OCI VPS was created for the Release Agent and should remain dedicated to the release pipeline.

### 2.1. Current and Target Topology

```mermaid
flowchart LR
    A["Administrator"]
    CF["Cloudflare Access + Tunnel"]
    B["OCI Bastion"]
    P["OCI: yesode-identity-01"]
    R["OCI: yesode-release-agent-01"]
    W["Desktop / Hyper-V"]
    V["yesode-ci-local-01"]
    GH["GitHub"]
    O["OCI Object Storage / GHCR"]
    A -->|"ssh yesode-prod"| CF --> P
    A -->|"Temporary SSH session"| B --> R
    W -->|"VMConnect / LAN SSH"| V
    GH -->|"Existing CI and manifests"| O
    V -.->|"Local build / contingency"| O
    O -->|"Candidate artifacts"| R
    GH -.->|"Goal: merge triggers flow directly"| R
    R -.->|"Verified and approved promotion"| P
```

The goal is to centralize CI/CD on the Release Agent, detect GitHub changes directly, and eliminate the mandatory dependency on the desktop and hosted runner minutes. In the model recorded in history, the agent validates candidates produced by CI, including OCI transport and independent verifications. Evolving to full builds and deployment directly from merge is future work, not an already certified capability.

**Schedule decision:** preserve the dedicated VPS through January 2027; continue development and local validation until then. Automated promotion depends on security controls, testing, and capacity.

## 3. Proposed Structure

Keep filenames, paths, identifiers, and technical examples in English. Operational text in Portuguese, direct and sequential. Reference existing ADRs and runbooks instead of duplicating per-product rules.

```text
docs/
├── adr/                              # preserve existing ADRs
├── runbooks/                         # preserve product runbooks
└── yesode/
    ├── README.md                     # index and quick access
    ├── IMPLEMENTATION-PLAN.md        # this plan
    ├── infrastructure/
    │   ├── overview.md               # inventory and topology
    │   ├── production-oci.md         # main VPS and SSH
    │   ├── release-agent-oci.md      # dedicated VPS, Bastion, and service
    │   ├── local-ci-hyperv.md        # local VM, SSH, and VMConnect
    │   └── network.md                # DNS, Access, switches, and exposure limits
    ├── operations/
    │   ├── access-management.md      # onboarding, revocation, fingerprints
    │   ├── health-checks.md          # read-only diagnostics
    │   ├── release-process.md        # build, verification, approval, and rollback
    │   ├── backup-restore.md         # reference to scripts + restore tests
    │   └── incident-response.md      # loss of access and escalation
    ├── templates/
    │   ├── ssh-config.example        # no cryptographic material
    │   ├── runbook-template.md
    │   └── access-validation.md
    └── CHANGELOG.md
```

Recommended destination: the private repository chosen as the official source for shared infrastructure. If the first deliverable lives in the Identity repository, keep this tree independent of the Identity domain and reference the Release Agent repository. Do not create divergent copies in each product. The current file is an implementation plan, not the full tree already applied.

## 4. Initial Runbook — Main VPS (OCI)

Future destination: `infrastructure/production-oci.md`.

### 4.1. Quick access from a pre-configured workstation

**Windows PowerShell, Linux, or macOS:**

```bash
ssh yesode-prod
```

When prompted, complete authentication and MFA in the browser opened by Cloudflare Access. Then unlock your local SSH key with its passphrase.

**Inside the VPS:**

```bash
hostname
whoami
uname -m
```

Expected:

```text
yesode-identity-01
filipe
aarch64
```

For Davi, the username will be `davi`, once his key and access policy are validated.

**STOP** if the hostname or architecture differs. Do not run deploys, migrations, disk cleanups, or administrative commands before identifying the environment.

### 4.2. Set up a new Windows machine

1. Open PowerShell.
2. Check installed clients:

```powershell
Get-Command ssh -ErrorAction SilentlyContinue
Get-Command cloudflared -ErrorAction SilentlyContinue
```

3. If the OpenSSH Client is missing, install it via the Windows optional feature (elevated PowerShell):

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
```

4. If `cloudflared` is missing:

```powershell
winget install --id Cloudflare.cloudflared -e
```

Reopen PowerShell and verify `ssh -V` and `cloudflared --version`.

5. Create the SSH folder if needed, and list only the key filenames:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.ssh" | Out-Null
Get-ChildItem "$env:USERPROFILE\.ssh" -Force |
  Select-Object Name, Length, LastWriteTime
```

6. On the original desktop, the validated key was `~/.ssh/yesode-identity`. If it exists and matches the already-authorized key, it can be used on that device. **On a new computer, prefer a new individual key**, without overwriting existing keys.

```powershell
ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\.ssh\yesode-identity-notebook"
ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-notebook.pub"
```

Set a unique passphrase. Share only the `.pub` file over an authenticated internal channel and confirm the fingerprint with the administrator who will register it. Never copy the other founder's private key or expose its passphrase.

7. Edit the extensionless `config` file, preserving all other hosts:

```powershell
notepad "$env:USERPROFILE\.ssh\config"
```

Original configuration recovered from history:

```ssh-config
Host yesode-prod
    HostName ssh-identity.yesode.com
    User filipe
    IdentityFile ~/.ssh/yesode-identity
    IdentitiesOnly yes
    ProxyCommand cloudflared access ssh --hostname %h
    ServerAliveInterval 30
    ServerAliveCountMax 3
```

On the laptop with the new key, replace only `IdentityFile` with `~/.ssh/yesode-identity-notebook`. For Davi, use `User davi` and the path to his personal key. Keep the alias and all other parameters. If the executable cannot be found, use the full path to `cloudflared`, quoting it if it contains spaces.

8. Verify the effective configuration and connect:

```powershell
ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
Resolve-DnsName ssh-identity.yesode.com
ssh yesode-prod
```

Configuring access on Linux/macOS is equivalent using `~/.ssh/config`; install `cloudflared` from official channels and adjust the executable path if needed.

### 4.3. Authorize a new key (existing operator)

Only an authorized administrator with a working session may register a **public key** in the target user's `authorized_keys`. Verify authorization and fingerprint via an independent channel; never paste content from an unknown source.

- Validate the identity of the person and device.
- Take a restricted backup of `authorized_keys` before editing.
- Append only the agreed public key line, without replacing existing keys.
- Ensure user ownership and restricted permissions: `.ssh` directory `0700`, `authorized_keys` file `0600`.
- Keep the old administrative session open; test a second session with the new key.
- Validate access and record date, operator, device, and public fingerprint. Never record the private key.
- Revoke only the lost/compromised key, not all keys for an account.

If nobody has working access, follow the formal recovery procedure via the OCI console with an authorized account. Do not open public SSH, enable passwords in production, or disable MFA to work around the problem.

### 4.4. Verify host fingerprint

On first connection or whenever a key-change warning appears, compare the fingerprint presented by the client with a trusted source (OCI console or previously connected administrator):

```bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

If it does not match, abort access. Do not use `StrictHostKeyChecking=no` or delete `known_hosts` indiscriminately. In the event of a legitimate reinstall, record the change and update only that host's entry after independent validation.

### 4.5. Read-only production diagnostics

```bash
hostname
whoami
uname -m
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
sudo ss -lnt
```

If needed, inspect the effective configuration (excluding secret files):

```bash
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -S DOCKER-USER
```

Historical expectation: root SSH denied, password denied, key-based authentication, `MaxAuthTries 4`, `VERBOSE` logging; IPv6 firewall and Docker controls configured. Confirm without altering the host. The Cloudflare policy and OCI rules also need to be reviewed separately; do not infer absence of exposure from the commands above alone.

### 4.6. Historical operational directories

| Path | Purpose |
|---|---|
| `/opt/yesode/infrastructure` | Infrastructure and compose |
| `/opt/yesode/releases/identity` | Release artifacts and manifests |
| `/opt/yesode/scripts` | Operational scripts |
| `/opt/yesode/services/identity` | Service definitions and files |
| `/etc/yesode/identity` | Production configuration |
| `/etc/yesode/secrets` | Runtime secrets; restricted access |
| `/etc/yesode/backup` | Backup configuration |
| `/var/lib/yesode/identity` | Persistent data |
| `/var/backups/yesode` | Local backups and evidence |

Specific compose/release paths varied during tests and manual deployments. Do not pick a version by directory date; validate the active release and approved version before using scripts.

## 5. Initial Runbook — Local Build and Contingency VM (Hyper-V)

Future destination: `infrastructure/local-ci-hyperv.md`.

### 5.0. Create the VM from scratch — step by step

**Only for a new VM.** If the VM or VHDX already exists, do not overwrite; follow 5.1. All Windows commands in this section run on the desktop/laptop hosting Hyper-V, in elevated PowerShell. They do not affect OCI.

#### Step 1 — Enable Hyper-V

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent, TotalPhysicalMemory
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfLogicalProcessors
Get-Volume -DriveLetter D
~~~

If disabled, run:

~~~powershell
Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
~~~

Save your work and reboot when prompted. Afterward:

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent
Get-Service vmms, vmcompute, hns
Get-VMSwitch
~~~

Expected: `Enabled`, `HypervisorPresent True`. If there is no `D:` drive, choose another volume with sufficient space and adjust the base variable. Verify Windows edition support and virtualization in firmware.

#### Step 2 — ISO and folders

~~~powershell
$base = "D:\Yesode\infrastructure"
New-Item -ItemType Directory -Force -Path "$base\iso","$base\virtual-machines" | Out-Null
~~~

Download Ubuntu Server 24.04 LTS **amd64** from https://releases.ubuntu.com/24.04/ and save the ISO to `D:\Yesode\infrastructure\iso`. Download the `SHA256SUMS` file from the same release, verify its signature according to Ubuntu documentation, and compare against:

~~~powershell
$iso = Get-ChildItem "$base\iso" -Filter "ubuntu-24.04*-live-server-amd64.iso" |
  Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $iso) { throw "ISO nao encontrada" }
Get-FileHash -Algorithm SHA256 -Path $iso.FullName
~~~

Do not proceed if the hash does not match.

#### Step 3 — Create the Generation 2 VM

Proposed initial profile: 4 vCPUs, 4/4/12 GB dynamic RAM, 80 GB dynamic VHDX disk. The original desktop was later adjusted and logs confirmed 16 vCPUs and 8/16/24 GB dynamic RAM. Do not apply the larger configuration automatically to a laptop.

~~~powershell
& {
    $ErrorActionPreference = "Stop"
    $vm = "yesode-ci-local-01"
    $base = "D:\Yesode\infrastructure"
    $vmPath = Join-Path "$base\virtual-machines" $vm
    $vhdPath = Join-Path $vmPath "$vm.vhdx"
    $iso = Get-ChildItem "$base\iso" -Filter "ubuntu-24.04*-live-server-amd64.iso" |
      Sort-Object LastWriteTime -Descending | Select-Object -First 1

    if (-not $iso) { throw "ISO nao encontrada" }
    if ((Get-VM -Name $vm -ErrorAction SilentlyContinue) -or (Test-Path $vhdPath)) {
        throw "VM ou VHDX ja existe. Nao sobrescrever."
    }

    $switch = "Default Switch"
    if (-not (Get-VMSwitch -Name $switch -ErrorAction SilentlyContinue)) {
        throw "Escolher um switch Hyper-V autorizado antes de continuar."
    }

    New-Item -ItemType Directory -Path $vmPath -Force | Out-Null
    New-VM -Name $vm -Generation 2 -MemoryStartupBytes 4GB -NewVHDPath $vhdPath -NewVHDSizeBytes 80GB -Path $vmPath -SwitchName $switch
    Set-VMProcessor -VMName $vm -Count 4
    Set-VMMemory -VMName $vm -DynamicMemoryEnabled $true -MinimumBytes 4GB -StartupBytes 4GB -MaximumBytes 12GB -Buffer 20
    Set-VM -Name $vm -AutomaticCheckpointsEnabled $false -AutomaticStartAction Nothing -AutomaticStopAction ShutDown
    Add-VMDvdDrive -VMName $vm -Path $iso.FullName
    $dvd = Get-VMDvdDrive -VMName $vm
    Set-VMFirmware -VMName $vm -EnableSecureBoot On -SecureBootTemplate MicrosoftUEFICertificateAuthority -FirstBootDevice $dvd
    Get-VM -Name $vm
}
~~~

#### Step 4 — Install Ubuntu

~~~powershell
Start-VM -Name "yesode-ci-local-01"
vmconnect.exe localhost yesode-ci-local-01
~~~

In the Ubuntu Server installer:

1. Select language/keyboard and Ubuntu Server installation.
2. Use DHCP and confirm mirror access.
3. Select the 80 GB virtual disk, confirming it is inside the VM.
4. Hostname: **yesode-ci-local-01**; user: **filipe**; strong, individual password.
5. Check **Install OpenSSH server**. Do not select unnecessary optional services.
6. Complete installation and reboot; if necessary, shut down cleanly and eject the ISO. With the VM powered off:

~~~powershell
$vm = "yesode-ci-local-01"
Set-VMDvdDrive -VMName $vm -Path $null
Set-VMFirmware -VMName $vm -FirstBootDevice (Get-VMHardDiskDrive -VMName $vm | Select-Object -First 1)
Start-VM -Name $vm
vmconnect.exe localhost $vm
~~~

#### Step 5 — Configure Ubuntu and SSH (VM console)

~~~bash
hostname
whoami
uname -m
ip -br -4 addr
ip route
df -h /
free -h
sudo apt update
sudo apt upgrade
sudo apt install -y openssh-server ca-certificates curl git jq unzip
sudo systemctl enable --now ssh
~~~

On Windows, find and test the IP using step 5.1. To create a dedicated VM key without overwriting an existing one:

~~~powershell
ssh-keygen -t ed25519 -C "filipe-yesode-ci-local" -f "$HOME\.ssh\yesode-ci-local"
Get-Content "$HOME\.ssh\yesode-ci-local.pub"
~~~

Verify the fingerprint via VMConnect and register only the public key for user `filipe` following 4.3, this time on the local VM. Test in a second session:

~~~powershell
ssh -i "$HOME\.ssh\yesode-ci-local" -o IdentitiesOnly=yes filipe@CURRENT_IP
~~~

Do not disable password login before validating the key and the recovery console.

#### Step 6 — Install Docker on the newly created VM

For an existing VM, review packages, images, and volumes; do not reinstall unnecessarily.

~~~bash
sudo apt update
sudo apt install -y ca-certificates curl git jq unzip
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

# Ubuntu 24.04 LTS (noble). Verify /etc/os-release before proceeding.
sudo tee /etc/apt/sources.list.d/docker.sources >/dev/null <<DOCKER_APT
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: noble
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
DOCKER_APT

sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin pigz
sudo systemctl enable --now docker
sudo docker version
sudo docker compose version
sudo docker buildx version
sudo docker run --rm hello-world
~~~

History used `live-restore` and `json-file` log limits (`10m`/`3`). On a new VM, after confirming no required configuration already exists, document these parameters in `daemon.json`; do not overwrite an existing host's configuration. Do not expose the Docker socket to the network.

#### Step 7 — Service account and GitHub Actions runner (optional)

~~~bash
getent group docker
id yesode-runner || sudo useradd -m -s /bin/bash yesode-runner
sudo usermod -aG docker yesode-runner
sudo install -d -m 0750 -o yesode-runner -g yesode-runner /opt/yesode/runner
sudo -iu yesode-runner
mkdir -p /opt/yesode/runner/actions-runner
cd /opt/yesode/runner/actions-runner
~~~

On GitHub, go to the authorized private repository → Settings → Actions → Runners → New self-hosted runner → Linux x64. Run the freshly generated download, hash, extraction, and configuration commands (temporary token; never reuse the historical token). Runner name: `yesode-ci-local-01`. Use separate directories for runners belonging to different repositories, such as Identity and Release Agent.

After configuring, exit the service account:

~~~bash
exit
sudo bash -c 'cd /opt/yesode/runner/actions-runner && ./svc.sh install yesode-runner && ./svc.sh start && ./svc.sh status'
systemctl list-units --all 'actions.runner.*'
~~~

Enable only if authorized. Verify in GitHub that the runner appears registered, then validate a controlled workflow. Do not execute untrusted code or provide production secrets.

#### Step 8 — Alternative networking, only if Default Switch fails

History recorded a network overlap on `Default Switch`. Inspect before changing. If the authorized external switch already exists:

~~~powershell
Get-VMSwitch -Name "Yesode-CI-External"
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
vmconnect.exe localhost yesode-ci-local-01
~~~

To create an external switch on a new host — only on a trusted network and with local console access (it can temporarily drop Windows networking) — inspect the adapter and replace `Ethernet` with its actual name:

~~~powershell
Get-NetAdapter | Select-Object Name, Status, InterfaceDescription
New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
~~~

Keep DHCP. Confirm the IP via VMConnect and test SSH. Do not forward port 22 on the router. If it fails, revert to the previous switch using local access.

#### Step 9 — Checklist

- [ ] Ubuntu 24.04 LTS, correct hostname, `x86_64`.
- [ ] Disk, CPU, memory, and network validated.
- [ ] SSH and VMConnect operational.
- [ ] Individual key and host fingerprint verified.
- [ ] Docker, Compose, and Buildx working.
- [ ] Runner registered and safe workflow verified, when needed.
- [ ] No production credentials on the VM.
- [ ] No automated deployment enabled without approval.

### 5.1. Power on, find the IP, and connect

On the **Windows desktop hosting Hyper-V**, use PowerShell with the necessary privileges:

```powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm |
  Select-Object Name, SwitchName, Status, IPAddresses
```

If powered off:

```powershell
Start-VM -Name "yesode-ci-local-01"
```

Wait for Ubuntu to boot and query the IPs again. The last verified LAN access used `192.168.15.19`, but that address may change after a reboot or network change. Previous IPs `172.30.x.x`, `172.27.x.x`, and `10.231.77.10` were observed in earlier configurations; do not assume they work.

**If the IP does not appear or the VM is unreachable**, use the console on the host:

```powershell
vmconnect.exe localhost yesode-ci-local-01
```

In the Ubuntu console:

```bash
hostname
ip -br -4 addr
ip route
sudo systemctl is-active ssh
```

Pick the IPv4 address of the VM's network interface, not a Docker bridge, loopback, or Windows host address.

In PowerShell, replace with the confirmed IP:

```powershell
$ip = "192.168.15.19" # EXAMPLE: replace with the current IP
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
```

Historical login used a password. Migrating the VM to a dedicated CI key is recommended, without removing password login before confirming the new access and keeping the VMConnect console available. Do not reuse the production key. Laptop access outside the LAN is not documented/validated; do not publish port 22 on the router.

### 5.2. Optional alias for local access

Proposed configuration after registering the dedicated VM public key:

```ssh-config
Host yesode-ci
    HostName 192.168.15.19
    User filipe
    IdentityFile ~/.ssh/yesode-ci-local
    IdentitiesOnly yes
    ServerAliveInterval 30
    ServerAliveCountMax 3
```

Update `HostName` whenever DHCP changes. Verify the VM's fingerprint via VMConnect using `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` before first access or after an IP change. Do not confuse the host identity with the router or another machine that took over the old IP.

Then:

```powershell
ssh yesode-ci
```

Inside the VM:

```bash
hostname
whoami
uname -m
```

Expected: `yesode-ci-local-01`, `filipe`, `x86_64`.

### 5.3. VM networking and configuration

Configuration history:

- Generation 2 VM, Ubuntu Server 24.04 LTS, initially 80 GB VHDX. The CPU profile was changed during testing.
- Initial observed dynamic memory 4/4/12 GB; later confirmed by logs as 16 vCPUs and 8/16/24 GB, 20% buffer. Confirm current configuration before replicating.
- VHDX and ISO under `D:\Yesode\infrastructure\`.
- `Default Switch` overlapped with the physical network during testing. Internal NAT with `Yesode-CI-NAT` was also attempted.
- The last recorded solution used external switch `Yesode-CI-External` bound to the Ethernet interface and DHCP; outbound connectivity and SSH were observed after the change.

Confirm before modifying:

```powershell
Get-VMSwitch | Select-Object Name, SwitchType, NetAdapterInterfaceDescription
Get-VMNetworkAdapter -VMName "yesode-ci-local-01" |
  Select-Object SwitchName, Status, IPAddresses
Get-VMMemory -VMName "yesode-ci-local-01"
Get-VMHardDiskDrive -VMName "yesode-ci-local-01" | Select-Object Path
```

Do not recreate switches, apply Netplan, or change IPs unnecessarily. Those changes can disconnect both the desktop and the VM. Documentation should include rollback via VMConnect. To stabilize access, evaluate a DHCP reservation on the router and confirm network ownership/authorization; do not assign a random static address.

### 5.4. Local GitHub Actions Runner and Docker

The VM has a `yesode-runner` service account with directory `/opt/yesode/runner` and Docker access. Human user `filipe` operates via `sudo` when authorized. Access to the Docker socket equates to elevated privilege; do not expand the group indiscriminately.

Historically observed runners:

- `actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service`
- `actions.runner.YesodeDF-identity.yesode-ci-local-01.service`

Query actual status:

```bash
systemctl list-units --all 'actions.runner.*'
systemctl list-unit-files 'actions.runner.*'
sudo systemctl status actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service --no-pager
sudo systemctl status actions.runner.YesodeDF-identity.yesode-ci-local-01.service --no-pager
sudo journalctl -u actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service -n 30 --no-pager
df -h /
free -h
sudo docker system df
sudo docker buildx ls
```

Do not disclose logs without review. Do not run `docker system prune -a --volumes`, or delete VHDXs, images, volumes, or caches to reclaim space without inventory and authorization. History showed 81% disk usage on the VM on 24/12; re-evaluate before new builds.

Validate on private GitHub:

- `https://github.com/YesodeDF/release-agent` → Settings → Actions → Runners.
- `https://github.com/YesodeDF/identity` → Settings → Actions → Runners.
- Confirm online/idle status, labels, scope, expected service, and workflow permissions.
- Register runners and tokens only via the official authenticated flow when needed; do not reuse registration tokens from history.

The local VM may continue to be used for authorized builds and tests through January. Do not confuse the GitHub Actions runner services on this VM with the official agent on the OCI VPS. If a runner is inactive, verify whether the pause is intentional before starting it.

## 5A. Initial Runbook — Dedicated Release Agent VPS (OCI)

Future destination: `infrastructure/release-agent-oci.md`.

### 5A.1. Inventory recovered from history

| Field | Historical value |
|---|---|
| Instance | `yesode-release-agent-01` |
| OS | Ubuntu 22.04.5 LTS Minimal, AMD x86_64 |
| Planned shape | `VM.Standard.E2.1.Micro`, 1 GB RAM; confirm in console |
| Bastion | `YesodeReleaseBastion` |
| Bastion compartment | `yesode-identity-staging` |
| Target private IP | `10.20.1.85` |
| Private port | TCP 22 |
| Local tunnel port | 2222 |
| Validated Linux user | `ubuntu` |
| Historical local key | `~/.ssh/yesode-release-agent` |
| Execution account | `yesode-release-agent` |

Original planning also mentions `yesode-release-validation` as the resource compartment; confirm the instance's actual location in the OCI console. Do not reuse OCIDs from old sessions. Bastion uses temporary sessions and requires authorized credentials for both the tunnel and the host.

### 5A.2. Connect via OCI Bastion (Windows)

1. Open PowerShell on the computer with the authorized key.
2. Copy only the public key to create the session:

```powershell
Get-Content "$HOME\.ssh\yesode-release-agent.pub" | Set-Clipboard
```

If it does not exist, generate a unique key for the new device and have an authorized administrator register it on the server; the production key is not a substitute. Do not share the private key.

3. Go to OCI → Identity & Security → Bastion → `YesodeReleaseBastion` → Sessions → Create session.
4. Configure an **SSH port forwarding session**, name `YesodeReleaseAdmin`, historical target IP `10.20.1.85` (confirm in console), port 22, TTL up to 180 minutes, and the copied public key. Confirm that the client network is authorized by the Bastion allowlist.
5. Wait for state **Active**. Copy the new SSH command generated by OCI. Replace the key placeholder with the path to the private key matching the session, and the local port with `2222`. Preserve the destination and identifier generated by OCI.

Template (replace placeholders with the active session's command):

```powershell
ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST
```

Keep the **first PowerShell open** with the tunnel. In a second PowerShell, run:

```powershell
ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1
```

If the computer uses different keys for Bastion and the Linux user, use the corresponding key in each step. Verify the fingerprint via a trusted source before accepting the host. The first session only forwards the port; the second opens the Linux shell.

### 5A.3. Optional alias and environment verification

```ssh-config
Host yesode-release
    HostName 127.0.0.1
    Port 2222
    User ubuntu
    IdentityFile ~/.ssh/yesode-release-agent
    IdentitiesOnly yes
    ServerAliveInterval 30
```

This alias is new; it only works while the correct tunnel is active. Do not conflict with another port forward on port 2222. After connecting, run:

```bash
hostname
whoami
uname -m
```

Expected: `yesode-release-agent-01`, `ubuntu`, `x86_64`. Do not run the agent commands on the Identity VPS or on the Hyper-V VM.

### 5A.4. Check service and policy without promoting releases

```bash
test "$(hostname)" = "yesode-release-agent-01" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
sudo grep -E '^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=' /etc/yesode/release-agent/projects.toml
free -h
df -h /
```

The result observed on 2026-12-22 was: `doctor: OK`, socket active, timer disabled, `use_systemd_run = true`, `enable_controlled_dispatch = false`, and `promotion_mode = "dry_run"`. Do not interpret this as sign-off for automated deployment. Review again in January; do not enable the timer or change the promotion mode at this stage.

Historical directories: `/opt/yesode/release-agent` (installation), `/etc/yesode/release-agent` (configuration), `/var/lib/yesode/release-tests` (isolated runs). Do not display environment/credential files. History records integration with OCI Object Storage, OCI Vault HSM, sandbox, manifests, and receipts; confirm actual state when returning in January.

### 5A.5. Connection troubleshooting

- Expired session: create another authorized Bastion session, copy its new command, keep the tunnel open.
- Port 2222 in use: identify the process; choose another free port in both commands, never terminate an unknown process.
- Timeout: check that the session is Active, allowlist, private IP, and Bastion access route/NSG.
- Permission denied: verify the Bastion session key and the Linux user's authorized key separately. Do not enable passwords or a public IP to work around it.
- Close the shell and then the tunnel when finished. Revoke the session in the console if it is no longer needed.

## 6. Safe Operation and Cross-Host Integration

Future destination: `operations/release-process.md`.

### 6.1. Environment identity rule

Before any action that modifies files, images, or containers, use an explicit guard.

**Production:**

```bash
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }
```

**Release Agent VPS:**

```bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
```

**Local CI:**

```bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
```

Use in scripts or a subshell; record output and avoid running on the wrong host.

### 6.2. Delivery principle — from current flow to target

**Future goal:** merging to GitHub's `main` branch starts the flow on the Release Agent with no prior approval needed to begin build/tests; promotion to production remains gated by policies and sign-off.

1. Detect the merge via authenticated webhook or controlled GitHub API polling.
2. Pin the commit, apply a persistent queue and idempotency per project/version.
3. Fetch code/artifacts, build, and test in an executor isolated from the agent and signing credentials.
4. Assemble candidate with ARM64 images, SBOM, scans, manifests, and signatures; validate receipts and HSM integration.
5. Publish or promote only an approved candidate, per project and environment, including target-side verification, backup, migration, health checks, and rollback.
6. Measure VPS capacity before running full builds: the micro instance was historically planned for lightweight validations, not .NET/Rust/Node compilation, ARM64 emulation, or concurrent builds. If insufficient, keep the VPS as orchestrator/validator and use a separate build executor (local VM until infrastructure evolves), without transferring production secrets. Approve cost before scaling.

**Interim manual build workflow through January:**

1. Develop and test on the local machine/CI VM.
2. Build images for the production architecture (`linux/arm64`), even if the CI host is AMD64; validate builder configuration and platform support.
3. Pin version/commit and verify hashes/signatures per release policy.
4. Produce a reproducible artifact, manifest, and test evidence.
5. Have an authorized person approve manual promotion to production.
6. Transfer the artifact via the approved channel; SSH/SCP via validated alias was used historically.
7. Run backup, migration, deploy, and health-check steps according to the product-specific runbook.
8. Keep the previous version and a tested rollback plan. Confirm migration compatibility before reverting.

Transport example, only after approval and with a real artifact:

```powershell
# Desktop with access to both hosts; verify hashes before and after.
scp "filipe@CURRENT_VM_IP:~/VALIDATED_ARTIFACT" .
scp ".\VALIDATED_ARTIFACT" yesode-prod:~/
```

The example does not deploy or activate any version. Do not store production credentials on the CI VM for convenience. Future automation must use least-privilege credentials separate from human accounts, environment approvals, and branch protection; treat the runner as a sensitive environment.

### 6.3. Troubleshooting

| Symptom | Safe action |
|---|---|
| `ssh: Could not resolve hostname yesode-prod` | Check SSH config file and `ssh -G yesode-prod`. |
| `cloudflared` not found | Install/check PATH; reopen terminal. |
| Access/MFA failure or expired token | Check clock, connectivity, and Access policy; re-authenticate. |
| SSH error `Permission denied (publickey)` | Check user, key path, and public fingerprint; confirm device registration on the server. |
| `REMOTE HOST IDENTIFICATION HAS CHANGED` warning | Stop and compare fingerprint via a trusted channel. |
| Timeout on local VM | Confirm VM is running, current IP, switch, local network, and port 22; use VMConnect. |
| No internet inside the VM | Check route, DNS, and connectivity; do not alter OCI. |
| Runner offline | Check service, connectivity, and GitHub; verify if the pause is intentional. |
| `permission denied` on Docker | Confirm user and sudo/service-account policy; do not run `chmod 777` on the socket. |
| Disk full | Inventory usage, preserve volumes and backups, approve targeted cleanup. |

Useful diagnostic commands on Windows:

```powershell
Get-Date
Get-Service W32Time
Resolve-DnsName ssh-identity.yesode.com
ssh -v yesode-prod
```

History includes an incident caused by an incorrect laptop clock. Check clock synchronization before altering certificates, tokens, tunnels, or SSH. Review debug output before sharing; authentication URLs and sensitive data do not belong in tickets.

## 7. Access Management, Continuity, and Security

Destination: `operations/access-management.md`, `operations/incident-response.md`, and `operations/backup-restore.md`.

### Mandatory controls

- Nominal accounts, unique keys per person/device, and MFA in Cloudflare.
- Review the Access application protecting `ssh-identity.yesode.com` and its associated tunnel. Do not change the existing SSH route while adjusting public product routes.
- Inventory Filipe's and Davi's access, test recovery with the second owner, and record only public key metadata.
- Use an authorized secrets vault for recovery; do not use Git, ChatGPT, or screenshots as a vault.
- Apply secret scanning before commit; do not incorporate chat history, full terminal dumps, or configuration exports into Markdown.
- Validate OCI rules, IPv4/IPv6 firewall, Docker, and port scope; do not open public SSH ingress as a contingency workaround.
- Review whether the local runner should stay active; prevent untrusted code execution on privileged runners and separate build workflows from deploy authorization.
- In case of a lost device, revoke the Access session and the specific key, review logs, and rotate affected secrets with an authorized administrator.
- In case of total Access outage, recover via the authorized OCI console; do not improvise bypasses.
- Document encrypted backups, off-host destination when approved, retention, tested recovery, and responsibilities. Do not claim restore success without running a test.

The Identity Master Plan sets an initial additional cost of R$ 0 on current OCI, a R$ 250/month evolution cap, initial SLO 99.5%, RPO 1 hour, and RTO 4 hours — these three targets are subject to validation. They are goals, not guarantees. The Release Agent VPS and the local VM do not constitute production redundancy for the Identity VPS.

## 8. Implementation Plan

### Phase 0 — Discovery and official source decision (P0)

**Proposed owner:** Filipe; review by Davi.

- [ ] Choose the official private repository and confirm both founders have access.
- [ ] Create branch `docs/yesode-infrastructure` without altering code or infrastructure.
- [ ] Validate the host list and which services are in production.
- [ ] Check the status of Davi's access and Filipe's laptop access.
- [ ] Check the VM's last network and IP without rebooting or changing configuration.
- [ ] Confirm Release Agent VPS, compartment, shape, private IP, and Bastion state without altering configuration.
- [ ] Classify information and establish link and owner conventions.

**Acceptance:** inventory signed off by both owners; gaps recorded as pending.

### Phase 1 — Access documentation (P0)

- [ ] Generate `README.md` (access shortcuts, owners, safety stops).
- [ ] Create `infrastructure/overview.md`, `production-oci.md`, `release-agent-oci.md`, `local-ci-hyperv.md`, `network.md` from sections 2, 4, 5, and 5A of this plan.
- [ ] Create `templates/ssh-config.example` with placeholders for local keys and VM IP.
- [ ] Create `operations/access-management.md` and onboarding checklist.
- [ ] Test `ssh yesode-prod`, Bastion access to the Release Agent VPS, and local access from a pre-configured workstation.
- [ ] Test onboarding a new computer and Davi's access with his own key.
- [ ] Verify fingerprints via a second trusted source.

**Acceptance:** an authorized operator with no prior history can follow the runbook; access for both owners is confirmed or the dependency is explicitly assigned.

### Phase 2 — Operations/continuity (P1)

- [ ] Create `health-checks.md`, `incident-response.md`, and `backup-restore.md`.
- [ ] Map actual Identity repository scripts: `infrastructure/production/scripts/backup.sh`, `restore.sh`, `validate-environment.sh`, `migrate.sh`, and `provision-infra.sh`. Validate version, parameters, and dependencies; do not duplicate scripts.
- [ ] Map service logs/status, health tests, and alert channels.
- [ ] Validate OCI console and VMConnect recovery documentation without interrupting service.
- [ ] Measure RPO/RTO via a controlled recovery test and record deviations.

**Acceptance:** reproducible diagnostic procedure; backup and recovery have evidence and next steps, without promising unmeasured continuity.

### Phase 3 — Release Agent (P1; January 2027)

- [ ] Create `operations/release-process.md` and link Release Agent workflows and README.
- [ ] Verify runners, labels, repository permissions, disk space, and builder architecture.
- [ ] Validate ARM64 build, tests, manifest, and artifacts without deployment.
- [ ] Define GitHub merge detection, persistent queue, isolated executor, and controlled promotion.
- [ ] Measure CPU/RAM/disk on the Release Agent VPS and approve a build-execution strategy before expanding scope.
- [ ] Define environment separation, approval gate, deploy secret, and rollback.
- [ ] Validate the desktop-unavailable scenario and approved manual procedure.
- [ ] Only after approval, plan enabling production automation.

**Acceptance:** candidate built and validated locally; no automated promotion enabled without explicit decision.

### Phase 4 — Review and maintenance (P1)

- [ ] Review documentation-only PR.
- [ ] Run Markdown lint, relative link checks, snippet verification, and secret scanning on the diff.
- [ ] Tag pages with owner, last validation, status, and next review.
- [ ] Merge to default branch only after review.
- [ ] Update CHANGELOG and add documentation maintenance to the Definition of Done for infrastructure changes.

**Acceptance:** links resolve, no credentials detected, instructions validated, review by the other founder recorded.

## 9. Runbook Standard and Definition of Done

Each runbook must contain:

```text
Title:
Owner:
Last validated (UTC):
Status: Draft | Validated | Needs review
Environment:
Prerequisites:
Expected output:
Steps:
STOP conditions:
Troubleshooting:
Recovery / rollback:
Related ADRs and services:
```

- [ ] Each command identifies where to run: desktop, local VM, OCI Identity, or OCI Release Agent.
- [ ] Read-only commands and state-modifying commands are clearly separated.
- [ ] Hosts, ports, IPs, and users verified; dynamic parameters flagged.
- [ ] Private keys, passwords, tokens, and authentication URLs absent.
- [ ] Links to existing scripts and reference to approved version.
- [ ] Second owner's access validated.
- [ ] Recovery procedures recorded and tested under safe conditions.
- [ ] Human review and PR approval.

## 10. Explicit Open Items

| Priority | Open Item | Closing Condition |
|---|---|---|
| P0 | SSH from Filipe's laptop | Dedicated key registered, Access/MFA and login successful. History from 24/12 indicated the alias was not configured on the laptop. |
| P0 | Davi's access | Access + SSH test with his own key and sudo per authorization; do not assume registration is complete. |
| P0 | Official private source | Confirm repository and both owners' access. |
| P0 | Host fingerprints | Verify via console/trusted administrator and record in a restricted location. |
| P0 | Release Agent Bastion | Confirm new session, key, and access to both OCI hosts separately. |
| P1 | Release Agent VPS capacity | Measure resources and validate where builds will run without compromising the agent. |
| P1 | VM switch and IP state | Validate active switch and define discovery/DHCP reservation. |
| P1 | Key-based SSH to local VM | Test path independent of production before disabling password login. |
| P1 | Runner capacity and availability | Review disk, recovery process, and credential scope before January. |
| P1 | OCI backup and continuity | Test restore, measure RPO/RTO, and evaluate cost without exceeding the approved cap. |

## 11. References and Traceability

Private sources: consolidated history `yesode.md` (exported 2026-12-24), conversations **Hospedagem de API Banco e Front-end** (Conversation 27) and **Verificar HyperV** (Conversation 30). Search for literals `Host yesode-prod`, `ProxyCommand cloudflared access ssh --hostname %h`, `yesode-ci-local-01`, `Yesode-CI-External`, `actions.runner.YesodeDF-release-agent` `192.168.15.19`, `YesodeReleaseBastion`, `yesode-release-agent-01`, `10.20.1.85`, `promotion_mode = "dry_run"`, and the 24/12 01:30 conversation on the target architecture. Original conversation indicated by the user: https://chatgpt.com/c/6b209836-75fc-83e8-8f03-3e2ec80f018e (private). Logs prove historical access, not current state.

Official documentation consulted for the proposed procedures:

- Cloudflare: SSH connection with client-side cloudflared — https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-cloudflared-authentication/
- Docker: https://docs.docker.com/engine/install/ubuntu/
- GitHub: https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmfirmware
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmmemory
- Ubuntu: https://releases.ubuntu.com/24.04/
- OCI: creating a port forwarding session — https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/create-session-port-forwarding.htm
- OCI: connecting to a port forwarding session — https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/connect-port-forwarding.htm
- Microsoft Learn: Get-VMNetworkAdapter — https://learn.microsoft.com/en-us/powershell/module/hyper-v/get-vmnetworkadapter
- Microsoft Learn: troubleshooting missing IP in Get-VMNetworkAdapter — https://learn.microsoft.com/pt-br/troubleshoot/windows-server/virtualization/get-vmnetworkadapter-doesnt-report-ip-addresses

**Scope limit of this deliverable:** no logins, DNS/firewall/runner/release/credential/SSH-config changes, or pushes were executed. The environment state must be validated by the owners. Onboarding instructions, local aliases, processes, and new directory structure are proposals for implementation.
