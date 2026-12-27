# Yesode — Plan de implementación de la documentación interna

**Versión:** 1.2 — acceso completo y creación de la VM local  
**Fecha:** 26/12/2026  
**Clasificación:** Internal / Restricted — ingeniería y operaciones  
**Alcance:** `docs/yesode/`  
**Responsables propuestos:** Filipe (ingeniería/infraestructura), Davi (revisión y continuidad)  
**Estado:** propuesta técnica; comandos de acceso recuperados del histórico, sin nueva conexión a los hosts en esta revisión.

## 1. Objetivo

Crear una fuente oficial y versionada para operar la infraestructura de Yesode sin depender del historial de conversaciones de ChatGPT, de configuraciones que solo existen en el desktop de un fundador ni de instrucciones dispersas en repositorios.

En la primera entrega, un administrador autorizado debe poder:

- Configurar SSH en un equipo nuevo y acceder a la VPS principal con Cloudflare Access, MFA y clave personal.
- Conectarse a la VPS dedicada del Release Agent mediante OCI Bastion.
- Encontrar la IP actual de la VM local de build/contingencia y conectarse por SSH o por la consola Hyper-V.
- Identificar el entorno correcto antes de ejecutar comandos.
- Consultar la salud de los hosts y de los runners sin modificar producción.
- Resolver fallos comunes y contactar al otro administrador en caso de pérdida de acceso.

La documentación no debe contener claves privadas, contraseñas, tokens, cookies de Access, valores de secretos ni volcados de configuración sensibles. El historial bruto `yesode.md` es fuente de investigación privada, no material para publicar en el repositorio.

## 2. Inventario operativo inicial

Datos observados en el histórico hasta el 24/12/2026. Confirmar nuevamente antes de marcar una página como validada.

| Atributo | Producción OCI | Release Agent OCI | Build/CI local |
|---|---|---|---|
| Nombre | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |
| Plataforma | Oracle Cloud | Oracle Cloud | Hyper-V en el desktop Windows de Filipe |
| Sistema observado | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |
| Arquitectura | aarch64 / linux/arm64 | x86_64 / linux/amd64 | x86_64 / linux/amd64 |
| Administración | Cloudflare Access + Tunnel + SSH | OCI Bastion, SSH port forwarding | SSH LAN / VMConnect |
| Dirección | `ssh-identity.yesode.com` | IPv4 privada histórica: `10.20.1.85` | DHCP; última IPv4: `192.168.15.19` |
| Alias SSH | `yesode-prod` | `yesode-release` (propuesto; requiere túnel activo) | `yesode-ci` (propuesto) |
| Operador | `filipe`; Davi por validar | `ubuntu` (validado históricamente) | `filipe` |
| Servicio | Identity y servicios de producción aprobados | `yesode-release-agent` | `yesode-runner` |
| Función | Runtime y despliegue de servicios | Orquestación y validación de releases; CI/CD centralizado futuro | Build, pruebas, desarrollo y contingencia |
| Última evidencia relevante | Login 24/12, 02:34 UTC | Login y doctor OK, 22/12 | Login 24/12, 02:47 UTC |

**Son tres máquinas distintas.** La VM local no hospeda la instancia oficial del Release Agent. Fue creada como alternativa para ejecutar builds y jobs cuando los minutos de GitHub Actions dejaron de estar disponibles. La segunda VPS OCI se creó para el Release Agent y debe permanecer dedicada a la cadena de release.

### 2.1. Topología actual y objetivo

```mermaid
flowchart LR
    A["Administrador"]
    CF["Cloudflare Access + Tunnel"]
    B["OCI Bastion"]
    P["OCI: yesode-identity-01"]
    R["OCI: yesode-release-agent-01"]
    W["Desktop / Hyper-V"]
    V["yesode-ci-local-01"]
    GH["GitHub"]
    O["OCI Object Storage / GHCR"]
    A -->|"ssh yesode-prod"| CF --> P
    A -->|"Sesión SSH temporal"| B --> R
    W -->|"VMConnect / SSH LAN"| V
    GH -->|"CI y manifiestos existentes"| O
    V -.->|"Build local / contingencia"| O
    O -->|"Artefactos candidatos"| R
    GH -.->|"Meta: merge dispara el flujo directamente"| R
    R -.->|"Promoción verificada y aprobada"| P
```

La meta es centralizar el CI/CD en el Release Agent, detectar cambios de GitHub directamente y eliminar la dependencia obligatoria del desktop y de los minutos de runners hospedados. En el modelo vigente en el histórico, el agente valida candidatos producidos por CI, incluyendo transporte OCI y verificaciones independientes. Evolucionar hacia builds completos y despliegue desde el merge es trabajo futuro, no una capacidad ya homologada.

**Decisión de calendario:** conservar la VPS dedicada hasta enero de 2027; continuar el desarrollo y la validación local hasta entonces. La promoción automatizada depende de los controles de seguridad, pruebas y capacidad.

## 3. Estructura propuesta

Mantener los nombres de archivos, rutas, identificadores y ejemplos técnicos en inglés. Texto operativo en español, directo y secuencial. Usar los ADRs y runbooks existentes por referencia, sin duplicar reglas de cada producto.

```text
docs/
├── adr/                              # preservar ADRs existentes
├── runbooks/                         # preservar runbooks de producto
└── yesode/
    ├── README.md                     # índice y acceso rápido
    ├── IMPLEMENTATION-PLAN.md        # este plano
    ├── infrastructure/
    │   ├── overview.md               # inventario y topología
    │   ├── production-oci.md          # VPS principal y SSH
    │   ├── release-agent-oci.md       # VPS dedicada, Bastion y servicio
    │   ├── local-ci-hyperv.md         # VM local, SSH y VMConnect
    │   └── network.md                # DNS, Access, switches y límites de exposición
    ├── operations/
    │   ├── access-management.md       # onboarding, revocación, fingerprints
    │   ├── health-checks.md            # diagnóstico de solo lectura
    │   ├── release-process.md          # build, verificación, aprobación y rollback
    │   ├── backup-restore.md            # referencia a scripts + pruebas de restauración
    │   └── incident-response.md        # pérdida de acceso y escalamiento
    ├── templates/
    │   ├── ssh-config.example         # sin material criptográfico
    │   ├── runbook-template.md
    │   └── access-validation.md
    └── CHANGELOG.md
```

