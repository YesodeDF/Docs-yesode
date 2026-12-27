# Local Build and Contingency VM — Hyper-V (`yesode-ci-local-01`)

- **Title:** `Local Build and Contingency VM — Hyper-V (yesode-ci-local-01)`
- **Owner:** `Filipe Nogueira`
- **Last validated (UTC):** `Pending (historical evidence: 2026-12-24 02:47 UTC)`
- **Status:** `Draft`
- **Environment:** `Windows Hyper-V Desktop + Local VM (yesode-ci-local-01)`
- **Prerequisites:** `Windows 11 Pro with Hyper-V enabled, Ubuntu Server 24.04 LTS amd64, VMConnect / OpenSSH`
- **Expected output:** `Authenticated shell with hostname yesode-ci-local-01, user filipe, and architecture x86_64`
- **Related ADRs and services:** `Manual ARM64 workflow through January 2027 · actions.runner.*`

---

## 1. Power On, Find the IP, and Connect (Existing VM)

> **Where to run:** PowerShell on the Windows desktop hosting Hyper-V.

```powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm | Select-Object Name, SwitchName, Status, IPAddresses
```

If powered off:
```powershell
Start-VM -Name "yesode-ci-local-01"
```

If the IP does not appear or there is any doubt, open the local console:
```powershell
vmconnect.exe localhost yesode-ci-local-01
```
And check inside Ubuntu *(read-only)*:
```bash
hostname && ip -br -4 addr && ip route && sudo systemctl is-active ssh
```

Connect over SSH using the actual IPv4 address of the VM's network interface (recent historical value: `192.168.15.19`, subject to DHCP):
```powershell
$ip = "<CURRENT_VM_IP>"
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
```
*(Or configure the `yesode-ci` alias with a dedicated `~/.ssh/yesode-ci-local` key as shown in [templates/ssh-config.example](../templates/ssh-config.example).)*

---

## 2. Create the VM from Scratch (New Machine Only)

> **STOP:** If the VM or VHDX already exists, **do not overwrite** — use Section 1.

1. **Enable Hyper-V (elevated PowerShell):**
   ```powershell
   Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
   # If disabled:
   Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
   ```
   Reboot if prompted and verify `HypervisorPresent: True`, services `vmms, vmcompute, hns`, and `Get-VMSwitch`.
2. **Download the Ubuntu Server 24.04 LTS `amd64` ISO** to `D:\Yesode\infrastructure\iso` and verify `SHA256SUMS` using `Get-FileHash -Algorithm SHA256`.
3. **Create a Generation 2 VM (initial profile: 4 vCPUs, 4/4/12 GB dynamic RAM, 80 GB dynamic disk; the original desktop later scaled to 16 vCPUs and 8/16/24 GB):**
   ```powershell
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
   }
   ```
4. **Install Ubuntu Server** (hostname `yesode-ci-local-01`, user `filipe`, OpenSSH selected), eject the ISO after completion, and install Docker CE + Compose + Buildx + `pigz` + `jq`.

---

## 3. Runner and Docker Diagnostics (Read-Only)

> **Where to run:** Inside the `yesode-ci-local-01` VM.

```bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h /
free -h
sudo docker system df
sudo docker buildx ls
```

---

## STOP conditions

- **STOP** if the `/` disk is critically full (historical reading on 24/12 showed 81%) without taking an inventory before cleaning up.
- **Never** run `docker system prune -a --volumes` without inventory and approval.
- **Never** store production secrets or production private keys on this VM.
- **Never** expose port `22` on the router for external access.

---

## Troubleshooting & Recovery

- **Default Switch network overlap:** Previously resolved by using an external switch `Yesode-CI-External` bound to the Ethernet interface (`New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true`). Inspect before changing and keep `vmconnect.exe` as a fallback.
- **IP changed after reboot:** Query again via `Get-VMNetworkAdapter` or `vmconnect.exe` and update `HostName` in `~/.ssh/config`.
