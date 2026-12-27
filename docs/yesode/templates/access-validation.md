# Checklist de Validação de Acesso — Operador / Dispositivo

- **Operador:** `<Nome>` (`<usuario_linux>`)
- **Dispositivo:** `<Desktop / Notebook>`
- **Data (UTC):** `YYYY-MM-DD`
- **Revisor que autorizou:** `<Outro administrador>`

---

## 1. Estação Local e Chave
- [ ] OpenSSH Client e `cloudflared` instalados e atualizados.
- [ ] Chave Ed25519 exclusiva criada para este dispositivo (sem copiar chave privada de outro host/pessoa).
- [ ] Passphrase forte definida na chave privada.
- [ ] Apenas a chave pública (`.pub`) compartilhada por canal autenticado.
- [ ] Fingerprint pública conferida pelo administrador responsável: `<SHA256:...>` *(nunca registrar chave privada)*.

## 2. Acesso Produção OCI (`yesode-identity-01`)
- [ ] Política Cloudflare Access + MFA validada para o e-mail corporativo do operador.
- [ ] Fingerprint do host (`ssh_host_ed25519_key.pub`) verificada por segunda fonte confiável.
- [ ] `ssh yesode-prod` conectado retornando `yesode-identity-01` / `aarch64`.
- [ ] Permissões `sudo` testadas conforme escopo autorizado.

## 3. Acesso Release Agent OCI (`yesode-release-agent-01`)
- [ ] Acesso ao compartment/Bastion `YesodeReleaseBastion` confirmado no console OCI.
- [ ] Sessão port-forwarding criada com sucesso e túnel conectado na porta local `2222`.
- [ ] `hostname` = `yesode-release-agent-01` e `uname -m` = `x86_64` confirmados.

## 4. Acesso VM Local Hyper-V (`yesode-ci-local-01`) *(quando aplicável)*
- [ ] Chave exclusiva de CI cadastrada (separada da chave de produção).
- [ ] `ssh yesode-ci` ou `vmconnect.exe` validados retornando `yesode-ci-local-01` / `x86_64`.
