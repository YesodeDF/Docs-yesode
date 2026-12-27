# Gestão de Acessos, Onboarding e Fingerprints

- **Title:** `Gestão de Acessos, Onboarding e Fingerprints`
- **Owner:** `Filipe Nogueira (revisão: Davi Ribeiro)`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Todos os hosts (Produção OCI, Release Agent OCI, VM Local)`
- **Prerequisites:** `Sessão administrativa ativa de um operador autorizado`
- **Expected output:** `Operador/dispositivo com acesso nominal, chave exclusiva, MFA validado e fingerprint registrada`
- **Related ADRs and services:** `templates/ssh-config.example · templates/access-validation.md`

---

## 1. Princípios Obrigatórios

- Contas nominais individuais (`filipe`, `davi`), nunca compartilhar usuário/chave privada entre pessoas ou dispositivos.
- MFA obrigatório no Cloudflare Access para `ssh-identity.yesode.com`.
- Nunca usar `StrictHostKeyChecking=no`, nunca apagar `known_hosts` em massa e nunca registrar chaves privadas, senhas ou tokens em Markdown, Git ou chats.

---

## Steps

### 1. Onboarding de dispositivo novo (Estação local)
> **Onde executar:** Estação nova do operador. *(Modifica estado local)*

1. Gerar chave Ed25519 exclusiva para o dispositivo com passphrase forte:
   ```powershell
   ssh-keygen -t ed25519 -C "<operador>-yesode-<dispositivo>" -f "$env:USERPROFILE\.ssh\yesode-identity-<dispositivo>"
   ssh-keygen -lf "$env:USERPROFILE\.ssh\yesode-identity-<dispositivo>.pub"
   ```
2. Enviar **somente o `.pub`** por canal interno autenticado ao administrador que fará o cadastro e confirmar a fingerprint verbalmente/por segundo canal.

### 2. Autorizar chave pública no servidor
> **Onde executar:** Host destino (ex.: `yesode-identity-01`) via sessão já autenticada. *(Modifica estado no host)*

1. Fazer backup restrito do `authorized_keys` antes de editar.
2. Adicionar **apenas a nova linha `.pub`** sem sobrescrever chaves existentes.
3. Garantir permissões: diretório `~/.ssh` com `0700` e `~/.ssh/authorized_keys` com `0600`, pertencentes ao usuário correto.
4. **Manter a sessão atual aberta** e testar o login em uma **segunda sessão** antes de encerrar.
5. Preencher [templates/access-validation.md](../templates/access-validation.md) registrando data, operador, dispositivo e fingerprint pública.

### 3. Verificar fingerprint do host
> **Onde executar:** Host destino (via sessão já confiável ou console OCI / VMConnect). *(Somente leitura)*

```bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

### 4. Revogação por perda ou troca de dispositivo
1. Revogar a sessão ativa no **Cloudflare Zero Trust Access**.
2. Remover **somente a linha da chave pública comprometida** em `authorized_keys` (sem apagar as demais).
3. Revisar logs de autenticação (`/var/log/auth.log`) e rotacionar segredos eventualmente acessíveis pelo dispositivo.

---

## STOP conditions & Recovery

- **PARE** se o segundo teste de conexão falhar — não feche a sessão antiga.
- Em perda total de acesso de ambos os administradores ao Cloudflare Access, recuperar via **console OCI autorizado** (nunca abrindo porta 22 pública).
