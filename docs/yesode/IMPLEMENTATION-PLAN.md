# Yesode — Plano de implementação da documentação interna

**Versão:** 1.2 — acesso completo e criação da VM local  
**Data:** 26/12/2026  
**Classificação:** Internal / Restricted — engenharia e operações  
**Escopo:** `docs/yesode/`  
**Responsáveis propostos:** Filipe (engenharia/infraestrutura), Davi (revisão e continuidade)  
**Estado:** proposta técnica; comandos de acesso recuperados do histórico, sem nova conexão aos hosts nesta revisão.

## 1. Objetivo

Criar uma fonte oficial e versionada para operar a infraestrutura da Yesode sem depender do histórico de conversas do ChatGPT, de configurações que só existem no desktop de um fundador ou de instruções dispersas em repositórios.

Na primeira entrega, um administrador autorizado deve conseguir:

- Configurar o SSH em um computador novo e acessar a VPS principal com Cloudflare Access, MFA e chave pessoal.
- Conectar-se à VPS dedicada do Release Agent pelo OCI Bastion.
- Encontrar o IP atual da VM local de build/contingência e conectar-se por SSH ou pelo console Hyper-V.
- Identificar o ambiente correto antes de executar comandos.
- Consultar a saúde dos hosts e dos runners sem modificar produção.
- Resolver falhas comuns e acionar o outro administrador em caso de perda de acesso.

A documentação não deve conter chaves privadas, senhas, tokens, cookies de Access, valores de secrets ou dumps de configuração sensíveis. O histórico bruto `yesode.md` é fonte de pesquisa privada, não material a ser publicado no repositório.

## 2. Inventário operacional inicial

Dados observados no histórico até 24/12/2026. Confirmar novamente antes de marcar uma página como validada.

| Atributo | Produção OCI | Release Agent OCI | Build/CI local |
|---|---|---|---|
| Nome | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |
| Plataforma | Oracle Cloud | Oracle Cloud | Hyper-V no desktop Windows de Filipe |
| Sistema observado | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |
| Arquitetura | aarch64 / linux/arm64 | x86_64 / linux/amd64 | x86_64 / linux/amd64 |
| Administração | Cloudflare Access + Tunnel + SSH | OCI Bastion, SSH port forwarding | SSH LAN / VMConnect |
| Endereço | `ssh-identity.yesode.com` | IPv4 privado histórico: `10.20.1.85` | DHCP; último IPv4: `192.168.15.19` |
| Alias SSH | `yesode-prod` | `yesode-release` (proposto; exige túnel ativo) | `yesode-ci` (proposto) |
| Operador | `filipe`; Davi a validar | `ubuntu` (validado historicamente) | `filipe` |
| Serviço | Identity e serviços de produção aprovados | `yesode-release-agent` | `yesode-runner` |
| Função | Runtime e deploy de serviços | Orquestração e validação de releases; CI/CD centralizado futuro | Build, testes, desenvolvimento e contingência |
| Última evidência relevante | Login 24/12, 02:34 UTC | Login e doctor OK, 22/12 | Login 24/12, 02:47 UTC |

**São três máquinas distintas.** A VM local não hospeda a instância oficial do Release Agent. Foi criada como alternativa para executar builds e jobs quando os minutos do GitHub Actions ficaram indisponíveis. A segunda VPS OCI foi criada para o Release Agent e deve permanecer dedicada à cadeia de release.

### 2.1. Topologia atual e objetivo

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
    A -->|"Sessão SSH temporária"| B --> R
    W -->|"VMConnect / SSH LAN"| V
    GH -->|"CI e manifests existentes"| O
    V -.->|"Build local / contingência"| O
    O -->|"Artefatos candidatos"| R
    GH -.->|"Meta: merge dispara fluxo diretamente"| R
    R -.->|"Promoção verificada e aprovada"| P
```

A meta é centralizar o CI/CD no Release Agent, detectar alterações do GitHub diretamente e eliminar a dependência obrigatória do desktop e dos minutos de runners hospedados. No modelo vigente no histórico, o agente valida candidatos produzidos pelo CI, incluindo transporte OCI e verificações independentes. Evoluir para builds completos e deploy a partir do merge é trabalho futuro, não capacidade já homologada.

**Decisão de calendário:** preservar a VPS dedicada até janeiro de 2027; continuar desenvolvimento e validação local até lá. A promoção automatizada depende dos controles de segurança, testes e capacidade.

## 3. Estrutura proposta

Manter os nomes de arquivos, caminhos, identificadores e exemplos técnicos em inglês. Texto operacional em português, direto e sequencial. Usar os ADRs e runbooks existentes por referência, sem duplicar regras de cada produto.

```text
docs/
├── adr/                              # preservar ADRs existentes
├── runbooks/                         # preservar runbooks de produto
└── yesode/
    ├── README.md                     # índice e acesso rápido
    ├── IMPLEMENTATION-PLAN.md        # este plano
    ├── infrastructure/
    │   ├── overview.md               # inventário e topologia
    │   ├── production-oci.md          # VPS principal e SSH
    │   ├── release-agent-oci.md       # VPS dedicada, Bastion e serviço
    │   ├── local-ci-hyperv.md         # VM local, SSH e VMConnect
    │   └── network.md                # DNS, Access, switches e limites de exposição
    ├── operations/
    │   ├── access-management.md       # onboarding, revogação, fingerprints
    │   ├── health-checks.md            # diagnóstico somente leitura
    │   ├── release-process.md          # build, verificação, aprovação e rollback
    │   ├── backup-restore.md            # referência a scripts + testes de restauração
    │   └── incident-response.md        # perda de acesso e escalonamento
    ├── templates/
    │   ├── ssh-config.example         # sem material criptográfico
    │   ├── runbook-template.md
    │   └── access-validation.md
    └── CHANGELOG.md