Destino recomendado: repositorio privado elegido como fuente oficial de la infraestructura compartida. Si la primera entrega permanece en el repositorio Identity, mantener este árbol independiente del dominio Identity y referenciar el repositorio Release Agent. No crear copias divergentes en cada producto. El archivo actual es un plan de implementación, no el árbol completo ya aplicado.

## 4. Runbook inicial — VPS principal (OCI)

Destino futuro: `infrastructure/production-oci.md`.

### 4.1. Acceso rápido desde una estación ya configurada

**Windows PowerShell, Linux o macOS:**

```bash
ssh yesode-prod
```

Cuando sea necesario, completar la autenticación y MFA en el navegador abierto por Cloudflare Access. A continuación, desbloquear la clave SSH local con tu passphrase.

**Dentro de la VPS:**

```bash
hostname
whoami
uname -m
```

Esperado:

```text
yesode-identity-01
filipe
aarch64
```

Para Davi, el nombre de usuario será `davi`, cuando su clave y su política de acceso estén validadas.

**DETENTE** si el hostname o la arquitectura difieren. No ejecutes despliegues, migraciones, limpieza de disco ni comandos administrativos antes de identificar el entorno.

### 4.2. Configurar un Windows nuevo

1. Abrir PowerShell.
2. Verificar los clientes instalados:

```powershell
Get-Command ssh -ErrorAction SilentlyContinue
Get-Command cloudflared -ErrorAction SilentlyContinue
```

3. Si falta OpenSSH Client, instalarlo mediante la característica opcional de Windows (PowerShell elevado):

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
```

4. Si falta `cloudflared`:

```powershell
winget install --id Cloudflare.cloudflared -e
```

Volver a abrir PowerShell y validar `ssh -V` y `cloudflared --version`.

5. Crear la carpeta SSH, si es necesario, y listar solo los nombres de las claves:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.ssh" | Out-Null
Get-ChildItem "$env:USERPROFILE\.ssh" -Force |
  Select-Object Name, Length, LastWriteTime
```

6. En el desktop original, la clave validada era `~/.ssh/yesode-identity`. Si existe y corresponde a la clave ya autorizada, puede usarse en ese dispositivo. **En un equipo nuevo, preferir una nueva clave individual**, sin sobrescribir claves existentes.

```powershell
ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\.ssh\yesode-identity-notebook"
ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-notebook.pub"
```

Definir una passphrase exclusiva. Compartir solo el archivo `.pub` por el canal interno autenticado y confirmar el fingerprint con el administrador que hará el registro. Nunca copiar la clave privada del otro fundador ni exponer su passphrase.

7. Editar el archivo `config` sin extensión, preservando los demás hosts:

```powershell
notepad "$env:USERPROFILE\.ssh\config"
```

Configuración original recuperada del histórico:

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

En el notebook con la nueva clave, sustituir únicamente `IdentityFile` por `~/.ssh/yesode-identity-notebook`. Para Davi, usar `User davi` y la ruta de su clave personal. Mantener el alias y los demás parámetros. Si el ejecutable no se encuentra, usar la ruta real de `cloudflared`, respetando comillas cuando haya espacios.

8. Comprobar la configuración efectiva y conectar:

```powershell
ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
Resolve-DnsName ssh-identity.yesode.com
ssh yesode-prod
```

Configurar el acceso en Linux/macOS es equivalente usando `~/.ssh/config`; instalar `cloudflared` por los canales oficiales y ajustar la ruta del ejecutable si es necesario.

### 4.3. Autorizar una clave nueva (operador existente)

Solo un administrador autorizado y con sesión funcional puede registrar la **clave pública** en `authorized_keys` del usuario correcto. Comprobar autorización y fingerprint por un canal independiente; no pegar contenido de origen desconocido.

- Validar la identidad de la persona y del dispositivo.
- Hacer una copia de seguridad restringida de `authorized_keys` antes de modificarlo.
- Agregar solo la línea de la clave pública acordada, sin sustituir las claves existentes.
- Asegurar propiedad del usuario y permisos restringidos: directorio `.ssh` 0700, archivo `authorized_keys` 0600.
- Mantener la sesión administrativa anterior abierta; probar una segunda sesión con la clave nueva.
- Validar el acceso y registrar fecha, operador, dispositivo y fingerprint pública. Nunca registrar la clave privada.
- Revocar solo la clave perdida/comprometida, no todas las claves de una cuenta.

Si nadie tiene acceso funcional, seguir el procedimiento formal de recuperación mediante la consola OCI con cuenta autorizada. No abrir SSH público, habilitar contraseña en producción ni desactivar MFA para eludir el problema.

### 4.4. Verificar fingerprint del host

En la primera conexión o cuando haya aviso de cambio de clave, comparar la fingerprint presentada por el cliente con una fuente confiable (consola OCI o administrador conectado previamente):

```bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

Si no coincide, interrumpir el acceso. No usar `StrictHostKeyChecking=no` ni borrar `known_hosts` indiscriminadamente. En caso de reinstalación legítima, registrar el cambio y actualizar solo la entrada del host tras validación independiente.

### 4.5. Diagnóstico de solo lectura de producción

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

Si es necesario, verificar la configuración efectiva (sin archivos de secretos):

```bash
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -S DOCKER-USER
```

Expectativa histórica: root SSH denegado, contraseña denegada, autenticación por clave, `MaxAuthTries 4`, log VERBOSE; firewall IPv6 y controles Docker configurados. Confirmar sin alterar el host. La política de Cloudflare y las reglas OCI también deben revisarse por separado; no inferir la ausencia de exposición solo con los comandos anteriores.

### 4.6. Directorios operativos históricos

| Ruta | Propósito |
|---|---|
| `/opt/yesode/infrastructure` | Infraestructura y compose |
| `/opt/yesode/releases/identity` | Artefactos y manifiestos de release |
| `/opt/yesode/scripts` | Scripts operativos |
| `/opt/yesode/services/identity` | Definiciones y archivos del servicio |
| `/etc/yesode/identity` | Configuración de producción |
| `/etc/yesode/secrets` | Secretos de runtime; acceso restringido |
| `/etc/yesode/backup` | Configuración de backup |
| `/var/lib/yesode/identity` | Datos persistentes |
| `/var/backups/yesode` | Backups locales y evidencias |

Las rutas específicas de compose/release variaron durante pruebas y despliegues manuales. No elegir una versión por la fecha del directorio; validar el release activo y la versión aprobada antes de usar scripts.

## 5. Runbook inicial — VM local de build y contingencia (Hyper-V)

Destino futuro: `infrastructure/local-ci-hyperv.md`.

### 5.0. Crear la VM desde cero — paso a paso

**Solo para una VM nueva.** Si la VM o el VHDX existen, no sobrescribir; seguir 5.1. Todos los comandos Windows de esta sección se ejecutan en el desktop/notebook que hospedará Hyper-V, en PowerShell elevado. No afectan a OCI.

#### Paso 1 — Habilitar Hyper-V

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent, TotalPhysicalMemory
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfLogicalProcessors
Get-Volume -DriveLetter D
~~~

Si está deshabilitado, ejecutar:

~~~powershell
Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
~~~

Guardar el trabajo y reiniciar cuando se solicite. Después:

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent
Get-Service vmms, vmcompute, hns
Get-VMSwitch
~~~

Esperado: Enabled, HypervisorPresent True. Si no hay unidad D:, elegir otro volumen con espacio suficiente y ajustar la variable base. Verificar soporte de la edición de Windows y virtualización en el firmware.

#### Paso 2 — ISO y carpetas

~~~powershell
$base = "D:\Yesode\infrastructure"
New-Item -ItemType Directory -Force -Path "$base\iso","$base\virtual-machines" | Out-Null
~~~

Descargar Ubuntu Server 24.04 LTS **amd64** desde https://releases.ubuntu.com/24.04/ y guardar la ISO en D:\Yesode\infrastructure\iso. Descargar la lista SHA256SUMS de la misma release, verificar su firma según la documentación de Ubuntu y comparar con:

~~~powershell
$iso = Get-ChildItem "$base\iso" -Filter "ubuntu-24.04*-live-server-amd64.iso" |
  Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $iso) { throw "ISO nao encontrada" }
Get-FileHash -Algorithm SHA256 -Path $iso.FullName
~~~

No continuar si el hash no coincide.

#### Paso 3 — Crear la VM Generation 2

Perfil inicial propuesto: 4 vCPUs, RAM dinámica 4/4/12 GB, disco VHDX dinámico con límite de 80 GB. El desktop original se ajustó posteriormente y los logs confirmaron 16 vCPUs y RAM dinámica 8/16/24 GB. No aplicar la configuración mayor automáticamente al notebook.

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

#### Paso 4 — Instalar Ubuntu

~~~powershell
Start-VM -Name "yesode-ci-local-01"
vmconnect.exe localhost yesode-ci-local-01
~~~

En el instalador de Ubuntu Server:

1. Seleccionar idioma/teclado e instalación Ubuntu Server.
2. Usar DHCP y confirmar acceso al mirror.
3. Seleccionar el disco virtual de 80 GB, comprobando que está dentro de la VM.
4. Hostname: **yesode-ci-local-01**; usuario: **filipe**; contraseña fuerte e individual.
5. Marcar Install OpenSSH server. No seleccionar servicios opcionales innecesarios.
6. Finalizar la instalación y reiniciar; si es necesario, apagar normalmente y expulsar la ISO. En la VM apagada:

~~~powershell
$vm = "yesode-ci-local-01"
Set-VMDvdDrive -VMName $vm -Path $null
Set-VMFirmware -VMName $vm -FirstBootDevice (Get-VMHardDiskDrive -VMName $vm | Select-Object -First 1)
Start-VM -Name $vm
vmconnect.exe localhost $vm
~~~

#### Paso 5 — Configurar Ubuntu y SSH (consola de la VM)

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

En Windows, descubrir y probar la IP mediante el paso 5.1. Para crear una clave exclusiva de la VM, sin sobrescribir la existente:

~~~powershell
ssh-keygen -t ed25519 -C "filipe-yesode-ci-local" -f "$HOME\.ssh\yesode-ci-local"
Get-Content "$HOME\.ssh\yesode-ci-local.pub"
~~~

Verificar la fingerprint por VMConnect y registrar solo la clave pública en el usuario filipe siguiendo 4.3, esta vez en la VM local. Probar en una segunda sesión:

~~~powershell
ssh -i "$HOME\.ssh\yesode-ci-local" -o IdentitiesOnly=yes filipe@IP_ATUAL
~~~

No deshabilitar la contraseña antes de validar la clave y la consola de recuperación.

#### Paso 6 — Instalar Docker en la VM recién creada

Para una VM existente, revisar paquetes, imágenes y volúmenes; no reinstalar innecesariamente.

~~~bash
sudo apt update
sudo apt install -y ca-certificates curl git jq unzip
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

# Ubuntu 24.04 LTS (noble). Verificar /etc/os-release antes de continuar.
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

El histórico usó live-restore y límite de logs json-file (10m/3). En una VM nueva, tras verificar que no existe configuración necesaria, documentar esos parámetros en daemon.json; no sobrescribir configuraciones de un host existente. No exponer el socket Docker a la red.

#### Paso 7 — Cuenta de servicio y runner GitHub Actions (opcional)

~~~bash
getent group docker
id yesode-runner || sudo useradd -m -s /bin/bash yesode-runner
sudo usermod -aG docker yesode-runner
sudo install -d -m 0750 -o yesode-runner -g yesode-runner /opt/yesode/runner
sudo -iu yesode-runner
mkdir -p /opt/yesode/runner/actions-runner
cd /opt/yesode/runner/actions-runner
~~~

En GitHub, entrar al repositorio privado autorizado → Settings → Actions → Runners → New self-hosted runner → Linux x64. Ejecutar los comandos de descarga, hash, extracción y configuración generados en el momento (token temporal, nunca reutilizar el token histórico). Nombre del runner: yesode-ci-local-01. Usar directorios diferentes para runners de repositorios diferentes, como Identity y Release Agent.

Tras configurar, salir de la cuenta de servicio:

~~~bash
exit
sudo bash -c 'cd /opt/yesode/runner/actions-runner && ./svc.sh install yesode-runner && ./svc.sh start && ./svc.sh status'
systemctl list-units --all 'actions.runner.*'
~~~

Activar solo si está autorizado. Comprobar en GitHub si el runner aparece registrado y validar un workflow controlado. No ejecutar código no confiable ni suministrar secretos de producción.

#### Paso 8 — Red alternativa, solo si Default Switch falla

El histórico registró superposición de red en Default Switch. Inspeccionar antes de cambiar. Si el switch externo autorizado ya existe:

~~~powershell
Get-VMSwitch -Name "Yesode-CI-External"
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
vmconnect.exe localhost yesode-ci-local-01
~~~

Para crear un switch externo en un host nuevo, solo en una red confiable y con acceso local (puede interrumpir temporalmente la red de Windows), comprobar el adaptador y sustituir Ethernet por el nombre real:

~~~powershell
Get-NetAdapter | Select-Object Name, Status, InterfaceDescription
New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
~~~

Mantener DHCP. Confirmar IP por VMConnect y probar SSH. No reenviar el puerto 22 por el router. Si falla, volver al switch anterior con acceso local.

#### Paso 9 — Checklist

- [ ] Ubuntu 24.04 LTS, hostname correcto, x86_64.
- [ ] Disco, CPU, memoria y red validados.
- [ ] SSH y VMConnect operativos.
- [ ] Clave individual y fingerprint del host verificada.
- [ ] Docker, Compose y Buildx funcionales.
- [ ] Runner registrado y workflow seguro, cuando sea necesario.
- [ ] Ninguna credencial de producción en la VM.
- [ ] Ningún despliegue automático activado sin aprobación.

### 5.1. Encender, descubrir la IP y conectar

En el **desktop Windows que hospeda Hyper-V**, usa PowerShell con los privilegios necesarios:

```powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm |
  Select-Object Name, SwitchName, Status, IPAddresses
