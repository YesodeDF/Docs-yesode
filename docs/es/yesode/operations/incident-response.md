# Respuesta a Incidentes y Pérdida de Acceso

- **Title:** `Respuesta a Incidentes y Pérdida de Acceso`
- **Owner:** `Filipe Nogueira · Davi Ribeiro`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Desktop, Cloudflare Access, OCI, Hyper-V`
- **Prerequisites:** `Acceso al otro administrador o a la consola OCI autorizada`
- **Expected output:** `Diagnóstico seguro sin exponer credenciales y restauración controlada del acceso/servicio`
- **Related ADRs and services:** `access-management.md · network.md · backup-restore.md`

---

## 1. Matriz de Síntomas y Acciones Seguras

| Síntoma | Acción Segura |
| :--- | :--- |
| `ssh: Could not resolve hostname yesode-prod` | Verificar `~/.ssh/config` y ejecutar `ssh -G yesode-prod`. |
| `cloudflared` no encontrado | Instalar/verificar `PATH` y volver a abrir PowerShell. |
| Fallo de Cloudflare Access/MFA o token expirado | Comprobar el reloj del sistema (`Get-Date` / `Get-Service W32Time`) — la desviación horaria invalida tokens/certificados; volver a autenticarse. |
| `Permission denied (publickey)` | Verificar `User`, `IdentityFile`, permisos de `.ssh` (`0700`/`0600`) y registro del `.pub` en el servidor. |
| Aviso `REMOTE HOST IDENTIFICATION HAS CHANGED` | **DETENTE.** Comparar `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` por un canal confiable antes de actualizar `known_hosts`. |
| Timeout en la VM local Hyper-V | Confirmar VM encendida, IP actual mediante `Get-VMNetworkAdapter` y switch activo; usar `vmconnect.exe localhost yesode-ci-local-01`. |
| Fallo de internet dentro de la VM Hyper-V | Validar ruta/DNS dentro de la VM sin modificar la OCI. |
| Runner GitHub Actions offline | Verificar `systemctl status actions.runner.*` y si la pausa es intencional. |
| `permission denied` en Docker | Confirmar usuario/grupo `docker` y política `sudo`; **nunca** ejecutar `chmod 777` en el socket. |
| Disco lleno | Inventariar el consumo preservando volúmenes/backups antes de limpiar. |

---

## 2. Diagnóstico Rápido en Windows (Sin Exponer Secretos)

```powershell
Get-Date
Get-Service W32Time
Resolve-DnsName ssh-identity.yesode.com
ssh -v yesode-prod
```
*(Revisar cualquier salida de `-v` antes de compartir — nunca publicar tokens, URLs de sesión ni claves.)*

---

## 3. Escalamiento por Pérdida Total de Acceso

1. **Pérdida de acceso de un operador:** Contactar al segundo administrador (`Filipe` ↔ `Davi`) para validar/registrar una nueva clave pública siguiendo [access-management.md](access-management.md).
2. **Indisponibilidad de Cloudflare Access / pérdida de ambos accesos:** Utilizar recuperación formal mediante la **consola OCI autorizada** (consola serial/bastion autorizado).
3. **Prohibido:** Abrir el puerto 22 público en Internet, habilitar autenticación por contraseña o desactivar MFA en producción.
