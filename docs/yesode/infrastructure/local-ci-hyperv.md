# VM Local de Build e Contingência — Hyper-V (`yesode-ci-local-01`)

- **Title:** `VM Local de Build e Contingência — Hyper-V (yesode-ci-local-01)`
- **Owner:** `Filipe Nogueira`
- **Last validated (UTC):** `Pending (evidência histórica: 2026-12-24 02:47 UTC)`
- **Status:** `Draft`
- **Environment:** `Desktop Windows Hyper-V + VM Local (yesode-ci-local-01)`
- **Prerequisites:** `Windows 11 Pro com Hyper-V habilitado, Ubuntu Server 24.04 LTS amd64, VMConnect / OpenSSH`
- **Expected output:** `Shell autenticado com hostname yesode-ci-local-01, usuário filipe e arquitetura x86_64`
- **Related ADRs and services:** `Fluxo manual ARM64 até janeiro/2027 · actions.runner.*`

---

## 1. Ligar, Descobrir o IP e Conectar (VM Existente)

> **Onde executar:** PowerShell no desktop Windows que hospeda o Hyper-V.

```powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm | Select-Object Name, SwitchName, Status, IPAddresses
```

Se estiver desligada:
```powershell
Start-VM -Name "yesode-ci-local-01"
```

Se o IP não aparecer ou houver dúvida, abrir o console local:
```powershell
vmconnect.exe localhost yesode-ci-local-01
```
E consultar dentro do Ubuntu *(somente leitura)*:
```bash
hostname && ip -br -4 addr && ip route && sudo systemctl is-active ssh
```

Conectar por SSH usando o IPv4 real da interface de rede da VM (histórico recente: `192.168.15.19`, sujeito a DHCP):
```powershell
$ip = "<IP_ATUAL_DA_VM>"
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
```
*(Ou configurar o alias `yesode-ci` com chave exclusiva `~/.ssh/yesode-ci-local` conforme [templates/ssh-config.example](../templates/ssh-config.example).)*

---

## 2. Criar a VM do Zero (Somente em Máquina Nova)

> **STOP:** Se a VM ou o VHDX já existir, **não sobrescrever** — usar a Seção 1.

1. **Habilitar Hyper-V (PowerShell elevado):**
   ```powershell
   Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
   # Se desabilitado:
   Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
   ```
   Reiniciar se solicitado e confirmar `HypervisorPresent: True`, serviços `vmms, vmcompute, hns` e `Get-VMSwitch`.
2. **Baixar ISO Ubuntu Server 24.04 LTS `amd64`** para `D:\Yesode\infrastructure\iso` e conferir `SHA256SUMS` com `Get-FileHash -Algorithm SHA256`.
3. **Criar VM Generation 2 (perfil inicial 4 vCPUs, RAM 4/4/12 GB, disco 80 GB dinâmico; desktop original escalou depois para 16 vCPUs e 8/16/24 GB):**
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
4. **Instalar Ubuntu Server** (hostname `yesode-ci-local-01`, usuário `filipe`, OpenSSH marcado), ejetar ISO após concluir e instalar Docker CE + Compose + Buildx + `pigz` + `jq`.

---

## 3. Diagnóstico de Runners e Docker (Somente leitura)

> **Onde executar:** Dentro da VM `yesode-ci-local-01`.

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

- **PARE** se o disco `/` estiver crítico (histórico em 24/12 mostrou 81%) sem inventário antes de limpar.
- **Nunca** executar `docker system prune -a --volumes` sem inventário e aprovação.
- **Nunca** armazenar segredos de produção ou chaves privadas de produção nesta VM.
- **Nunca** publicar a porta `22` no roteador para acesso externo.

---

## Troubleshooting & Recovery

- **Default Switch com sobreposição de rede:** Histórico resolveu usando switch externo `Yesode-CI-External` ligado à interface Ethernet (`New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true`). Inspecionar antes de alterar e manter `vmconnect.exe` como fallback.
- **IP mudou após reboot:** Consultar novamente via `Get-VMNetworkAdapter` ou `vmconnect.exe` e atualizar `HostName` em `~/.ssh/config`.