```

Si está apagada:

```powershell
Start-VM -Name "yesode-ci-local-01"
```

Esperar a que Ubuntu inicie y consultar nuevamente las IPs. El último acceso LAN verificado usó `192.168.15.19`, pero esa dirección puede cambiar tras reiniciar o cambiar de red. Las IPs anteriores 172.30.x.x, 172.27.x.x y 10.231.77.10 se observaron en configuraciones previas; no asumir que funcionan.

**Si la IP no aparece o la VM es inaccesible**, usar la consola en el host:

```powershell
vmconnect.exe localhost yesode-ci-local-01
```

En la consola de Ubuntu:

```bash
hostname
ip -br -4 addr
ip route
sudo systemctl is-active ssh
```

Seleccionar la dirección IPv4 de la interfaz de red de la VM, no de un bridge Docker, loopback ni host Windows.

En PowerShell, sustituir por la IP confirmada:

```powershell
$ip = "192.168.15.19" # EJEMPLO: sustituir por la IP actual
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
```

El login histórico usó contraseña. Se recomienda migrar la VM a clave exclusiva de CI, sin quitar la contraseña antes de confirmar el nuevo acceso y mantener disponible la consola VMConnect. No reutilizar la clave de producción. El acceso del notebook fuera de la LAN no está documentado/validado; no publicar el puerto 22 en el router.

### 5.2. Alias opcional para acceso local

Propuesta de configuración tras registrar la clave pública exclusiva de la VM:

```ssh-config
Host yesode-ci
    HostName 192.168.15.19
    User filipe
    IdentityFile ~/.ssh/yesode-ci-local
    IdentitiesOnly yes
    ServerAliveInterval 30
    ServerAliveCountMax 3
```

Actualizar `HostName` cada vez que cambie el DHCP. Validar la fingerprint de la VM mediante VMConnect usando `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` antes del primer acceso o del cambio de IP. No confundir la identidad del host con la del router o de otra máquina que haya pasado a usar la IP antigua.

Después:

```powershell
ssh yesode-ci
```

Dentro de la VM:

```bash
hostname
whoami
uname -m
```

Esperado: `yesode-ci-local-01`, `filipe`, `x86_64`.

### 5.3. Red y configuración de la VM

Histórico de la configuración:

- VM generación 2, Ubuntu Server 24.04 LTS, VHDX inicialmente de 80 GB. El perfil de CPU se cambió durante las pruebas.
- Memoria dinámica inicial observada 4/4/12 GB; posteriormente confirmado por el log 16 vCPUs y 8/16/24 GB, buffer 20%. Confirmar configuración actual antes de replicar.
- VHDX e ISO bajo `D:\Yesode\infrastructure\`.
- Default Switch presentó superposición con la red física durante las pruebas. Hubo un intento de NAT interno con `Yesode-CI-NAT`.
- La última solución registrada utilizó switch externo `Yesode-CI-External` conectado a la interfaz Ethernet y DHCP; conectividad saliente y SSH se observaron tras el cambio.

Confirmar antes de modificar:

```powershell
Get-VMSwitch | Select-Object Name, SwitchType, NetAdapterInterfaceDescription
Get-VMNetworkAdapter -VMName "yesode-ci-local-01" |
  Select-Object SwitchName, Status, IPAddresses
