# Producción OCI — VPS Principal (`yesode-identity-01`)

- **Title:** `Producción OCI — VPS Principal (yesode-identity-01)`
- **Owner:** `Filipe Nogueira (revisión: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (evidencia histórica: 2026-12-24 02:34 UTC)`
- **Status:** `Draft`
- **Environment:** `Producción OCI (yesode-identity-01)`
- **Prerequisites:** `OpenSSH Client, cloudflared, clave Ed25519 personal autorizada y MFA en Cloudflare Access`
- **Expected output:** `Shell autenticado con hostname yesode-identity-01, usuario filipe (o davi) y arquitectura aarch64`
- **Related ADRs and services:** `ADR-003, ADR-006, ADR-011 · Identity, Shield, Messaging Fase 1`

---

## Steps

### 1. Acceso rápido (Estación ya configurada — Desktop/Notebook)
> **Dónde ejecutar:** PowerShell, Linux o macOS local. *(Solo conexión)*

```bash
ssh yesode-prod
```

Completar autenticación + MFA en el navegador abierto por Cloudflare Access y desbloquear la clave SSH con tu passphrase.

### 2. Verificación obligatoria de identidad del host
> **Dónde ejecutar:** Dentro de la VPS (`yesode-identity-01`). *(Solo lectura)*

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
*(Para Davi, `whoami` debe devolver `davi` cuando su clave y política estén validadas.)*

### 3. Configurar un Windows nuevo (Primera vez)
> **Dónde ejecutar:** PowerShell en el Windows nuevo. *(Modifica configuración local del usuario)*

1. Verificar clientes:
   ```powershell
   Get-Command ssh -ErrorAction SilentlyContinue
   Get-Command cloudflared -ErrorAction SilentlyContinue
   ```
2. Si falta OpenSSH Client (PowerShell elevado):
   ```powershell
   Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
   ```
3. Si falta `cloudflared`:
   ```powershell
   winget install --id Cloudflare.cloudflared -e
   ```
   Volver a abrir PowerShell y validar `ssh -V` y `cloudflared --version`.
4. Generar una **nueva clave Ed25519 exclusiva para el dispositivo** (sin sobrescribir claves existentes):
   ```powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\.ssh" | Out-Null
   ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\.ssh\yesode-identity-notebook"
   ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-notebook.pub"
   ```
   Compartir **solo el `.pub`** por canal autenticado y confirmar el fingerprint con el administrador que hará el registro.
5. Agregar a `"$env:USERPROFILE\.ssh\config"` (ver [templates/ssh-config.example](../templates/ssh-config.example)):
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
6. Validar configuración y conectar:
   ```powershell
   ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
   Resolve-DnsName ssh-identity.yesode.com
   ssh yesode-prod
   ```

### 4. Diagnóstico de solo lectura en la VPS
> **Dónde ejecutar:** Dentro de la VPS (`yesode-identity-01`). *(Solo lectura)*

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

- **DETENTE** si `hostname != yesode-identity-01` o `uname -m != aarch64`.
- **DETENTE** si aparece el aviso `REMOTE HOST IDENTIFICATION HAS CHANGED` — validar `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` por un canal confiable.
- **DETENTE** antes de ejecutar scripts si no se ha confirmado el release activo en `/opt/yesode/releases/identity`.

---

## Troubleshooting

- `cloudflared` no encontrado en `ProxyCommand`: verificar `PATH` o usar la ruta completa entre comillas.
- Fallo de token/Access: sincronizar el reloj del sistema (`Get-Date` / `Get-Service W32Time`) y volver a autenticarse en Cloudflare Access.
- `Permission denied (publickey)`: verificar `User`, `IdentityFile` y el registro de la clave `.pub` en `authorized_keys`.

---

## Recovery / rollback

- Nunca abrir el puerto 22 público, habilitar contraseña ni desactivar MFA para eludir un fallo.
- En caso de pérdida total de acceso vía Cloudflare Access, iniciar la recuperación formal desde la consola OCI con una cuenta autorizada.
- Consultar [../operations/access-management.md](../operations/access-management.md) y [../operations/incident-response.md](../operations/incident-response.md).