```

Destino recomendado: repositório privado escolhido como fonte oficial da infraestrutura compartilhada. Se a primeira entrega ficar no repositório Identity, manter esta árvore independente do domínio Identity e referenciar o repositório Release Agent. Não criar cópias divergentes em cada produto. O arquivo atual é um plano de implementação, não a árvore completa já aplicada.

## 4. Runbook inicial — VPS principal (OCI)

Destino futuro: `infrastructure/production-oci.md`.

### 4.1. Acesso rápido a partir de uma estação já configurada

**Windows PowerShell, Linux ou macOS:**

```bash
ssh yesode-prod
```

Quando necessário, concluir a autenticação e MFA no navegador aberto pelo Cloudflare Access. Em seguida, desbloquear a chave SSH local com sua passphrase.

**Dentro da VPS:**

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

Para Davi, o nome de usuário será `davi`, quando sua chave e sua política de acesso estiverem validadas.

**PARE** se o hostname ou a arquitetura divergirem. Não execute deploy, migração, limpeza de disco ou comandos administrativos antes de identificar o ambiente.

### 4.2. Configurar um Windows novo

1. Abrir PowerShell.
2. Verificar os clientes instalados:

```powershell
Get-Command ssh -ErrorAction SilentlyContinue
Get-Command cloudflared -ErrorAction SilentlyContinue
```

3. Se o OpenSSH Client estiver ausente, instalar pelo recurso opcional do Windows (PowerShell elevado):

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
```

4. Se o `cloudflared` estiver ausente:

```powershell
winget install --id Cloudflare.cloudflared -e
```

Reabrir o PowerShell e validar `ssh -V` e `cloudflared --version`.

5. Criar a pasta SSH, se necessário, e listar apenas os nomes das chaves:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.ssh" | Out-Null
Get-ChildItem "$env:USERPROFILE\.ssh" -Force |
  Select-Object Name, Length, LastWriteTime
```

6. No desktop original, a chave validada era `~/.ssh/yesode-identity`. Se existir e corresponder à chave já autorizada, pode ser usada nesse dispositivo. **Em computador novo, preferir uma nova chave individual**, sem sobrescrever chaves existentes.

```powershell
ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\.ssh\yesode-identity-notebook"
ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-notebook.pub"
```

Definir passphrase exclusiva. Compartilhar somente o arquivo `.pub` pelo canal interno autenticado e confirmar a fingerprint com o administrador que fará o cadastro. Nunca copiar a chave privada do outro fundador ou expor sua passphrase.

7. Editar o arquivo `config` sem extensão, preservando os demais hosts:

```powershell
notepad "$env:USERPROFILE\.ssh\config"
```

Configuração original recuperada do histórico:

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

No notebook com a nova chave, substituir apenas `IdentityFile` por `~/.ssh/yesode-identity-notebook`. Para Davi, usar `User davi` e o caminho da chave pessoal dele. Manter o alias e demais parâmetros. Se o executável não for encontrado, usar o caminho real do `cloudflared`, respeitando aspas quando houver espaços.

8. Conferir a configuração efetiva e conectar:

```powershell
ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
Resolve-DnsName ssh-identity.yesode.com
ssh yesode-prod
```

Configurar o acesso em Linux/macOS é equivalente usando `~/.ssh/config`; instalar `cloudflared` pelos canais oficiais e ajustar o caminho do executável, se necessário.

### 4.3. Autorizar uma chave nova (operador existente)

Somente um administrador autorizado e com sessão funcional pode cadastrar a **chave pública** em `authorized_keys` do usuário correto. Conferir autorização e fingerprint por canal independente; não colar conteúdo de origem desconhecida.

- Validar a identidade da pessoa e do dispositivo.
- Fazer backup restrito de `authorized_keys` antes de mudar.
- Adicionar apenas a linha da chave pública acordada, sem substituir as chaves existentes.
- Garantir propriedade do usuário e permissões restritas: diretório `.ssh` 0700, arquivo `authorized_keys` 0600.
- Manter a sessão administrativa antiga aberta; testar uma segunda sessão com a chave nova.
- Validar o acesso e registrar data, operador, dispositivo e fingerprint pública. Nunca registrar a chave privada.
- Revogar somente a chave perdida/comprometida, não todas as chaves de uma conta.

Caso ninguém tenha acesso funcional, seguir o procedimento formal de recuperação via console OCI com conta autorizada. Não abrir SSH público, habilitar senha em produção ou desabilitar MFA para contornar o problema.

### 4.4. Verificar fingerprint do host

Na primeira conexão ou quando houver aviso de alteração de chave, comparar a fingerprint apresentada pelo cliente com uma fonte confiável (console OCI ou administrador conectado anteriormente):

```bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

Se não coincidir, interromper o acesso. Não usar `StrictHostKeyChecking=no` nem apagar `known_hosts` indiscriminadamente. Em caso de reinstalação legítima, registrar a mudança e atualizar apenas a entrada do host após validação independente.

### 4.5. Diagnóstico somente leitura da produção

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

Se necessário, verificar a configuração efetiva (sem arquivos de segredo):

```bash
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -S DOCKER-USER
```

Expectativa histórica: root SSH negado, senha negada, autenticação por chave, `MaxAuthTries 4`, log VERBOSE; firewall IPv6 e controles Docker configurados. Confirmar sem alterar o host. A política do Cloudflare e as regras OCI também precisam ser revisadas separadamente; não inferir a ausência de exposição apenas dos comandos acima.