Get-VMMemory -VMName "yesode-ci-local-01"
Get-VMHardDiskDrive -VMName "yesode-ci-local-01" | Select-Object Path
```

No recrear switches, aplicar Netplan ni modificar IP sin necesidad. Esos cambios pueden desconectar el desktop y la VM. La documentación debe prever rollback mediante VMConnect. Para estabilizar el acceso, evaluar reserva DHCP en el router y confirmar propiedad/autorización de la red; no asignar una dirección fija aleatoria.

### 5.4. GitHub Actions Runner local y Docker

La VM tiene la cuenta de servicio `yesode-runner`, con directorio `/opt/yesode/runner` y acceso a Docker. El usuario humano `filipe` opera mediante sudo cuando está autorizado. El acceso al socket Docker equivale a privilegio elevado; no ampliar el grupo indiscriminadamente.

Runners observados históricamente:

- `actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service`
- `actions.runner.YesodeDF-identity.yesode-ci-local-01.service`

Consultar el estado real:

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

No divulgar logs sin revisión. No ejecutar `docker system prune -a --volumes`, borrar VHDX, imágenes, volúmenes ni cachés para recuperar espacio sin inventario y autorización. El histórico mostró uso de disco del 81% en la VM el 24/12; reevaluar antes de nuevos builds.

Validar en GitHub privado:

- `https://github.com/YesodeDF/release-agent` → Settings → Actions → Runners.
- `https://github.com/YesodeDF/identity` → Settings → Actions → Runners.
- Confirmar estado online/idle, labels, alcance, servicio esperado y permisos del workflow.
- Registrar runners y tokens solo por el flujo oficial autenticado cuando sea necesario; no reutilizar tokens de registro del histórico.

La VM local puede seguir usándose para builds y pruebas autorizadas hasta enero. No confundir los servicios de runner GitHub Actions de esta VM con el agente oficial en la VPS OCI. En caso de runner inactivo, verificar si la pausa es intencional antes de iniciar.

## 5A. Runbook inicial — VPS dedicada del Release Agent (OCI)

Destino futuro: `infrastructure/release-agent-oci.md`.

### 5A.1. Inventario recuperado del histórico

| Campo | Valor histórico |
|---|---|
| Instancia | `yesode-release-agent-01` |
| Sistema | Ubuntu 22.04.5 LTS Minimal, AMD x86_64 |
| Shape planeado | `VM.Standard.E2.1.Micro`, 1 GB RAM; confirmar en consola |
| Bastion | `YesodeReleaseBastion` |
| Compartment del Bastion | `yesode-identity-staging` |
| IP privada del destino | `10.20.1.85` |
| Puerto privado | TCP 22 |
| Puerto local del túnel | 2222 |
| Usuario Linux validado | `ubuntu` |
| Clave local histórica | `~/.ssh/yesode-release-agent` |
| Cuenta de ejecución | `yesode-release-agent` |

La planificación original menciona también `yesode-release-validation` como compartment del recurso; confirmar la ubicación efectiva de la instancia en el panel OCI. No reutilizar OCIDs de sesiones antiguas. El Bastion usa sesiones temporales y exige credenciales autorizadas tanto para el túnel como para el host.

### 5A.2. Conectar mediante OCI Bastion (Windows)

1. Abrir PowerShell en el equipo que posee la clave autorizada.
2. Copiar solo la clave pública para crear la sesión:

```powershell
Get-Content "$HOME\.ssh\yesode-release-agent.pub" | Set-Clipboard
```

Si no existe, generar una clave exclusiva para el nuevo dispositivo y gestionar el registro en el servidor por un administrador autorizado; la clave de producción no es sustituta. No enviar la clave privada.

3. Acceder a OCI → Identity & Security → Bastion → `YesodeReleaseBastion` → Sessions → Create session.
4. Configurar **SSH port forwarding session**, nombre `YesodeReleaseAdmin`, target IP histórico `10.20.1.85` (confirmar en consola), puerto 22, TTL hasta 180 minutos y la clave pública copiada. Confirmar que la red cliente está autorizada por la allowlist del Bastion.
5. Esperar estado **Active**. Copiar el nuevo SSH command generado por OCI. Sustituir el placeholder de la clave por la ruta de la clave privada correspondiente a la sesión, y el puerto local por 2222. Preservar el destino e identificador generados por OCI.

Modelo (sustituir los placeholders por el comando de la sesión activa):

```powershell
ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST
```

Mantener el **primer PowerShell abierto** con el túnel. En un segundo PowerShell, ejecutar:

```powershell
ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1
```

Si el equipo usa claves diferentes para el Bastion y el usuario Linux, usar la clave correspondiente en cada etapa. Validar la fingerprint por una fuente confiable antes de aceptar el host. La primera sesión solo reenvía el puerto; la segunda abre el shell Linux.

### 5A.3. Alias opcional y verificación de entorno

```ssh-config
Host yesode-release
    HostName 127.0.0.1
    Port 2222
    User ubuntu
    IdentityFile ~/.ssh/yesode-release-agent
    IdentitiesOnly yes
    ServerAliveInterval 30
```

