# Produção OCI — VPS Principal (`yesode-identity-01`)

- **Title:** `Produção OCI — VPS Principal (yesode-identity-01)`
- **Owner:** `Filipe Nogueira (revisão: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (evidência histórica: 2026-12-24 02:34 UTC)`
- **Status:** `Draft`
- **Environment:** `Produção OCI (yesode-identity-01)`
- **Prerequisites:** `OpenSSH Client, cloudflared, chave Ed25519 pessoal autorizada e MFA no Cloudflare Access`
- **Expected output:** `Shell autenticado com hostname yesode-identity-01, usuário filipe (ou davi) e arquitetura aarch64`
- **Related ADRs and services:** `ADR-003, ADR-006, ADR-011 · Identity, Shield, Messaging Fase 1`

---

## Steps

### 1. Acesso rápido (Estação já configurada — Desktop/Notebook)
> **Onde executar:** PowerShell, Linux ou macOS local. *(Somente conexão)*

```bash
ssh yesode-prod
```

Concluir autenticação + MFA no navegador aberto pelo Cloudflare Access e desbloquear a chave SSH com sua passphrase.

### 2. Verificação obrigatória de identidade do host
> **Onde executar:** Dentro da VPS (`yesode-identity-01`). *(Somente leitura)*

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
*(Para Davi, `whoami` deve retornar `davi` quando sua chave e política estiverem validadas.)*

### 3. Configurar um Windows novo (Primeira vez)
> **Onde executar:** PowerShell no Windows novo. *(Modifica configuração local do usuário)*

1. Verificar clientes:
   ```powershell
   Get-Command ssh -ErrorAction SilentlyContinue
   Get-Command cloudflared -ErrorAction SilentlyContinue
   ```
2. Se faltar OpenSSH Client (PowerShell elevado):
   ```powershell
   Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
   ```
3. Se faltar `cloudflared`:
   ```powershell
   winget install --id Cloudflare.cloudflared -e
   ```
   Reabrir o PowerShell e validar `ssh -V` e `cloudflared --version`.
4. Gerar **nova chave Ed25519 exclusiva para o dispositivo** (sem sobrescrever chaves existentes):
   ```powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\.ssh" | Out-Null
   ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\.ssh\yesode-identity-notebook"
   ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-notebook.pub"
   ```
   Compartilhar **somente o `.pub`** pelo canal autenticado e confirmar a fingerprint com o administrador que fará o cadastro.
5. Adicionar ao `"$env:USERPROFILE\.ssh\config"` (ver [templates/ssh-config.example](../templates/ssh-config.example)):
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
6. Validar configuração e conectar:
   ```powershell
   ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
   Resolve-DnsName ssh-identity.yesode.com
   ssh yesode-prod
   ```

### 4. Diagnóstico somente leitura na VPS
> **Onde executar:** Dentro da VPS (`yesode-identity-01`). *(Somente leitura)*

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

- **PARE** se `hostname != yesode-identity-01` ou `uname -m != aarch64`.
- **PARE** se houver aviso `REMOTE HOST IDENTIFICATION HAS CHANGED` — validar `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` por canal confiável.
- **PARE** antes de rodar scripts se o release ativo em `/opt/yesode/releases/identity` não tiver sido confirmado.

---

## Troubleshooting

- `cloudflared` não encontrado no `ProxyCommand`: verificar PATH ou usar caminho completo entre aspas.
- Falha de token/Access: sincronizar relógio do sistema (`Get-Date` / `Get-Service W32Time`) e reautenticar no Cloudflare Access.
- `Permission denied (publickey)`: conferir `User`, `IdentityFile` e cadastro da chave `.pub` em `authorized_keys`.

---

## Recovery / rollback

- Nunca abrir porta 22 pública, habilitar senha ou desativar MFA para contornar falha.
- Em perda total de acesso via Cloudflare Access, acionar recuperação formal via console OCI com conta autorizada.
- Consultar [../operations/access-management.md](../operations/access-management.md) e [../operations/incident-response.md](../operations/incident-response.md).