### 4.6. Diretórios operacionais históricos

| Caminho | Finalidade |
|---|---|
| `/opt/yesode/infrastructure` | Infraestrutura e compose |
| `/opt/yesode/releases/identity` | Artefatos e manifests de release |
| `/opt/yesode/scripts` | Scripts operacionais |
| `/opt/yesode/services/identity` | Definições e arquivos do serviço |
| `/etc/yesode/identity` | Configuração de produção |
| `/etc/yesode/secrets` | Segredos de runtime; acesso restrito |
| `/etc/yesode/backup` | Configuração de backup |
| `/var/lib/yesode/identity` | Dados persistentes |
| `/var/backups/yesode` | Backups locais e evidências |

Os caminhos específicos do compose/release variaram durante testes e deploys manuais. Não escolher uma versão pela data do diretório; validar o release ativo e a versão aprovada antes de usar scripts.

## 5. Runbook inicial — VM local de build e contingência (Hyper-V)

Destino futuro: `infrastructure/local-ci-hyperv.md`.

### 5.0. Criar a VM do zero — passo a passo

**Somente para uma VM nova.** Se a VM ou o VHDX existir, não sobrescrever; seguir 5.1. Todos os comandos Windows desta seção são executados no desktop/notebook que hospedará o Hyper-V, em PowerShell elevado. Não afetam a OCI.

#### Passo 1 — Habilitar Hyper-V

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent, TotalPhysicalMemory
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfLogicalProcessors
Get-Volume -DriveLetter D
~~~

Se desabilitado, executar:

~~~powershell
Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
~~~

Salvar o trabalho e reiniciar quando solicitado. Depois:

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent
Get-Service vmms, vmcompute, hns
Get-VMSwitch
~~~

Esperado: Enabled, HypervisorPresent True. Se não houver unidade D:, escolher outro volume com espaço suficiente e ajustar a variável base. Verificar suporte da edição Windows e virtualização no firmware.

#### Passo 2 — ISO e pastas

~~~powershell
$base = "D:\Yesode\infrastructure"
New-Item -ItemType Directory -Force -Path "$base\iso","$base\virtual-machines" | Out-Null
~~~

Baixar Ubuntu Server 24.04 LTS **amd64** em https://releases.ubuntu.com/24.04/ e salvar a ISO em D:\Yesode\infrastructure\iso. Baixar a lista SHA256SUMS da mesma release, verificar sua assinatura segundo a documentação Ubuntu e comparar com:

~~~powershell
$iso = Get-ChildItem "$base\iso" -Filter "ubuntu-24.04*-live-server-amd64.iso" |
  Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $iso) { throw "ISO nao encontrada" }
Get-FileHash -Algorithm SHA256 -Path $iso.FullName
~~~

Não prosseguir se o hash não corresponder.

#### Passo 3 — Criar a VM Generation 2

Perfil inicial proposto: 4 vCPUs, RAM dinâmica 4/4/12 GB, disco VHDX dinâmico com limite de 80 GB. O desktop original foi posteriormente ajustado e os logs confirmaram 16 vCPUs e RAM dinâmica 8/16/24 GB. Não aplicar a configuração maior automaticamente ao notebook.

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

#### Passo 4 — Instalar Ubuntu

~~~powershell
Start-VM -Name "yesode-ci-local-01"
vmconnect.exe localhost yesode-ci-local-01
~~~

No instalador Ubuntu Server:

1. Selecionar idioma/teclado e instalação Ubuntu Server.
2. Usar DHCP e confirmar acesso ao mirror.
3. Selecionar disco virtual de 80 GB, conferindo que está dentro da VM.
4. Hostname: **yesode-ci-local-01**; usuário: **filipe**; senha forte e individual.
5. Marcar Install OpenSSH server. Não selecionar serviços opcionais desnecessários.
6. Concluir instalação e reiniciar; se necessário, desligar normalmente e ejetar a ISO. Na VM desligada:

~~~powershell
$vm = "yesode-ci-local-01"
Set-VMDvdDrive -VMName $vm -Path $null
Set-VMFirmware -VMName $vm -FirstBootDevice (Get-VMHardDiskDrive -VMName $vm | Select-Object -First 1)
Start-VM -Name $vm
vmconnect.exe localhost $vm
~~~

#### Passo 5 — Configurar Ubuntu e SSH (console da VM)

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

No Windows, descobrir e testar o IP pelo passo 5.1. Para criar chave exclusiva da VM, sem sobrescrever existente:

~~~powershell
ssh-keygen -t ed25519 -C "filipe-yesode-ci-local" -f "$HOME\.ssh\yesode-ci-local"
Get-Content "$HOME\.ssh\yesode-ci-local.pub"
~~~

Conferir a fingerprint pelo VMConnect e cadastrar apenas a chave pública no usuário filipe seguindo 4.3, desta vez na VM local. Testar em segunda sessão:

~~~powershell
ssh -i "$HOME\.ssh\yesode-ci-local" -o IdentitiesOnly=yes filipe@IP_ATUAL
~~~

Não desabilitar senha antes de validar a chave e o console de recuperação.

#### Passo 6 — Instalar Docker na VM recém-criada

Para VM existente, revisar pacotes, imagens e volumes; não reinstalar desnecessariamente.

~~~bash
sudo apt update
sudo apt install -y ca-certificates curl git jq unzip
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

# Ubuntu 24.04 LTS (noble). Verificar /etc/os-release antes de prosseguir.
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