Este alias es nuevo; solo funciona mientras el túnel correcto esté activo. No entrar en conflicto con otro port forward en el puerto 2222. Tras conectarse, ejecutar:

```bash
hostname
whoami
uname -m
```

Esperado: `yesode-release-agent-01`, `ubuntu`, `x86_64`. No ejecutar los comandos del agente en la VPS Identity ni en la VM Hyper-V.

### 5A.4. Verificar servicio y política sin promover releases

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

El resultado observado el 22/12/2026 fue: `doctor: OK`, socket activo, timer deshabilitado, `use_systemd_run = true`, `enable_controlled_dispatch = false` y `promotion_mode = "dry_run"`. No interpretar esto como homologación de despliegue automático. Revisar nuevamente en enero; no activar el timer ni cambiar el modo de promoción en esta etapa.

Directorios históricos: `/opt/yesode/release-agent` (instalación), `/etc/yesode/release-agent` (configuración), `/var/lib/yesode/release-tests` (ejecuciones aisladas). No mostrar archivos de entorno/credenciales. El histórico registra integración con OCI Object Storage, OCI Vault HSM, sandbox, manifiestos y recibos; comprobar el estado efectivo al retomar en enero.

### 5A.5. Diagnóstico de conexión

- Sesión expirada: crear otra sesión Bastion autorizada, copiar su nuevo comando y mantener el túnel abierto.
- Puerto 2222 ocupado: identificar el proceso; elegir otro puerto libre en ambos comandos, nunca terminar un proceso desconocido.
- Timeout: verificar sesión Active, allowlist, IP privada y ruta/NSG de acceso del Bastion.
- Permission denied: verificar por separado la clave de la sesión Bastion y la clave autorizada del usuario Linux. No habilitar contraseña ni IP pública para eludir.
- Cerrar el shell y luego el túnel al terminar. Revocar la sesión en la consola si ya no es necesaria.

## 6. Operación segura e integración entre los hosts

Destino futuro: `operations/release-process.md`.

### 6.1. Regra de identidad del entorno

Antes de una acción que afecte archivos, imágenes o contenedores, usar una guarda explícita.

**Producción:**

```bash
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }
```

**VPS Release Agent:**

```bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
```

**CI local:**

```bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
```

Usar en scripts o subshell; documentar la salida y evitar ejecutar en el host equivocado.

### 6.2. Principio de entrega — del flujo actual al objetivo

**Objetivo futuro:** merge en la rama main de GitHub inicia el flujo en el Release Agent, sin aprobación previa para iniciar build/pruebas; la promoción a producción sigue condicionada a las políticas y a la homologación.

1. Detectar el merge mediante webhook autenticado o consulta controlada a la API de GitHub.
2. Fijar commit, aplicar cola persistente e idempotencia por proyecto/versión.
3. Obtener código/artefactos, compilar y probar en un ejecutor aislado del agente y de las credenciales de firma.
4. Armar el candidato con imágenes ARM64, SBOM, análisis, manifiestos y firmas; validar recibos e integración HSM.
5. Publicar o promover exclusivamente candidato aprobado, por proyecto y entorno, incluyendo verificación en destino, backup, migración, health checks y rollback.
6. Medir la capacidad de la VPS antes de ejecutar builds completos: la microinstancia históricamente se planeó para validaciones ligeras, no compilación .NET/Rust/Node, emulación ARM64 ni builds concurrentes. Si es insuficiente, mantener la VPS como orquestador/validador y usar un ejecutor de build separado (VM local hasta evolución de infraestructura), sin transferir secretos de producción. Aprobar costos antes de escalar.

**Flujo provisional de build manual hasta enero:**

1. Desarrollar y probar en la máquina local/VM CI.
2. Construir imágenes para la arquitectura de producción (`linux/arm64`), aunque el host CI sea AMD64; validar configuración de builder y soporte de plataforma.
3. Fijar versión/commit y verificar hashes/firmas conforme a la política de release.
4. Generar artefacto reproducible, manifiesto y evidencias de pruebas.
5. Aprobar promoción manual a producción por persona autorizada.
6. Transferir artefacto por el canal aprobado; SSH/SCP vía alias validado se usó en el histórico.
7. Ejecutar las etapas de backup, migración, despliegue y health checks conforme al runbook específico del producto.
8. Mantener la versión anterior y plan de rollback probado. Confirmar compatibilidad de migraciones antes de revertir.

Ejemplo de transporte, solo tras aprobación y con artefacto real:

```powershell
# Desktop con acceso a ambos hosts; validar hashes antes y después.
scp "filipe@IP_ATUAL_DA_VM:~/ARTEFATO_VALIDADO" .
scp ".\ARTEFATO_VALIDADO" yesode-prod:~/
```

El ejemplo no despliega ni activa ninguna versión. No almacenar credenciales de producción en la VM de CI por comodidad. La automatización futura debe usar credenciales de alcance mínimo separadas de cuentas humanas, aprobación de entorno y protección de ramas; tratar el runner como un entorno sensible.

### 6.3. Diagnóstico de fallos

| Síntoma | Acción segura |
|---|---|
| `ssh: Could not resolve hostname yesode-prod` | Verificar archivo SSH config y `ssh -G yesode-prod`. |
| `cloudflared` no encontrado | Instalar/verificar PATH; volver a abrir terminal. |
| Fallo de Access/MFA o token expirado | Validar reloj, conectividad y política Access; volver a autenticarse. |
| Error SSH `Permission denied (publickey)` | Verificar usuario, ruta de la clave y fingerprint pública; confirmar registro del dispositivo en el servidor. |
| Aviso `REMOTE HOST IDENTIFICATION HAS CHANGED` | Detenerse y comparar fingerprint por canal confiable. |
| Timeout en la VM local | Confirmar VM encendida, IP actual, switch, red local y puerto 22; usar VMConnect. |
| Fallo de internet dentro de la VM | Validar ruta, DNS y conectividad; no modificar la OCI. |
| Runner offline | Consultar servicio, conectividad y GitHub; verificar si la pausa es intencional. |
| `permission denied` en Docker | Confirmar usuario y política sudo/cuenta de servicio; no dar chmod 777 en el socket. |
| Disco lleno | Inventariar consumo, preservar volúmenes y backups, aprobar limpieza específica. |

