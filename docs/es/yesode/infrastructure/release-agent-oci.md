# Release Agent OCI — VPS Dedicada (`yesode-release-agent-01`)

- **Title:** `Release Agent OCI — VPS Dedicada (yesode-release-agent-01)`
- **Owner:** `Filipe Nogueira (revisión: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (evidencia histórica: 2026-12-22)`
- **Status:** `Draft`
- **Environment:** `Release Agent OCI (yesode-release-agent-01)`
- **Prerequisites:** `Acceso a la consola OCI (Bastion YesodeReleaseBastion), clave ~/.ssh/yesode-release-agent autorizada`
- **Expected output:** `Shell autenticado con hostname yesode-release-agent-01, usuario ubuntu, arquitectura x86_64 y doctor: OK`
- **Related ADRs and services:** `YesodeDF/release-agent · YesodeDF/identity`

---

## 1. Inventario Histórico

| Campo | Valor histórico |
| :--- | :--- |
| Instancia | `yesode-release-agent-01` (`VM.Standard.E2.1.Micro`, 1 GB RAM — confirmar en la consola) |
| Sistema / Arquitectura | Ubuntu 22.04.5 LTS Minimal · `x86_64` |
| Bastion / Compartment | `YesodeReleaseBastion` (`yesode-identity-staging` — confirmar ubicación efectiva) |
| IP privada / Puerto | `10.20.1.85` · TCP `22` (túnel local: `127.0.0.1:2222`) |
| Usuario Linux / Servicio | `ubuntu` · cuenta de ejecución `yesode-release-agent` |

---

## Steps

### 1. Abrir túnel mediante OCI Bastion (Windows)
> **Dónde ejecutar:** PowerShell en el desktop/notebook autorizado. *(Solo conexión/túnel)*

1. Copiar **solo la clave pública** para crear la sesión:
   ```powershell
   Get-Content "$HOME\.ssh\yesode-release-agent.pub" | Set-Clipboard
   ```
2. En la consola **OCI → Identity & Security → Bastion → `YesodeReleaseBastion` → Sessions → Create session**:
   - Tipo: **SSH port forwarding session** (`YesodeReleaseAdmin`)
   - Target IP: `10.20.1.85`, Puerto: `22`, TTL hasta 180 minutos, pegar la clave pública.
3. Esperar al estado **Active**, copiar el comando SSH de la sesión y abrir el túnel en el **Terminal 1** (mantener abierto):
   ```powershell
   ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST
   ```
4. En el **Terminal 2**, abrir el shell (o usar `ssh yesode-release` de [templates/ssh-config.example](../templates/ssh-config.example)):
   ```powershell
   ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1
   ```

### 2. Verificación de entorno y política (Solo lectura)
> **Dónde ejecutar:** Dentro de la VPS `yesode-release-agent-01`. *(Solo lectura)*

```bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
sudo grep -E '^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=' /etc/yesode/release-agent/projects.toml
free -h
df -h /
```

**Expected output (histórico 22/12/2026):** `doctor: OK`, socket `active`, timer `disabled`, `use_systemd_run = true`, `enable_controlled_dispatch = false`, `promotion_mode = "dry_run"`.

---

## STOP conditions

- **DETENTE** si `hostname != yesode-release-agent-01` o `uname -m != x86_64`.
- **No** activar `yesode-release-agent.timer` ni modificar `promotion_mode` / `enable_controlled_dispatch` antes de la homologación planificada para enero/2027.
- **No** ejecutar comandos del Release Agent en la VPS `yesode-identity-01` ni en la VM Hyper-V.

---

## Troubleshooting

- **Sesión expirada:** Crear una nueva sesión en Bastion (no reutilizar OCIDs antiguos).
- **Puerto `2222` ocupado:** Usar otro puerto libre en ambos comandos sin cerrar procesos desconocidos.
- **Timeout:** Verificar sesión `Active`, allowlist del Bastion, IP privada y NSG/ruta.
- **`Permission denied`:** Validar por separado la clave de la sesión Bastion y la clave del usuario `ubuntu`.

---

## Recovery / rollback

- Al terminar, cerrar primero el shell (`exit`), después el túnel (`Ctrl+C`) y revocar la sesión en la consola OCI si ya no es necesaria.