O histórico usou live-restore e limite de logs json-file (10m/3). Em nova VM, após verificar que não existe configuração necessária, documentar esses parâmetros no daemon.json; não sobrescrever configurações de host existente. Não expor socket Docker à rede.

#### Passo 7 — Conta de serviço e runner GitHub Actions (opcional)

~~~bash
getent group docker
id yesode-runner || sudo useradd -m -s /bin/bash yesode-runner
sudo usermod -aG docker yesode-runner
sudo install -d -m 0750 -o yesode-runner -g yesode-runner /opt/yesode/runner
sudo -iu yesode-runner
mkdir -p /opt/yesode/runner/actions-runner
cd /opt/yesode/runner/actions-runner
~~~

No GitHub, entrar no repositório privado autorizado → Settings → Actions → Runners → New self-hosted runner → Linux x64. Executar os comandos de download, hash, extração e configuração gerados na hora (token temporário, nunca reutilizar o token histórico). Nome do runner: yesode-ci-local-01. Usar diretórios diferentes para runners de repositórios diferentes, como Identity e Release Agent.

Após configurar, sair da conta de serviço:

~~~bash
exit
sudo bash -c 'cd /opt/yesode/runner/actions-runner && ./svc.sh install yesode-runner && ./svc.sh start && ./svc.sh status'
systemctl list-units --all 'actions.runner.*'
~~~

Ativar somente se autorizado. Conferir no GitHub se o runner aparece registrado, validar workflow controlado. Não executar código não confiável nem fornecer segredos de produção.

#### Passo 8 — Rede alternativa, somente se o Default Switch falhar

O histórico registrou sobreposição de rede no Default Switch. Inspecionar antes de mudar. Se o switch externo autorizado já existe:

~~~powershell
Get-VMSwitch -Name "Yesode-CI-External"
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
vmconnect.exe localhost yesode-ci-local-01
~~~

Para criar switch externo num host novo, somente em rede confiável e com acesso local (pode derrubar temporariamente a rede Windows), conferir o adaptador e substituir Ethernet pelo nome real:

~~~powershell
Get-NetAdapter | Select-Object Name, Status, InterfaceDescription
New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
~~~

Manter DHCP. Confirmar IP por VMConnect e testar SSH. Não encaminhar porta 22 pelo roteador. Se falhar, retornar ao switch anterior com acesso local.

#### Passo 9 — Checklist

- [ ] Ubuntu 24.04 LTS, hostname correto, x86_64.
- [ ] Disco, CPU, memória e rede validados.
- [ ] SSH e VMConnect operacionais.
- [ ] Chave individual e fingerprint do host conferida.
- [ ] Docker, Compose e Buildx funcionais.
- [ ] Runner registrado e workflow seguro, quando necessário.
- [ ] Nenhuma credencial de produção na VM.
- [ ] Nenhum deploy automático ativado sem aprovação.

### 5.1. Ligar, descobrir o IP e conectar

No **desktop Windows que hospeda o Hyper-V**, use PowerShell com privilégios necessários:

```powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm |
  Select-Object Name, SwitchName, Status, IPAddresses
```

Se estiver desligada:

```powershell
Start-VM -Name "yesode-ci-local-01"
```

Aguardar Ubuntu inicializar e consultar novamente os IPs. O último acesso LAN verificado usou `192.168.15.19`, mas esse endereço pode mudar após reinício ou troca de rede. Os IPs anteriores 172.30.x.x, 172.27.x.x e 10.231.77.10 foram observados em configurações anteriores; não assumir que funcionam.

**Se o IP não aparecer ou a VM estiver inacessível**, usar o console no host:

```powershell
vmconnect.exe localhost yesode-ci-local-01
```

No console Ubuntu:

```bash
hostname
ip -br -4 addr
ip route
sudo systemctl is-active ssh
```

Selecionar o endereço IPv4 da interface de rede da VM, não de um bridge Docker, loopback ou host Windows.

No PowerShell, substituir pelo IP confirmado:

```powershell
$ip = "192.168.15.19" # EXEMPLO: substituir pelo IP atual
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
```

O login histórico utilizou senha. Recomenda-se migrar a VM para chave exclusiva de CI, sem remover senha antes de confirmar o novo acesso e manter console VMConnect disponível. Não reutilizar a chave de produção. Acesso do notebook fora da LAN não está documentado/validado; não publicar a porta 22 no roteador.

### 5.2. Alias opcional para acesso local

Proposta de configuração após cadastrar a chave pública exclusiva da VM:

```ssh-config
Host yesode-ci
    HostName 192.168.15.19
    User filipe
    IdentityFile ~/.ssh/yesode-ci-local
    IdentitiesOnly yes
    ServerAliveInterval 30
    ServerAliveCountMax 3
```

Atualizar `HostName` sempre que o DHCP mudar. Validar a fingerprint da VM pelo VMConnect usando `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` antes do primeiro acesso ou da troca de IP. Não confundir a identidade do host com a do roteador ou de outra máquina que passou a usar o IP antigo.

Depois:

```powershell
ssh yesode-ci
```

Dentro da VM:

```bash
hostname
whoami
uname -m
```

Esperado: `yesode-ci-local-01`, `filipe`, `x86_64`.

### 5.3. Rede e configuração da VM

Histórico da configuração:

- VM geração 2, Ubuntu Server 24.04 LTS, VHDX inicialmente de 80 GB. O perfil de CPU foi alterado durante os testes.
- Memória dinâmica inicial observada 4/4/12 GB; posteriormente confirmado pelo log 16 vCPUs e 8/16/24 GB, buffer 20%. Confirmar configuração atual antes de replicar.
- VHDX e ISO sob `D:\Yesode\infrastructure\`.
- O Default Switch apresentou sobreposição com a rede física durante os testes. Houve tentativa de NAT interno com `Yesode-CI-NAT`.
- A última solução registrada utilizou switch externo `Yesode-CI-External` ligado à interface Ethernet e DHCP; conectividade de saída e SSH foram observados após a alteração.

Confirmar antes de modificar:

```powershell
Get-VMSwitch | Select-Object Name, SwitchType, NetAdapterInterfaceDescription
Get-VMNetworkAdapter -VMName "yesode-ci-local-01" |
  Select-Object SwitchName, Status, IPAddresses
Get-VMMemory -VMName "yesode-ci-local-01"
Get-VMHardDiskDrive -VMName "yesode-ci-local-01" | Select-Object Path
```

Não recriar switches, aplicar Netplan ou alterar IP sem necessidade. Essas mudanças podem desconectar o desktop e a VM. A documentação deve prever rollback pelo VMConnect. Para estabilizar o acesso, avaliar reserva DHCP no roteador e confirmar propriedade/autorização da rede; não atribuir endereço fixo aleatório.

### 5.4. GitHub Actions Runner local e Docker

A VM possui conta de serviço `yesode-runner`, com diretório `/opt/yesode/runner` e acesso ao Docker. O usuário humano `filipe` opera via sudo quando autorizado. O acesso ao socket Docker equivale a privilégio elevado; não ampliar o grupo indiscriminadamente.

Runners observados historicamente:

- `actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service`
- `actions.runner.YesodeDF-identity.yesode-ci-local-01.service`

Consultar o estado real:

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

Não divulgar logs sem revisão. Não executar `docker system prune -a --volumes`, apagar VHDX, imagens, volumes ou caches para recuperar espaço sem inventário e autorização. O histórico mostrou uso de disco de 81% na VM em 24/12; reavaliar antes de novos builds.

Validar no GitHub privado:

- `https://github.com/YesodeDF/release-agent` → Settings → Actions → Runners.
- `https://github.com/YesodeDF/identity` → Settings → Actions → Runners.
- Confirmar estado online/idle, labels, escopo, serviço esperado e permissões do workflow.
- Registrar runners e tokens somente por fluxo oficial autenticado quando necessário; não reutilizar tokens de registro do histórico.

A VM local pode continuar sendo usada para builds e testes autorizados até janeiro. Não confundir os serviços de runner GitHub Actions desta VM com o agente oficial na VPS OCI. Em caso de runner inativo, verificar se a pausa é intencional antes de iniciar.

## 5A. Runbook inicial — VPS dedicada do Release Agent (OCI)

Destino futuro: `infrastructure/release-agent-oci.md`.

### 5A.1. Inventário recuperado do histórico

| Campo | Valor histórico |
|---|---|
| Instância | `yesode-release-agent-01` |
| Sistema | Ubuntu 22.04.5 LTS Minimal, AMD x86_64 |
| Shape planejado | `VM.Standard.E2.1.Micro`, 1 GB RAM; confirmar no console |
| Bastion | `YesodeReleaseBastion` |
| Compartment do Bastion | `yesode-identity-staging` |
| IP privado do destino | `10.20.1.85` |
| Porta privada | TCP 22 |
| Porta local do túnel | 2222 |
| Usuário Linux validado | `ubuntu` |
| Chave local histórica | `~/.ssh/yesode-release-agent` |
| Conta de execução | `yesode-release-agent` |

O planejamento original menciona também `yesode-release-validation` como compartment do recurso; confirmar a localização efetiva da instância no painel OCI. Não reutilizar OCIDs de sessões antigas. O Bastion usa sessões temporárias e exige credenciais autorizadas tanto para o túnel quanto para o host.

### 5A.2. Conectar pelo OCI Bastion (Windows)

1. Abrir o PowerShell no computador que possui a chave autorizada.
2. Copiar somente a chave pública para criar a sessão:

```powershell
Get-Content "$HOME\.ssh\yesode-release-agent.pub" | Set-Clipboard
```

Caso não exista, gerar uma chave exclusiva para o novo dispositivo e providenciar o cadastro no servidor por administrador autorizado; a chave de produção não é substituta. Não enviar a chave privada.

3. Acessar OCI → Identity & Security → Bastion → `YesodeReleaseBastion` → Sessions → Create session.
4. Configurar **SSH port forwarding session**, nome `YesodeReleaseAdmin`, target IP histórico `10.20.1.85` (confirmar no console), porta 22, TTL até 180 minutos e a chave pública copiada. Confirmar que a rede cliente está autorizada pela allowlist do Bastion.
5. Aguardar estado **Active**. Copiar o novo SSH command gerado pela OCI. Substituir o placeholder da chave pelo caminho da chave privada correspondente à sessão, e a porta local por 2222. Preservar o destino e identificador gerados pela OCI.

Modelo (substituir os placeholders pelo comando da sessão ativa):

```powershell
ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST
```

Manter o **primeiro PowerShell aberto** com o túnel. Em um segundo PowerShell, executar:

```powershell
ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1
```

Se o computador usa chaves diferentes para o Bastion e o usuário Linux, usar a chave correspondente em cada etapa. Validar a fingerprint por fonte confiável antes de aceitar o host. A primeira sessão apenas encaminha porta; a segunda abre o shell Linux.

### 5A.3. Alias opcional e verificação de ambiente

```ssh-config
Host yesode-release
    HostName 127.0.0.1
    Port 2222
    User ubuntu
    IdentityFile ~/.ssh/yesode-release-agent
    IdentitiesOnly yes
    ServerAliveInterval 30
```