Comandos de diagnóstico útiles en Windows:

```powershell
Get-Date
Get-Service W32Time
Resolve-DnsName ssh-identity.yesode.com
ssh -v yesode-prod
```

El histórico contiene un incidente causado por el reloj incorrecto del notebook. Verificar sincronización antes de alterar certificados, tokens, túnel o SSH. Revisar la salida de debug antes de compartir; URLs de autenticación y datos sensibles no pertenecen a los tickets.

## 7. Gestión de accesos, continuidad y seguridad

Destino: `operations/access-management.md`, `operations/incident-response.md` y `operations/backup-restore.md`.

### Controles obligatorios

- Cuentas nominales, claves exclusivas por persona/dispositivo y MFA en Cloudflare.
- Revisar la aplicación Access que protege `ssh-identity.yesode.com` y el túnel asociado. No cambiar la ruta SSH existente durante ajustes de las rutas públicas de los productos.
- Inventariar el acceso de Filipe y Davi, probar recovery con el segundo responsable y registrar solo metadados públicos de la clave.
- Usar un cofre autorizado de secretos para recuperación; no usar Git, ChatGPT ni capturas de pantalla como cofre.
- Aplicar secret scanning antes de commit; no incorporar el historial de conversaciones, salidas completas de terminal ni exports de configuración en Markdown.
- Validar reglas OCI, firewall IPv4/IPv6, Docker y alcance de puertos; no abrir ingreso SSH público como solución de contingencia.
- Revisar si el runner local debe permanecer activo; impedir ejecución de código no confiable en runners privilegiados y separar workflows de build de autorización de despliegue.
- En caso de pérdida de dispositivo, revocar sesión Access y clave específica, revisar logs y rotar secretos afectados con un administrador autorizado.
- En indisponibilidad total de Access, recuperar mediante la consola OCI autorizada; no improvisar bypass.
- Documentar backups cifrados, destino fuera del host cuando se apruebe, retención, recuperación probada y responsabilidades. No afirmar éxito de restore sin ejecutar una prueba.

El Master Plan de Identity establece costo adicional inicial de R$ 0 en la OCI actual, límite de R$ 250/mes para evolución, SLO inicial 99,5%, RPO 1 hora y RTO 4 horas, estos tres objetivos sujetos a validación. Son metas, no garantías. La VPS del Release Agent y la VM local no constituyen redundancia de producción de la VPS Identity.

## 8. Plan de implementación

### Fase 0 — Levantamiento y decisión de fuente oficial (P0)

**Responsable propuesto:** Filipe; revisión Davi.

- [ ] Elegir repositorio privado oficial y confirmar permisos de ambos fundadores.
- [ ] Crear rama `docs/yesode-infrastructure` sin alterar código ni infraestructura.
- [ ] Validar la lista de hosts y qué servicios están en producción.
- [ ] Comprobar el estado del acceso de Davi y del notebook de Filipe.
- [ ] Comprobar la última red de la VM y su IP sin reiniciar ni cambiar configuración.
- [ ] Confirmar VPS Release Agent, compartment, shape, IP privada y estado de Bastion sin alterar la configuración.
- [ ] Clasificar información y establecer convención de enlaces y owners.

**Aceptación:** inventario firmado por ambos responsables; brechas identificadas como pendientes.

### Fase 1 — Documentación de acceso (P0)

- [ ] Generar `README.md` (atajos de acceso, responsables, paradas de seguridad).
- [ ] Crear `infrastructure/overview.md`, `production-oci.md`, `release-agent-oci.md`, `local-ci-hyperv.md`, `network.md` a partir de las secciones 2, 4, 5 y 5A de este plan.
- [ ] Crear `templates/ssh-config.example` con placeholders de claves locales e IP de la VM.
- [ ] Crear `operations/access-management.md` y lista de verificación de onboarding.
- [ ] Probar `ssh yesode-prod`, acceso por Bastion a la VPS Release Agent y acceso local en una estación ya configurada.
- [ ] Probar onboarding de un equipo nuevo y acceso de Davi, con clave propia.
- [ ] Verificar fingerprints por una segunda fuente confiable.

**Aceptación:** un operador autorizado sin historial previo consigue seguir el runbook; el acceso de ambos responsables se confirma o la dependencia queda nominalmente registrada.

### Fase 2 — Operación/continuidad (P1)

- [ ] Crear `health-checks.md`, `incident-response.md` y `backup-restore.md`.
- [ ] Mapear scripts reales del repositorio Identity: `infrastructure/production/scripts/backup.sh`, `restore.sh`, `validate-environment.sh`, `migrate.sh` y `provision-infra.sh`. Validar versión, parámetros y dependencias; no duplicar scripts.
- [ ] Mapear logs/estado de los servicios, pruebas de salud y canales de alerta.
- [ ] Validar documentación de recuperación por consola OCI y VMConnect sin interrumpir el servicio.
- [ ] Medir RPO/RTO mediante prueba controlada de recuperación y registrar desviaciones.

**Aceptación:** procedimiento de diagnóstico reproducible; recuperación y backup tienen evidencias y próximos pasos, sin prometer continuidad no medida.

### Fase 3 — Release Agent (P1; enero/2027)

