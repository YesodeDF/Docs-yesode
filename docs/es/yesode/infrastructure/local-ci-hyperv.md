# VM Local de Build y Contingencia — Hyper-V (`yesode-ci-local-01`)

- **Title:** `VM Local de Build y Contingencia — Hyper-V (yesode-ci-local-01)`
- **Owner:** `Filipe Nogueira`
- **Last validated (UTC):** `Pending (evidencia histórica: 2026-12-24 02:47 UTC)`
- **Status:** `Draft`
- **Environment:** `Desktop Windows Hyper-V + VM Local (yesode-ci-local-01)`
- **Prerequisites:** `Windows 11 Pro con Hyper-V habilitado, Ubuntu Server 24.04 LTS amd64, VMConnect / OpenSSH`
- **Expected output:** `Shell autenticado con hostname yesode-ci-local-01, usuario filipe y arquitectura x86_64`
- **Related ADRs and services:** `Flujo manual ARM64 hasta enero/2027 · actions.runner.*`

---

## 1. Encender, Descubrir la IP y Conectar (VM Existente)

> **Dónde ejecutar:** PowerShell en el desktop Windows que hospeda Hyper-V.

```powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm | Select-Object Name, SwitchName, Status, IPAddresses
```

Si está apagada:
```powershell
Start-VM -Name "yesode-ci-local-01"
```

Si la IP no aparece o hay dudas, abrir la consola local:
```powershell
vmconnect.exe localhost yesode-ci-local-01
```
Y consultar dentro de Ubuntu *(solo lectura)*:
```bash
hostname && ip -br -4 addr && ip route && sudo systemctl is-active ssh
```

Conectar por SSH usando la IPv4 real de la interfaz de red de la VM (histórico reciente: `192.168.15.19`, sujeta a DHCP):
```powershell
$ip = "<IP_ACTUAL_DE_LA_VM>"
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
```
*(O configurar el alias `yesode-ci` con clave exclusiva `~/.ssh/yesode-ci-local` conforme a [templates/ssh-config.example](../templates/ssh-config.example).)*

---

## 2. Crear la VM desde Cero (Solo en Máquina Nueva)

> **STOP:** Si la VM o el VHDX ya existen, **no sobrescribir** — usar la Sección 1.

1. **Habilitar Hyper-V (PowerShell elevado):**
   ```powershell
   Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
   # Si está deshabilitado:
   Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
   ```
   Reiniciar si se solicita y confirmar `HypervisorPresent: True`, los servicios `vmms, vmcompute, hns` y `Get-VMSwitch`.
2. **Descargar la ISO Ubuntu Server 24.04 LTS `amd64`** en `D:\Yesode\infrastructure\iso` y verificar `SHA256SUMS` con `Get-FileHash -Algorithm SHA256`.
3. **Crear VM Generation 2 (perfil inicial 4 vCPUs, RAM 4/4/12 GB, disco 80 GB dinámico; el desktop original escaló luego a 16 vCPUs y 8/16/24 GB):**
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
4. **Instalar Ubuntu Server** (hostname `yesode-ci-local-01`, usuario `filipe`, OpenSSH marcado), expulsar la ISO al finalizar e instalar Docker CE + Compose + Buildx + `pigz` + `jq`.

---

## 3. Diagnóstico de Runners y Docker (Solo lectura)

> **Dónde ejecutar:** Dentro de la VM `yesode-ci-local-01`.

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

- **DETENTE** si el disco `/` está en estado crítico (el histórico del 24/12 mostró un 81%) sin hacer inventario antes de limpiar.
- **Nunca** ejecutar `docker system prune -a --volumes` sin inventario y aprobación.
- **Nunca** almacenar secretos de producción ni claves privadas de producción en esta VM.
- **Nunca** publicar el puerto `22` en el router para acceso externo.

---

## Troubleshooting & Recovery

- **Default Switch con superposición de red:** El histórico se resolvió usando el switch externo `Yesode-CI-External` conectado a la interfaz Ethernet (`New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true`). Inspeccionar antes de modificar y mantener `vmconnect.exe` como respaldo.
- **La IP cambió tras reiniciar:** Consultar nuevamente mediante `Get-VMNetworkAdapter` o `vmconnect.exe` y actualizar `HostName` en `~/.ssh/config`.