Este alias é novo; somente funciona enquanto o túnel correto estiver ativo. Não conflitar com outro port forward na porta 2222. Após conexão, executar:

```bash
hostname
whoami
uname -m
```

Esperado: `yesode-release-agent-01`, `ubuntu`, `x86_64`. Não executar os comandos do agente na VPS Identity ou na VM Hyper-V.

### 5A.4. Verificar serviço e política sem promover releases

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

O resultado observado em 22/12/2026 foi: `doctor: OK`, socket ativo, timer desabilitado, `use_systemd_run = true`, `enable_controlled_dispatch = false` e `promotion_mode = "dry_run"`. Não interpretar isso como homologação de deploy automático. Revisar novamente em janeiro; não ligar o timer ou mudar o modo de promoção nesta etapa.

Diretórios históricos: `/opt/yesode/release-agent` (instalação), `/etc/yesode/release-agent` (configuração), `/var/lib/yesode/release-tests` (execuções isoladas). Não exibir arquivos de ambiente/credenciais. O histórico registra integração com OCI Object Storage, OCI Vault HSM, sandbox, manifests e recibos; conferir estado efetivo no retorno em janeiro.

### 5A.5. Diagnóstico de conexão

- Sessão expirada: criar outra sessão Bastion autorizada, copiar seu novo comando, manter túnel aberto.
- Porta 2222 ocupada: identificar o processo; escolher outra porta livre nos dois comandos, nunca terminar processo desconhecido.
- Timeout: verificar sessão Active, allowlist, IP privado e rota/NSG de acesso do Bastion.
- Permission denied: verificar separadamente a chave da sessão Bastion e a chave autorizada do usuário Linux. Não habilitar senha ou IP público para contornar.
- Encerrar o shell e depois o túnel após terminar. Revogar a sessão no console se não for mais necessária.

## 6. Operação segura e integração entre os hosts

Destino futuro: `operations/release-process.md`.

### 6.1. Regra de identidade do ambiente

Antes de uma ação que afete arquivos, imagens ou containers, usar uma guarda explícita.

**Produção:**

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

Usar em scripts ou subshell; documentar saída e evitar executar no host errado.

### 6.2. Princípio de entrega — do fluxo atual ao objetivo

**Objetivo futuro:** merge na branch main do GitHub inicia o fluxo no Release Agent, sem aprovação prévia para iniciar build/testes; a promoção à produção continua condicionada às políticas e à homologação.

1. Detectar o merge por webhook autenticado ou consulta controlada à API GitHub.
2. Fixar commit, aplicar fila persistente e idempotência por projeto/versão.
3. Obter código/artefatos, compilar e testar em executor isolado do agente e das credenciais de assinatura.
4. Montar candidato com imagens ARM64, SBOM, análises, manifests e assinaturas; validar recibos e integração HSM.
5. Publicar ou promover exclusivamente candidato aprovado, por projeto e ambiente, incluindo verificação no destino, backup, migração, health checks e rollback.
6. Medir capacidade da VPS antes de executar builds completos: a microinstância historicamente foi planejada para validações leves, não compilação .NET/Rust/Node, emulação ARM64 ou builds concorrentes. Se insuficiente, manter a VPS como orquestrador/validador e usar executor de build separado (VM local até evolução de infraestrutura), sem transferir segredos de produção. Aprovar custo antes de escalar.

**Fluxo provisório de build manual até janeiro:**

1. Desenvolver e testar na máquina local/VM CI.
2. Construir imagens para a arquitetura de produção (`linux/arm64`), ainda que o host CI seja AMD64; validar configuração de builder e suporte da plataforma.
3. Fixar versão/commit e verificar hashes/assinaturas conforme a política de release.
4. Gerar artefato reproduzível, manifesto e evidências de testes.
5. Aprovar promoção manual a produção por pessoa autorizada.
6. Transferir artefato pelo canal aprovado; SSH/SCP via alias validado foi usado no histórico.
7. Executar as etapas de backup, migração, deploy e health checks conforme o runbook específico do produto.
8. Manter versão anterior e plano de rollback testado. Confirmar compatibilidade de migrações antes de reverter.

Exemplo de transporte, somente após aprovação e com artefato real:

```powershell
# Desktop com acesso a ambos os hosts; validar hashes antes e depois.
scp "filipe@IP_ATUAL_DA_VM:~/ARTEFATO_VALIDADO" .
scp ".\ARTEFATO_VALIDADO" yesode-prod:~/
```

O exemplo não implanta nem ativa nenhuma versão. Não armazenar credencial de produção na VM de CI por comodidade. A automação futura deve usar credenciais de escopo mínimo separadas de contas humanas, aprovação de ambiente e proteção de branches; tratar o runner como ambiente sensível.

### 6.3. Diagnóstico de falhas

| Sintoma | Ação segura |
|---|---|
| `ssh: Could not resolve hostname yesode-prod` | Verificar arquivo SSH config e `ssh -G yesode-prod`. |
| `cloudflared` não encontrado | Instalar/verificar PATH; reabrir terminal. |
| Falha de Access/MFA ou token expirado | Validar relógio, conectividade e política Access; autenticar novamente. |
| Erro SSH `Permission denied (publickey)` | Verificar usuário, caminho da chave e fingerprint pública; confirmar cadastro do dispositivo no servidor. |
| Aviso `REMOTE HOST IDENTIFICATION HAS CHANGED` | Parar e comparar fingerprint por canal confiável. |
| Timeout na VM local | Confirmar VM ligada, IP atual, switch, rede local e porta 22; usar VMConnect. |
| Falha de internet dentro da VM | Validar rota, DNS e conectividade; não alterar a OCI. |
| Runner offline | Consultar serviço, conectividade e GitHub; verificar se a pausa é intencional. |
| `permission denied` no Docker | Confirmar usuário e política sudo/conta de serviço; não dar chmod 777 no socket. |
| Disco cheio | Inventariar consumo, preservar volumes e backups, aprovar limpeza específica. |

