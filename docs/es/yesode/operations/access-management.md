# Gestión de Accesos, Onboarding y Fingerprints

- **Title:** `Gestión de Accesos, Onboarding y Fingerprints`
- **Owner:** `Filipe Nogueira (revisión: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Todos los hosts (Producción OCI, Release Agent OCI, VM Local)`
- **Prerequisites:** `Sesión administrativa activa de un operador autorizado`
- **Expected output:** `Operador/dispositivo con acceso nominal, clave exclusiva, MFA validado y fingerprint registrada`
- **Related ADRs and services:** `templates/ssh-config.example · templates/access-validation.md`

---

## 1. Principios Obligatorios

- Cuentas nominales individuales (`filipe`, `davi`), nunca compartir usuario/clave privada entre personas o dispositivos.
- MFA obligatorio en Cloudflare Access para `ssh-identity.yesode.com`.
- Nunca usar `StrictHostKeyChecking=no`, nunca borrar `known_hosts` de forma masiva y nunca registrar claves privadas, contraseñas ni tokens en Markdown, Git o chats.

---

## Steps

### 1. Onboarding de dispositivo nuevo (Estación local)
> **Dónde ejecutar:** Estación nueva del operador. *(Modifica estado local)*

1. Generar clave Ed25519 exclusiva para el dispositivo con una passphrase fuerte:
   ```powershell
   ssh-keygen -t ed25519 -C "<operador>-yesode-<dispositivo>" -f "$env:USERPROFILE\.ssh\yesode-identity-<dispositivo>"
   ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-<dispositivo>.pub"
   ```
2. Enviar **solo el `.pub`** por un canal interno autenticado al administrador que realizará el registro y confirmar el fingerprint verbalmente o por un segundo canal.

### 2. Autorizar clave pública en el servidor
> **Dónde ejecutar:** Host de destino (p. ej.: `yesode-identity-01`) mediante sesión ya autenticada. *(Modifica estado en el host)*

1. Hacer una copia de seguridad restringida de `authorized_keys` antes de editar.
2. Agregar **solo la nueva línea `.pub`** sin sobrescribir claves existentes.
3. Asegurar permisos: directorio `~/.ssh` con `0700` y `~/.ssh/authorized_keys` con `0600`, pertenecientes al usuario correcto.
4. **Mantener la sesión actual abierta** y probar el inicio de sesión en una **segunda sesión** antes de cerrar.
5. Completar [templates/access-validation.md](../templates/access-validation.md) registrando fecha, operador, dispositivo y fingerprint pública.

### 3. Verificar fingerprint del host
> **Dónde ejecutar:** Host de destino (mediante sesión ya confiable o consola OCI / VMConnect). *(Solo lectura)*

```bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

### 4. Revocación por pérdida o cambio de dispositivo
1. Revocar la sesión activa en **Cloudflare Zero Trust Access**.
2. Eliminar **solo la línea de la clave pública comprometida** en `authorized_keys` (sin borrar las demás).
3. Revisar logs de autenticación (`/var/log/auth.log`) y rotar los secretos eventualmente accesibles desde el dispositivo.

---

## STOP conditions & Recovery

- **DETENTE** si la segunda prueba de conexión falla — no cierres la sesión anterior.
- En caso de pérdida total de acceso de ambos administradores a Cloudflare Access, recuperar mediante la **consola OCI autorizada** (nunca abriendo el puerto 22 público).
