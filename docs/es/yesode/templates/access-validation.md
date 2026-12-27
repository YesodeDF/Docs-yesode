# Lista de Verificación de Validación de Acceso — Operador / Dispositivo

- **Operador:** `<Nombre>` (`<usuario_linux>`)
- **Dispositivo:** `<Desktop / Notebook>`
- **Fecha (UTC):** `YYYY-MM-DD`
- **Revisor que autorizó:** `<Otro administrador>`

---

## 1. Estación Local y Clave
- [ ] OpenSSH Client y `cloudflared` instalados y actualizados.
- [ ] Clave Ed25519 exclusiva creada para este dispositivo (sin copiar clave privada de otro host/persona).
- [ ] Passphrase fuerte definida en la clave privada.
- [ ] Solo la clave pública (`.pub`) compartida por canal autenticado.
- [ ] Fingerprint pública verificada por el administrador responsable: `<SHA256:...>` *(nunca registrar clave privada)*.

## 2. Acceso Producción OCI (`yesode-identity-01`)
- [ ] Política Cloudflare Access + MFA validada para el correo corporativo del operador.
- [ ] Fingerprint del host (`ssh_host_ed25519_key.pub`) verificada por una segunda fuente confiable.
- [ ] `ssh yesode-prod` conectado devolviendo `yesode-identity-01` / `aarch64`.
- [ ] Permisos `sudo` probados conforme al alcance autorizado.

## 3. Acceso Release Agent OCI (`yesode-release-agent-01`)
- [ ] Acceso al compartment/Bastion `YesodeReleaseBastion` confirmado en la consola OCI.
- [ ] Sesión port-forwarding creada con éxito y túnel conectado en el puerto local `2222`.
- [ ] `hostname` = `yesode-release-agent-01` y `uname -m` = `x86_64` confirmados.

## 4. Acceso VM Local Hyper-V (`yesode-ci-local-01`) *(cuando aplique)*
- [ ] Clave exclusiva de CI registrada (separada de la clave de producción).
- [ ] `ssh yesode-ci` o `vmconnect.exe` validados devolviendo `yesode-ci-local-01` / `x86_64`.