Comandos de diagnóstico úteis no Windows:

```powershell
Get-Date
Get-Service W32Time
Resolve-DnsName ssh-identity.yesode.com
ssh -v yesode-prod
```

O histórico contém um incidente causado pelo relógio do notebook incorreto. Verificar sincronização antes de alterar certificados, tokens, túnel ou SSH. Revisar saída de debug antes de compartilhar; URLs de autenticação e dados sensíveis não pertencem aos tickets.

## 7. Gestão de acessos, continuidade e segurança

Destino: `operations/access-management.md`, `operations/incident-response.md` e `operations/backup-restore.md`.

### Controles obrigatórios

- Contas nominais, chaves exclusivas por pessoa/dispositivo e MFA no Cloudflare.
- Revisar a aplicação Access que protege `ssh-identity.yesode.com` e o túnel associado. Não mudar a rota SSH existente durante ajustes das rotas públicas dos produtos.
- Inventariar acesso de Filipe e Davi, testar recovery com o segundo responsável e registrar somente metadados públicos da chave.
- Usar cofre autorizado de segredos para recuperação; não usar Git, ChatGPT ou prints como cofre.
- Aplicar secret scanning antes de commit; não incorporar o histórico de conversas, saídas completas do terminal ou exports de configuração em Markdown.
- Validar regras OCI, firewall IPv4/IPv6, Docker e escopo de portas; não abrir ingresso SSH público como solução de contingência.
- Revisar se o runner local deve permanecer ativo; impedir execução de código não confiável em runners privilegiados e separar workflows de build de autorização de deploy.
- Em perda de dispositivo, revogar sessão Access e chave específica, revisar logs e rotacionar segredos afetados, com administrador autorizado.
- Em indisponibilidade total do Access, recuperar por console OCI autorizado; não improvisar bypass.
- Documentar backups criptografados, destino fora do host quando aprovado, retenção, recuperação testada e responsabilidades. Não afirmar sucesso de restore sem executar teste.

O Master Plan do Identity estabelece custo adicional inicial de R$ 0 na OCI atual, teto de R$ 250/mês para evolução, SLO inicial 99,5%, RPO 1 hora e RTO 4 horas, estes três objetivos sujeitos à validação. São metas, não garantias. A VPS do Release Agent e a VM local não constituem redundância de produção da VPS Identity.

## 8. Plano de implementação

### Fase 0 — Levantamento e decisão de fonte oficial (P0)

**Responsável proposto:** Filipe; revisão Davi.

- [ ] Escolher repositório privado oficial e confirmar permissão dos dois fundadores.
- [ ] Criar branch `docs/yesode-infrastructure` sem alterar código ou infraestrutura.
- [ ] Validar a lista de hosts e quais serviços estão em produção.
- [ ] Conferir o estado do acesso de Davi e do notebook de Filipe.
- [ ] Conferir a última rede da VM e seu IP sem reiniciar ou mudar configuração.
- [ ] Confirmar VPS Release Agent, compartment, shape, IP privado e estado de Bastion sem alterar a configuração.
- [ ] Classificar informações e estabelecer convenção de links e owners.

**Aceite:** inventário assinado pelos dois responsáveis; lacunas identificadas como pendentes.

### Fase 1 — Documentação de acesso (P0)

- [ ] Gerar `README.md` (atalhos de acesso, responsáveis, paradas de segurança).
- [ ] Criar `infrastructure/overview.md`, `production-oci.md`, `release-agent-oci.md`, `local-ci-hyperv.md`, `network.md` a partir das seções 2, 4, 5 e 5A deste plano.
- [ ] Criar `templates/ssh-config.example` com placeholders de chaves locais e IP da VM.
- [ ] Criar `operations/access-management.md` e checklist de onboarding.
- [ ] Testar `ssh yesode-prod`, acesso por Bastion à VPS Release Agent e acesso local em uma estação já configurada.
- [ ] Testar onboarding de um computador novo e acesso de Davi, com chave própria.
- [ ] Verificar fingerprints por uma segunda fonte confiável.

**Aceite:** operador autorizado sem histórico prévio consegue seguir o runbook; acesso dos dois responsáveis é confirmado ou a dependência fica nominalmente registrada.

### Fase 2 — Operação/continuidade (P1)

- [ ] Criar `health-checks.md`, `incident-response.md` e `backup-restore.md`.
- [ ] Mapear scripts reais do repositório Identity: `infrastructure/production/scripts/backup.sh`, `restore.sh`, `validate-environment.sh`, `migrate.sh` e `provision-infra.sh`. Validar versão, parâmetros e dependências; não duplicar scripts.
- [ ] Mapear logs/status dos serviços, testes de saúde e canais de alerta.
- [ ] Validar documentação de recuperação por console OCI e VMConnect sem interromper o serviço.
- [ ] Medir RPO/RTO por teste controlado de recuperação e registrar desvios.

**Aceite:** procedimento de diagnóstico reproduzível; recuperação e backup possuem evidências e próximos passos, sem prometer continuidade não medida.

### Fase 3 — Release Agent (P1; janeiro/2027)