- [ ] Crear `operations/release-process.md` y enlazar los workflows y README del Release Agent.
- [ ] Comprobar runners, labels, permisos de repositorio, espacio en disco y arquitectura del builder.
- [ ] Validar build, pruebas, manifiesto y artefactos ARM64 sin despliegue.
- [ ] Definir detección de merge en GitHub, cola persistente, ejecutor aislado y promoción controlada.
- [ ] Medir CPU/RAM/disco en la VPS Release Agent y aprobar estrategia de ejecución de builds antes de ampliar el alcance.
- [ ] Definir separación de entornos, approval gate, secreto de despliegue y rollback.
- [ ] Validar escenario de indisponibilidad del desktop y procedimiento manual aprobado.
- [ ] Solo tras aprobación, planificar la activación de la automatización de producción.

**Aceptación:** candidato construido y validado localmente; ninguna promoción automática habilitada sin decisión explícita.

### Fase 4 — Revisión y mantenimiento (P1)

- [ ] Revisar PR exclusivamente documental.
- [ ] Ejecutar lint de Markdown, enlaces relativos, verificación de snippets y secret scanning en el diff.
- [ ] Marcar páginas con owner, última validación, estado y próxima revisión.
- [ ] Publicar en la rama predeterminada solo tras revisión.
- [ ] Actualizar CHANGELOG e incluir mantenimiento documental en la Definition of Done de cambios de infraestructura.

**Aceptación:** los enlaces resuelven, ninguna credencial detectada, instrucciones validadas y revisión del otro fundador registrada.

## 9. Estándar de runbooks y Definition of Done

Cada runbook debe contener:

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

- [ ] Cada comando identifica dónde ejecutarlo: desktop, VM local, OCI Identity u OCI Release Agent.
- [ ] Los comandos de lectura y los que modifican estado están claramente separados.
- [ ] Hosts, puertos, IPs y usuarios verificados; parámetros dinámicos identificados.
- [ ] Claves privadas, contraseñas, tokens y URLs de autenticación ausentes.
- [ ] Enlaces a scripts existentes y referencia a versión aprobada.
- [ ] Acceso del segundo responsable validado.
- [ ] Procedimientos de recuperación registrados y probados en condiciones seguras.
- [ ] Revisión humana y aprobación del PR.

## 10. Pendientes explícitos

| Prioridad | Pendiente | Condición de cierre |
|---|---|---|
| P0 | SSH del notebook de Filipe | Clave exclusiva registrada, Access/MFA y login exitosos. El histórico del 24/12 indicó que el alias no estaba configurado en el notebook. |
| P0 | Acceso de Davi | Prueba de Access + SSH con clave propia y sudo según autorización; no asumir que el registro está concluido. |
| P0 | Fuente oficial privada | Confirmar repositorio y accesos de los responsables. |
| P0 | Fingerprints de los hosts | Comprobar por consola/administrador confiable y registrar en lugar restringido. |
| P0 | Bastion del Release Agent | Confirmar nueva sesión, clave y acceso a los dos hosts OCI por separado. |
| P1 | Capacidad de la VPS Release Agent | Medir recursos y validar dónde se ejecutarán los builds sin comprometer el agente. |
| P1 | Estado del switch e IP de la VM | Validar el switch activo y definir descubrimiento/reserva DHCP. |
| P1 | SSH de la VM local por clave | Probar ruta independiente de producción antes de deshabilitar contraseña. |
| P1 | Capacidad y disponibilidad del runner | Revisar disco, proceso de recuperación y alcance de credenciales antes de enero. |
| P1 | Backup y continuidad de OCI | Probar restauración, medir RPO/RTO y evaluar costos sin superar el límite aprobado. |

## 11. Referencias y trazabilidad

Fuentes privadas: historial consolidado `yesode.md` (exportación del 24/12/2026), conversaciones **Hospedagem de API Banco e Front-end** (Conversación 27) y **Verificar HyperV** (Conversación 30). Buscar por los literales `Host yesode-prod`, `ProxyCommand cloudflared access ssh --hostname %h`, `yesode-ci-local-01`, `Yesode-CI-External`, `actions.runner.YesodeDF-release-agent` `192.168.15.19`, `YesodeReleaseBastion`, `yesode-release-agent-01`, `10.20.1.85`, `promotion_mode = "dry_run"` y la conversación del 24/12 a las 01:30 sobre la arquitectura definitiva. La conversación original indicada por el usuario: https://chatgpt.com/c/6b209836-75fc-83e8-8f03-3e2ec80f018e (privada). Los logs comprueban accesos históricos, no el estado en esta fecha.

Documentación oficial consultada para los procedimientos propuestos:

- Cloudflare: conexión SSH con cloudflared en el cliente — https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-cloudflared-authentication/
- Docker: https://docs.docker.com/engine/install/ubuntu/
- GitHub: https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmfirmware
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmmemory
- Ubuntu: https://releases.ubuntu.com/24.04/
- OCI: creación de sesión de port forwarding — https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/create-session-port-forwarding.htm
- OCI: conexión a sesión de port forwarding — https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/connect-port-forwarding.htm
- Microsoft Learn: Get-VMNetworkAdapter — https://learn.microsoft.com/en-us/powershell/module/hyper-v/get-vmnetworkadapter
- Microsoft Learn: diagnóstico de IP ausente en Get-VMNetworkAdapter — https://learn.microsoft.com/pt-br/troubleshoot/windows-server/virtualization/get-vmnetworkadapter-doesnt-report-ip-addresses

**Límite de esta entrega:** no se ejecutó ningún inicio de sesión, cambio de DNS, firewall, runner, release, credencial, configuración de SSH ni push. El estado del entorno debe ser validado por los responsables. Las instrucciones de onboarding, alias local, procesos y estructura de directorios nuevos son propuestas para implementación.