- [ ] Criar `operations/release-process.md` e linkar os workflows e README do Release Agent.
- [ ] Conferir runners, labels, permissões de repositório, espaço em disco e arquitetura do builder.
- [ ] Validar build, testes, manifesto e artefatos ARM64 sem deployment.
- [ ] Definir detecção de merge no GitHub, fila persistente, executor isolado e promoção controlada.
- [ ] Medir CPU/RAM/disco na VPS Release Agent e aprovar estratégia de execução de builds antes de ampliar escopo.
- [ ] Definir separação de ambientes, approval gate, segredo de deploy e rollback.
- [ ] Validar cenário de indisponibilidade do desktop e procedimento manual aprovado.
- [ ] Somente após aprovação, planejar ativação de automação de produção.

**Aceite:** candidato construído e validado localmente; nenhuma promoção automática foi habilitada sem decisão explícita.

### Fase 4 — Revisão e manutenção (P1)

- [ ] Revisar PR exclusivamente documental.
- [ ] Executar lint de Markdown, links relativos, verificação de snippets e secret scanning no diff.
- [ ] Marcar páginas com owner, última validação, estado e próxima revisão.
- [ ] Publicar na branch padrão somente após revisão.
- [ ] Atualizar CHANGELOG e incluir manutenção documental na Definition of Done de alterações de infraestrutura.

**Aceite:** links resolvem, nenhuma credencial detectada, instruções validadas, revisão de outro fundador registrada.

## 9. Padrão de runbooks e Definition of Done

Cada runbook deve conter:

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

- [ ] Cada comando identifica onde executar: desktop, VM local, OCI Identity ou OCI Release Agent.
- [ ] Comandos de leitura e comandos que modificam estado estão claramente separados.
- [ ] Hosts, portas, IPs e usuários conferidos; parâmetros dinâmicos identificados.
- [ ] Chaves privadas, senhas, tokens e URLs de autenticação ausentes.
- [ ] Links para scripts existentes e referência a versão aprovada.
- [ ] Acesso do segundo responsável validado.
- [ ] Procedimentos de recuperação registrados e testados em condições seguras.
- [ ] Revisão humana e aprovação do PR.

## 10. Pendências explícitas

| Prioridade | Pendente | Condição de fechamento |
|---|---|---|
| P0 | SSH do notebook de Filipe | Chave exclusiva registrada, Access/MFA e login bem-sucedidos. O histórico de 24/12 indicou que o alias não estava configurado no notebook. |
| P0 | Acesso de Davi | Teste de Access + SSH por chave própria e sudo conforme autorização; não presumir que o cadastro está concluído. |
| P0 | Fonte oficial privada | Confirmar repositório e acessos dos responsáveis. |
| P0 | Fingerprints dos hosts | Conferir por console/administrador confiável e registrar em local restrito. |
| P0 | Bastion do Release Agent | Confirmar sessão nova, chave e acesso aos dois hosts OCI separadamente. |
| P1 | Capacidade da VPS Release Agent | Medir recursos e validar onde builds serão executados sem comprometer o agente. |
| P1 | Estado do switch e IP da VM | Validar o switch ativo e definir descoberta/reserva DHCP. |
| P1 | SSH da VM local por chave | Testar caminho independente da produção antes de desabilitar senha. |
| P1 | Capacidade e disponibilidade do runner | Rever disco, processo de recuperação e escopo de credenciais antes de janeiro. |
| P1 | Backup e continuidade da OCI | Testar restauração, medir RPO/RTO e avaliar custo sem ultrapassar teto aprovado. |

## 11. Referências e rastreabilidade

Fontes privadas: histórico consolidado `yesode.md` (exportação de 24/12/2026), conversas **Hospedagem de API Banco e Front-end** (Conversa 27) e **Verificar HyperV** (Conversa 30). Buscar pelos literais `Host yesode-prod`, `ProxyCommand cloudflared access ssh --hostname %h`, `yesode-ci-local-01`, `Yesode-CI-External`, `actions.runner.YesodeDF-release-agent` `192.168.15.19`, `YesodeReleaseBastion`, `yesode-release-agent-01`, `10.20.1.85`, `promotion_mode = "dry_run"` e a conversa de 24/12 às 01:30 sobre a arquitetura definitiva. A conversa original indicada pelo usuário: https://chatgpt.com/c/6b209836-75fc-83e8-8f03-3e2ec80f018e (privada). Os logs comprovam acessos históricos, não o estado nesta data.

Documentação oficial consultada para os procedimentos propostos:

- Cloudflare: conexão SSH com cloudflared no cliente — https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-cloudflared-authentication/
- Docker: https://docs.docker.com/engine/install/ubuntu/
- GitHub: https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmfirmware
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmmemory
- Ubuntu: https://releases.ubuntu.com/24.04/
- OCI: criação de sessão de port forwarding — https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/create-session-port-forwarding.htm
- OCI: conexão a sessão de port forwarding — https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/connect-port-forwarding.htm
- Microsoft Learn: Get-VMNetworkAdapter — https://learn.microsoft.com/en-us/powershell/module/hyper-v/get-vmnetworkadapter
- Microsoft Learn: diagnóstico de IP ausente no Get-VMNetworkAdapter — https://learn.microsoft.com/pt-br/troubleshoot/windows-server/virtualization/get-vmnetworkadapter-doesnt-report-ip-addresses

**Limite desta entrega:** nenhum login, alteração de DNS, firewall, runner, release, credencial, configuração de SSH ou push foi executado. O estado do ambiente deve ser validado pelos responsáveis. As instruções de onboarding, alias local, processos e estrutura de diretórios novos são propostas para implementação.
